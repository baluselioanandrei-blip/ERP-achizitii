<!--
  The menu on the left of every page after login. Below 1024 px it is hidden
  and slides in when open is true.
  Props: sections (Array of { title?, items: [{ label, to, icon }] }, required),
         open (Boolean, default false)
  Emits: close (a link was clicked or the backdrop was clicked)
  Slots: none
-->
<script setup>
import { useRoute } from 'vue-router'

defineProps({
  sections: { type: Array, required: true },
  open: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])
const route = useRoute()

// A link stays highlighted on the pages under it: Suppliers on /suppliers/new.
const isCurrent = (to) => route.path === to || route.path.startsWith(`${to}/`)
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-30 bg-black/40 lg:hidden" aria-hidden="true" @click="emit('close')"></div>
  <nav
    aria-label="Main menu"
    class="fixed inset-y-0 left-0 z-40 w-64 overflow-y-auto border-r border-brand bg-brand-pale px-3 py-4 transition-transform lg:static lg:translate-x-0"
    :class="open ? 'translate-x-0' : '-translate-x-full'"
  >
    <div class="mb-6 flex items-center gap-3 px-2">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand text-lg font-bold text-white">S</span>
      <span class="text-2xl font-semibold text-gray-900">SupplyMe</span>
    </div>
    <div v-for="(section, i) in sections" :key="i" class="mb-4">
      <p v-if="section.title" class="mb-1 px-2 text-xs font-semibold tracking-wide text-brand-dark uppercase">
        {{ section.title }}
      </p>
      <ul>
        <li v-for="item in section.items" :key="item.to">
          <RouterLink
            :to="item.to"
            class="flex items-center gap-3 rounded-lg border border-transparent px-2 py-1.5 text-gray-800 hover:bg-brand-light/50 focus-visible:outline-2 focus-visible:outline-brand"
            :class="{ '!border-brand bg-brand-light font-medium': isCurrent(item.to) }"
            :aria-current="isCurrent(item.to) ? 'page' : undefined"
            @click="emit('close')"
          >
            <i class="bi" :class="item.icon" aria-hidden="true"></i>
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>
