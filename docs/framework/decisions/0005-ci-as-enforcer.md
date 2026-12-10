# 0005. CI is the enforcer, not prompts

- Status: Proposed
- Date: 2026-12-07

## Context
Instructions and skills are suggestions: any agent in any harness can ignore them. Hooks would
enforce rules but are specific to each harness. CI runs the same way whichever agent wrote the code.

## Decision
`.github/workflows/agentic-gates.yml` runs on every PR and push to `main`:

| Gate | Fails when |
|---|---|
| `agents-md` | `AGENTS.md` missing, or `CLAUDE.md` / `GEMINI.md` / `.github/copilot-instructions.md` out of sync with it (ADR 0002) |
| `skills` | A `SKILL.md` lacks valid `name`/`description`, the name ≠ folder, or `.claude/skills` ≠ `.agents/skills` |
| `openspec` | `openspec validate --all --strict` fails, or an archived change has open tasks |
| `adrs` | ADR statuses don't match the framework status; on PRs, an `Accepted` ADR was rewritten or deleted (ADR 0006) |
| `audit` | `npm audit` finds a high or critical vulnerability in the framework tooling |
| `placeholders` | Project documents still contain `<<REQUIRED` markers (ADR 0006) |
| `spec-link` (PRs) | Code changed but the PR touches no `openspec/changes/**`, has no `OpenSpec: <change-id>` line and no `no-spec` label |

**The product's own CI is separate and project-owned:** `.github/workflows/project-ci.yml` builds, lints and tests
the product in whatever languages it uses. Projects get it as a placeholder to fill in, and every change that adds
or changes a language, build, lint or test command updates it. (An earlier draft ran `npm` scripts from the framework
workflow; that only works for Node products and broke as soon as a project added Python.)

Merging still needs human approval (branch protection). Agents never merge, and never commit or push to `main`:
all work happens on branches (see Git in `AGENTS.md`).

## Consequences
- Branch protection on `main` must require these checks and the jobs in `project-ci.yml`. That is a manual repo setting.
