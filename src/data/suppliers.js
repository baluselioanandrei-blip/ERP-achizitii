// The business's suppliers, until there is a backend (docs/specs/suppliers-list.md,
// docs/specs/supplier-form.md). They are kept in this browser's localStorage,
// filled with the sample list below the first time; the Supplier form changes
// them there.
import { HOME_COUNTRY } from './places.js'

const STORAGE_KEY = 'supplyme.suppliers'

// The supplier categories decided by the owner (docs/architecture.md).
export const supplierCategories = [
  'Meat & fish',
  'Dairy',
  'Fruit & vegetables',
  'Bakery & pastry supplies',
  'Dry goods',
  'Drinks',
  'Cleaning',
  'Linen & textiles',
  'Furniture',
  'Kitchen & bar equipment',
]

export const supplierCurrencies = ['RON', 'EUR', 'USD']

export const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// "Order by 14:00, the day before": how many days before the delivery.
export const orderByDays = [
  { value: 0, label: 'the same day' },
  { value: 1, label: 'the day before' },
  { value: 2, label: '2 days before' },
]

export const contactRoles = ['Sales', 'Accounting', 'Delivery', 'Other']

let lastContactId = 0
// A contact's id only tells the rows apart (the :key of the list); it is
// unique in this browser.
const newContactId = () => `c${Date.now().toString(36)}-${++lastContactId}`

// One person to talk to at a supplier, as a new row starts.
export function emptyContact() {
  return { id: newContactId(), name: '', role: 'Sales', phone: '', email: '' }
}

// Every field of a supplier, as a new one starts.
// contacts: [{ id, name, role, phone, email }], at least one when saved.
export function emptySupplier() {
  return {
    id: null,
    name: '',
    taxId: '',
    address: '',
    country: HOME_COUNTRY,
    city: '',
    county: '', // the county in Romania, the region elsewhere
    phone: '',
    email: '',
    contacts: [],
    category: '',
    deliveryDays: [],
    orderByTime: '',
    orderByDaysBefore: 1,
    currency: 'RON',
    active: true,
  }
}

// City and county of the sample suppliers, from their phone's area code.
const places = {
  '0264': ['Cluj-Napoca', 'Cluj'],
  '0259': ['Oradea', 'Bihor'],
  '0256': ['Timișoara', 'Timiș'],
  '0257': ['Arad', 'Arad'],
  '021': ['București', 'București'],
  '0232': ['Iași', 'Iași'],
  '0268': ['Brașov', 'Brașov'],
  '0265': ['Târgu Mureș', 'Mureș'],
  '0240': ['Tulcea', 'Tulcea'],
  '0231': ['Botoșani', 'Botoșani'],
  '0266': ['Miercurea Ciuc', 'Harghita'],
}

