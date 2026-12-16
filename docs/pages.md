# Pages

The list of the application's pages, as drawn in the wireframes. Read this
before building a page; the drawing itself is in docs/mockups/.

> **State (2026-12-16):** 35 pages are drawn in
> `docs/mockups/SupplyMe mockups.excalidraw`, one frame each (`01 Login` …
> `35 Loading state`), laid out in 4 columns. Buttons and the menu are linked:
> in view mode (Alt+R) a click moves from one page to another.
> The login page is also in `docs/mockups/Login page.excalidraw`, with its
> background in `login-bg.svg` / `login-bg.png`.
> On 2026-12-16 Sales was dropped and the app became purchasing only, for
> HoReCa (docs/decisions.md): 7 Sales pages removed, 11 pages added.

All text in the application is in English. The mockups are wireframes: white,
grey and black, no colours.

## First pages to build

For 2026-12-17: Login, Dashboard, Suppliers – list, Supplier – form. These are
the first ones built in Vue.

## Sidebar

- Dashboard
- **Purchasing:** Suppliers, Purchase requests, Approvals, Purchase orders, Standing orders, Goods receipts, Supplier invoices
- **Inventory:** Stock, Stock issues, Staff meals, Stock count, Waste & loss, Equipment & furniture
- **Admin:** Locations, Reports, Users

## Pages

The sample data in the mockups is a hotel (NoProblemo SRL) with these
locations: Storeroom, Kitchen, Bar, Housekeeping, Maintenance.

### Authentication (no sidebar)

| # | Page | Contents |
|---|---|---|
| 1 | Login | Email, Password (show/hide), Remember me, Log in, error message, Forgot password? link, Create business account link |
| 2 | Register business | Business name, Tax ID, Your name, Email, Password, Confirm password, Create account |
| 3 | Forgot password | Email, Send reset link, Back to login |
| 4 | Accept invitation | "Join Acme SRL as Approver", Name, Password, Confirm, Join business |

### General

| # | Page | Contents |
|---|---|---|
| 5 | Dashboard | 4 KPI cards: Pending approvals, Open orders, Monthly spend, Expiring soon; spend vs budget chart; Waiting for you (incl. budget warnings); Latest requests |
| 6 | My profile | Name, email, role, Change password |

### Purchasing

| # | Page | Contents |
|---|---|---|
| 7 | Suppliers – list | search, status and category filters, + Add supplier, table: Name, Tax ID, Category, Phone, Status, actions |
| 8 | Supplier – form | Name, Tax ID, Address, City, County, Phone, Email, Contacts (name, role, phone, email; one or more), Category (one), Delivery days, Order by, Currency (RON / EUR / USD), Active, Save/Cancel |
| 9 | Supplier – details | the supplier's data with category and delivery days; tabs: orders, invoices, receipts, products |
| 10 | Supplier products | the supplier's catalog: Product, Unit (kg, l, piece, box, crate), Pack size, Price / unit, Status |
| 11 | Purchase requests – list | status and location filters, table: No., Title, Requested by, Location, Date, Total, Status |
| 12 | Purchase request – form | title, location, reason, items (name, quantity, unit, estimated price), total, approval-limit hint, Submit for approval |
| 13 | Purchase request – details | details, items, approval history |
| 14 | Approvals | requests above their location's approval limit, Approve/Reject, comment |
| 15 | Purchase orders – list | table: No., Supplier, Source (PR or SO), Date, Total, Status |
| 16 | Purchase order – form | supplier, source request, location, items picked from the catalog with unit, prices, total, budget warning |
| 17 | Purchase order – details | details, status, receipts, invoices, Order again |
| 18 | Standing orders – list | table: Name, Supplier, Location, Order days, Per order, Next order, Auto/Manual switch; orders created today |
| 19 | Standing order – form | name, supplier, location, order time, Auto/Manual, order days, items from the catalog, total per order |
| 20 | Goods receipts – list | table: No., PO, Supplier, Date, Received by, Status |
| 21 | Goods receipt – form (NIR) | the order, location, items: ordered / received / damaged, lot no., expiry date |
| 22 | Supplier invoices – list | table: No., Supplier, Date, Due date, Total (in the invoice currency), Paid/Unpaid |
| 23 | Supplier invoice – form | supplier, order, invoice number, currency, dates, amounts |

NIR (Notă de intrare-recepție) is the Romanian goods receipt document.

### Inventory

| # | Page | Contents |
|---|---|---|
| 24 | Stock | location filter (one location or all), KPI cards, table: Product, Category, Unit, Quantity, Value, Lot · nearest expiry, Status (OK / Expiring / Expired) |
| 25 | Stock issues – list | issue notes (bon de consum): No., Date, From, To, Items, Value, Issued by, Taken by |
| 26 | Stock issue – form | from and to location, date, taken by, items with lot, in stock, quantity, value |
| 27 | Staff meals | form for the Accountant: date, location, meals served, allowance, products used; the month's list with days above the allowance |
| 28 | Stock count | locations in the count (one, several or all), table: Product, Location, Unit, Expected, Counted, Difference, Value; missing value; Finish count |
| 29 | Waste & loss report | filters (period, location, reason, currency), KPI cards, by reason, Record waste form, entries |
| 30 | Equipment & furniture | items per location, Mark broken dialog, "Buy a replacement" |

### Admin

| # | Page | Contents |
|---|---|---|
| 31 | Locations | table: Location, Monthly budget, Approval limit, Spent this month, Used; edit form with the suggested limit and its warning |
| 32 | Reports | period, location and currency filters, spend by supplier, waste & loss by reason, top purchased products, exchange rates |
| 33 | Users – list | table: Name, Email, Role, Status, Meals/day, Last login, + Invite user |
| 34 | Invite user | Email, Role (Requester / Approver / Purchasing / Accountant / Admin), Send; Pending invitations |
| 35 | Loading state | a list with grey rows (skeleton) instead of a table, noted "used on all list pages" |

## How the mockups were drawn

1. The authentication card was drawn once and copied to pages 1–4.
2. The sidebar and header were drawn once and copied to pages 5–35.
3. Pages are linked: right-click the target frame → "Copy link to object",
   then on the button in another frame → "Add link".
