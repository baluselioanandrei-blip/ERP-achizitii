import { daysFromToday } from './dates.js'

// Fake stock, per location. expiry is null for products that do not expire.
export const stock = [
  { product: 'Milk 3.5%', location: 'storeroom', quantity: 46, unit: 'l', expiry: daysFromToday(2) },
  { product: 'Chicken breast', location: 'storeroom', quantity: 32, unit: 'kg', expiry: daysFromToday(3) },
  { product: 'Cooking cream 32%', location: 'kitchen', quantity: 6, unit: 'l', expiry: daysFromToday(1) },
  { product: 'Mozzarella', location: 'kitchen', quantity: 5, unit: 'kg', expiry: daysFromToday(2) },
  { product: 'Lemons', location: 'bar', quantity: 4, unit: 'kg', expiry: daysFromToday(3) },
  { product: 'Fresh mint', location: 'bar', quantity: 1, unit: 'kg', expiry: daysFromToday(0) },
  { product: 'Greek yogurt', location: 'storeroom', quantity: 3, unit: 'kg', expiry: daysFromToday(-1) },
  { product: 'Butter 82%', location: 'storeroom', quantity: 11, unit: 'kg', expiry: daysFromToday(35) },
  { product: 'Espresso beans', location: 'bar', quantity: 9, unit: 'kg', expiry: daysFromToday(84) },
  { product: 'Dish soap', location: 'storeroom', quantity: 25, unit: 'l', expiry: null },
]
