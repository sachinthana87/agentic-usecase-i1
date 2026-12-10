---
name: sdlc-architecture-decision
description: Record a significant technical decision as an Architecture Decision Record (ADR) in docs/decisions/. Use when choosing between technologies, patterns, data models, APIs or infrastructure; when a design.md makes a hard-to-reverse choice; or when the user asks to "write an ADR", "record this decision" or "document why we chose X".
metadata:
  framework: agentic-sdlc
  phase: design
  version: "0.1"
---

# Architecture decision record

An ADR captures one decision, why it was made, and what it costs. It is written for a reader a year
from now who wasn't there.

Project ADRs live in `docs/decisions/`. The framework's own ADRs live in `docs/framework/decisions/`; they
are managed by the framework, so change them only in the framework repository.

## When an ADR is needed
- The choice is hard or expensive to reverse (data store, public API shape, framework, auth model).
- Reasonable engineers would disagree, or alternatives were seriously considered.
- It constrains future work across more than one change.

Not needed for choices local to one change that are easy to undo; put those in the change's `design.md`.

## Steps
1. Read `docs/decisions/README.md` and list existing ADRs. If one already covers this:
   - status `Proposed`: **edit it in place** (it is still a draft);
   - status `Accepted`: reference it, or **supersede** it with a new ADR. Never rewrite an accepted ADR's decision.
2. For a new ADR, pick the next number (`NNNN`, zero-padded) and a short kebab-case title.
3. Write `docs/decisions/NNNN-title.md` using the template below.
4. Add a row to the table in `docs/decisions/README.md`.
5. If superseding, set the old ADR's status to `Superseded by NNNN` (the only edit allowed to it).
6. Link the ADR from the OpenSpec change's `design.md` if one is in flight.
7. Status starts as `Proposed`. It becomes `Accepted` only by a human decision:
   - the user **explicitly approves that ADR in the conversation** (by number or name, or "approve the ADRs" when
     you've just listed them): then set `- Status: Accepted (approved by <who>, <YYYY-MM-DD>)` yourself. Don't ask
     the user to edit the file;
   - or the user edits the status themselves.

   Never accept an ADR on your own judgment, and never treat approval of something else (a plan, a brief, a PR)
   as approval of an ADR unless the user says so. If they approve only some, accept only those.

## Template
```markdown
# NNNN. <Decision as a short statement>

- Status: Proposed
- Date: YYYY-MM-DD
- Related: <OpenSpec change id, other ADRs>

## Context
<The forces at play: requirements, constraints, what prompted this. Facts, not opinions.>

## Options considered
1. **<Option>**: <pros> / <cons>
2. **<Option>**: <pros> / <cons>

## Decision
<What we will do, stated plainly.>

## Consequences
<What becomes easier, what becomes harder, follow-up work, risks accepted.>
```

## Quality bar
- The decision fits in one sentence.
- At least two real options, including "do nothing" if that is viable.
- Consequences include at least one downside. If there is none, you haven't looked hard enough.
