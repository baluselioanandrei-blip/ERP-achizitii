import { dayInMonth, daysFromToday } from './dates.js'
import { locations } from './locations.js'

// Fake purchase orders for the last 6 months. Amounts in RON.
// Each month, each location spends a share of its budget (spentShare);
// this month the Kitchen is at 92% and Housekeeping over its budget.
const spentShare = {
  // months ago:  5     4     3     2     1     0
  kitchen: [0.78, 0.85, 0.81, 0.95, 0.88, 0.92],
  bar: [0.7, 0.66, 0.74, 0.8, 0.9, 0.61],
  housekeeping: [0.82, 0.75, 0.9, 0.86, 0.93, 1.07],
  maintenance: [0.4, 0.55, 0.35, 0.6, 0.45, 0.32],
}
const suppliers = {
  kitchen: 'Carne Bihor SRL',
  bar: 'Bauturi Premium SA',
  housekeeping: 'Textile Hotel SRL',
  maintenance: 'Mobila Vest SRL',
}

let next = 1
const orders = []
for (const loc of locations.filter((l) => l.budget > 0)) {
  spentShare[loc.id].forEach((share, i) => {
    const monthsAgo = 5 - i
    const total = Math.round(loc.budget * share)
    // two orders a month: 60% early in the month, 40% later
    for (const [day, part] of [[3, 0.6], [14, 0.4]]) {
      orders.push({
        id: '',
        supplier: suppliers[loc.id],
        location: loc.id,
        date: dayInMonth(monthsAgo, day),
        expected: dayInMonth(monthsAgo, day + 5),
        total: Math.round(total * part),
        status: 'Received',
      })
    }
  })
}
// This month's later orders are still open; two deliveries are due today.
const t = daysFromToday(0)
orders
  .filter((o) => o.date === dayInMonth(0, 14))
  .forEach((o, i) => {
    o.status = i % 2 ? 'Partial' : 'Sent'
    o.expected = i < 2 ? t : daysFromToday(3 + i)
  })
// Open orders placed in the last two weeks (small, under the shares above).
const extra = [
  ['kitchen', -1, 840], ['kitchen', -3, 1130], ['bar', -2, 620], ['bar', -5, 980],
  ['housekeeping', -4, 450], ['maintenance', -6, 390], ['kitchen', -9, 760], ['bar', -12, 540],
]
for (const [location, ago, total] of extra) {
  orders.push({ id: '', supplier: suppliers[location], location, date: daysFromToday(ago), expected: daysFromToday(ago + 6), total, status: ago > -7 ? 'Sent' : 'Partial' })
}
// One cancelled order this month: never counted as spend.
orders.push({ id: '', supplier: 'Bauturi Premium SA', location: 'bar', date: daysFromToday(-2), expected: daysFromToday(4), total: 1600, status: 'Cancelled' })

orders.sort((a, b) => a.date.localeCompare(b.date)).forEach((o) => { o.id = 'PO-' + String(next++).padStart(3, '0') })

export const purchaseOrders = orders
