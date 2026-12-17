# Suppliers – list

Status: approved · Owner: Andrei

## Goal

Every user of the business finds a supplier quickly: by name, tax ID or
category, active or not. The Admin and Purchasing also start adding or
editing a supplier from here.

## Out of scope

- Deleting a supplier: there is no delete. A supplier that is no longer used
  is marked Inactive in the Supplier form (page 08, its Active field).
- The Supplier form (page 08) and Supplier details (page 09): until they are
  built, "+ Add supplier", ✏ and a supplier's name open "This page is not
  built yet".
- Sorting by clicking a column header.
- Keeping the search and the filters when I leave the page and come back.
- A real database: the backend is not chosen (docs/state.md). Until then the
  suppliers are kept in this browser's storage (localStorage), filled with 24
  sample suppliers the first time; another browser or computer sees its own
  copy.
- A Purchasing demo account: only the Admin and Requester demo accounts exist
  (docs/specs/login.md), so the Purchasing case is checked with the Admin.

## Behavior

- [x] Given I am logged in, when I click Suppliers in the sidebar, then I see
      /suppliers with the title "Suppliers" and Suppliers highlighted in the
      sidebar.
- [x] Given the suppliers are loading, then I see grey placeholder rows
      instead of the table.
- [x] Given the suppliers could not be loaded, then I see "Could not load the
      suppliers" and a "Try again" button; when I click it, then the
      placeholder rows come back and then the table.
- [x] Given the suppliers are loaded, then I see a table with the columns
      Name, Tax ID, Category, Phone, Status, Actions, sorted by name A–Z.
- [x] Given the table is shown, then each status is a coloured label: Active
      or Inactive.
- [x] Given there are 24 suppliers, then I see 8 of them and "Showing 1–8 of
      24 suppliers"; when I click 2 or ›, then I see the next 8 and "Showing
      9–16 of 24 suppliers"; on the first page ‹ is disabled, on the last ›
      is disabled.
- [x] When I type in the search box, then the table shows, as I type, only
      the suppliers whose name, tax ID or category contains the text, upper
      or lower case alike (e.g. "dairy", "ro123", "lactate").
- [x] Given the status filter shows All, when I choose Active (or Inactive),
      then I see only the active (or inactive) suppliers; when I choose All,
      then I see all of them again.
- [x] Given the category filter shows All, when I tick one, two or three
      categories, then I see only the suppliers of the ticked categories;
      when I untick them all or choose All, then I see every category again.
- [x] Given I typed a search and chose a status and categories, then the
      table shows only the suppliers that match all three at once.
- [x] Given I am on page 2, when I change the search or a filter, then I am
      back on page 1.
- [x] Given the search and the filters match nothing, then I see "No
      suppliers found" and no table.
- [x] Given there are no suppliers at all, then I see "No suppliers yet" and
      the "+ Add supplier" button.
- [x] Given I logged in as the Admin, then I see "+ Add supplier" and a ✏
      button on every row, and no delete button anywhere.
- [x] Given I logged in as the Requester, then I see the list, the search and
      the filters, but no "+ Add supplier" and no ✏.
- [x] When I click "+ Add supplier", then I go to the Supplier form for a new
      supplier; when I click ✏ on a row, then I go to the Supplier form for
      that supplier.
- [x] When I click a supplier's name, then I go to that supplier's details.
- [x] Given a supplier was marked Inactive in the Supplier form, when I come
      back to the list or reload the page, then it still shows Inactive.
- [x] Given the window is 375 px wide, then the search, the filters and the
      button are one under another, the table scrolls left–right inside its
      own box, and the page itself never scrolls sideways.

## Done when

- [x] every behavior line has been checked
