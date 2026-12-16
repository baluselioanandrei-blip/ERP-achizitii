<!--
  Props: label (String, required), modelValue (String, default ''),
         type ('text' | 'email' | 'password' | 'search', default 'text'),
         error (String, default ''), required (Boolean, default false),
         autocomplete (String, default 'off'), revealable (Boolean, default false:
         shows an eye button that shows or hides a password),
         showLabel (String, default 'Show password'), hideLabel (String, default 'Hide password'),
         placeholder (String, default ''), icon (String, default '': a Bootstrap
         icon shown on the left, e.g. 'bi-search'), labelHidden (Boolean,
         default false: the label is read by screen readers only)
  Emits: update:modelValue (String), blur
  Slots: none
  Exposes: focus()
-->
<script setup>
import { computed, ref, useId } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  modelValue: { type: String, default: '' },
  type: { type: String, default: 'text' },
  error: { type: String, default: '' },
  required: { type: Boolean, default: false },
  autocomplete: { type: String, default: 'off' },
  revealable: { type: Boolean, default: false },
  showLabel: { type: String, default: 'Show password' },
  hideLabel: { type: String, default: 'Hide password' },
  placeholder: { type: String, default: '' },
  icon: { type: String, default: '' },
  labelHidden: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue', 'blur'])

const id = useId()
const input = ref(null)
const revealed = ref(false)
const inputType = computed(() => (props.revealable && revealed.value ? 'text' : props.type))

defineExpose({ focus: () => input.value.focus() })
</script>

<template>
  <div>
    <label :for="id" class="mb-1 block text-sm font-medium text-gray-800" :class="{ 'sr-only': labelHidden }">
      {{ label }}<span v-if="required" aria-hidden="true"> *</span>
    </label>
    <div class="relative">
      <i
        v-if="icon"
        class="bi pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-500"
        :class="icon"
        aria-hidden="true"
      ></i>
      <input
        :id="id"
        ref="input"
        :type="inputType"
        :value="modelValue"
        :required="required"
        :autocomplete="autocomplete"
        :placeholder="placeholder || undefined"
        :aria-invalid="error ? 'true' : 'false'"
        :aria-describedby="error ? `${id}-error` : undefined"
        class="block w-full rounded-lg border bg-white px-3 py-2.5 text-gray-900 outline-none focus:ring-2"
        :class="[
          error ? 'border-red-600 focus:ring-red-200' : 'border-gray-800 focus:ring-brand-light',
          revealable ? 'pr-11' : '',
          icon ? 'pl-10' : '',
        ]"
        @input="emit('update:modelValue', $event.target.value)"
        @blur="emit('blur')"
      />
      <button
        v-if="revealable"
        type="button"
        class="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-gray-600 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-brand"
        :aria-label="revealed ? hideLabel : showLabel"
        :aria-pressed="revealed ? 'true' : 'false'"
        @click="revealed = !revealed"
      >
        <i class="bi text-lg" :class="revealed ? 'bi-eye-slash' : 'bi-eye'" aria-hidden="true"></i>
      </button>
    </div>
    <p v-if="error" :id="`${id}-error`" class="mt-1 text-sm text-red-600">{{ error }}</p>
  </div>
</template>
