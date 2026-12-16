---
name: new-component
description: Creates or extends a reusable Vue component (button, input, table, badge, card, modal…) with props and emits. Use when a page needs a piece of UI that is, or could be, used in more than one place. Not for whole pages: use build-page.
---

# New component

**Reuse before you write, declare the interface before the code, use it
before you report.** Folders and names are in docs/conventions.md
("Folders in src/").

Copy this checklist into your reply and tick it as you go:

- [ ] 1. Search src/components/ for a component that already does the job,
         or would with one more prop. Found one → extend it; do not write
         a near-copy.
- [ ] 2. Pick the folder and the name from docs/conventions.md:
         ui/ (generic, `App` prefix), layout/ (frame of every page) or
         <area>/ (knows about one business area, e.g. purchasing/).
         PascalCase, at least two words.
- [ ] 3. Write the interface first, as a comment at the top of the file:
         ```
         <!--
           Props: status (String, required), size ('sm' | 'md', default 'md')
           Emits: none
           Slots: none
         -->
         ```
- [ ] 4. Write the component:
         - `<script setup>` only; `defineProps` with types and defaults;
           `defineEmits` with every event listed.
         - Never change a prop. A form field uses v-model through
           `modelValue` + `update:modelValue`.
         - Tailwind classes only; colours from the `@theme` in
           src/style.css (`brand` …), never a hex code in a class.
         - Icons: `<i class="bi bi-..."></i>` (Bootstrap Icons).
         - Text shown to the user is English and comes in through props
           or slots, not written inside a ui/ component.
         - A ui/ component never loads data: the page passes it in.
- [ ] 5. Accessibility: a real `<button type="button">` for actions, a
         `<label>` linked to every input, `aria-label` on icon-only
         buttons, a visible focus style.
- [ ] 6. Use it where it was needed. No unused components.
- [ ] 7. Check: `docker compose exec app yarn build` passes, bin/check is
         green, and in the browser at 375 px and 1280 px every state works
         (disabled, error, empty, long text).
- [ ] 8. Report: the file, its props, emits and slots, where it is used.

## Stop and ask when

- it needs a new dependency (a date picker, a chart library): hard rule 3;
- the look or behaviour is not clear from the mockup or the spec;
- you would change the props or emits of a component other pages already
  use: list those pages and ask first.
