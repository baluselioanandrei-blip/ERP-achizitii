# Architecture

How the main parts connect. Read this before adding a module or changing how
parts talk to each other. Describe the shape, not every file.

## Parts

- Frontend: a Vue 3 single-page app built with Vite, served by the dev server
  on port 5173 inside the `app` container. index.html holds only
  `<div id="app">`; src/main.js imports the CSS (src/style.css with Tailwind
  and the `@theme` colours, Bootstrap Icons) and mounts src/App.vue there.
  App.vue is still a test page; the pages to build are listed in docs/pages.md.
- Backend and database: not chosen yet (see docs/state.md).

## How they connect

To be decided together with the backend.

## Data

The application is multi-tenant: every record (users, locations, suppliers,
products, documents, stock) belongs to exactly one business, and a user sees
only the data of their own business.

Users join a business in two ways: registering it (the first user becomes its
Admin) or accepting an invitation sent by an Admin, which fixes their role.
Roles: Requester, Approver, Purchasing, Accountant, Admin. What each role may
do is still an open question (docs/state.md).

A business has locations (for a hotel: Storeroom, Kitchen, Bar, Housekeeping,
Maintenance; the Admin adds more). Requests, orders and stock belong to a
location. There is no sales part.

Documents follow these flows:

- Purchasing: purchase request → approval (approve / reject with comment) →
  purchase order to a supplier → goods receipt (NIR: ordered, received and
  damaged quantities, lot and expiry) → supplier invoice (paid / unpaid).
- Standing order: on its order days it creates a purchase order by itself.
  Auto: the order is sent with no approval. Manual: a draft that Purchasing
  checks and sends.
- Stock: goods receipts add to a location's stock; issue notes (bon de consum),
  staff meals and waste & loss take from it. A stock count compares counted
  quantities with that expected stock; what is missing goes to waste & loss.
- Equipment & furniture: an inventory per location, not counted like stock.
  Marking an item broken takes it out, records it in waste & loss and offers
  a purchase request for a replacement.

Where the data is stored is decided with the backend.

## Business rules decided by the owner (2026-12-16)

- Every supplier has one category: Meat & fish, Dairy, Fruit & vegetables,
  Bakery & pastry supplies, Dry goods, Drinks, Cleaning, Linen & textiles,
  Furniture, Kitchen & bar equipment.
- Every product has a unit (kg, l, piece, box, crate) and a pack size; orders
  pick products from the supplier's catalog.
- Each location has a monthly budget. Its approval limit is suggested as 5% of
  the budget; a limit outside 2–10% shows a warning but can be saved. Requests
  under the limit skip approval. Spending over the budget shows a warning on
  the Dashboard and on the order form.
- Staff meals: the Admin sets 0, 1 or 2 meals a day for each employee; the
  Accountant records the meals and the products used; they count as
  consumption, never as missing.
- Currencies: RON, EUR, USD per supplier and invoice; reports convert with
  exchange rates typed by the Admin (automatic rates need a backend).
- Lot and expiry are recorded for food only.

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
