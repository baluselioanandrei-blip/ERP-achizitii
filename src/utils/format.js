// Formatting shared by every page: one date format, one money format.
import { rates } from '../data/exchangeRates.js'

// Amounts are stored in RON; this converts them to the chosen currency.
export function convert(amountRon, currency) {
  return amountRon / rates[currency]
}

export function money(amountRon, currency = 'RON', decimals = 0) {
  const value = convert(amountRon, currency)
  const text = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
  return `${text} ${currency}`
}

export function date(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function monthShort(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { month: 'short' })
}
