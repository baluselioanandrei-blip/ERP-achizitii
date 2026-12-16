<script setup>
// Page 05 Dashboard. Spec: docs/specs/dashboard.md. Mockup: frame "05 Dashboard".
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import StatCard from '../components/ui/StatCard.vue'
import StatusBadge from '../components/ui/StatusBadge.vue'
import AppSelect from '../components/ui/AppSelect.vue'
import AppMultiSelect from '../components/ui/AppMultiSelect.vue'
import AppButton from '../components/ui/AppButton.vue'
import AppAlert from '../components/ui/AppAlert.vue'
import LoadingSpinner from '../components/ui/LoadingSpinner.vue'
import SpendBudgetChart from '../components/dashboard/SpendBudgetChart.vue'
import WaitingForYou from '../components/dashboard/WaitingForYou.vue'
import { fetchDashboardData } from '../data/dashboard.js'
import { currencies } from '../data/exchangeRates.js'
import { dayInMonth, daysFromToday } from '../data/dates.js'
import { date, money, monthShort } from '../utils/format.js'
import { useAuth } from '../composables/useAuth.js'

const route = useRoute()
const { currentUser } = useAuth()

const data = ref(null)
const loading = ref(true)
const failed = ref(false)
let attempts = 0

async function load() {
  loading.value = true
  failed.value = false
  try {
    // ?fail=1 makes the first load fail, to try the error state
    data.value = await fetchDashboardData({ fail: Boolean(route.query.fail) && attempts === 0 })
    selected.value = data.value.locations.map((l) => l.id)
  } catch {
    failed.value = true
  } finally {
    attempts++
    loading.value = false
  }
}
onMounted(load)

const selected = ref([])
const currency = ref('RON')
const locationOptions = computed(() => data.value.locations.map((l) => ({ value: l.id, label: l.name })))
const inSelected = (item) => selected.value.includes(item.location)
const selectedLocations = computed(() => data.value.locations.filter((l) => selected.value.includes(l.id)))

const today = daysFromToday(0)
const weekAgo = daysFromToday(-7)
const twoWeeksAgo = daysFromToday(-14)
const thisMonth = today.slice(0, 7)
const lastMonth = dayInMonth(1, 1).slice(0, 7)

const requests = computed(() => data.value.purchaseRequests.filter(inSelected))
const orders = computed(() => data.value.purchaseOrders.filter(inSelected))
const spending = computed(() => orders.value.filter((o) => o.status !== 'Cancelled'))
const spentIn = (month, list = spending.value) => list.filter((o) => o.date.startsWith(month)).reduce((sum, o) => sum + o.total, 0)

// "▲ 2 vs last week": how many more (or fewer) were created this week than the week before
function weekTrend(list) {
  const diff = list.filter((x) => x.date > weekAgo).length - list.filter((x) => x.date > twoWeeksAgo && x.date <= weekAgo).length
  return { note: diff ? `${Math.abs(diff)} vs last week` : 'same as last week', trend: diff > 0 ? 'up' : diff < 0 ? 'down' : '' }
}

const pending = computed(() => requests.value.filter((r) => r.status === 'Pending'))
const openOrders = computed(() => orders.value.filter((o) => o.status === 'Sent' || o.status === 'Partial'))
const expiring = computed(() =>
  data.value.stock.filter((s) => inSelected(s) && s.expiry && s.expiry >= today && s.expiry <= daysFromToday(3)),
)

const cards = computed(() => {
  const spend = spentIn(thisMonth)
  const before = spentIn(lastMonth)
  const pct = before ? Math.round(((spend - before) / before) * 100) : 0
  return [
    { label: 'Pending approvals', value: String(pending.value.length), to: '/approvals', ...weekTrend(pending.value) },
    { label: 'Open orders', value: String(openOrders.value.length), to: '/purchase-orders', ...weekTrend(openOrders.value) },
    {
      label: 'Monthly spend',
      value: money(spend, currency.value),
      to: '/reports',
      note: `${Math.abs(pct)}% vs last month`,
      trend: pct > 0 ? 'up' : pct < 0 ? 'down' : '',
    },
    {
      label: 'Expiring soon',
      value: `${expiring.value.length} ${expiring.value.length === 1 ? 'product' : 'products'}`,
      to: '/stock',
      note: 'within 3 days',
      trend: '',
    },
  ]
})

const budget = computed(() => selectedLocations.value.reduce((sum, l) => sum + l.budget, 0))
const chartMonths = computed(() =>
  [5, 4, 3, 2, 1, 0].map((monthsAgo) => {
    const first = dayInMonth(monthsAgo, 1)
    const spend = spentIn(first.slice(0, 7))
    return {
      label: monthShort(first),
      spend,
      budget: budget.value,
      spendText: money(spend, currency.value),
      budgetText: money(budget.value, currency.value),
    }
  }),
)

