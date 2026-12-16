<!--
  The frame of every page after login: sidebar, top bar, and the page itself
  (the child route).
  Props: none
  Emits: none
  Slots: none
-->
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppSidebar from './AppSidebar.vue'
import AppTopbar from './AppTopbar.vue'
import { menu } from '../../router/menu.js'
import { useAuth } from '../../composables/useAuth.js'

const router = useRouter()
const { currentUser, logout } = useAuth()
const menuOpen = ref(false)

function logOut() {
  logout()
  router.push('/login')
}
</script>

<template>
  <div class="flex min-h-screen bg-gray-50">
    <AppSidebar :sections="menu" :open="menuOpen" @close="menuOpen = false" />
    <div class="flex min-w-0 flex-1 flex-col">
      <AppTopbar :user-name="currentUser.name" :role="currentUser.role" @toggle-menu="menuOpen = !menuOpen" @logout="logOut" />
      <main class="flex-1 p-4 sm:p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>
