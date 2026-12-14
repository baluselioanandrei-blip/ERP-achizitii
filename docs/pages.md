# Pages

The list of the application's pages, as drawn in the wireframes. Read this
before building a page; the drawing itself is in docs/mockups/.

> **State (2026-12-09):** all 31 pages are drawn in
> `docs/mockups/ERP mockups.excalidraw`, one frame each (`01 Login` …
> `31 Loading state`), laid out in 4 columns. Buttons and the menu are linked:
> in view mode (Alt+R) a click moves from one page to another.
> The login page is also in `docs/mockups/Login page.excalidraw`, with its
> background in `login-bg.svg` / `login-bg.png`.

All text in the application is in English. The mockups are wireframes: white,
grey and black, no colours.

## First pages to build

For 2026-12-17: Login, Dashboard, Suppliers – list, Supplier – form. These are
the first ones built in Vue.

## Sidebar

- Dashboard
- **Purchasing:** Suppliers, Purchase requests, Approvals, Purchase orders, Goods receipts, Supplier invoices
- **Sales:** Customers, Sales orders, Customer invoices
- **Admin:** Reports, Users

## Pages

### Authentication (no sidebar)

| # | Page | Contents |
|---|---|---|
| 1 | Login | Email, Password (show/hide), Remember me, Log in, error message, Forgot password? link, Create company account link |
| 2 | Register company | Company name, Tax ID, Your name, Email, Password, Confirm password, Create account |
| 3 | Forgot password | Email, Send reset link, Back to login |
| 4 | Accept invitation | "Join Acme SRL as Approver", Name, Password, Confirm, Join company |

### General

| # | Page | Contents |
|---|---|---|
| 5 | Dashboard | 4 KPI cards: Pending approvals, Open orders, Active suppliers, Monthly spend; Latest requests |
| 6 | My profile | Name, email, role, Change password |

### Purchasing

| # | Page | Contents |
|---|---|---|
| 7 | Suppliers – list | search, + Add supplier, table: Name, Tax ID, City, Phone, Status, actions |
| 8 | Supplier – form | Name, Tax ID, Address, City, Phone, Email, Contact person, Active, Save/Cancel |
| 9 | Supplier – details | the supplier's data, its orders and invoices |
| 10 | Purchase requests – list | status filter, table: No., Title, Requested by, Date, Total, Status |
| 11 | Purchase request – form | title, reason, items (name, quantity, estimated price), total, Submit for approval |
| 12 | Purchase request – details | details, items, approval history |
| 13 | Approvals | requests waiting for approval, Approve/Reject, comment |
| 14 | Purchase orders – list | table: No., Supplier, Date, Total, Status |
| 15 | Purchase order – form | supplier, source request, items, prices, total |
| 16 | Purchase order – details | details, status, receipts, invoices |
| 17 | Goods receipts – list | table: No., PO, Supplier, Date |
| 18 | Goods receipt – form (NIR) | the order, items: ordered / received |
| 19 | Supplier invoices – list | table: No., Supplier, Date, Due date, Total, Paid/Unpaid |
| 20 | Supplier invoice – form | supplier, order, invoice number, dates, amounts |

NIR (Notă de intrare-recepție) is the Romanian goods receipt document.

### Sales

| # | Page | Contents |
|---|---|---|
| 21 | Customers – list | same as Suppliers |
| 22 | Customer – form | same as Supplier – form |
| 23 | Customer – details | the customer's data, its orders and invoices |
| 24 | Sales orders – list | table: No., Customer, Date, Total, Status |
| 25 | Sales order – form | customer, items, quantities, prices, total |
| 26 | Customer invoices – list | table: No., Customer, Date, Due date, Total, Paid/Unpaid |
| 27 | Customer invoice – form | customer, order, items, total, Issue invoice |

### Admin

| # | Page | Contents |
|---|---|---|
| 28 | Reports | period filters, spend by supplier, sales by customer (charts drawn as grey blocks) |
| 29 | Users – list | table: Name, Email, Role, Status, + Invite user |
| 30 | Invite user | Email, Role (Requester / Approver / Purchasing / Accountant / Admin), Send; Pending invitations |
| 31 | Loading state | a list with grey rows (skeleton) instead of a table, noted "used on all list pages" |

## How the mockups were drawn

1. The authentication card was drawn once and copied to pages 1–4.
2. The sidebar and header were drawn once and copied to pages 5–31.
3. Pages are linked: right-click the target frame → "Copy link to object",
   then on the button in another frame → "Add link".
