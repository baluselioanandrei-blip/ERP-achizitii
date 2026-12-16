<!--
  A labelled drop-down list.
  Props: label (String, required), modelValue (String, required),
         options (Array, required: Strings, or { value, label } when the text
         shown differs from the value), hideLabel (Boolean, default false:
         the label is read by screen readers only)
  Emits: update:modelValue (String)
  Slots: none
-->
<script setup>
import { computed, useId } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  modelValue: { type: String, required: true },
  options: { type: Array, required: true },
  hideLabel: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const id = useId()
const items = computed(() => props.options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o)))
</script>

<template>
  <div>
    <label :for="id" class="mb-1 block text-sm font-medium text-gray-800" :class="{ 'sr-only': hideLabel }">{{ label }}</label>
    <select
      :id="id"
      :value="modelValue"
      class="block w-full rounded-lg border border-gray-800 bg-white px-3 py-2.5 text-gray-900 focus:ring-2 focus:ring-brand-light focus:outline-none"
      @change="emit('update:modelValue', $event.target.value)"
    >
      <option v-for="item in items" :key="item.value" :value="item.value">{{ item.label }}</option>
    </select>
  </div>
</template>
