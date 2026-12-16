<!--
  A coloured label for a document status.
  Props: status (String, required: e.g. 'Pending', 'Approved', 'Rejected',
         'Active', 'Inactive'; an unknown one is grey)
  Emits: none
  Slots: none
-->
<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, required: true },
})

const colours = {
  Pending: 'border-amber-500 bg-amber-50 text-amber-800',
  Active: 'border-brand bg-brand-light text-brand-dark',
  Approved: 'border-brand bg-brand-light text-brand-dark',
  Received: 'border-brand bg-brand-light text-brand-dark',
  Paid: 'border-brand bg-brand-light text-brand-dark',
  Rejected: 'border-red-500 bg-red-50 text-red-700',
  Overdue: 'border-red-500 bg-red-50 text-red-700',
  Ordered: 'border-sky-500 bg-sky-50 text-sky-800',
  Sent: 'border-sky-500 bg-sky-50 text-sky-800',
  Partial: 'border-sky-500 bg-sky-50 text-sky-800',
}
const colour = computed(() => colours[props.status] ?? 'border-gray-400 bg-gray-100 text-gray-700')
</script>

<template>
  <span class="inline-block rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap" :class="colour">
    {{ status }}
  </span>
</template>
