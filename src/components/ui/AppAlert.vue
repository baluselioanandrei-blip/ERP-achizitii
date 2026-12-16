<!--
  Props: variant ('error' | 'success' | 'info', default 'error')
  Emits: none
  Slots: default (the message)
  Errors are announced to screen readers (role="alert").
-->
<script setup>
defineProps({
  variant: { type: String, default: 'error' },
})

const styles = {
  error: { box: 'border-red-300 bg-red-50 text-red-700', icon: 'bi-exclamation-circle' },
  success: { box: 'border-brand bg-brand-pale text-brand-dark', icon: 'bi-check-circle' },
  info: { box: 'border-gray-300 bg-gray-50 text-gray-700', icon: 'bi-info-circle' },
}
</script>

<template>
  <div
    :role="variant === 'error' ? 'alert' : 'status'"
    class="flex items-start gap-2 rounded-lg border px-3 py-2 text-sm"
    :class="styles[variant].box"
  >
    <i class="bi mt-0.5" :class="styles[variant].icon" aria-hidden="true"></i>
    <p><slot /></p>
  </div>
</template>
