<!--
  Props: label (String, required), modelValue (Boolean, default false)
  Emits: update:modelValue (Boolean)
  Slots: none
-->
<script setup>
import { useId } from 'vue'

defineProps({
  label: { type: String, required: true },
  modelValue: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const id = useId()
</script>

<template>
  <div class="flex items-center gap-2">
    <input
      :id="id"
      type="checkbox"
      :checked="modelValue"
      class="size-4 rounded border-gray-800 accent-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      @change="emit('update:modelValue', $event.target.checked)"
    />
    <label :for="id" class="text-sm text-gray-800">{{ label }}</label>
  </div>
</template>
