# List page rules

For the list pages: Suppliers, Supplier products, Purchase requests,
Purchase orders, Standing orders, Goods receipts, Supplier invoices, Stock,
Stock issues, Equipment & furniture, Locations, Users. Apply what the spec asks for; this file gives the common shape.

## Shape

- Page header: the title, and the "+ Add …" button on the right.
- Above the table: the search box and the filters from the mockup
  (e.g. a status filter on Purchase requests).
- The table: the columns from docs/pages.md, in that order.
- Last column: actions (icon buttons with `aria-label`, e.g. "Edit supplier").

## Behaviour

- Search filters as you type, ignores upper/lower case, and searches the
  columns the spec names (usually name and number / tax ID).
- A status is shown with the StatusBadge component, never as plain text.
- Money: two decimals and the currency, aligned right. Dates: one format
  on every page.
- Clicking the main column (name or number) opens the details page, if
  the page has one.

## States

- Loading: grey skeleton rows instead of the table (mockup frame
  "31 Loading state", used on every list page).
- Empty, nothing exists yet: a short message ("No suppliers yet") and the
  "+ Add …" button.
- Empty, the search matched nothing: "No suppliers found" and the table
  hidden.
- Error: a message and a "Try again" button.

## Small screens

At 375 px the table scrolls left–right inside its own box; the page itself
never scrolls sideways.
