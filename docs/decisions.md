# Decisions

Why things are the way they are. Read this before reopening a decision.
Newest first. One entry per decision; do not rewrite old entries, add a new
one that replaces them.

## Entry format

```
## YYYY-MM-DD: short title
Decision: what was decided, in one sentence.
Why: the reason, and what it costs.
Rejected: the alternatives considered and why they lost.
```

## Entries

## 2026-12-16: SupplyMe without a subtitle

Decision: the subtitle "purchasing for hotels and restaurants" is removed
from the sidebar logo, the mockups and AGENTS.md; the logo says only
SupplyMe. Replaces the subtitle part of the entry below.
Why: the owner's choice.
Rejected: none recorded.

## 2026-12-16: the app is called SupplyMe

Decision: the app is named SupplyMe, subtitle "purchasing for hotels and
restaurants", in the sidebar logo, the browser tab title, the mockups
(renamed docs/mockups/SupplyMe mockups.excalidraw) and the docs.
Why: the owner's choice. Cost: the login keys in the browser storage were
renamed (supplyme.\*), so anyone logged in must log in again.
The GitHub repository and the Pages address keep the name ERP-achizitii.
Rejected: none recorded.

## 2026-12-16: "business" instead of "company"

Decision: the app, the mockups and the docs say "business" where they said
"company" (Register business, Create business account, Business name).
Why: the owner's choice; it fits restaurants, bakeries and hotels better.
Older entries below keep the word "company".
Rejected: none recorded.

## 2026-12-16: purchasing only, for HoReCa

Decision: Sales (customers, sales orders, customer invoices) is dropped; the
app does purchasing and inventory for HoReCa businesses, starting with a hotel
with a kitchen and a bar, food and non-food (furniture, equipment).
Why: the owner's choice: a clearer niche with needs generic ERPs miss
(standing orders, lot and expiry, stock counts against theft, staff meals).
Cost: 7 pages removed and 11 added; the mockups were redrawn (35 pages).
Rejected: keeping Sales for a general small-company ERP; several locations of
different types from the start (later: the hotel comes first).

## 2026-12-11: hosting on GitHub Pages

Decision: the application is hosted on GitHub Pages.
Why: the owner's choice; the reason was not recorded. Cost: GitHub Pages
serves only static files, so it hosts the built Vue frontend and the backend
(still open, docs/state.md) must run somewhere else.
Rejected: none recorded.

## 2026-12-11: docs/ in English, page list translated

Decision: everything in docs/ is in English; docs/pagini.md was translated
and renamed docs/pages.md.
Why: one language for code, docs and UI; costs a translation of the page list.
Rejected: keeping pagini.md in Romanian as an exception; writing docs/ in Romanian.

## 2026-12-11: commit directly to main

Decision: work is committed directly to main, without branches or pull requests.
Why: a one-person project; costs having no review step before main.
Rejected: one branch per task (feature/<name>) with pull requests.

## 2026-12-09: wireframes before code

Decision: all 31 pages are drawn as linked Excalidraw wireframes before any code.
Why: the whole application can be clicked through before building it.
Rejected: none recorded.

## 2026-12-09: SaaS with company accounts and roles, English UI

Decision: a company registers, its Admin invites users with one of five
roles (Requester, Approver, Purchasing, Accountant, Admin); the UI is in English.
Why: the product goal; costs multi-tenant data separation in every feature.
Rejected: none recorded.

## 2026-12-17: deactivate a supplier instead of deleting it

Decision: a supplier cannot be deleted; the Admin marks it inactive in the
Supplier form, and it stays in the Suppliers list with the Inactive status.
A supplier's contacts can be removed one by one.
Why: a supplier has purchase orders, goods receipts and invoices; deleting
it would break that history. An inactive supplier keeps its history and
can be made active again. Cost: the list keeps suppliers that are no longer
used (the Status filter hides them).
Rejected: a delete button with a confirmation (it loses the history);
deleting only suppliers with no orders (two rules to explain, and the app
has no orders yet to check against).
