# Architecture Decision Records (framework)

One file per decision: `NNNN-kebab-title.md`. Agents create ADRs with the `sdlc-architecture-decision` skill.

## Lifecycle

| Status | Meaning | Editing rule |
|---|---|---|
| `Proposed` | Draft under discussion | May be edited in place; Git history is the trail |
| `Accepted` | Agreed by a human | **Never rewritten.** To change it, write a new ADR that supersedes it |
| `Superseded by NNNN` | Replaced | Only the status line changes |

Only a human moves an ADR from `Proposed` to `Accepted`.

> **Draft vs published** is `status` in `.framework/manifest.json` in the framework repo, recorded in `.framework/lock.json` in projects (ADR 0006).
> While `draft`, every ADR below stays `Proposed`. To publish (v1.0), a human sets `status` to `published` and
> every ADR to `Accepted` in one commit; CI checks they change together, and from then on the supersede rule applies.
> These are the framework's decisions; a project's own ADRs go in `docs/decisions/`.

## Index

| ADR | Layer | Decision | Status |
|---|---|---|---|
| [0001](0001-layered-harness-agnostic-framework.md) | All | Layered, harness-agnostic framework; phase 1 = layers 1, 2, 3 + CI | Proposed |
| [0002](0002-agents-md-canonical-instructions.md) | 1 Instructions | AGENTS.md is the single source; CLAUDE.md / GEMINI.md import it, Copilot file generated from it | Proposed |
| [0003](0003-openspec-for-specs.md) | 2 Orchestration | OpenSpec for spec-driven development | Proposed |
| [0004](0004-agent-skills-company-factory.md) | 3 Capabilities | Agent Skills; company Skills Factory first, framework drafts the common ones | Proposed (factory URL pending) |
| [0005](0005-ci-as-enforcer.md) | Enforcement | CI is the enforcer, not prompts | Proposed |
| [0006](0006-reuse-and-export.md) | Reuse | One working repo + ownership manifest + export; CLI later | Proposed |
| [0007](0007-conversation-ownership-and-routing.md) | Routing | The harness's agent owns the conversation; AGENTS.md routes by repo state; skills supply the role | Proposed |
| [0008](0008-software-factory.md) | Delivery | Software factory: interactive intake to an issue, then an unattended, code-controlled loop; safe outputs; autonomy levels | Proposed |
