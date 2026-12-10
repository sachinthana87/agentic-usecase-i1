# 0000. Adopt the agentic SDLC framework

- Status: Proposed
- Date: 2026-12-10

## Context
The project is a small web app built with the help of coding agents. The framework gives every change a reviewed spec, tests and CI gates, so agent-written work stays reviewable. No constraints beyond the framework's own.

## Decision
Adopt the agentic SDLC framework at the version recorded in `.framework/lock.json`. Its own decisions are
in `docs/framework/decisions/`; this project's decisions are in `docs/decisions/`.

## Consequences
- Behaviour changes go through OpenSpec; CI enforces the framework gates.
- Claude Code is the harness in use so far; there are no deviations from the framework.
