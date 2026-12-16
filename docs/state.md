# State

The agent reads this file first, in every session. Keep it short and current:
it replaces "what were we doing?" at the start of each conversation.

Update it at the end of a work session. Delete what is finished.

## In progress

- 2026-12-16: Sales dropped, the app is purchasing for HoReCa (a hotel first).
  Mockups redrawn: 35 pages (docs/pages.md); rules in docs/architecture.md.
- Specs: docs/specs/login.md is a draft, waiting for the owner's review.
- Vite, Tailwind, Bootstrap Icons and Vue 3 are set up; src/App.vue is only
  a test page.
- Skills in .agents/skills/: deploy-pages, new-component, build-page,
  write-spec, session-end. Folder layout in docs/conventions.md.
- Next, due 2026-12-17: Login, Dashboard, Suppliers – list, Supplier – form,
  built in Vue, each with its route and its spec in docs/specs/; at least
  5 components with props and emits; publishing on GitHub Pages.
- Login built (2026-12-16): /#/login, all spec lines checked. Components:
  AppInput, AppButton, AppCheckbox, AppAlert, AuthLayout. /#/dashboard is a
  temporary page with Log out; /#/forgot-password and /#/register say
  "not built yet".

## Open questions

- Backend and database: not chosen. Owner decides.
- Test tools: not chosen (docs/testing.md). Owner decides.
- Which role may see and do what, especially Inventory, Locations and
  Reports. Owner decides; write it in a spec.
- VAT: the mockups show 19%; Romania has used 21% (and 11% for food) since
  August 2025. Owner decides what the app uses.

## Rejected proposals

Things the agent proposed and you refused. Writing them here stops the same
proposal from coming back in the next session.

- None yet.
