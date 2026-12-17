# Dashboard

Status: approved · Owner: Andrei

## Goal

Every user lands here after logging in and sees, at a glance, what needs
attention today: approvals, open orders, spending against the budget,
products about to expire, and the latest purchase requests.

## Out of scope

- Notifications behind the 🔔: drawn, but it does nothing yet.
- The pages the Dashboard links to: until they are built, a link opens
  "This page is not built yet".
- Live exchange rates: they need a backend. Until then the app uses fixed
  standard rates, listed with their date in the fake data.
- Real data: everything comes from the fake data in src/data/, with dates
  set relative to today.

## Roles

What the owner decided on 2026-12-16:

- Admin: has every role and may change anything.
- Requester: asks for things to be bought; cannot approve.
- Approver: approves or rejects purchase requests.
- Purchasing (the purchaser): talks to the suppliers and places the orders.
- Accountant: checks the stock, oversees losses and reports; does not
  request, approve or purchase.

On the Dashboard, "Waiting for you" shows each role its own work:

- Approver: requests waiting for approval.
- Purchasing: deliveries expected today.
- Accountant: invoices due today or overdue, products expiring soon, locations
  over 80% of their budget.
- Requester: their own requests that were approved or rejected.
- Admin: all of the above.

## Behavior

- [x] Given I am not logged in, when I open /dashboard, then I see /login.
- [x] Given I logged in, then I see the Dashboard with the sidebar, the top
      bar with my name and role, and "Dashboard" highlighted in the sidebar.
- [x] Given the data is loading, then I see a circle turning in the middle
      of the page, and no cards yet.
- [x] Given the data could not be loaded, then I see "Could not load the
      dashboard" and a "Try again" button; when I click it, then the circle
      turns again and the Dashboard appears.
- [x] Given the data is loaded, then I see 4 cards: Pending approvals, Open
      orders, Monthly spend, Expiring soon; each number matches the fake data
      (requests with status Pending; orders Sent or Partial; this month's
      orders not Cancelled; stock expiring within 3 days).
- [x] Given the cards are shown, then the first three show their change
      against last week or last month, ▲ or ▼, and Expiring soon shows
      "within 3 days".
- [x] When I click a card, then I go to its page: Approvals, Purchase orders,
      Reports, Stock.
- [x] Given the Dashboard is shown, then I see "Spend vs budget" with one pair
      of bars for each of the last 6 months; when I point at a bar, then I see
      that month's spend and budget.
- [x] Given all locations are selected, when I open the location list and
      untick some, then the cards, the chart and the budget warnings count
      only the ticked locations, and the budget is the sum of their budgets.
- [x] When I click "All locations" in the location list, then every location
      is ticked again.
- [x] Given the amounts are in RON, when I choose another currency (EUR, USD,
      GBP, CHF, HUF, PLN), then every amount on the Dashboard is converted with
      the standard rate and shows that currency.
- [x] Given I logged in as an Approver or the Admin, then "Waiting for you"
      lists the requests waiting for approval; when I click one, then I go to
      that request.
- [x] Given I logged in as the Requester, then "Waiting for you" shows only my
      own requests that were approved or rejected, never "approve".
- [x] Given a location has spent more than 80% of its budget, then "Waiting
      for you" shows it in orange; more than 100%, in red.
- [x] Given nothing is waiting for me, then I see "Nothing is waiting for you".
- [x] Given "Waiting for you" has more than 5 items, then I see only 5.
- [x] Given the Dashboard is shown, then "Latest purchase requests" lists the 5
      newest requests with a coloured status label; when I click a number,
      then I go to that request; when I click "View all →", then I go to
      Purchase requests.
- [x] Given there are no purchase requests, then I see "No purchase requests
      yet".
- [x] When I click my name in the top bar, then I see My profile and Log out;
      when I click Log out, then I see /login.
- [x] Given the window is 375 px wide, then the sidebar is hidden, the cards
      are one under another, and there is no sideways scrolling; when I click
      ☰, then the sidebar opens; when I click a link in it, then it closes.

## Done when

- [x] every behavior line has been checked
