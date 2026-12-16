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
- To check: the Contacts lines of supplier-form.md were not tried by hand
  on the live site. One line waits for a Purchasing demo account ("Active
  supplier" locked for Purchasing).
- Next: not set; the owner picks the next page from docs/pages.md.

## Open questions

- Backend and database: not chosen. Owner decides.
- Test tools: not chosen (docs/testing.md). Owner decides.
- Roles are decided in broad lines (docs/architecture.md); details per page
  go in each spec.
- VAT: the mockups show 19%; Romania has used 21% (and 11% for food) since
  August 2025. Owner decides what the app uses.

## Rejected proposals

Things the agent proposed and you refused. Writing them here stops the same
proposal from coming back in the next session.

- None yet.
