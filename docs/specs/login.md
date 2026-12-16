# Login

Status: draft · Owner: Andrei

## Goal

Every user of a company, whatever their role, logs in with email and password
to reach the Dashboard. The page is the same for all roles.

## Out of scope

- Real authentication: there is no backend yet. Until there is one, the page
  checks against two demo accounts written in the front end, an exception to
  hard rule 4 that the owner allowed in order to try them; the owner will
  change them later. Their passwords are public and protect nothing:
  - `admin@example.com` / `admin1234`, role Admin
  - `user@example.com` / `user1234`, a user who is not an Admin
- The Forgot password and Register company pages: the links lead to their
  addresses (/forgot-password, /register), but those pages are specified and
  built separately.
- The Dashboard itself: this spec stops when the Dashboard address opens.
- How the Admin unlocks a locked account: that belongs to the Users pages.
  Until they exist, the lock is kept in the browser.
- Log in with Google or any other provider.
- Sending a user who is already logged in from /login to the Dashboard.

## Behavior

- [ ] Given I open /login, then I see "Welcome back", empty Email and
      Password fields, Remember me unchecked, and no sidebar.
- [ ] Given the Email field is empty, when I click LOG IN, then I see
      "Email is required" under it and stay on /login.
- [ ] Given I type `abc` as email, when I click LOG IN, then I see
      "Enter a valid email" under it and stay on /login.
- [ ] Given the Password field is empty, when I click LOG IN, then I see
      "Password is required" under it and stay on /login.
- [ ] Given I typed a password, then I see dots, not the letters; when I click
      the eye button, then I see the letters; when I click it again, then I see
      dots again.
- [ ] Given I type `admin@example.com` and `admin1234`, when I click LOG IN,
      then I see the Dashboard at /dashboard.
- [ ] Given I type `user@example.com` and `user1234`, when I click LOG IN,
      then I see the Dashboard at /dashboard.
- [ ] Given I type an unknown email or a wrong password, when I click LOG IN,
      then I see "Invalid email or password" above the "Don't have an
      account?" line, and both Email and Password fields are empty.
- [ ] Given "Invalid email or password" is shown, when I type in either field,
      then the message disappears.
- [ ] Given I logged in with Remember me checked, when I close the browser
      and open the app again, then I am still logged in.
- [ ] Given I logged in with Remember me unchecked, when I close the browser
      and open the app again, then I see /login.
- [ ] Given I entered a wrong password for `user@example.com` 5 times in a
      row, when I try again, even with `user1234`, then I see "This account
      is locked. Ask your company Admin to unlock it." and stay on /login.
- [ ] Given `user@example.com` is locked, when I log in with
      `admin@example.com` and `admin1234`, then I see the Dashboard: the lock
      is per account.
- [ ] Given I entered a wrong password for `user@example.com` 4 times and
      then `user1234`, when I log out and enter a wrong password once more,
      then I see "Invalid email or password", not the locked message.
- [ ] When I click "Forgot password?", then the address changes to
      /forgot-password.
- [ ] When I click "Create company account", then the address changes to
      /register.
- [ ] Given the window is 375 px wide, then the card fills the width, every
      field and button is visible without scrolling sideways, and I can log in.

## Done when

- [ ] every behavior line has been checked
