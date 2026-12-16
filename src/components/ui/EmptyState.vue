<!--
  What a list page shows instead of its table when there is nothing to show:
  "No suppliers yet" or "No suppliers found".
  Props: message (String, required), icon (String, default 'bi-inbox': a
         Bootstrap icon)
  Emits: none
  Slots: default (optional: an action under the message, e.g. "+ Add supplier")
-->
<script setup>
defineProps({
  message: { type: String, required: true },
  icon: { type: String, default: 'bi-inbox' },
})
</script>

<template>
  <div class="rounded-xl border border-dashed border-gray-300 bg-white px-4 py-12 text-center">
    <i class="bi text-4xl text-gray-400" :class="icon" aria-hidden="true"></i>
    <p class="mt-2 text-gray-700">{{ message }}</p>
    <div v-if="$slots.default" class="mt-4">
      <slot />
    </div>
  </div>
</template>
