<!--
  The list of things that need the user's attention, each one a link.
  Props: title (String, required),
         items (Array of { id, text, to, tone: 'normal' | 'warning' | 'danger' }, required),
         emptyText (String, required: shown when there are no items),
         max (Number, default 5: at most this many items are shown)
  Emits: none
  Slots: none
-->
<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  items: { type: Array, required: true },
  emptyText: { type: String, required: true },
  max: { type: Number, default: 5 },
})

const shown = computed(() => props.items.slice(0, props.max))
const tones = {
  normal: 'text-gray-900',
  warning: 'font-medium text-amber-700',
  danger: 'font-medium text-red-600',
}
</script>

<template>
  <section class="rounded-xl border border-brand bg-white p-4">
    <h2 class="mb-2 text-lg font-semibold text-gray-900">{{ title }}</h2>
    <p v-if="!shown.length" class="py-6 text-center text-gray-500">{{ emptyText }}</p>
    <ul v-else class="divide-y divide-gray-200" data-waiting-list>
      <li v-for="item in shown" :key="item.id">
        <RouterLink
          :to="item.to"
          class="flex items-center gap-2 rounded py-2.5 hover:underline focus-visible:outline-2 focus-visible:outline-brand"
          :class="tones[item.tone]"
        >
          <i
            class="bi"
            :class="item.tone === 'normal' ? 'bi-dot' : 'bi-exclamation-triangle-fill'"
            aria-hidden="true"
          ></i>
          {{ item.text }}
        </RouterLink>
      </li>
    </ul>
  </section>
</template>
