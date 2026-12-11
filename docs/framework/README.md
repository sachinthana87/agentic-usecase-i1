# Agentic SDLC framework

A harness-agnostic framework for agent-driven software delivery. It works in Claude Code, GitHub Copilot
and Antigravity because it relies only on what they share: `AGENTS.md`, Agent Skills, files on disk and CI.
See [ADR 0001](decisions/0001-layered-harness-agnostic-framework.md).

> **Draft or published?** See `status` in `.framework/manifest.json` (framework repo) or `.framework/lock.json`
> (projects). While `draft`, framework ADRs are `Proposed` and may be edited in place; see
> [the ADR lifecycle](decisions/README.md#lifecycle).

## Layers (phase 1)

```
┌─ Enforcement   CI: agentic-gates.yml (framework) + project-ci.yml (product)  ADR 0005
├─ Capabilities  Agent Skills: .agents/skills/  (mirror: .claude/skills)  ADR 0004
├─ Orchestration OpenSpec: openspec/                                      ADR 0003
└─ Instructions  AGENTS.md → CLAUDE.md · GEMINI.md · copilot-instructions  ADR 0002
```

### Layer 1: Instructions
- **What:** `AGENTS.md` tells every agent how work flows, which skills to use, which checks to run and what it must never do.
  It starts with a **"Start here" router** that picks the next step from repo state, so the harness's own agent handles
  every message, even a vague first one ([0007](decisions/0007-conversation-ownership-and-routing.md)).
- **Decisions:** AGENTS.md is canonical. `CLAUDE.md` and `GEMINI.md` are `@AGENTS.md` imports;
  `.github/copilot-instructions.md` is a generated copy for Copilot surfaces that don't read AGENTS.md.
  `npm run agents:sync` writes them and CI checks them. ([0002](decisions/0002-agents-md-canonical-instructions.md))

### Layer 2: Orchestration (spec-driven)
- **What:** OpenSpec turns the lifecycle into artifacts on disk: proposal → spec deltas → design → tasks → archive.
- **Decisions:** OpenSpec `2.3.0`, pinned; `spec-driven` schema; set up for claude, github-copilot and antigravity;
  framework rules in `openspec/config.yaml`; telemetry off. ([0003](decisions/0003-openspec-for-specs.md))

### Layer 3: Capabilities (skills)
- **What:** Agent Skills that hold the know-how for each lifecycle phase.
- **Decisions:** `.agents/skills/` is canonical, `.claude/skills/` is a generated mirror. Source order: **company Skills
  Factory** → `openspec-*` → framework `sdlc-*` drafts. Factory URL pending. ([0004](decisions/0004-agent-skills-company-factory.md))

### Enforcement: CI
- **What:** Gates that hold whichever agent wrote the code.
- **Decisions:** CI is the enforcer; humans approve proposals and merges; agents never merge. ([0005](decisions/0005-ci-as-enforcer.md))

## Lifecycle at a glance

| Phase | Who / what | Artifact | Gate |
|---|---|---|---|
| Inception | `sdlc-inception` (via the "Start here" router) | `docs/product/brief.md`, Proposed ADRs, filled placeholders | **Human approves brief** |
| Intake (factory on) | `sdlc-intake` | GitHub issue with acceptance criteria | **Human adds `factory:go`** |
| Discover | `openspec-explore` | (conversation, notes) | none |
| Specify & plan | `openspec-propose` | `openspec/changes/<id>/` | **Human approves proposal** |
| Design decisions | `sdlc-architecture-decision` | `docs/decisions/NNNN-*.md` | Human accepts ADR |
| Build & test | `openspec-apply-change` + `sdlc-tdd-implementation` | code + tests, ticked `tasks.md` | `npm run check`, tests |
| Review | `sdlc-code-review`, `sdlc-security-review` | findings fixed | none |
| Integrate | `sdlc-pr-preparation` | PR with `OpenSpec: <id>` | **CI gates + human merge** |
| Archive | `openspec-archive-change` | `openspec/specs/` updated | `spec:archived` |
| Release | `sdlc-release-notes` | `CHANGELOG.md` | Human tags / releases |

## Harness support

| Feature | Claude Code | GitHub Copilot | Antigravity |
|---|---|---|---|
| Instruction file | `CLAUDE.md` → `@AGENTS.md` | `.github/copilot-instructions.md` (generated) + `AGENTS.md` | `GEMINI.md` → `@AGENTS.md` + `AGENTS.md` (native) |
| Skills | `.claude/skills/` (mirror) | `.agents/skills/` | `.agents/skills/` |
| OpenSpec workflow | skills (`/openspec-propose` …) | skills | skills |

Re-run `npx openspec update` after upgrading OpenSpec, then `npm run skills:sync`.

## One-time repo setup (manual)
1. Protect `main`: require PR review and the `agentic-gates` and `project-ci` checks.
2. Create the `no-spec` label and limit who can apply it.
3. Add the company Skills Factory source (pending, see ADR 0004).
4. Software factory (optional, ADR 0008): set `tracker` in `.framework/factory.json`, run `npm run factory:labels`,
   and limit who can add the `factory:go` label (it approves work).

## Reusing the framework in another project

See [ADR 0006](decisions/0006-reuse-and-export.md). The framework repo is a working instance: the framework plus a
dummy use case. `.framework/manifest.json` classifies every path:

| Category | Examples | Exported? |
|---|---|---|
| `managed` | `scripts/`, skills, `agentic-gates.yml`, `docs/framework/` | Yes, as-is (replaced on upgrade) |
| `scaffold` | `AGENTS.md`, `README.md`, `package.json`, `openspec/config.yaml`, `docs/decisions/` | Yes, as placeholders from `.framework/scaffold/` |
| `generated` | `CLAUDE.md`, `GEMINI.md`, Copilot file, `.claude/skills/` | Yes, regenerated |
| `example` | `src/`, `tests/`, OpenSpec specs/changes, project ADRs | **Never** |
| `dev` | Manifest, scaffold sources, export tooling, `framework-dev.yml` | **Never** |

```bash
npm run framework:export -- ../my-new-project   # create a new project
npm run framework:test-export                    # what CI runs: export, install, gates, leak checks
```

In the new project, `npm run placeholders:check` lists every `<<REQUIRED` document to fill in. CI fails until
they are filled in, or set `"placeholderGate": "warn"` in `.framework/lock.json`.

When adding use-case files, put them under an `example` path or add a rule. `npm run framework:classify` fails
on any unclassified path. Add the use case's distinctive names to `leakStrings` so the export test catches them
if they ever appear in framework files.

## Finalising v1.0
When the framework is agreed, a human sets `status` to `published` in `.framework/manifest.json` and every framework
ADR to `Accepted`, in one commit (`npm run adrs:check` enforces that they match). From then on, accepted ADRs are
superseded, never edited.

## Later layers (not in phase 1)
MCP tool servers, an MCP workflow server that enforces phase gates, an adapter generator for
harness-specific agents/commands/hooks, and a distributable `init`/`update` CLI (ADR 0006). See ADR 0001.
