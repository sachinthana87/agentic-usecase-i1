# 0001. Layered, harness-agnostic agentic SDLC framework

- Status: Proposed
- Date: 2026-12-07

## Context
We want agents to drive the whole software delivery life cycle, and the same framework must work in
any modern harness: Claude Code, GitHub Copilot, Google Antigravity, and whatever comes next. The
harnesses agree on very little: subagents, slash commands and hooks are all in different formats.
They do agree on MCP, AGENTS.md, Agent Skills (`SKILL.md`), files on disk, and git/CI.

## Decision
Build the framework in layers, only on what every harness shares:

| Layer | What | Phase |
|---|---|---|
| 1. Instructions | `AGENTS.md` | **1 (now)** |
| 2. Orchestration | Spec-driven phases, artifacts on disk (OpenSpec) | **1 (now)** |
| 3. Capabilities | Agent Skills per lifecycle phase | **1 (now)** |
| Enforcement | CI gates | **1 (now)** |
| Tools | MCP servers (issue tracker, docs, DB…) | later |
| Workflow server | MCP server that enforces phase gates | later |
| Adapters | Generator for harness-specific agents/commands/hooks | later |
| Distribution | Package / plugin that scaffolds this into any repo | later |

The files on disk are the source of truth, so work can move between harnesses mid-flow.

## Consequences
- No harness-specific features in phase 1 beyond thin pointer files.
- Later layers can be added without changing phase 1.
