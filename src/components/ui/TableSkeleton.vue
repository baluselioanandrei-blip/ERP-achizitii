<!--
  Grey placeholder rows shown instead of a table while its data loads
  (mockup frame "35 Loading state", used on every list page).
  Props: columns (Number, required), rows (Number, default 8),
         label (String, default 'Loading': read by screen readers)
  Emits: none
  Slots: none
-->
<script setup>
defineProps({
  columns: { type: Number, required: true },
  rows: { type: Number, default: 8 },
  label: { type: String, default: 'Loading' },
})

// Bars of different lengths, so the rows look like text.
const widths = ['w-3/4', 'w-1/2', 'w-2/3', 'w-5/6', 'w-2/5', 'w-3/5']
const width = (row, column) => widths[(row * 5 + column * 3) % widths.length]
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-gray-300 bg-white" role="status" aria-busy="true">
    <span class="sr-only">{{ label }}</span>
    <div class="grid gap-4 bg-brand-pale px-4 py-4" :style="{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }" aria-hidden="true">
      <div v-for="c in columns" :key="c" class="h-3 w-1/2 animate-pulse rounded bg-gray-200"></div>
    </div>
    <div
      v-for="r in rows"
      :key="r"
      class="grid gap-4 border-t border-gray-200 px-4 py-4"
      :style="{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }"
      aria-hidden="true"
    >
      <div v-for="c in columns" :key="c" class="h-4 animate-pulse rounded bg-gray-200" :class="width(r, c)"></div>
    </div>
  </div>
</template>
