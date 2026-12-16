// A short confirmation carried to the next page, e.g. "Supplier saved" shown
// on the Suppliers list after the form saves. It is read once.
import { ref } from 'vue'

const message = ref('')

export function useFlash() {
  function flash(text) {
    message.value = text
  }

  // Returns the waiting message and clears it.
  function take() {
    const text = message.value
    message.value = ''
    return text
  }

  return { flash, take }
}
