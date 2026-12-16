---
name: build-page
description: Builds one page of the app in Vue from its row in docs/pages.md, its frame in docs/mockups/ and its spec in docs/specs/, with its route and its sidebar link. Use when asked to build, redo or finish a page.
---

# Build a page

**No spec, no page. The page only assembles components; the components do
the work.** Folders and names are in docs/conventions.md ("Folders in src/").

Copy this checklist into your reply and tick it as you go:

- [ ] 1. Read the three sources: the page's row in docs/pages.md, its frame
         in docs/mockups/ERP mockups.excalidraw (the file is JSON: search
         for the frame name, e.g. "07 Suppliers – list", and read the texts
         inside it) and its spec in docs/specs/.
         No spec → stop and propose the write-spec skill.
- [ ] 2. Write a short plan in your reply: the sections of the page, the
         components (existing ones reused, new ones to make), the route,
         and where each button and link leads (the mockup's links).
- [ ] 3. Make each missing component with the new-component skill.
- [ ] 4. Create the page in src/views/ (src/views/<area>/ for business
         pages), e.g. src/views/purchasing/SuppliersListView.vue.
- [ ] 5. Add its route and its link in the sidebar. No vue-router in
         package.json yet → stop and ask before adding it (hard rule 3).
         Pages 1–4 use the layout without sidebar; pages 5–31 the one with.
- [ ] 6. Data: fake data from src/data/<name>.js, shaped as a real API
         would return it, until there is a backend.
- [ ] 7. States: loading, empty and error, as drawn in the mockups.
- [ ] 8. Page type rules: a list page → read list-page.md in this folder;
         a form page → read form-page.md. Follow them.
- [ ] 9. Check:
         - `docker compose exec app yarn build` passes, bin/check is green;
         - in the browser at 375 px and 1280 px;
         - every Behavior line of the spec, tried by hand, ticked in the spec;
         - every link goes where the mockup says.
- [ ] 10. Report: files created or changed, the route, components reused
          and new, what was checked, what is left.

## Stop and ask when

- the page has no spec;
- the mockup and the spec disagree: quote both;
- a dependency is needed (vue-router at the first page, then any other);
- the page depends on roles (who sees a button, who may approve): still an
  open question in docs/state.md.