const rows = [
  [1, 'Lactate Ardeal SRL', 'RO12345678', 'Dairy', '0264 555 101', true, ['Mon', 'Thu']],
  [2, 'Carne Bihor SRL', 'RO23456789', 'Meat & fish', '0259 555 202', true, ['Tue', 'Fri']],
  [3, 'Legume Proaspete SRL', 'RO34567890', 'Fruit & vegetables', '0256 555 303', true, ['Mon', 'Wed', 'Fri']],
  [4, 'CleanPro SRL', 'RO45678901', 'Cleaning', '0257 555 404', false, []],
  [5, 'Panifcom Vest SRL', 'RO56789012', 'Bakery & pastry supplies', '021 555 505', true, ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']],
  [6, 'Mobila Vest SRL', 'RO67890123', 'Furniture', '0259 555 606', true, []],
  [7, 'Frigo Service SRL', 'RO78901234', 'Kitchen & bar equipment', '0232 555 707', false, []],
  [8, 'Bauturi Premium SA', 'RO89012345', 'Drinks', '0268 555 808', true, ['Wed']],
  [9, 'Textile Hotel SRL', 'RO90123456', 'Linen & textiles', '0265 555 909', true, ['Mon']],
  [10, 'Peste Delta SRL', 'RO11223344', 'Meat & fish', '0240 555 110', true, ['Thu']],
  [11, 'Ferma Somes SRL', 'RO22334455', 'Dairy', '0264 555 211', true, ['Tue', 'Fri']],
  [12, 'Livada Mures SRL', 'RO33445566', 'Fruit & vegetables', '0265 555 312', true, ['Tue', 'Sat']],
  [13, 'Patiserie Gourmet SRL', 'RO44556677', 'Bakery & pastry supplies', '0259 555 413', true, ['Wed', 'Sat']],
  [14, 'Cereale Banat SRL', 'RO55667788', 'Dry goods', '0256 555 514', true, ['Mon']],
  [15, 'Condimente Orient SRL', 'RO66778899', 'Dry goods', '021 555 615', false, []],
  [16, 'Vinuri Crisana SRL', 'RO77889900', 'Drinks', '0259 555 716', true, ['Thu']],
  [17, 'Cafea Expres SRL', 'RO88990011', 'Drinks', '0264 555 817', true, ['Mon']],
  [18, 'Detergenti Pro SRL', 'RO99001122', 'Cleaning', '0257 555 918', true, ['Wed']],
  [19, 'Lenjerii Somnul SRL', 'RO10293847', 'Linen & textiles', '0231 555 119', false, []],
  [20, 'Design Interior SRL', 'RO56473829', 'Furniture', '021 555 220', true, []],
  [21, 'HoReCa Utilaje SRL', 'RO19283746', 'Kitchen & bar equipment', '0268 555 321', true, []],
  [22, 'Bar Tools SRL', 'RO91827364', 'Kitchen & bar equipment', '0256 555 422', true, []],
  [23, 'Mezeluri Traditionale SRL', 'RO82736455', 'Meat & fish', '0259 555 523', true, ['Mon', 'Thu']],
  [24, 'Ape Minerale Carpati SA', 'RO73645546', 'Drinks', '0266 555 624', true, ['Tue']],
]

const sample = rows.map(([id, name, taxId, category, phone, active, deliveryDays]) => {
  const [city, county] = places[phone.split(' ')[0]]
  return {
    ...emptySupplier(),
    id,
    name,
    taxId,
    category,
    phone,
    active,
    city,
    county,
    deliveryDays,
    orderByTime: deliveryDays.length ? '14:00' : '',
  }
})
// One sales contact for each sample supplier, on the supplier's phone.
const people = ['Ioana Pop', 'Andrei Muresan', 'Elena Stan', 'Radu Ilie', 'Maria Toma', 'Paul Dinu', 'Ana Marin', 'Victor Lazar']
sample.forEach((s, i) => {
  s.contacts = [{ id: `c-sample-${s.id}-1`, name: people[i % people.length], role: 'Sales', phone: s.phone, email: '' }]
})
// The supplier drawn in the mockup, with every field filled in.
Object.assign(sample[0], {
  address: 'Str. Fabricii 12',
  email: 'office@lactate-ardeal.ro',
  contacts: [
    { id: 'c-sample-1-1', name: 'Ioana Pop', role: 'Sales', phone: '0264 555 101', email: 'ioana@lactate-ardeal.ro' },
    { id: 'c-sample-1-2', name: 'Mihai Rus', role: 'Delivery', phone: '0744 555 202', email: '' },
  ],
})

const sampleById = Object.fromEntries(sample.map((s) => [s.id, s]))

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// A supplier saved by an older version of the app lacks the newer fields:
// they come from the sample (same id), or are empty. Its old single
// "contactPerson" becomes its first contact.
function complete(stored) {
  const { contactPerson, ...s } = stored
  const supplier = { ...emptySupplier(), ...(sampleById[s.id] ?? {}), ...s }
  if (!stored.contacts && contactPerson && !sampleById[s.id]) {
    supplier.contacts = [{ ...emptyContact(), name: contactPerson, role: 'Other', phone: s.phone ?? '', email: s.email ?? '' }]
  }
  return supplier
}

function readStored() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) return JSON.parse(saved).map(complete)
  writeStored(sample)
  return sample.map((s) => ({ ...s }))
}

function writeStored(suppliers) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(suppliers))
}

// Stands in for the API call that lists the suppliers.
// fail: true makes the call fail (/#/suppliers?fail=1);
// empty: true answers with no suppliers (/#/suppliers?empty=1).
export async function fetchSuppliers({ fail = false, empty = false } = {}) {
  await wait(700)
  if (fail) throw new Error('Could not load the suppliers')
  if (empty) return []
  return readStored()
}

// Saves a new supplier (id null: it gets the next id) or replaces an existing one.
export async function saveSupplier(supplier) {
  await wait(500)
  const suppliers = readStored()
  if (supplier.id == null) {
    const saved = { ...supplier, id: Math.max(0, ...suppliers.map((s) => s.id)) + 1 }
    writeStored([...suppliers, saved])
    return saved
  }
  writeStored(suppliers.map((s) => (s.id === supplier.id ? supplier : s)))
  return supplier
}
