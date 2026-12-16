<!--
  A labelled drop-down list.
  Props: label (String, required), modelValue (String, required),
         options (Array of String, required), hideLabel (Boolean, default false:
         the label is read by screen readers only)
  Emits: update:modelValue (String)
  Slots: none
-->
<script setup>
import { useId } from 'vue'

defineProps({
  label: { type: String, required: true },
  modelValue: { type: String, required: true },
  options: { type: Array, required: true },
  hideLabel: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const id = useId()
</script>

<template>
  <div>
    <label :for="id" class="mb-1 block text-sm font-medium text-gray-800" :class="{ 'sr-only': hideLabel }">{{ label }}</label>
    <select
      :id="id"
      :value="modelValue"
      class="block w-full rounded-lg border border-gray-800 bg-white px-3 py-2 text-gray-900 focus:ring-2 focus:ring-brand-light focus:outline-none"
      @change="emit('update:modelValue', $event.target.value)"
    >
      <option v-for="option in options" :key="option" :value="option">{{ option }}</option>
    </select>
  </div>
</template>
