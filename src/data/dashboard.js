// Stands in for the API call that loads the Dashboard's data.
import { locations } from './locations.js'
import { purchaseRequests } from './purchaseRequests.js'
import { purchaseOrders } from './purchaseOrders.js'
import { supplierInvoices } from './supplierInvoices.js'
import { stock } from './stock.js'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// fail: true makes this call fail, to try the error state (/#/dashboard?fail=1).
export async function fetchDashboardData({ fail = false } = {}) {
  await wait(700)
  if (fail) throw new Error('Could not load the dashboard')
  return { locations, purchaseRequests, purchaseOrders, supplierInvoices, stock }
}
