<!--
  Pairs of bars, spend and budget, one pair per month. Pointing at (or
  tabbing to) a month shows its numbers.
  Props: title (String, required),
         months (Array of { label, spend, budget, spendText, budgetText }, required:
         spend and budget are numbers for the bar heights, the texts are shown)
  Emits: none
  Slots: none
-->
<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  months: { type: Array, required: true },
})

const max = computed(() => Math.max(1, ...props.months.flatMap((m) => [m.spend, m.budget])))
const height = (value) => `${Math.round((value / max.value) * 100)}%`
</script>

<template>
  <section class="rounded-xl border border-brand bg-white p-4">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
      <h2 class="text-lg font-semibold text-gray-900">{{ title }}</h2>
      <div class="flex gap-4 text-sm text-gray-700">
        <span class="flex items-center gap-1"><span class="size-3 rounded-sm border border-brand bg-brand-light"></span>Spend</span>
        <span class="flex items-center gap-1"><span class="size-3 rounded-sm bg-brand"></span>Budget</span>
      </div>
    </div>
    <div class="flex h-48 items-end gap-2 border-b border-gray-300 sm:gap-4">
      <div
        v-for="month in months"
        :key="month.label"
        class="group relative flex h-full flex-1 items-end justify-center gap-1 rounded focus-visible:outline-2 focus-visible:outline-brand"
        tabindex="0"
        :aria-label="`${month.label}: spend ${month.spendText}, budget ${month.budgetText}`"
        data-chart-month
      >
        <div class="w-1/3 max-w-8 rounded-t border border-brand bg-brand-light" :style="{ height: height(month.spend) }"></div>
        <div class="w-1/3 max-w-8 rounded-t bg-brand" :style="{ height: height(month.budget) }"></div>
        <div
          class="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 rounded-lg bg-gray-900 px-3 py-2 text-xs whitespace-nowrap text-white shadow group-hover:block group-focus-visible:block"
          role="tooltip"
        >
          <p class="font-semibold">{{ month.label }}</p>
          <p>Spend: {{ month.spendText }}</p>
          <p>Budget: {{ month.budgetText }}</p>
        </div>
      </div>
    </div>
    <div class="mt-2 flex gap-2 sm:gap-4">
      <span v-for="month in months" :key="month.label" class="flex-1 text-center text-sm text-gray-600">{{ month.label }}</span>
    </div>
  </section>
</template>
