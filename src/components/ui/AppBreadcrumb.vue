<!--
  The path above a form or details page: "Suppliers / Add supplier".
  Props: items (Array of { label, to? }, required: the last one is the
         current page and is not a link)
  Emits: none
  Slots: none
-->
<script setup>
defineProps({
  items: { type: Array, required: true },
})
</script>

<template>
  <nav aria-label="Breadcrumb">
    <ol class="flex flex-wrap items-center gap-1 text-sm">
      <li v-for="(item, i) in items" :key="i" class="flex items-center gap-1">
        <span v-if="i > 0" class="text-gray-400" aria-hidden="true">/</span>
        <RouterLink
          v-if="item.to && i < items.length - 1"
          :to="item.to"
          class="rounded font-medium text-brand-dark hover:underline focus-visible:outline-2 focus-visible:outline-brand"
        >
          {{ item.label }}
        </RouterLink>
        <span v-else class="text-gray-600" :aria-current="i === items.length - 1 ? 'page' : undefined">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
