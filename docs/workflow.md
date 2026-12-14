# Workflow

How a change gets from an idea to the main branch. Read this before
committing or making a release.

## For each task

1. Write or update the spec in docs/specs/, starting from docs/specs/TEMPLATE.md.
   For a page, start from its row in docs/pages.md and its frame in docs/mockups/.
2. Ask the agent for a plan first, then for the code.
3. Read the diff, run the project, run bin/check.
4. Write what happened in docs/ai-log.md.
5. Commit to main and push. There are no pull requests (docs/decisions.md).

## Releases

None yet. Hosting is GitHub Pages (docs/decisions.md); the deploy steps
are not written yet.
