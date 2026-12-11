# 0007. The harness's own agent owns the conversation; AGENTS.md routes, skills supply the role

- Status: Proposed
- Date: 2026-12-09

## Context
A user's first message can be as vague as "I want to build a small web app on Google Cloud; can you help me get
started?" They may not know the target state, or even that a framework is present. Something has to decide what
happens next: set the project up, plan an increment, change existing behaviour, fix a bug, or just answer.

Every harness has one main agent that owns the conversation (Claude Code's session, Copilot agent mode,
Antigravity's agent). Role or sub-agents exist, but in a different format in each harness, and they behave
differently: a Claude Code subagent cannot talk to the user mid-task, and Copilot custom agents are modes the
user selects by hand.

## Options considered
1. **Default agent + router in `AGENTS.md` + skills**: works the same everywhere, natural conversation, no new
   formats / relies on the model following instructions and matching skill descriptions.
2. **Hand off to role agents** (product owner, architect…): clear roles, separate context / a different format per
   harness; subagents can't hold a conversation, which is wrong for discovery; no automatic handoff in Copilot.
3. **Explicit entry command** (`/sdlc-inception`): predictable / users who don't know the framework won't know it.
4. **External orchestrator**: deterministic / loses the interactive experience; it's a later layer (ADR 0001).

## Decision
Option 1.

- **The harness's default agent always owns the conversation.** Skills change the role it plays, not who is talking.
- **`AGENTS.md` starts with a "Start here" router** that picks the next step from **repo state** (facts on disk,
  the same in every harness) plus the user's intent:
  project not set up → `sdlc-inception`; new or changed behaviour → OpenSpec; approved change → apply;
  bug → fix flow; no behaviour change → `no-spec`; question → answer; unsure → ask.
- **"Not set up"** means `docs/product/brief.md` is missing or not yet `Approved`. (Leftover `<<REQUIRED` markers
  elsewhere are caught by the placeholder gate instead; keying the router on them sent approved projects back to
  inception whenever a new placeholder appeared.)
- **`sdlc-inception`** handles vague starts: a few focused questions, a living product brief that separates
  known / assumed / open, decisions made just in time as Proposed ADRs, a backlog of thin increments, and a hard stop
  for human approval before any code. The brief template lives in the skill, so there is only one copy.
- Users can still invoke skills by name (option 3); it's a convenience, not the entry point.
- **Role or sub-agents (option 2) are only for isolated, non-interactive work** (e.g. an independent code or
  security review), added later through the adapter layer. The framework must work without them.

## Consequences
- The router is instructions, not code: CI can't enforce that it was followed. CI does enforce what it produces
  (placeholders filled, specs valid, PRs linked to changes).
- Skill descriptions are part of the routing and must be written as triggers ("Use when…").
- We test routing by running the dummy use case's prompts in fresh sessions in each harness.
- [ADR 0008](0008-software-factory.md) extends this for unattended delivery: intake stays in the main agent's
  conversation; the work after the issue runs in narrow role agents under a code-controlled orchestrator.
