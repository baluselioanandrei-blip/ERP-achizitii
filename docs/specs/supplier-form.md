# Supplier – form

Status: draft · Owner: Andrei

## Goal

The Admin and Purchasing add a new supplier, or change one, with the data the
orders need later: tax ID, contact, category, delivery days, the time to order
by and the currency. The same form serves Add supplier and Edit supplier.

## Out of scope

- Approval of a deactivation: for now only the Admin can mark a supplier
  inactive. "Purchasing asks, the Admin approves" (a "Pending deactivation"
  status shown in "Waiting for you") is for later; the owner will come back
  to it.
- Checking a tax ID with ANAF or a VAT register, and the CUI check digit.
- Deleting a supplier (docs/specs/suppliers-list.md: only Inactive).
- Supplier details (page 09): not built yet.
- The supplier's products (page 10) and its orders, receipts and invoices.
- A real database: the backend is not chosen (docs/state.md). Until then the
  suppliers are kept in this browser's storage, as on the Suppliers list.
- A Purchasing demo account: only the Admin and Requester demo accounts exist
  (docs/specs/login.md). The Purchasing line below can be tried only once the
  owner adds one.

## Behavior

### Opening the form
- [ ] Given I logged in as the Admin, when I click "+ Add supplier" on the
      Suppliers list, then I see /suppliers/new with the title "Add supplier",
      the path "Suppliers / Add supplier" and empty fields.
- [ ] Given a new supplier, then Country shows Romania, Currency shows RON,
      Order by shows "the day before", and "Active supplier" is ticked.
- [ ] When I click "Suppliers" in the path, then I go back to the list.
- [ ] Given I logged in as the Admin, when I click ✏ on a supplier in the
      list, then I see /suppliers/<id>/edit with the title "Edit supplier",
      the path "Suppliers / Edit supplier" and that supplier's data filled in.
- [ ] When I open /suppliers/999/edit (no such supplier), then I see
      "Supplier not found" and a link back to the Suppliers list.
- [ ] Given I logged in as the Requester, when I open /suppliers/new or
      /suppliers/<id>/edit, then I see "Only the Admin and Purchasing can add
      or edit suppliers" and a link back to the Suppliers list, and no form.

### Fields
- [ ] Given the form, then Name, Tax ID (CUI), City, Category and Currency
      are marked with * and "* Required fields" is shown under the form.
- [ ] Given Country is Romania, then I see County as a list of the 41
      counties and București; when I choose another country, then County is
      replaced by "Region", a free text field, and what I had chosen in County
      is cleared.
- [ ] Given the form, then Category is a list of the 10 supplier categories
      and Currency a list of RON, EUR and USD.
- [ ] Given Delivery days, when I click a day (Mon … Sun), then it turns on;
      when I click it again, then it turns off; any number of days, or none,
      can be on.
- [ ] Given Order by, then I can enter a time (e.g. 14:00) and choose "the
      same day", "the day before" or "2 days before"; both may stay empty.

### Checking what I typed
- [ ] When I leave a required field empty and move to the next one, then I
      see under it "<Field> is required" in red.
- [ ] Given Country is Romania, when I enter a tax ID that is not 2–10 digits,
      with or without RO in front (e.g. "RO12AB"), then I see "Tax ID must be
      2–10 digits, with or without RO"; "ro 123 456 78" is accepted and saved
      as "RO12345678".
- [ ] Given another country, when I enter a tax ID that is not 2–20 letters
      and digits, then I see "Tax ID must be 2–20 letters and digits"; spaces
      are removed and letters saved in upper case.
- [ ] Given a supplier from the same country with the same tax ID already
      exists ("RO12345678" and "12345678" count as the same in Romania), when
      I save, then I see "A supplier with this Tax ID already exists"; when I
      edit a supplier, its own tax ID does not count.
- [ ] When I enter a phone with fewer than 10 digits, or with characters
      other than digits, spaces and +, then I see "Enter a valid phone
      number".
- [ ] When I enter an email that is not valid (e.g. "office@"), then I see
      "Enter a valid email".
- [ ] Given some fields are wrong, when I click "Save supplier", then every
      wrong field shows its message, the cursor goes to the first one, and
      nothing is saved.

### Active
- [ ] Given I logged in as the Admin, when I untick "Active supplier" and
      save, then the supplier shows Inactive in the Suppliers list, also after
      I reload the page; no confirmation is asked.
- [ ] Given I logged in as Purchasing, then "Active supplier" cannot be
      changed and I see "Only the Admin can mark a supplier active or
      inactive" (needs a Purchasing demo account, see Out of scope).

### Saving and leaving
- [ ] Given every field is right, when I click "Save supplier", then the
      button shows it is working, then I am back on the Suppliers list with
      "Supplier saved", and the supplier is in the list with what I entered,
      also after I reload the page.
- [ ] Given I changed nothing, when I click "Cancel", then I am back on the
      Suppliers list at once.
- [ ] Given I changed a field, when I click "Cancel", then I see "Discard
      your changes?" with "Discard" and "Keep editing"; "Discard" takes me to
      the list without saving, "Keep editing" closes the question and keeps
      what I typed.
- [ ] Given the window is 375 px wide, then the fields are one under another,
      the day buttons wrap onto a second line if needed, and the page never
      scrolls sideways.

## Done when

- [ ] every behavior line has been checked
