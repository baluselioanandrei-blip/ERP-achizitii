<!--
  Props: label (String, required), modelValue (Boolean, default false),
         disabled (Boolean, default false: cannot be changed),
         hint (String, default '': a short grey note under the box, e.g. why
         it is disabled)
  Emits: update:modelValue (Boolean)
  Slots: none
-->
<script setup>
import { useId } from 'vue'

defineProps({
  label: { type: String, required: true },
  modelValue: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  hint: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue'])
const id = useId()
</script>

<template>
  <div>
    <div class="flex items-center gap-2">
      <input
        :id="id"
        type="checkbox"
        :checked="modelValue"
        :disabled="disabled"
        :aria-describedby="hint ? `${id}-hint` : undefined"
        class="size-4 rounded border-gray-800 accent-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60"
        @change="emit('update:modelValue', $event.target.checked)"
      />
      <label :for="id" class="text-sm text-gray-800" :class="{ 'text-gray-500': disabled }">{{ label }}</label>
    </div>
    <p v-if="hint" :id="`${id}-hint`" class="mt-1 ml-6 text-sm text-gray-600">{{ hint }}</p>
  </div>
</template>
