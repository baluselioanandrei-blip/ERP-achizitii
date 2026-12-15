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

The application is multi-tenant: every record (users, suppliers, customers,
documents) belongs to exactly one company, and a user sees only the data of
their own company.

Users join a company in two ways: registering it (the first user becomes its
Admin) or accepting an invitation sent by an Admin, which fixes their role.
Roles: Requester, Approver, Purchasing, Accountant, Admin. What each role may
do is still an open question (docs/state.md).

Documents follow two flows:

- Purchasing: purchase request → approval (approve / reject with comment) →
  purchase order to a supplier → goods receipt (NIR, ordered vs. received
  quantities) → supplier invoice (paid / unpaid).
- Sales: sales order for a customer → customer invoice (paid / unpaid).

Where the data is stored is decided with the backend.

## What does not belong here

How to start the project (docs/dev-environment.md) and why a choice was made
(docs/decisions.md).
