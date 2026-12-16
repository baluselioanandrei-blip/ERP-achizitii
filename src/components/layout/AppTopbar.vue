<!--
  The bar at the top of every page after login: the menu button (small
  screens), the bell, and the user menu.
  Props: userName (String, required), role (String, required)
  Emits: toggle-menu, logout
  Slots: none
-->
<script setup>
import { ref } from 'vue'

defineProps({
  userName: { type: String, required: true },
  role: { type: String, required: true },
})

const emit = defineEmits(['toggle-menu', 'logout'])
const open = ref(false)

function onFocusOut(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) open.value = false
}
</script>

<template>
  <header class="flex h-16 items-center gap-3 border-b border-brand bg-white px-4">
    <button
      type="button"
      class="rounded-lg p-2 text-2xl text-gray-800 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-brand lg:hidden"
      aria-label="Open the menu"
      @click="emit('toggle-menu')"
    >
      <i class="bi bi-list" aria-hidden="true"></i>
    </button>
    <div class="ml-auto flex items-center gap-2">
      <span class="p-2 text-xl text-amber-500" title="Notifications (not built yet)">
        <i class="bi bi-bell-fill" aria-hidden="true"></i>
        <span class="sr-only">Notifications (not built yet)</span>
      </span>
      <div class="relative" @focusout="onFocusOut" @keydown.esc="open = false">
        <button
          type="button"
          class="flex items-center gap-2 rounded-lg px-2 py-1.5 text-gray-900 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-brand"
          :aria-expanded="open ? 'true' : 'false'"
          aria-haspopup="menu"
          @click="open = !open"
        >
          {{ userName }} ({{ role }})
          <i class="bi bi-caret-down-fill text-xs" aria-hidden="true"></i>
        </button>
        <div v-show="open" role="menu" class="absolute right-0 z-20 mt-1 w-44 rounded-lg border border-gray-300 bg-white py-1 shadow-lg">
          <RouterLink to="/profile" role="menuitem" class="block px-4 py-2 text-gray-800 hover:bg-gray-50 focus-visible:bg-gray-50 focus-visible:outline-none" @click="open = false">
            My profile
          </RouterLink>
          <button type="button" role="menuitem" class="block w-full px-4 py-2 text-left text-gray-800 hover:bg-gray-50 focus-visible:bg-gray-50 focus-visible:outline-none" @click="emit('logout')">
            Log out
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
