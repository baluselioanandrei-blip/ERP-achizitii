<script setup>
// Temporary page so that logging in has somewhere to go; replaced when
// page 05 Dashboard is built from its spec.
import { useRouter } from 'vue-router'
import AppButton from '../components/ui/AppButton.vue'
import { useAuth } from '../composables/useAuth.js'

const router = useRouter()
const { currentUser, logout } = useAuth()

function logOut() {
  logout()
  router.push('/login')
}
</script>

<template>
  <main class="mx-auto max-w-3xl p-6">
    <h1 class="text-3xl font-bold text-gray-900">Dashboard</h1>
    <p class="mt-2 text-gray-600">
      Logged in as {{ currentUser.name }} ({{ currentUser.role }}). The Dashboard is not built yet.
    </p>
    <AppButton class="mt-6" variant="secondary" @click="logOut">Log out</AppButton>
  </main>
</template>
