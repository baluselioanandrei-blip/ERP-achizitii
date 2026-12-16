<!--
  A number card that links to a page (the Dashboard KPIs).
  Props: label (String, required), value (String, required),
         note (String, default ''), trend ('up' | 'down' | '', default ''),
         to (String, required: the route the card opens)
  Emits: none
  Slots: none
-->
<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
  note: { type: String, default: '' },
  trend: { type: String, default: '' },
  to: { type: String, required: true },
})
</script>

<template>
  <RouterLink
    :to="to"
    class="block rounded-xl border border-brand bg-white p-4 transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
  >
    <p class="text-gray-700">{{ label }}</p>
    <p class="mt-1 text-3xl font-bold text-gray-900">{{ value }}</p>
    <p
      v-if="note"
      class="mt-2 text-sm"
      :class="trend === 'down' ? 'text-red-600' : 'text-brand-dark'"
    >
      <i v-if="trend" class="bi" :class="trend === 'up' ? 'bi-caret-up-fill' : 'bi-caret-down-fill'" aria-hidden="true"></i>
      {{ note }}
    </p>
  </RouterLink>
</template>
