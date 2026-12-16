// Fake data dates are set relative to today, so the app always looks current.
const DAY = 24 * 60 * 60 * 1000

export function today() {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  return d
}

export function daysFromToday(n) {
  return new Date(today().getTime() + n * DAY).toISOString().slice(0, 10)
}

// A day in the month `monthsAgo` months back; days in the current month never
// go past today.
export function dayInMonth(monthsAgo, day) {
  const t = today()
  const d = new Date(t.getFullYear(), t.getMonth() - monthsAgo, 1, 12)
  const last = monthsAgo === 0 ? t.getDate() : new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()
  d.setDate(Math.min(day, last))
  return d.toISOString().slice(0, 10)
}
