<script setup>
// Page 08 Supplier – form, for Add supplier (/suppliers/new) and Edit supplier
// (/suppliers/:id/edit). Spec: docs/specs/supplier-form.md.
// Mockup: frame "08 Supplier - form".
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppBreadcrumb from '../../components/ui/AppBreadcrumb.vue'
import AppInput from '../../components/ui/AppInput.vue'
import AppSelect from '../../components/ui/AppSelect.vue'
import AppCheckbox from '../../components/ui/AppCheckbox.vue'
import AppButton from '../../components/ui/AppButton.vue'
import WeekdayPicker from '../../components/ui/WeekdayPicker.vue'
import ConfirmDialog from '../../components/ui/ConfirmDialog.vue'
import LoadingSpinner from '../../components/ui/LoadingSpinner.vue'
import {
  emptySupplier,
  fetchSuppliers,
  orderByDays,
  saveSupplier,
  supplierCategories,
  supplierCurrencies,
  weekdays,
} from '../../data/suppliers.js'
import { countries, HOME_COUNTRY, romanianCounties } from '../../data/places.js'
import { isEmail, isPhone, isTaxId, normalizeTaxId, taxIdKey } from '../../utils/validation.js'
import { useAuth } from '../../composables/useAuth.js'
import { useFlash } from '../../composables/useFlash.js'

const route = useRoute()
const router = useRouter()
const { currentUser } = useAuth()
const { flash } = useFlash()

const isEdit = computed(() => route.params.id !== undefined)
const title = computed(() => (isEdit.value ? 'Edit supplier' : 'Add supplier'))
// Only the Admin and Purchasing add and edit suppliers; only the Admin
// changes Active (spec, Behavior).
const canEdit = computed(() => ['Admin', 'Purchasing'].includes(currentUser.value.role))
const isAdmin = computed(() => currentUser.value.role === 'Admin')

const form = reactive(emptySupplier())
const errors = reactive({ name: '', taxId: '', city: '', phone: '', email: '', category: '', currency: '' })
const state = ref('loading') // 'loading' | 'ready' | 'not-found'
const saving = ref(false)
const confirmOpen = ref(false)
let others = [] // the other suppliers, for the tax ID check
let initial = '' // the form as it was opened, to know whether something changed

async function load() {
  if (!canEdit.value) return
  state.value = 'loading'
  Object.keys(errors).forEach((k) => (errors[k] = ''))
  const all = await fetchSuppliers()
  const id = isEdit.value ? Number(route.params.id) : null
  const supplier = isEdit.value ? all.find((s) => s.id === id) : emptySupplier()
  if (!supplier) {
    state.value = 'not-found'
    return
  }
  Object.assign(form, emptySupplier(), structuredClone(supplier))
  others = all.filter((s) => s.id !== id)
  initial = JSON.stringify(form)
  state.value = 'ready'
}
watch(() => route.fullPath, load, { immediate: true })

const isHome = computed(() => form.country === HOME_COUNTRY)
const orderByOptions = orderByDays.map((o) => ({ value: String(o.value), label: o.label }))

// ---- checks (spec, "Checking what I typed") ----
const required = { name: 'Name', taxId: 'Tax ID', city: 'City', category: 'Category', currency: 'Currency' }
const order = ['name', 'taxId', 'city', 'phone', 'email', 'category', 'currency'] // as in the mockup
const fields = {} // the inputs, to move the cursor to the first error

function validate(field) {
  const value = form[field].trim()
  let message = ''
  if (required[field] && !value) message = `${required[field]} is required`
  else if (field === 'taxId' && !isTaxId(value, form.country))
    message = isHome.value ? 'Tax ID must be 2–10 digits, with or without RO' : 'Tax ID must be 2–20 letters and digits'
  else if (field === 'phone' && value && !isPhone(value)) message = 'Enter a valid phone number'
  else if (field === 'email' && value && !isEmail(value)) message = 'Enter a valid email'
  errors[field] = message
  return !message
}

function update(field, value) {
  form[field] = value
  if (errors[field]) validate(field)
}

function changeCountry(country) {
  form.country = country
  form.county = '' // a county does not fit another country, and the reverse
  if (form.taxId) validate('taxId')
}

function focusFirstError() {
  const field = order.find((f) => errors[f])
  fields[field]?.focus()
}

// ---- saving and leaving ----
async function save() {
  const valid = order.map(validate).every(Boolean)
  if (!valid) return focusFirstError()

  const taxId = normalizeTaxId(form.taxId)
  const key = taxIdKey(taxId, form.country)
  if (others.some((s) => taxIdKey(s.taxId, s.country) === key)) {
    errors.taxId = 'A supplier with this Tax ID already exists'
    return focusFirstError()
  }

  saving.value = true
  const trimmed = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]))
  await saveSupplier({ ...trimmed, taxId })
  flash('Supplier saved')
  router.push('/suppliers')
}

function cancel() {
  if (JSON.stringify(form) === initial) router.push('/suppliers')
  else confirmOpen.value = true
}

function discard() {
  confirmOpen.value = false
  router.push('/suppliers')
}
</script>

