<script setup>
// Page 01 Login. Spec: docs/specs/login.md. Mockup: frame "01 Login".
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthLayout from '../components/layout/AuthLayout.vue'
import AppInput from '../components/ui/AppInput.vue'
import AppButton from '../components/ui/AppButton.vue'
import AppCheckbox from '../components/ui/AppCheckbox.vue'
import AppAlert from '../components/ui/AppAlert.vue'
import { useAuth } from '../composables/useAuth.js'

const router = useRouter()
const { login } = useAuth()

const form = reactive({ email: '', password: '', remember: false })
const errors = reactive({ email: '', password: '' })
const failure = ref('') // the message under the button, after a failed login
const loading = ref(false)
const emailInput = ref(null)
const passwordInput = ref(null)

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateEmail() {
  const value = form.email.trim()
  errors.email = !value ? 'Email is required' : !EMAIL_PATTERN.test(value) ? 'Enter a valid email' : ''
}

function validatePassword() {
  errors.password = form.password ? '' : 'Password is required'
}

function updateEmail(value) {
  form.email = value
  failure.value = ''
  if (errors.email) validateEmail()
}

function updatePassword(value) {
  form.password = value
  failure.value = ''
  if (errors.password) validatePassword()
}

async function submit() {
  validateEmail()
  validatePassword()
  if (errors.email) return emailInput.value.focus()
  if (errors.password) return passwordInput.value.focus()

  loading.value = true
  const result = await login(form.email, form.password, form.remember)
  loading.value = false

  if (result.ok) {
    router.push('/dashboard')
  } else if (result.reason === 'locked') {
    failure.value = 'This account is locked. Ask your business Admin to unlock it.'
  } else {
    failure.value = 'Invalid email or password'
    form.email = ''
    form.password = ''
    emailInput.value.focus()
  }
}
</script>

<template>
  <AuthLayout title="Welcome back" subtitle="Log in to your business account">
    <form class="space-y-4" novalidate @submit.prevent="submit">
      <AppInput
        ref="emailInput"
        label="Email"
        type="email"
        autocomplete="username"
        :model-value="form.email"
        :error="errors.email"
        @update:model-value="updateEmail"
        @blur="form.email && validateEmail()"
      />
      <AppInput
        ref="passwordInput"
        label="Password"
        type="password"
        autocomplete="current-password"
        revealable
        :model-value="form.password"
        :error="errors.password"
        @update:model-value="updatePassword"
      />
      <div class="flex flex-wrap items-center justify-between gap-2">
        <AppCheckbox v-model="form.remember" label="Remember me" />
        <RouterLink
          to="/forgot-password"
          class="rounded text-sm font-medium text-brand-dark hover:underline focus-visible:outline-2 focus-visible:outline-brand"
        >
          Forgot password?
        </RouterLink>
      </div>
      <AppButton type="submit" block :loading="loading">
        {{ loading ? 'Logging in…' : 'LOG IN' }}
      </AppButton>
      <AppAlert v-if="failure">{{ failure }}</AppAlert>
    </form>

    <template #footer>
      Don't have an account?
      <RouterLink
        to="/register"
        class="rounded font-medium text-brand-dark hover:underline focus-visible:outline-2 focus-visible:outline-brand"
      >
        Create business account
      </RouterLink>
    </template>
  </AuthLayout>
</template>
