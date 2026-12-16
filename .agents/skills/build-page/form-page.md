# Form page rules

For the form pages: Supplier, Purchase request, Purchase order, Goods
receipt (NIR), Supplier invoice, Customer, Sales order, Customer invoice,
Invite user, and the authentication forms. Apply what the spec asks for;
this file gives the common shape.

## Shape

- Page header: "New supplier" when adding, "Edit supplier" when editing
  (the same page, the route has an id when editing).
- Every field has a visible `<label>`; required fields are marked with *.
- Fields in the order of the mockup; one column at 375 px, two at 1280 px
  where the mockup shows it.
- Buttons at the bottom: the main action (Save, Submit for approval…) and
  Cancel.

## Behaviour

- Validate when the user leaves a field and again on Save. The error is
  shown under its field, in English, saying what to do ("Enter a tax ID").
- On Save with errors: nothing is saved, focus goes to the first error.
- While saving: the main button is disabled and shows that it is working,
  so a double click does not save twice.
- After saving: go back to the list (or to the details page, if the spec
  says so) and show a short confirmation.
- Cancel goes back without saving.
- Items tables (request, order, invoice lines): add and remove rows; the
  line total and the document total update as you type.

## Fake data

Until there is a backend, Save changes the fake data in src/data/ for this
session only; a page reload brings the original data back. Say so in the
report.
