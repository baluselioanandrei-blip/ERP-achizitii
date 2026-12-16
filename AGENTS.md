# SupplyMe

Purchasing for hotels and restaurants: a web purchasing app for HoReCa
(hotels, restaurants, bakeries, pastry shops), first for a hotel with a
kitchen and a bar: suppliers and their products,
purchase requests with approval, purchase and standing orders, goods receipts,
supplier invoices, inventory (stock, issue notes, staff meals, stock counts,
waste & loss, equipment). No sales. SaaS: a business registers, its
Admin invites users with a role (Requester, Approver, Purchasing, Accountant,
Admin). The UI is in English. Front end only so far (Vue 3, Vite, Tailwind);
no backend yet.

## Non-standard
- Everything runs in Docker: one `app` service in compose.yaml (Node 24).
  Run node and yarn through `docker compose exec app ...`, not on the host.
- Yarn 4 with node_modules (`nodeLinker: node-modules`), not npm, not PnP.
- Vue 3 with the Composition API only: `<script setup>`, `ref()`, JavaScript
  (no TypeScript), Tailwind classes. Never the Options API
  (`export default { data() }`): vite.config.js turns it off (`optionsAPI: false`).
- The dev server must listen on 0.0.0.0, port 5173, to be reachable from the host.
- Work is committed directly to main; there are no pull requests.

## Structure
src/ Vue app · docs/ project memory, specs and mockups · .docker/ dev image · bin/ checks

## Where to look
- docs/state.md: first, in every session
- docs/hard-rules.md: before you change any file
- docs/dev-environment.md: how to start the project
- docs/testing.md: before you say something works
- docs/architecture.md: before you add a module or change how parts connect
- docs/conventions.md: before you write code or commit
- docs/workflow.md: before you commit or release
- docs/decisions.md: before you reopen a decision
- docs/pages.md: the list of pages and what each contains, before you build a page
- docs/mockups/: Excalidraw wireframes of every page
- docs/specs/: the spec, before you build anything
- docs/ai-log.md: the human's own AI log; read it, never edit it
- .agents/skills/: procedures, one folder each; read the description at the top of each SKILL.md and follow the one that matches the task
