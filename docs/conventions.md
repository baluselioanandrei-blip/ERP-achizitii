# Conventions

How code is written and committed here. Read this before writing code or
making a commit.

## Language

Code, comments, commit messages and the files in docs/ are written in English.
All text shown in the application is in English.

## Code style

- Formatting basics come from .editorconfig: UTF-8, LF, 2-space indent,
  final newline.
- Vue components: Composition API only, as in the rule in AGENTS.md.
- Formatter and linter: not chosen yet.

## Folders in src/

```
src/views/                 whole pages, one per route: LoginView.vue,
  <area>/                  purchasing/SuppliersListView.vue …
src/components/ui/         generic pieces, no business logic, `App` prefix
                           for basic controls: AppButton, AppInput,
                           DataTable, StatusBadge
src/components/layout/     the frame of every page: AppSidebar, AppTopbar
src/components/<area>/     pieces that know one business area:
                           purchasing/RequestItemsTable.vue
src/data/                  fake data until there is a backend: suppliers.js
src/composables/           shared logic and state: useAuth.js
src/router/                the routes (hash history, for GitHub Pages)
src/assets/                images imported by components
src/utils/                 formatting shared by every page: money, dates
```

- Component names: PascalCase, at least two words. Pages end in `View`.
- Every component starts with a comment listing its props, emits and slots.
- Areas: dashboard, purchasing, inventory, admin.

## Branches

Work is committed directly to main. Keep main working: do not commit code
that does not start.

## Commit messages

One line in the imperative, under 72 characters: "Add supplier list page".