<template>
  <div class="mx-auto max-w-5xl space-y-4">
    <header class="space-y-1">
      <h1 class="text-2xl font-bold text-gray-900">{{ title }}</h1>
      <AppBreadcrumb :items="[{ label: 'Suppliers', to: '/suppliers' }, { label: title }]" />
    </header>

    <div v-if="!canEdit" class="rounded-xl border border-gray-300 bg-white p-6 text-center">
      <p class="text-gray-700">Only the Admin and Purchasing can add or edit suppliers.</p>
      <RouterLink to="/suppliers" class="mt-3 inline-block font-medium text-brand-dark hover:underline">Back to Suppliers</RouterLink>
    </div>

    <LoadingSpinner v-else-if="state === 'loading'" label="Loading the supplier" />

    <div v-else-if="state === 'not-found'" class="rounded-xl border border-gray-300 bg-white p-6 text-center">
      <p class="text-gray-700">Supplier not found</p>
      <RouterLink to="/suppliers" class="mt-3 inline-block font-medium text-brand-dark hover:underline">Back to Suppliers</RouterLink>
    </div>

    <form v-else class="rounded-xl border border-brand bg-white p-4 sm:p-6" novalidate @submit.prevent="save">
      <div class="grid gap-x-8 gap-y-4 md:grid-cols-2">
        <AppInput
          :ref="(el) => (fields.name = el)"
          label="Name"
          required
          placeholder="e.g. Lactate Ardeal SRL"
          :model-value="form.name"
          :error="errors.name"
          @update:model-value="update('name', $event)"
          @blur="validate('name')"
        />
        <AppInput
          :ref="(el) => (fields.taxId = el)"
          :label="isHome ? 'Tax ID (CUI)' : 'Tax ID'"
          required
          :placeholder="isHome ? 'e.g. RO12345678' : 'e.g. DE123456789'"
          :model-value="form.taxId"
          :error="errors.taxId"
          @update:model-value="update('taxId', $event)"
          @blur="validate('taxId')"
        />

        <AppInput v-model="form.address" label="Address" placeholder="Street, number" autocomplete="street-address" />
        <AppSelect label="Country" :model-value="form.country" :options="countries" @update:model-value="changeCountry" />

        <AppInput
          :ref="(el) => (fields.city = el)"
          label="City"
          required
          placeholder="e.g. Oradea"
          :model-value="form.city"
          :error="errors.city"
          @update:model-value="update('city', $event)"
          @blur="validate('city')"
        />
        <AppSelect v-if="isHome" v-model="form.county" label="County" placeholder="Choose a county" :options="romanianCounties" />
        <AppInput v-else v-model="form.county" label="Region" placeholder="e.g. Bavaria" />

        <AppInput
          :ref="(el) => (fields.phone = el)"
          label="Phone"
          placeholder="07xx xxx xxx"
          autocomplete="tel"
          :model-value="form.phone"
          :error="errors.phone"
          @update:model-value="update('phone', $event)"
          @blur="validate('phone')"
        />
        <AppInput
          :ref="(el) => (fields.email = el)"
          label="Email"
          type="email"
          placeholder="office@business.ro"
          autocomplete="email"
          :model-value="form.email"
          :error="errors.email"
          @update:model-value="update('email', $event)"
          @blur="validate('email')"
        />

        <AppInput v-model="form.contactPerson" label="Contact person" placeholder="Full name" />
        <AppSelect
          :ref="(el) => (fields.category = el)"
          label="Category"
          required
          placeholder="Choose a category"
          :options="supplierCategories"
          :model-value="form.category"
          :error="errors.category"
          @update:model-value="update('category', $event)"
          @blur="validate('category')"
        />

        <WeekdayPicker v-model="form.deliveryDays" label="Delivery days" :days="weekdays" />
        <div class="flex flex-col gap-4 sm:flex-row">
          <fieldset class="sm:flex-1">
            <legend class="mb-1 block text-sm font-medium text-gray-800">Order by</legend>
            <div class="flex gap-2">
              <AppInput v-model="form.orderByTime" class="w-32 shrink-0" label="Order by time" label-hidden type="time" />
              <AppSelect
                class="min-w-0 flex-1"
                label="Order by day"
                hide-label
                :options="orderByOptions"
                :model-value="String(form.orderByDaysBefore)"
                @update:model-value="form.orderByDaysBefore = Number($event)"
              />
            </div>
          </fieldset>
          <AppSelect
            :ref="(el) => (fields.currency = el)"
            class="sm:w-36"
            label="Currency"
            required
            :options="supplierCurrencies"
            :model-value="form.currency"
            :error="errors.currency"
            @update:model-value="update('currency', $event)"
          />
        </div>

        <AppCheckbox
          v-model="form.active"
          class="md:col-span-2"
          label="Active supplier"
          :disabled="!isAdmin"
          :hint="isAdmin ? '' : 'Only the Admin can mark a supplier active or inactive'"
        />
      </div>

      <div class="mt-6 flex flex-col gap-4 border-t border-gray-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm text-gray-500">* Required fields</p>
        <div class="flex flex-col-reverse gap-2 sm:flex-row">
          <AppButton variant="secondary" @click="cancel">Cancel</AppButton>
          <AppButton type="submit" :loading="saving">{{ saving ? 'Saving…' : 'Save supplier' }}</AppButton>
        </div>
      </div>
    </form>

    <ConfirmDialog
      :open="confirmOpen"
      title="Discard your changes?"
      message="What you changed on this supplier will not be saved."
      confirm-label="Discard"
      cancel-label="Keep editing"
      @confirm="discard"
      @cancel="confirmOpen = false"
    />
  </div>
</template>
