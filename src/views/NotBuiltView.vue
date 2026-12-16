<script setup>
// Shown for the pages that have a route but are not built yet: inside the
// app frame after login (inApp), or on the green card before it.
import AuthLayout from '../components/layout/AuthLayout.vue'

defineProps({
  title: { type: String, required: true },
  inApp: { type: Boolean, default: false },
})
</script>

<template>
  <div v-if="inApp" class="mx-auto mt-16 max-w-md text-center">
    <h1 class="text-2xl font-bold text-gray-900">{{ title }}</h1>
    <p class="mt-2 text-gray-600">This page is not built yet.</p>
    <RouterLink to="/dashboard" class="mt-4 inline-block font-medium text-brand-dark hover:underline">Back to the Dashboard</RouterLink>
  </div>
  <AuthLayout v-else :title="title" subtitle="This page is not built yet.">
    <p class="text-center">
      <RouterLink to="/login" class="font-medium text-brand-dark hover:underline">Back to login</RouterLink>
    </p>
  </AuthLayout>
</template>
