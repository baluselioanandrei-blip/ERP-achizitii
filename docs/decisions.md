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
