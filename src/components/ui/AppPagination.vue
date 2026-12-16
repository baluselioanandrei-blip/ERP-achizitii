<!--
  "Showing 1–8 of 24 suppliers" and the page buttons ‹ 1 2 3 ›, under a table.
  Props: page (Number, required: the current page, from 1),
         pageSize (Number, required), total (Number, required: all the items),
         itemLabel (String, default 'items': e.g. 'suppliers'),
         previousLabel (String, default 'Previous page'),
         nextLabel (String, default 'Next page')
  Emits: update:page (Number)
  Slots: none
-->
<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: { type: Number, required: true },
  pageSize: { type: Number, required: true },
  total: { type: Number, required: true },
  itemLabel: { type: String, default: 'items' },
  previousLabel: { type: String, default: 'Previous page' },
  nextLabel: { type: String, default: 'Next page' },
})

const emit = defineEmits(['update:page'])

const pageCount = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))
const first = computed(() => (props.total ? (props.page - 1) * props.pageSize + 1 : 0))
const last = computed(() => Math.min(props.page * props.pageSize, props.total))

const button =
  'flex size-9 items-center justify-center rounded-lg border focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40'
</script>

<template>
  <nav class="flex flex-col items-center justify-between gap-3 sm:flex-row" :aria-label="`Pages of ${itemLabel}`">
    <p class="text-sm text-gray-600">Showing {{ first }}–{{ last }} of {{ total }} {{ itemLabel }}</p>
    <div class="flex items-center gap-1">
      <button type="button" :class="button" class="border-gray-300 bg-white" :disabled="page === 1" :aria-label="previousLabel" @click="emit('update:page', page - 1)">
        <i class="bi bi-chevron-left" aria-hidden="true"></i>
      </button>
      <button
        v-for="n in pageCount"
        :key="n"
        type="button"
        :class="[button, n === page ? 'border-brand bg-brand-light font-semibold text-brand-dark' : 'border-gray-300 bg-white text-gray-800 hover:bg-gray-50']"
        :aria-current="n === page ? 'page' : undefined"
        @click="emit('update:page', n)"
      >
        {{ n }}
      </button>
      <button type="button" :class="button" class="border-gray-300 bg-white" :disabled="page === pageCount" :aria-label="nextLabel" @click="emit('update:page', page + 1)">
        <i class="bi bi-chevron-right" aria-hidden="true"></i>
      </button>
    </div>
  </nav>
</template>
