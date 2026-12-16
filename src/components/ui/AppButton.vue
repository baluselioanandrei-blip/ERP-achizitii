<!--
  Props: variant ('primary' | 'secondary', default 'primary'),
         type ('button' | 'submit', default 'button'),
         loading (Boolean, default false: disabled and shows a spinner),
         disabled (Boolean, default false), block (Boolean, default false: full width),
         to (String, default '': a route; the button is then a link to it,
         styled the same)
  Emits: click (MouseEvent)
  Slots: default (the button text)
-->
<script setup>
defineProps({
  variant: { type: String, default: 'primary' },
  type: { type: String, default: 'button' },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  block: { type: Boolean, default: false },
  to: { type: String, default: '' },
})

const emit = defineEmits(['click'])

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60'
</script>

<template>
  <RouterLink
    v-if="to"
    :to="to"
    :class="[
      base,
      variant === 'primary'
        ? 'border-gray-900 bg-brand text-white hover:bg-brand-dark'
        : 'border-gray-900 bg-white text-gray-900 hover:bg-gray-100',
      block ? 'w-full' : '',
    ]"
    @click="emit('click', $event)"
  >
    <slot />
  </RouterLink>
  <button
    v-else
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading ? 'true' : 'false'"
    :class="[
      base,
      variant === 'primary'
        ? 'border-gray-900 bg-brand text-white hover:bg-brand-dark'
        : 'border-gray-900 bg-white text-gray-900 hover:bg-gray-100',
      block ? 'w-full' : '',
    ]"
    @click="emit('click', $event)"
  >
    <i v-if="loading" class="bi bi-arrow-repeat animate-spin" aria-hidden="true"></i>
    <slot />
  </button>
</template>
