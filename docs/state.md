# State

The agent reads this file first, in every session. Keep it short and current:
it replaces "what were we doing?" at the start of each conversation.

Update it at the end of a work session. Delete what is finished.

## In progress

- 2026-12-16: Sales dropped, the app is purchasing for HoReCa (a hotel first).
  Mockups redrawn: 35 pages (docs/pages.md); rules in docs/architecture.md.
- Skills in .agents/skills/: deploy-pages, new-component, build-page,
  write-spec, session-end, commit. Folder layout in docs/conventions.md.
- Built, each with its route and draft spec in docs/specs/: Login
  (/#/login), Dashboard (/#/dashboard), Suppliers – list (/#/suppliers),
  Supplier – form (/#/suppliers/new, /#/suppliers/<id>/edit). Fake data in
  src/data/; every other sidebar page says "not built yet". 23 components
  in src/components/.
- Supplier – form now has a Contacts list (SupplierContactRow) in place of
  one contact person.
- Live on GitHub Pages since 2026-12-17:
  https://baluselioanandrei-blip.github.io/ERP-achizitii/ (deploy-pages).
- Checked on the live site on 2026-12-17 (headless Chrome, 1280 and 375
  px): every Behavior line of suppliers-list.md and supplier-form.md,
  Contacts included, except the one that needs a Purchasing account.
- Next: not set; the owner picks the next page from docs/pages.md.

## Open questions

- Backend and database: not chosen. Owner decides.
- Test tools: not chosen (docs/testing.md). Owner decides.
- Roles are decided in broad lines (docs/architecture.md); details per page
  go in each spec.
- VAT: the mockups show 19%; Romania has used 21% (and 11% for food) since
  August 2025. Owner decides what the app uses.
- A Purchasing demo account (e.g. purchasing@example.com): needed to try
  "Active supplier" locked for Purchasing; it widens the exception in hard
  rule 4, so the owner decides.
- Deactivating a supplier: for now only the Admin unticks Active. "Purchasing
  asks, the Admin approves" is for later; the owner will come back to it.

## Rejected proposals

Things the agent proposed and you refused. Writing them here stops the same
proposal from coming back in the next session.

- None yet.
