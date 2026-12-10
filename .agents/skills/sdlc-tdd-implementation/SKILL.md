---
name: sdlc-tdd-implementation
description: Implement a task test-first (red, green, refactor) against its OpenSpec scenarios. Use when implementing tasks from an OpenSpec change's tasks.md, when applying a change, or whenever writing or changing production code that has a spec scenario or acceptance criterion.
metadata:
  framework: agentic-sdlc
  phase: build
  version: "0.1"
---

# Test-driven implementation

Each spec scenario (`WHEN … THEN …`) becomes at least one automated test. Code exists to make a failing
test pass.

## Per task
1. **Read the contract.** Open the task in `openspec/changes/<id>/tasks.md`, the scenarios it covers in
   `openspec/changes/<id>/specs/**`, and the relevant part of `design.md`. If the task and spec disagree,
   stop and ask; don't pick one silently.
2. **Find the conventions.** Look at nearby tests for framework, naming, fixtures and location. Match them.
3. **Red.** Write the test(s) for the scenario. Name each test after the behaviour, not the function.
   Run them and **confirm they fail for the expected reason** (an assertion, not an import or syntax error).
4. **Green.** Write the minimum code to pass. Run the test, then the surrounding test suite.
5. **Refactor.** Remove duplication and improve names with the tests green. Re-run.
6. **Tick the task** in `tasks.md` (`- [x]`) right away, then **commit** on the change's branch (never `main`):
   tests, code and the ticked task together, with a subject naming the change and task.
7. Move to the next task. Don't batch several tasks into one untested leap.

## Rules
- Never weaken, skip, or delete an existing test to get green. If an existing test is genuinely wrong
  under the new spec, change it in its own step and say why.
- Never mock the unit under test. Mock only at real boundaries (network, clock, filesystem, third-party APIs).
- Cover the unhappy paths each scenario implies: invalid input, empty, limits, failures of dependencies.
- If no test framework exists yet, stop and propose one (it's a design decision), rather than skipping tests.
- Untestable code (pure UI glue, generated code) still needs a stated manual check in `tasks.md`.

## Before handing over
Run `npm run check` plus the project's own test command. Report the actual results; never claim
something passes without running it.
