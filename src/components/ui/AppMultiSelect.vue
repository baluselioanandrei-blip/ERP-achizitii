<!--
  A button that opens a list of checkboxes, to choose several options.
  Props: label (String, required: shown on the button, e.g. 'Locations'),
         options (Array of { value, label }, required),
         modelValue (Array of values, required: the ticked ones),
         allLabel (String, default 'All': the button text and the "tick all" item),
         emptyMeansAll (Boolean, default false: nothing ticked means all, as in
         a filter; then the "All" item unticks everything)
  Emits: update:modelValue (Array of values)
  Slots: none
-->
<script setup>
import { computed, ref, useId } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  options: { type: Array, required: true },
  modelValue: { type: Array, required: true },
  allLabel: { type: String, default: 'All' },
  emptyMeansAll: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const open = ref(false)
const id = useId()

const summary = computed(() => {
  if (props.modelValue.length === props.options.length) return props.allLabel
  if (props.modelValue.length === 0) return props.emptyMeansAll ? props.allLabel : 'None'
  if (props.modelValue.length === 1) return props.options.find((o) => o.value === props.modelValue[0]).label
  return `${props.modelValue.length} selected`
})

function toggle(value, checked) {
  const next = checked ? [...props.modelValue, value] : props.modelValue.filter((v) => v !== value)
  // keep the order of the options
  emit('update:modelValue', props.options.map((o) => o.value).filter((v) => next.includes(v)))
}

function selectAll() {
  emit('update:modelValue', props.emptyMeansAll ? [] : props.options.map((o) => o.value))
}

function onFocusOut(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) open.value = false
}
</script>

<template>
  <div class="relative" @focusout="onFocusOut" @keydown.esc="open = false">
    <button
      type="button"
      class="flex w-full items-center justify-between gap-2 rounded-lg border border-gray-800 bg-white px-3 py-2.5 text-left text-gray-900 focus-visible:outline-2 focus-visible:outline-brand"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-controls="id"
      @click="open = !open"
    >
      <span><span class="text-gray-600">{{ label }}:</span> {{ summary }}</span>
      <i class="bi bi-chevron-down text-sm" aria-hidden="true"></i>
    </button>
    <div
      v-show="open"
      :id="id"
      class="absolute right-0 z-20 mt-1 w-full min-w-56 rounded-lg border border-gray-300 bg-white p-2 shadow-lg"
    >
      <button
        type="button"
        class="mb-1 w-full rounded px-2 py-1.5 text-left text-sm font-medium text-brand-dark hover:bg-brand-pale focus-visible:outline-2 focus-visible:outline-brand"
        @click="selectAll"
      >
        {{ allLabel }}
      </button>
      <label
        v-for="option in options"
        :key="option.value"
        class="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-gray-50"
      >
        <input
          type="checkbox"
          class="size-4 accent-brand"
          :checked="modelValue.includes(option.value)"
          @change="toggle(option.value, $event.target.checked)"
        />
        {{ option.label }}
      </label>
    </div>
  </div>
</template>
