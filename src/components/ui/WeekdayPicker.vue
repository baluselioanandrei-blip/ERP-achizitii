<!--
  The days of the week as buttons: a click turns a day on or off
  (Delivery days on the Supplier form, order days on a standing order).
  Props: label (String, required), modelValue (Array of day names, required:
         the days that are on), days (Array of String, default Mon … Sun)
  Emits: update:modelValue (Array of day names, in the order of days)
  Slots: none
-->
<script setup>
const props = defineProps({
  label: { type: String, required: true },
  modelValue: { type: Array, required: true },
  days: { type: Array, default: () => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
})

const emit = defineEmits(['update:modelValue'])

function toggle(day) {
  const on = props.modelValue.includes(day)
  emit('update:modelValue', props.days.filter((d) => (d === day ? !on : props.modelValue.includes(d))))
}
</script>

<template>
  <fieldset>
    <legend class="mb-1 block text-sm font-medium text-gray-800">{{ label }}</legend>
    <div class="flex flex-wrap gap-1.5">
      <button
        v-for="day in days"
        :key="day"
        type="button"
        class="min-w-12 rounded-lg border px-2.5 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        :class="modelValue.includes(day) ? 'border-brand bg-brand-light text-brand-dark' : 'border-gray-800 bg-white text-gray-900 hover:bg-gray-50'"
        :aria-pressed="modelValue.includes(day) ? 'true' : 'false'"
        @click="toggle(day)"
      >
        {{ day }}
      </button>
    </div>
  </fieldset>
</template>
