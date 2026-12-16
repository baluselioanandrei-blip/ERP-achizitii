<!--
  A turning circle, centred in the space it is given.
  Props: label (String, default 'Loading': read by screen readers)
  Emits: none
  Slots: none
-->
<script setup>
defineProps({
  label: { type: String, default: 'Loading' },
})
</script>

<template>
  <div class="flex min-h-[60vh] items-center justify-center" role="status">
    <span class="size-14 animate-spin rounded-full border-4 border-brand-light border-t-brand" aria-hidden="true"></span>
    <span class="sr-only">{{ label }}</span>
  </div>
</template>
