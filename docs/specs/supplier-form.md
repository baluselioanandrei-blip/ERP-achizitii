# Supplier – form

Status: approved · Owner: Andrei

## Goal

The Admin and Purchasing add a new supplier, or change one, with the data the
orders need later: tax ID, the people to talk to, category, delivery days, the
time to order by and the currency. The same form serves Add supplier and Edit supplier.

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

- [x] Given I logged in as the Admin, when I click "+ Add supplier" on the
      Suppliers list, then I see /suppliers/new with the title "Add supplier",
      the path "Suppliers / Add supplier" and empty fields.
- [x] Given a new supplier, then Country shows Romania, Currency shows RON,
      Order by shows "the day before", "Active supplier" is ticked, and
      Contacts has one empty row.
- [x] When I click "Suppliers" in the path, then I go back to the list.
- [x] Given I logged in as the Admin, when I click ✏ on a supplier in the
      list, then I see /suppliers/<id>/edit with the title "Edit supplier",
      the path "Suppliers / Edit supplier" and that supplier's data filled in.
- [x] When I open /suppliers/999/edit (no such supplier), then I see
      "Supplier not found" and a link back to the Suppliers list.
- [x] Given I logged in as the Requester, when I open /suppliers/new or
      /suppliers/<id>/edit, then I see "Only the Admin and Purchasing can add
      or edit suppliers" and a link back to the Suppliers list, and no form.

### Fields

- [x] Given the form, then Name, Tax ID (CUI), City, Category, Currency and
      Contacts are marked with \* and "\* Required fields" is shown under the
      form.
- [x] Given Country is Romania, then I see County as a list of the 41
      counties and București; when I choose another country, then County is
      replaced by "Region", a free text field, and what I had chosen in County
      is cleared.
- [x] Given the form, then Category is a list of the 10 supplier categories
      and Currency a list of RON, EUR and USD.
- [x] Given Delivery days, when I click a day (Mon … Sun), then it turns on;
      when I click it again, then it turns off; any number of days, or none,
      can be on.
- [x] Given Order by, then I can enter a time (e.g. 14:00) and choose "the
      same day", "the day before" or "2 days before"; both may stay empty.

### Contacts

- [x] Given the form, then there is no single "Contact person" field but a
      Contacts list; each row has Name, Role, Phone, Email and a trash button.
- [x] Given a contact row, then Role is a list of Sales, Accounting, Delivery
      and Other, and a new row starts on Sales.
- [x] When I click "Add contact", then an empty row is added at the end of the
      list and the cursor goes to its Name.
- [x] Given a row with nothing typed in Name, Phone or Email, when I click its
      trash button, then the row is removed at once, without a question.
- [x] Given a row with something typed in it, when I click its trash button,
      then I see "Remove this contact?" with "Remove" and "Keep"; "Remove"
      removes only that row, "Keep" closes the question and keeps the row as
      it was.
- [x] Given I edit a supplier, then I see its saved contacts, in the order
      they were saved.

### Checking what I typed

- [x] When I leave a required field empty and move to the next one, then I
      see under it "<Field> is required" in red.
- [x] Given Country is Romania, when I enter a tax ID that is not 2–10 digits,
      with or without RO in front (e.g. "RO12AB"), then I see "Tax ID must be
      2–10 digits, with or without RO"; "ro 123 456 78" is accepted and saved
      as "RO12345678".
- [x] Given another country, when I enter a tax ID that is not 2–20 letters
      and digits, then I see "Tax ID must be 2–20 letters and digits"; spaces
      are removed and letters saved in upper case.
- [x] Given a supplier from the same country with the same tax ID already
      exists ("RO12345678" and "12345678" count as the same in Romania), when
      I save, then I see "A supplier with this Tax ID already exists"; when I
      edit a supplier, its own tax ID does not count.
- [x] When I enter a phone with fewer than 10 digits, or with characters
      other than digits, spaces and +, then I see "Enter a valid phone
      number".
- [x] When I enter an email that is not valid (e.g. "office@"), then I see
      "Enter a valid email".
- [x] Given there is no contact row, when I click "Save supplier", then I see
      "Add at least one contact" and nothing is saved.
- [x] Given a contact without a name, when I leave its Name or click "Save
      supplier", then I see "Contact name is required" under it.
- [x] Given a contact with neither a phone nor an email, when I click "Save
      supplier", then I see "Enter a phone or an email" under its Phone; it
      goes away as soon as I type one of them.
- [x] Given a contact's phone or email in the wrong format, when I leave the
      field, then I see "Enter a valid phone number" or "Enter a valid email",
      with the same rules as the supplier's own phone and email.
- [x] Given some fields are wrong, supplier fields or contacts, when I click
      "Save supplier", then every wrong field shows its message, the cursor
      goes to the first one, and nothing is saved.

### Active

- [x] Given I logged in as the Admin, when I untick "Active supplier" and
      save, then the supplier shows Inactive in the Suppliers list, also after
      I reload the page; no confirmation is asked.
- [ ] Given I logged in as Purchasing, then "Active supplier" cannot be
      changed and I see "Only the Admin can mark a supplier active or
      inactive" (needs a Purchasing demo account, see Out of scope).

### Saving and leaving

- [x] Given every field is right, when I click "Save supplier", then the
      button shows it is working, then I am back on the Suppliers list with
      "Supplier saved", and the supplier is in the list with what I entered,
      also after I reload the page.
- [x] Given I saved a supplier with its contacts, when I open it again with ✏,
      also after a reload, then I see the same contacts with the same names,
      roles, phones and emails.
- [x] Given I changed nothing, when I click "Cancel", then I am back on the
      Suppliers list at once.
- [x] Given I changed a field, a contact too, when I click "Cancel", then I
      see "Discard your changes?" with "Discard" and "Keep editing"; "Discard"
      takes me to the list without saving, "Keep editing" closes the question
      and keeps what I typed.
- [x] Given the window is 375 px wide, then the fields are one under another,
      each contact's fields too, the day buttons wrap onto a second line if
      needed, and the page never scrolls sideways.

## Done when

- [ ] every behavior line has been checked
