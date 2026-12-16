<!--
  The frame of the pages without sidebar (Login, Register business, Forgot
  password, Accept invitation): a card on the green background.
  Props: title (String, required), subtitle (String, default '')
  Emits: none
  Slots: default (the card content), footer (below the content, inside the card)
-->
<script setup>
import background from '../../assets/login-bg.svg'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})

// Double quotes: the inlined SVG data URL contains spaces and single quotes.
const backgroundStyle = { backgroundImage: `url("${background}")` }
</script>

<template>
  <main
    class="flex min-h-screen items-center justify-center bg-brand-dark bg-cover bg-center px-4 py-10"
    :style="backgroundStyle"
  >
    <section class="w-full max-w-md rounded-2xl border border-brand bg-brand-light px-6 py-8 shadow-xl sm:px-10">
      <header class="mb-6 text-center">
        <h1 class="text-3xl font-bold text-gray-900">{{ title }}</h1>
        <p v-if="subtitle" class="mt-2 text-gray-600">{{ subtitle }}</p>
      </header>
      <slot />
      <footer v-if="$slots.footer" class="mt-6 text-center text-sm text-gray-600">
        <slot name="footer" />
      </footer>
    </section>
  </main>
</template>
