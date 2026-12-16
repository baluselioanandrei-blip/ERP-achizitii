---
name: session-end
description: Closes a work session - updates docs/state.md, runs the checks and proposes a commit. Use only when the human types /session-end or asks to run session-end. It changes docs/state.md and may commit, so it never starts on its own.
disable-model-invocation: true
---

# End of session

**The next session starts from docs/state.md: leave it true. Nothing red
is committed, nothing is pushed.**

Copy this checklist into your reply and tick it as you go:

- [ ] 1. See what changed: `git status` and `git diff`. Summarise it in
         3–5 lines in your reply.
- [ ] 2. Update docs/state.md:
         - "In progress": delete what is finished, keep what is not,
           write the next step and its due date if there is one;
         - "Open questions": add new ones, delete the ones answered
           (an answered decision goes to docs/decisions.md, in its format);
         - "Rejected proposals": add what the human refused this session.
         Keep it short: it is read at the start of every session.
- [ ] 3. Check: bin/check and `docker compose exec app yarn build`.
         Red → stop and report; commit nothing.
- [ ] 4. Look at the files to commit. dist/, node_modules/, .env, a file
         you did not expect, or anything with a password, key or token →
         stop and ask.
- [ ] 5. Propose a commit message: one line, imperative, under 72
         characters (docs/conventions.md). Ask: "Commit these files with
         this message?" Commit only after a yes. Never push.
- [ ] 6. Remind the human to write the session in docs/ai-log.md.
         Never write in that file yourself (hard rule 1).
- [ ] 7. Report: what changed in state.md, the check results, the commit
         (or why there is none).
