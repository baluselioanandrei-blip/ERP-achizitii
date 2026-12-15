<script setup>
import { ref } from 'vue'

const message = ref('')

function showMessage() {
  message.value = 'Button clicked!'
}
</script>

<template>
  <h1 class="text-3xl font-bold text-brand">It works!!</h1>
  <button
    type="button"
    class="mt-4 rounded bg-brand px-4 py-2 text-white"
    @click="showMessage"
  >
    Show message
  </button>
  <p v-if="message" class="mt-2">{{ message }}</p>
  <i class="bi bi-cart-fill text-2xl text-brand"></i>
</template>
