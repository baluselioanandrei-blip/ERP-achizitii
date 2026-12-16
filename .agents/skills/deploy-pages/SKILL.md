---
name: deploy-pages
description: Publishes the app to GitHub Pages through the GitHub Actions workflow and checks the live page. Use only when the human types /deploy-pages. Publishing pushes to main and puts the app online, so it never starts on its own.
disable-model-invocation: true
---

# Publishing to GitHub Pages

**Check, build, push to main, then open the live page and check it.**
Nothing red goes live, and nothing is pushed with --force.

GitHub builds and publishes the app itself: on every push to main,
.github/workflows/deploy-pages.yml runs `yarn install --immutable` and
`yarn build` and publishes dist/. dist/ is never committed.

Copy this checklist into your reply and tick it as you go:

- [ ] 1. Check: run bin/check and the checks in docs/testing.md. Anything
         red → stop and report; publish nothing.
- [ ] 2. Build in the container: `docker compose exec app yarn build`.
         It fails → stop and report.
- [ ] 3. Prepare, only what is missing: `base: ""` in vite.config.js;
         workflow.yml from this folder copied, unchanged, to
         .github/workflows/deploy-pages.yml.
- [ ] 4. Run git status. dist/, node_modules/, a file you did not expect,
         or anything with a password, key or token → stop and ask.
- [ ] 5. Commit with a message that says what changed, then
         `git push origin main`. Push rejected → report it; never --force.
- [ ] 6. Wait for the "Deploy to GitHub Pages" run in the Actions tab
         (about a minute). Red at "Install dependencies" → yarn.lock was
         not committed after a yarn add. Any other failure → report the
         failed step and stop.
- [ ] 7. Open https://baluselioanandrei-blip.github.io/ERP-achizitii/
         Blank page, 404 on /assets/… → `base: ""` is missing.
         404 for the whole site → ask the human to check Settings › Pages ›
         Source: GitHub Actions. Old version → wait a minute and reload.
- [ ] 8. Check it like a user, at 375 px and at 1280 px: the page, its
         CSS and its icons load; one Behavior line from a spec works.
- [ ] 9. Report: the commit, the Actions run, the live address, what you
         checked.
