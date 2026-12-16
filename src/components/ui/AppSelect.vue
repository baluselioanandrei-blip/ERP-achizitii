<!--
  A labelled drop-down list.
  Props: label (String, required), modelValue (String, required),
         options (Array, required: Strings, or { value, label } when the text
         shown differs from the value), hideLabel (Boolean, default false:
         the label is read by screen readers only),
         placeholder (String, default '': an empty first option, e.g.
         'Choose a category'), required (Boolean, default false: shows *),
         error (String, default '': shown under the list, in red)
  Emits: update:modelValue (String), blur
  Slots: none
  Exposes: focus()
-->
<script setup>
import { computed, ref, useId } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  modelValue: { type: String, required: true },
  options: { type: Array, required: true },
  hideLabel: { type: Boolean, default: false },
  placeholder: { type: String, default: '' },
  required: { type: Boolean, default: false },
  error: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue', 'blur'])
const id = useId()
const select = ref(null)
const items = computed(() => props.options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o)))

defineExpose({ focus: () => select.value.focus() })
</script>

<template>
  <div>
    <label :for="id" class="mb-1 block text-sm font-medium text-gray-800" :class="{ 'sr-only': hideLabel }">
      {{ label }}<span v-if="required" aria-hidden="true"> *</span>
    </label>
    <select
      :id="id"
      ref="select"
      :value="modelValue"
      :required="required"
      :aria-invalid="error ? 'true' : 'false'"
      :aria-describedby="error ? `${id}-error` : undefined"
      class="block w-full rounded-lg border bg-white px-3 py-2.5 text-gray-900 focus:ring-2 focus:outline-none"
      :class="[
        error ? 'border-red-600 focus:ring-red-200' : 'border-gray-800 focus:ring-brand-light',
        placeholder && !modelValue ? 'text-gray-500' : '',
      ]"
      @change="emit('update:modelValue', $event.target.value)"
      @blur="emit('blur')"
    >
      <option v-if="placeholder" value="">{{ placeholder }}</option>
      <option v-for="item in items" :key="item.value" :value="item.value">{{ item.label }}</option>
    </select>
    <p v-if="error" :id="`${id}-error`" class="mt-1 text-sm text-red-600">{{ error }}</p>
  </div>
</template>
