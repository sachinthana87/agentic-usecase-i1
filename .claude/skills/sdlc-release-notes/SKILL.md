---
name: sdlc-release-notes
description: Write release notes and a changelog entry from the OpenSpec changes archived since the last release. Use when cutting a release, tagging a version, or when asked for "release notes", "changelog" or "what changed since vX".
metadata:
  framework: agentic-sdlc
  phase: release
  version: "0.1"
---

# Release notes

## Steps
1. Find the previous release: the latest git tag (`git describe --tags --abbrev=0`), or ask.
2. List changes archived since then: folders added under `openspec/changes/archive/` since the tag
   (`git diff --name-only <tag>..HEAD -- openspec/changes/archive/`), plus merged no-spec PRs from `git log`.
3. For each archived change, read its `proposal.md` (why, what changes, **BREAKING** markers).
4. Group the entries: **Breaking changes**, **Added**, **Changed**, **Fixed**, **Security**, **Internal**.
   Write each from the user's point of view in one line, linking the change id.
5. Suggest a version bump using semver: breaking → major, new capability → minor, otherwise patch.
6. Prepend the entry to `CHANGELOG.md` (create it in Keep a Changelog format if it's missing).
7. Don't tag, publish or push. Leave that to a human or the release pipeline unless explicitly asked.

## Rules
- Breaking changes come first and include migration steps.
- No internal jargon or ticket noise in user-facing sections.
- Every entry traces to an archived change or a merged PR. Don't invent entries.
