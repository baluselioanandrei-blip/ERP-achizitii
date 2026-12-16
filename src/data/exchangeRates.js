// Fixed standard exchange rates until there is a backend: how many RON one
// unit of each currency is worth. Approximate, not live.
export const rates = {
  RON: 1,
  EUR: 5.09,
  USD: 4.35,
  GBP: 5.8,
  CHF: 5.45,
  HUF: 0.0132,
  PLN: 1.2,
}

export const currencies = Object.keys(rates)
