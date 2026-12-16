<!--
  One row of a supplier's Contacts list: Name, Role, Phone, Email and a trash
  button. At 768 px and wider the rows line up as a table: the first row
  shows the labels as column headers, the others keep them for screen
  readers only. Narrower, every row shows its labels.
  Props: contact (Object { id, name, role, phone, email }, required),
         number (Number, required: 1 for the first row, used in the labels
         read by screen readers), roles (Array of String, required),
         errors (Object { name?, phone?, email? }, default {})
  Emits: change (field, value), blur (field), remove
  Slots: none
  Exposes: focus() (the Name field), focusField(field)
-->
<script setup>
import { ref } from 'vue'
import AppInput from '../ui/AppInput.vue'
import AppSelect from '../ui/AppSelect.vue'

const props = defineProps({
  contact: { type: Object, required: true },
  number: { type: Number, required: true },
  roles: { type: Array, required: true },
  errors: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['change', 'blur', 'remove'])
const nameInput = ref(null)
const phoneInput = ref(null)
const emailInput = ref(null)
const inputs = { name: nameInput, phone: phoneInput, email: emailInput }

defineExpose({
  focus: () => nameInput.value.focus(),
  focusField: (field) => inputs[field].value.focus(),
})

const who = () => props.contact.name.trim() || `contact ${props.number}`
</script>

<template>
  <div
    class="grid gap-3 rounded-lg border border-gray-200 p-3 md:grid-cols-[1.3fr_0.8fr_1fr_1.4fr_auto] md:items-start md:rounded-none md:border-0 md:p-0"
    :class="{ 'md:[&_label]:sr-only': number > 1 }"
  >
    <AppInput
      ref="nameInput"
      label="Name"
      required
      placeholder="Full name"
      :model-value="contact.name"
      :error="errors.name"
      @update:model-value="emit('change', 'name', $event)"
      @blur="emit('blur', 'name')"
    />
    <AppSelect label="Role" :options="roles" :model-value="contact.role" @update:model-value="emit('change', 'role', $event)" />
    <AppInput
      ref="phoneInput"
      label="Phone"
      placeholder="07xx xxx xxx"
      autocomplete="tel"
      :model-value="contact.phone"
      :error="errors.phone"
      @update:model-value="emit('change', 'phone', $event)"
      @blur="emit('blur', 'phone')"
    />
    <AppInput
      ref="emailInput"
      label="Email"
      type="email"
      placeholder="Email"
      autocomplete="email"
      :model-value="contact.email"
      :error="errors.email"
      @update:model-value="emit('change', 'email', $event)"
      @blur="emit('blur', 'email')"
    />
    <button
      type="button"
      class="flex size-11 items-center justify-center justify-self-end rounded-lg border border-gray-800 bg-white text-gray-700 hover:border-red-600 hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-brand"
      :class="{ 'md:mt-6': number === 1 }"
      :aria-label="`Remove ${who()}`"
      @click="emit('remove')"
    >
      <i class="bi bi-trash3" aria-hidden="true"></i>
    </button>
  </div>
</template>
