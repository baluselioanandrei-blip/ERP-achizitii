import { daysFromToday } from './dates.js'

// Fake supplier invoices. Amounts in RON.
export const supplierInvoices = [
  { id: 'INV-203', supplier: 'CleanPro SRL', location: 'housekeeping', date: daysFromToday(-14), due: daysFromToday(0), total: 1487, paid: false },
  { id: 'BP-3302', supplier: 'Bauturi Premium SA', location: 'bar', date: daysFromToday(-40), due: daysFromToday(-10), total: 1904, paid: false },
  { id: 'LA-87990', supplier: 'Lactate Ardeal SRL', location: 'kitchen', date: daysFromToday(-45), due: daysFromToday(-15), total: 2416, paid: false },
  { id: 'MV-2026-511', supplier: 'Mobila Vest SRL', location: 'housekeeping', date: daysFromToday(-10), due: daysFromToday(20), total: 8092, paid: false },
  { id: 'LP-7741', supplier: 'Legume Proaspete SRL', location: 'kitchen', date: daysFromToday(-20), due: daysFromToday(-5), total: 1119, paid: true },
]