// What needs attention, by role (docs/specs/dashboard.md, "Roles").
const waiting = computed(() => {
  const role = currentUser.value.role
  const admin = role === 'Admin'
  const items = []
  if (admin || role === 'Accountant') {
    for (const loc of selectedLocations.value.filter((l) => l.budget > 0)) {
      const share = spentIn(thisMonth, spending.value.filter((o) => o.location === loc.id)) / loc.budget
      if (share > 1) items.push({ id: `budget-${loc.id}`, text: `${loc.name}: ${Math.round(share * 100)}% of budget used`, to: '/locations', tone: 'danger' })
      else if (share >= 0.8) items.push({ id: `budget-${loc.id}`, text: `${loc.name}: ${Math.round(share * 100)}% of budget used`, to: '/locations', tone: 'warning' })
    }
    items.sort((a, b) => (a.tone === b.tone ? 0 : a.tone === 'danger' ? -1 : 1))
  }
  if (admin || role === 'Approver') {
    for (const r of [...pending.value].sort((a, b) => b.date.localeCompare(a.date))) {
      items.push({ id: r.id, text: `${r.id} ${r.title} – approve`, to: `/purchase-requests/${r.id}`, tone: 'normal' })
    }
  }
  if (admin || role === 'Purchasing') {
    for (const o of openOrders.value.filter((o) => o.expected === today)) {
      items.push({ id: o.id, text: `${o.id} ${o.supplier}: delivery today`, to: '/goods-receipts/new', tone: 'normal' })
    }
  }
  if (admin || role === 'Accountant') {
    for (const inv of data.value.supplierInvoices.filter((i) => inSelected(i) && !i.paid && i.due <= today)) {
      items.push({ id: inv.id, text: `${inv.id} ${inv.due === today ? 'due today' : 'overdue'}`, to: '/supplier-invoices', tone: 'normal' })
    }
    if (expiring.value.length) {
      items.push({ id: 'expiring', text: `${expiring.value.length} products expire within 3 days`, to: '/stock', tone: 'normal' })
    }
  }
  if (role === 'Requester') {
    const mine = requests.value.filter((r) => r.requesterEmail === currentUser.value.email && (r.status === 'Approved' || r.status === 'Rejected'))
    for (const r of mine) {
      items.push({ id: r.id, text: `${r.id} ${r.title}: ${r.status.toLowerCase()}`, to: `/purchase-requests/${r.id}`, tone: 'normal' })
    }
  }
  return items
})

const latest = computed(() => [...requests.value].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5))
</script>

<template>
  <LoadingSpinner v-if="loading" label="Loading the dashboard" />

  <div v-else-if="failed" class="mx-auto mt-16 max-w-md space-y-4 text-center">
    <AppAlert>Could not load the dashboard</AppAlert>
    <AppButton @click="load">Try again</AppButton>
  </div>

  <div v-else class="space-y-4">
    <div class="flex flex-wrap items-end justify-between gap-3">
      <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
      <div class="flex w-full flex-wrap gap-3 sm:w-auto">
        <AppMultiSelect
          v-model="selected"
          class="w-full sm:w-64"
          label="Locations"
          all-label="All locations"
          :options="locationOptions"
        />
        <AppSelect v-model="currency" class="w-full sm:w-28" label="Currency" hide-label :options="currencies" />
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard v-for="card in cards" :key="card.label" v-bind="card" />
    </div>

    <div class="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <SpendBudgetChart class="xl:col-span-2" title="Spend vs budget (last 6 months)" :months="chartMonths" />
      <WaitingForYou title="Waiting for you" :items="waiting" empty-text="Nothing is waiting for you" />
    </div>

    <section class="rounded-xl border border-brand bg-white p-4">
      <div class="mb-3 flex items-center justify-between">
        <h2 class="text-lg font-semibold text-gray-900">Latest purchase requests</h2>
        <RouterLink to="/purchase-requests" class="rounded text-brand-dark hover:underline focus-visible:outline-2 focus-visible:outline-brand">View all →</RouterLink>
      </div>
      <p v-if="!latest.length" class="py-6 text-center text-gray-500">No purchase requests yet</p>
      <div v-else class="overflow-x-auto">
        <table class="w-full min-w-[640px] text-left">
          <thead class="bg-brand-pale text-sm text-gray-700">
            <tr>
              <th class="px-3 py-2 font-medium">No.</th>
              <th class="px-3 py-2 font-medium">Title</th>
              <th class="px-3 py-2 font-medium">Requested by</th>
              <th class="px-3 py-2 font-medium">Date</th>
              <th class="px-3 py-2 text-right font-medium">Total</th>
              <th class="px-3 py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="r in latest" :key="r.id">
              <td class="px-3 py-2.5">
                <RouterLink :to="`/purchase-requests/${r.id}`" class="rounded text-brand-dark hover:underline focus-visible:outline-2 focus-visible:outline-brand">{{ r.id }}</RouterLink>
              </td>
              <td class="px-3 py-2.5">{{ r.title }}</td>
              <td class="px-3 py-2.5">{{ r.requestedBy }}</td>
              <td class="px-3 py-2.5 whitespace-nowrap">{{ date(r.date) }}</td>
              <td class="px-3 py-2.5 text-right whitespace-nowrap">{{ money(r.total, currency, 2) }}</td>
              <td class="px-3 py-2.5"><StatusBadge :status="r.status" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
