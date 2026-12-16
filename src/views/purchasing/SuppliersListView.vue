<script setup>
// Page 07 Suppliers – list. Spec: docs/specs/suppliers-list.md.
// Mockup: frame "07 Suppliers - list" (loading: "35 Loading state").
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppInput from '../../components/ui/AppInput.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppMultiSelect from '../../components/ui/AppMultiSelect.vue'
import AppButton from '../../components/ui/AppButton.vue'
import AppAlert from '../../components/ui/AppAlert.vue'
import StatusBadge from '../../components/ui/StatusBadge.vue'
import DataTable from '../../components/ui/DataTable.vue'
import TableSkeleton from '../../components/ui/TableSkeleton.vue'
import AppPagination from '../../components/ui/AppPagination.vue'
import EmptyState from '../../components/ui/EmptyState.vue'
import { fetchSuppliers, supplierCategories } from '../../data/suppliers.js'
import { useAuth } from '../../composables/useAuth.js'
import { useFlash } from '../../composables/useFlash.js'

const PAGE_SIZE = 8

const route = useRoute()
const { currentUser } = useAuth()
const saved = ref(useFlash().take()) // "Supplier saved", after the Supplier form
// Only the Admin and Purchasing add and edit suppliers (spec, Behavior).
const canEdit = computed(() => ['Admin', 'Purchasing'].includes(currentUser.value.role))

const suppliers = ref([])
const loading = ref(true)
const failed = ref(false)
let attempts = 0

async function load() {
  loading.value = true
  failed.value = false
  try {
    // ?fail=1 makes the first load fail, to try the error state; ?empty=1 shows an empty list
    suppliers.value = await fetchSuppliers({ fail: Boolean(route.query.fail) && attempts === 0, empty: Boolean(route.query.empty) })
  } catch {
    failed.value = true
  } finally {
    attempts++
    loading.value = false
  }
}
onMounted(load)

const search = ref('')
const status = ref('')
const categories = ref([]) // none ticked = every category
const page = ref(1)

const statusOptions = [
  { value: '', label: 'Status: All' },
  { value: 'Active', label: 'Status: Active' },
  { value: 'Inactive', label: 'Status: Inactive' },
]
const categoryOptions = supplierCategories.map((c) => ({ value: c, label: c }))

const rows = computed(() =>
  suppliers.value
    .map((s) => ({ ...s, status: s.active ? 'Active' : 'Inactive' }))
    .sort((a, b) => a.name.localeCompare(b.name)),
)

const found = computed(() => {
  const text = search.value.trim().toLowerCase()
  return rows.value.filter(
    (s) =>
      (!text || [s.name, s.taxId, s.category].some((field) => field.toLowerCase().includes(text))) &&
      (!status.value || s.status === status.value) &&
      (!categories.value.length || categories.value.includes(s.category)),
  )
})

const shown = computed(() => found.value.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE))

watch([search, status, categories], () => {
  page.value = 1
})

const columns = computed(() => [
  { key: 'name', label: 'Name' },
  { key: 'taxId', label: 'Tax ID' },
  { key: 'category', label: 'Category' },
  { key: 'phone', label: 'Phone', class: 'whitespace-nowrap' },
  { key: 'status', label: 'Status' },
  ...(canEdit.value ? [{ key: 'actions', label: 'Actions', class: 'w-24' }] : []),
])
</script>

<template>
  <div class="mx-auto max-w-6xl space-y-4">
    <header class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 class="text-2xl font-bold text-gray-900">Suppliers</h1>
      <AppButton v-if="canEdit" to="/suppliers/new" class="self-start sm:self-auto">
        <i class="bi bi-plus-lg" aria-hidden="true"></i> Add supplier
      </AppButton>
    </header>

    <AppAlert v-if="saved" variant="success">{{ saved }}</AppAlert>

    <div class="flex flex-col gap-3 md:flex-row md:items-end">
      <AppInput
        v-model="search"
        class="md:w-96"
        label="Search suppliers"
        label-hidden
        type="search"
        icon="bi-search"
        placeholder="Search by name, Tax ID or category"
      />
      <AppSelect v-model="status" class="md:w-48" label="Status" hide-label :options="statusOptions" />
      <AppMultiSelect v-model="categories" class="md:w-64" label="Category" :options="categoryOptions" empty-means-all />
    </div>

    <TableSkeleton v-if="loading" :columns="columns.length" label="Loading suppliers" />

    <div v-else-if="failed" class="space-y-3 rounded-xl border border-gray-300 bg-white p-6 text-center">
      <AppAlert>Could not load the suppliers</AppAlert>
      <AppButton variant="secondary" @click="load">Try again</AppButton>
    </div>

    <EmptyState v-else-if="!suppliers.length" message="No suppliers yet" icon="bi-truck">
      <AppButton v-if="canEdit" to="/suppliers/new">
        <i class="bi bi-plus-lg" aria-hidden="true"></i> Add supplier
      </AppButton>
    </EmptyState>

    <EmptyState v-else-if="!found.length" message="No suppliers found" icon="bi-search" />

    <template v-else>
      <DataTable :columns="columns" :rows="shown" caption="Suppliers">
        <template #cell-name="{ row }">
          <RouterLink :to="`/suppliers/${row.id}`" class="font-medium text-brand-dark hover:underline focus-visible:outline-2 focus-visible:outline-brand">
            {{ row.name }}
          </RouterLink>
        </template>
        <template #cell-status="{ row }">
          <StatusBadge :status="row.status" />
        </template>
        <template #cell-actions="{ row }">
          <RouterLink
            :to="`/suppliers/${row.id}/edit`"
            class="inline-flex size-9 items-center justify-center rounded-lg text-gray-700 hover:bg-brand-pale hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-brand"
            :aria-label="`Edit ${row.name}`"
          >
            <i class="bi bi-pencil" aria-hidden="true"></i>
          </RouterLink>
        </template>
      </DataTable>
      <AppPagination v-model:page="page" :page-size="PAGE_SIZE" :total="found.length" item-label="suppliers" />
    </template>
  </div>
</template>
