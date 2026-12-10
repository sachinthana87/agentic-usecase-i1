# Architecture Decision Records (project)

This project's own decisions: one file per decision, `NNNN-kebab-title.md`. Agents create them with the
`sdlc-architecture-decision` skill. The framework's decisions are in [docs/framework/decisions/](../framework/decisions/README.md).

## Lifecycle

| Status | Meaning | Editing rule |
|---|---|---|
| `Proposed` | Draft under discussion | May be edited in place; Git history is the trail |
| `Accepted` | Agreed by a human | **Never rewritten.** To change it, write a new ADR that supersedes it |
| `Superseded by NNNN` | Replaced | Only the status line changes |

Only a human decides that an ADR is `Accepted`: by editing it, or by explicitly approving it in the conversation,
after which the agent records `Accepted (approved by <who>, <date>)`. CI (`npm run adrs:check`) rejects edits to an
Accepted ADR other than its status line.

## Index

| ADR | Decision | Status |
|---|---|---|
| [0001](0001-stack-and-repository-layout.md) | Stack and repository layout | Proposed |
