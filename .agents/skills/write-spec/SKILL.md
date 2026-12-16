---
name: write-spec
description: Writes the spec of one page of the app in docs/specs/, from docs/specs/TEMPLATE.md, by asking the owner questions first. Use before building a page that has no spec, or when the owner asks for a spec.
---

# Write a spec

**Ask first, write after. The owner decides the rules; you only write them
down.** A spec is the owner's decision: never invent a business rule.

Copy this checklist into your reply and tick it as you go:

- [ ] 1. Read: the page's row in docs/pages.md, its frame in
         docs/mockups/SupplyMe mockups.excalidraw (texts inside the frame),
         docs/specs/TEMPLATE.md, and the document flows in
         docs/architecture.md. Is there already a spec for it? → update
         that one instead.
- [ ] 2. List what the mockup shows: fields, columns, buttons, links.
- [ ] 3. Ask the owner 5–10 short questions, in one message, numbered,
         each with your suggested answer so "yes" is enough. Pick from:
         - Required fields, and the format of each: tax ID (CUI), email,
           phone, IBAN, dates.
         - Duplicates: may two suppliers have the same tax ID?
         - Money: VAT included or not, which currency, how totals add up.
         - Statuses the page shows, and which status changes it allows
           (the flow: request → approval → order → NIR → invoice).
         - Search and filters: on which columns.
         - Empty list, Cancel, delete or only mark Inactive.
         - Which role uses the page. Roles are an open question in
           docs/state.md: if the owner does not know, write it under
           Out of scope, do not decide it.
- [ ] 4. Wait for the answers. Write nothing before them.
- [ ] 5. Write docs/specs/<page>.md (one file per page, e.g.
         suppliers-list.md, supplier-form.md), copied from TEMPLATE.md:
         - Status: draft · Owner: the owner's name.
         - Goal: who uses the page and what for, 1–2 sentences.
         - Out of scope: what it does not do, and what is not decided yet.
         - Behavior: one line each, "given …, when I …, then I see …",
           each one possible to try in the browser with a yes/no answer.
           Include the empty, error and 375 px cases.
         - Done when: keep the template's line.
         Every <...> of the template is replaced.
- [ ] 6. Run bin/check (no TODO left in docs/).
- [ ] 7. Show the owner the file and ask what to change. Leave the status
         on draft: only the owner changes it.

## Never

- Decide roles, permissions or business rules the owner did not give.
- Write a Behavior line that cannot be tried in the browser
  ("the page is fast", "the code is clean").
- Change TEMPLATE.md while writing a spec.
