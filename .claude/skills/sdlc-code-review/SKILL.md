---
name: sdlc-code-review
description: Review a diff for correctness, spec conformance, tests and maintainability before a PR is opened or merged. Use for self-review after implementing an OpenSpec change, when asked to "review this", "review my changes", "check the diff", or when acting as a reviewer on a PR.
metadata:
  framework: agentic-sdlc
  phase: review
  version: "0.1"
---

# Code review

Find the problems a careful senior engineer would block a merge for. Skip style nitpicks that a
linter should catch.

## Inputs
- The diff: `git diff <base>...HEAD` (default base `main`), or the PR.
- The OpenSpec change it implements: `openspec/changes/<id>/` (proposal, specs, design, tasks).

## Checklist, in priority order
1. **Spec conformance**: every scenario in the change's spec deltas is implemented *and* tested. Nothing
   beyond the proposal's scope slipped in. Every task in `tasks.md` is ticked and actually done.
2. **Correctness**: logic errors, off-by-one, null/undefined, error handling, concurrency, resource
   leaks, wrong assumptions about inputs. Trace at least one unhappy path end to end.
3. **Tests**: they test behaviour, would fail if the code broke, and cover edge cases. No tests were deleted or weakened.
4. **Security**: hand off to `sdlc-security-review` if the diff touches input handling, auth, secrets,
   data access, dependencies or infrastructure.
5. **Design**: matches `design.md` and the ADRs. No needless abstraction, duplication or dead code.
6. **Operability**: logging and errors are useful, there are migrations and rollback where needed, and config is documented.
7. **Docs**: README, API docs and AGENTS.md are updated if behaviour or workflow changed.

## Output
For each finding: `file:line`, severity (**blocker** / **should-fix** / **nit**), what's wrong, a concrete
failure scenario, and a suggested fix. Then a one-line verdict: *ready*, *ready after should-fixes*, or *blocked*.

When self-reviewing, fix blockers and should-fixes before opening the PR, and note any you chose not to fix
and why.
