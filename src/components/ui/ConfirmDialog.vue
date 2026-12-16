<!--
  A question in a window over the page, with two buttons: "Discard your
  changes?" (Discard / Keep editing). Esc or a click outside answers cancel.
  The cancel button has the focus first, so Enter never confirms by mistake.
  Props: open (Boolean, required), title (String, required),
         message (String, default ''), confirmLabel (String, default 'OK'),
         cancelLabel (String, default 'Cancel')
  Emits: confirm, cancel
  Slots: none
-->
<script setup>
import { nextTick, ref, useId, watch } from 'vue'
import AppButton from './AppButton.vue'

const props = defineProps({
  open: { type: Boolean, required: true },
  title: { type: String, required: true },
  message: { type: String, default: '' },
  confirmLabel: { type: String, default: 'OK' },
  cancelLabel: { type: String, default: 'Cancel' },
})

const emit = defineEmits(['confirm', 'cancel'])
const dialog = ref(null)
const id = useId()

watch(
  () => props.open,
  async (open) => {
    await nextTick()
    if (open && !dialog.value.open) {
      dialog.value.showModal()
      dialog.value.querySelector('[data-cancel]').focus()
    } else if (!open && dialog.value.open) {
      dialog.value.close()
    }
  },
)

function onCancel(event) {
  event.preventDefault() // Esc: let the parent close it through open
  emit('cancel')
}

function onClick(event) {
  if (event.target === dialog.value) emit('cancel') // the backdrop
}
</script>

<template>
  <dialog
    ref="dialog"
    :aria-labelledby="`${id}-title`"
    class="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-gray-300 p-0 shadow-xl backdrop:bg-black/40"
    @cancel="onCancel"
    @click="onClick"
  >
    <div class="p-6">
      <h2 :id="`${id}-title`" class="text-lg font-semibold text-gray-900">{{ title }}</h2>
      <p v-if="message" class="mt-2 text-gray-600">{{ message }}</p>
      <div class="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <AppButton variant="secondary" data-cancel @click="emit('cancel')">{{ cancelLabel }}</AppButton>
        <AppButton @click="emit('confirm')">{{ confirmLabel }}</AppButton>
      </div>
    </div>
  </dialog>
</template>
