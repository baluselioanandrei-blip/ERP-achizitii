// Checks shared by the forms. Each returns true when the value is valid;
// the forms write their own messages (docs/specs/supplier-form.md).
import { HOME_COUNTRY } from '../data/places.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const isEmail = (value) => EMAIL_PATTERN.test(value.trim())

// Digits, spaces and +, with at least 10 digits.
export const isPhone = (value) => /^[\d +]+$/.test(value.trim()) && value.replace(/\D/g, '').length >= 10

// Tax IDs are kept without spaces and in upper case: "ro 123 456 78" -> "RO12345678".
export const normalizeTaxId = (value) => value.replace(/\s+/g, '').toUpperCase()

// Romania: a CUI, 2–10 digits, with or without RO. Elsewhere: 2–20 letters and digits.
export function isTaxId(value, country) {
  const taxId = normalizeTaxId(value)
  return country === HOME_COUNTRY ? /^(RO)?\d{2,10}$/.test(taxId) : /^[A-Z0-9]{2,20}$/.test(taxId)
}

// What makes two tax IDs the same: in Romania "RO12345678" and "12345678" are one.
export function taxIdKey(value, country) {
  const taxId = normalizeTaxId(value)
  return `${country}|${country === HOME_COUNTRY ? taxId.replace(/^RO/, '') : taxId}`
}
