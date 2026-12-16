---
name: commit
description: Commits all the current changes to main at once, with a message the agent writes from the diff, without asking for approval. Use only when the human types /commit. It commits, so it never starts on its own.
disable-model-invocation: true
---

# Commit now

**Typing /commit is the approval: do not ask again, and do not ask about
the message. Nothing red is committed, nothing is pushed.**

Copy this checklist into your reply and tick it as you go:

- [ ] 1. See what changed: `git status --short` and `git diff` (also
         `git diff --cached`, and read the new files). Nothing changed →
         say so and stop.
- [ ] 2. Check: bin/check and `docker compose exec app yarn build`.
         Red → stop and report; commit nothing.
- [ ] 3. Look at the files. dist/, node_modules/, .env, a file you did
         not expect, or anything with a password, key or token (hard
         rule 4; the demo accounts in docs/specs/login.md are allowed) →
         stop and ask. docs/ai-log.md changed → commit it as it is,
         never edit it (hard rule 1).
- [ ] 4. Write the message from the diff: one line, imperative, under 72
         characters, in English, saying what changed for the app, not
         which files ("Add the Suppliers list page", not "Edit 12 files").
         Several unrelated changes → name the main one, or join two with
         "and". End it with the attribution lines the session asks for.
- [ ] 5. Commit everything at once: `git add -A`, then `git commit`.
         Never `--no-verify`, never amend, never push. A hook fails →
         report it and stop.
- [ ] 6. Report in two lines: the short hash and the message, and that
         nothing was pushed (publishing is /deploy-pages).
