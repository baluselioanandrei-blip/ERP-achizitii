<script setup>
// Shown for the pages that have a route but are not built yet.
import AuthLayout from '../components/layout/AuthLayout.vue'

defineProps({
  title: { type: String, required: true },
})
</script>

<template>
  <AuthLayout :title="title" subtitle="This page is not built yet.">
    <p class="text-center">
      <RouterLink to="/login" class="font-medium text-brand-dark hover:underline">Back to login</RouterLink>
    </p>
  </AuthLayout>
</template>
