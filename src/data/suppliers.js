// The business's suppliers, until there is a backend (docs/specs/suppliers-list.md).
// They are kept in this browser's localStorage, filled with the sample list
// below the first time; the Supplier form will change them there.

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

const sample = [
  { id: 1, name: 'Lactate Ardeal SRL', taxId: 'RO12345678', category: 'Dairy', phone: '0264 555 101', active: true },
  { id: 2, name: 'Carne Bihor SRL', taxId: 'RO23456789', category: 'Meat & fish', phone: '0259 555 202', active: true },
  { id: 3, name: 'Legume Proaspete SRL', taxId: 'RO34567890', category: 'Fruit & vegetables', phone: '0256 555 303', active: true },
  { id: 4, name: 'CleanPro SRL', taxId: 'RO45678901', category: 'Cleaning', phone: '0257 555 404', active: false },
  { id: 5, name: 'Panifcom Vest SRL', taxId: 'RO56789012', category: 'Bakery & pastry supplies', phone: '021 555 505', active: true },
  { id: 6, name: 'Mobila Vest SRL', taxId: 'RO67890123', category: 'Furniture', phone: '0259 555 606', active: true },
  { id: 7, name: 'Frigo Service SRL', taxId: 'RO78901234', category: 'Kitchen & bar equipment', phone: '0232 555 707', active: false },
  { id: 8, name: 'Bauturi Premium SA', taxId: 'RO89012345', category: 'Drinks', phone: '0268 555 808', active: true },
  { id: 9, name: 'Textile Hotel SRL', taxId: 'RO90123456', category: 'Linen & textiles', phone: '0265 555 909', active: true },
  { id: 10, name: 'Peste Delta SRL', taxId: 'RO11223344', category: 'Meat & fish', phone: '0240 555 110', active: true },
  { id: 11, name: 'Ferma Somes SRL', taxId: 'RO22334455', category: 'Dairy', phone: '0264 555 211', active: true },
  { id: 12, name: 'Livada Mures SRL', taxId: 'RO33445566', category: 'Fruit & vegetables', phone: '0265 555 312', active: true },
  { id: 13, name: 'Patiserie Gourmet SRL', taxId: 'RO44556677', category: 'Bakery & pastry supplies', phone: '0259 555 413', active: true },
  { id: 14, name: 'Cereale Banat SRL', taxId: 'RO55667788', category: 'Dry goods', phone: '0256 555 514', active: true },
  { id: 15, name: 'Condimente Orient SRL', taxId: 'RO66778899', category: 'Dry goods', phone: '021 555 615', active: false },
  { id: 16, name: 'Vinuri Crisana SRL', taxId: 'RO77889900', category: 'Drinks', phone: '0259 555 716', active: true },
  { id: 17, name: 'Cafea Expres SRL', taxId: 'RO88990011', category: 'Drinks', phone: '0264 555 817', active: true },
  { id: 18, name: 'Detergenti Pro SRL', taxId: 'RO99001122', category: 'Cleaning', phone: '0257 555 918', active: true },
  { id: 19, name: 'Lenjerii Somnul SRL', taxId: 'RO10293847', category: 'Linen & textiles', phone: '0231 555 119', active: false },
  { id: 20, name: 'Design Interior SRL', taxId: 'RO56473829', category: 'Furniture', phone: '021 555 220', active: true },
  { id: 21, name: 'HoReCa Utilaje SRL', taxId: 'RO19283746', category: 'Kitchen & bar equipment', phone: '0268 555 321', active: true },
  { id: 22, name: 'Bar Tools SRL', taxId: 'RO91827364', category: 'Kitchen & bar equipment', phone: '0256 555 422', active: true },
  { id: 23, name: 'Mezeluri Traditionale SRL', taxId: 'RO82736455', category: 'Meat & fish', phone: '0259 555 523', active: true },
  { id: 24, name: 'Ape Minerale Carpati SA', taxId: 'RO73645546', category: 'Drinks', phone: '0266 555 624', active: true },
]

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function readStored() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) return JSON.parse(saved)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sample))
  return sample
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
