---
name: sdlc-pr-preparation
description: Prepare a branch and pull request description that passes the framework's CI gates and is easy for a human to review. Use when work on an OpenSpec change (or a no-spec fix) is ready to open as a PR, or when the user asks to "open a PR", "write the PR description" or "get this ready for review".
metadata:
  framework: agentic-sdlc
  phase: integrate
  version: "0.1"
---

# PR preparation

## Preconditions
- All tasks in `openspec/changes/<id>/tasks.md` are ticked (or the work is a genuine no-spec change).
- `npm run check` and the project's tests pass locally. Run them now; don't rely on earlier runs.
- `sdlc-code-review` (and `sdlc-security-review` where relevant) done and blockers fixed.

## Steps
1. The work should already be on its branch (`<type>/<change-id>`, e.g. `feat/add-user-auth`; see Git in
   `AGENTS.md`). If it is on `main`, stop and move it to a branch before anything else.
2. Commits: small and focused, imperative subject line, body explains *why*.
3. Write the PR description from the template below. The `OpenSpec:` line is what the CI `spec-link`
   gate looks for. For no-spec work, say why no spec was needed and ask a human to add the `no-spec` label.
4. Check `.github/workflows/project-ci.yml` runs the build, lint and tests this change added or changed.
5. Push the branch and open the PR only if the user asked you to. Never merge it or approve it yourself.

## Template
```markdown
## Summary
<1–3 sentences: what changes for users or systems, and why.>

OpenSpec: <change-id>
Closes #<issue>   <!-- only when the work came from a tracker issue (sdlc-intake) -->

## Changes
- <notable change>

## How it was verified
- <tests added/updated, commands run and their result, manual checks>

## Review notes
- <risky areas, decisions (link ADRs), known limitations, follow-ups>
```
