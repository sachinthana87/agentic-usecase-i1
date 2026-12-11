# 0008. Software factory: interactive intake to a ticket, then an unattended, code-controlled delivery loop

- Status: Proposed
- Date: 2026-12-11

## Context
The framework so far is a method that one agent follows in a live session (ADR 0007): the user drives every step.
The goal is a **software factory**: the user describes a feature briefly, answers clarifying questions, and the
rest runs unattended (for example overnight). It plans, builds, tests and reviews with feedback loops, tries again
up to a limit, reports failures on the ticket, and merges and deploys small low-risk changes by itself, leaving
the rest as a PR for a human.

Lessons from established factories (Vercel, Kiro, Augment, Factory.ai, GitHub's agentic workflows, OpenHands):
- an issue is the unit of work;
- specialised agents work in isolated workspaces;
- verification is independent of the agent that built the change;
- CI is the gate, and most teams keep a human on merge.

Autonomous merging works only after risk calibration. Agents in CI have been hijacked through issue and PR text,
so untrusted input is the main security risk.

## Options considered
1. **Hosted issue agent** (e.g. Copilot coding agent): no infrastructure / one vendor, its own loop, no control of
   retries, review loops or merge policy.
2. **Agent-driven loop** (one long session told to retry until done): simple / the model decides when to stop;
   loops that never converge burn time and money; hard to audit.
3. **Code-controlled orchestrator calling narrow agents**: deterministic limits, gates and merge decisions,
   portable across harnesses and runners / we build and maintain the orchestrator.
4. **Adopt GitHub Agentic Workflows (`gh-aw`) outright**: safe outputs, several engines / research preview,
   GitHub-only, less control of the loop.

## Decision
Option 3, borrowing `gh-aw`'s safe-outputs pattern.

- **Intake is interactive; everything after the ticket is unattended.** The `sdlc-intake` skill clarifies the
  request until it meets a definition of ready (problem, testable acceptance criteria, out of scope, assumptions,
  risk), then creates an issue in the tracker. The issue body has a fixed set of headings, shared with the issue
  template, so code can read it.
- **A human label is the approval.** Only a human adds `factory:go`. The agent adds it only when the user
  explicitly approves in the conversation (the approvals rule in `AGENTS.md`).
- **Code controls the loop; agents do the work.** An orchestrator (a portable Node CLI) runs these stages:
  1. plan: an OpenSpec change from the issue;
  2. build: test-first;
  3. test: run by the orchestrator, with failures fed back to the implementer;
  4. review: reviewer and security-reviewer agents return structured findings, and blocking findings go back to
     the implementer.

  Loop and attempt limits, time and spend caps, and the "done" rules all live in code. "Done" means all gates
  green, no blocking findings, and every acceptance criterion mapped to a passing test. A failed run comments its
  reasons on the issue and is labelled `factory:failed`.
- **Agents propose; the orchestrator acts (safe outputs).** Agents get read-only access and no secrets. Writes
  (commits, comments, labels) are proposed as structured output, validated against an allowlist and performed by
  the orchestrator. Issue and PR text is data, never instructions. Instruction files come only from the trusted
  base branch.
- **Every run keeps a durable ledger** (plan, attempts, findings, test output, cost) for resume, audit and reporting.
- **Autonomy is configured per project and starts low:**

  | Level | The factory may… |
  |---|---|
  | L0 | open a draft PR |
  | L1 | mark a passing PR ready for review |
  | L2 | auto-merge low-risk PRs, after a shadow period |
  | L3 | auto-merge and deploy low-risk PRs, with smoke tests and rollback |

  Risk is decided by rules first (paths, size, dependencies, changed specs); an agent may only raise it. The merge
  policy and workflows are protected by CODEOWNERS and always count as high risk.
- **Runners:** a self-hosted runner first (e.g. a dedicated machine), then GitHub-hosted, with the same
  orchestrator.
- **Configuration** lives in `.framework/factory.json` (project-owned, checked by `npm run factory:check`).
  `tracker: "none"` (the default) keeps the interactive flow of ADR 0007 unchanged.

### Built so far
- **Intake:**
  - the `sdlc-intake` skill;
  - the issue template `.github/ISSUE_TEMPLATE/factory-feature.yml`;
  - `npm run factory:labels`, which creates the `factory:*` labels;
  - the config file and its gate;
  - router rows in `AGENTS.md`.

  Until the orchestrator exists, a `factory:go` issue is picked up in a session ("work on issue #N") and goes
  through the normal propose-and-approve flow.
- **Later, in order:**
  1. role agents and the orchestrator with safe outputs, ledger and metrics;
  2. the self-hosted runner;
  3. risk classification and auto-merge;
  4. auto-deploy;
  5. more work types;
  6. evals of the factory;
  7. `init` and `doctor` commands;
  8. GitHub-hosted runners.

## Consequences
- The router gains rows for the factory, active only when a tracker is configured. Projects without one see no
  change.
- "Agents never merge" stays true: at L2 and above the *pipeline* merges, under a policy a human approved.
- The factory can only build what the issue says, so the quality of intake decides the quality of the result.
- Supersedes nothing. Extends ADR 0007 (the main agent still owns the conversation; unattended work runs in narrow
  role agents) and ADR 0001 (the external orchestrator is no longer just "later").
