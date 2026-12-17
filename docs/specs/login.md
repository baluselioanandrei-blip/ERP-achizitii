# Login

Status: approved · Owner: Andrei

## Goal

Every user of a business, whatever their role, logs in with email and password
to reach the Dashboard. The page is the same for all roles.

## Out of scope

- Real authentication: there is no backend yet. Until there is one, the page
  checks against two demo accounts written in the front end, an exception to
  hard rule 4 that the owner allowed in order to try them; the owner will
  change them later. Their passwords are public and protect nothing:
  - `admin@example.com` / `admin1234`, role Admin
  - `user@example.com` / `user1234`, role Requester
- The Forgot password and Register your business pages: the links lead to their
  addresses (/forgot-password, /register), but those pages are specified and
  built separately.
- The Dashboard itself: this spec stops when the Dashboard address opens.
- How the Admin unlocks a locked account: that belongs to the Users pages.
  Until they exist, the lock is kept in the browser.
- Log in with Google or any other provider.
- Sending a user who is already logged in from /login to the Dashboard.

## Behavior

- [x] Given I open /login, then I see "Welcome back", empty Email and
      Password fields, Remember me unchecked, and no sidebar.
- [x] Given the Email field is empty, when I click LOG IN, then I see
      "Email is required" under it and stay on /login.
- [x] Given I type `abc` as email, when I click LOG IN, then I see
      "Enter a valid email" under it and stay on /login.
- [x] Given the Password field is empty, when I click LOG IN, then I see
      "Password is required" under it and stay on /login.
- [x] Given I typed a password, then I see dots, not the letters; when I click
      the eye button, then I see the letters; when I click it again, then I see
      dots again.
- [x] Given I type `admin@example.com` and `admin1234`, when I click LOG IN,
      then I see the Dashboard at /dashboard.
- [x] Given I type `user@example.com` and `user1234`, when I click LOG IN,
      then I see the Dashboard at /dashboard.
- [x] Given I type an unknown email or a wrong password, when I click LOG IN,
      then I see "Invalid email or password" above the "Don't have an
      account?" line, and both Email and Password fields are empty.
- [x] Given "Invalid email or password" is shown, when I type in either field,
      then the message disappears.
- [x] Given I logged in with Remember me checked, when I close the browser
      and open the app again, then I am still logged in.
- [x] Given I logged in with Remember me unchecked, when I close the browser
      and open the app again, then I see /login.
- [x] Given I entered a wrong password for `user@example.com` 5 times in a
      row, when I try again, even with `user1234`, then I see "This account
      is locked. Ask your business Admin to unlock it." and stay on /login.
- [x] Given `user@example.com` is locked, when I log in with
      `admin@example.com` and `admin1234`, then I see the Dashboard: the lock
      is per account.
- [x] Given I entered a wrong password for `user@example.com` 4 times and
      then `user1234`, when I log out and enter a wrong password once more,
      then I see "Invalid email or password", not the locked message.
- [x] When I click "Forgot password?", then the address changes to
      /forgot-password.
- [x] When I click "Create business account", then the address changes to
      /register.
- [x] Given the window is 375 px wide, then the card fills the width, every
      field and button is visible without scrolling sideways, and I can log in.

## Done when

- [x] every behavior line has been checked
