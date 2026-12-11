---
name: sdlc-inception
description: Turn a vague idea into an approved product brief and a first small increment, before any code is written. Use when a user wants to build something new or "get started" and the project is not set up yet (no approved docs/product/brief.md); when they describe an idea without clear requirements; or when they ask what to build first. Also use to revisit the brief when the user's direction changes significantly.
metadata:
  framework: agentic-sdlc
  phase: inception
  version: "0.1"
---

# Inception: from a vague idea to a first increment

Users often start with a sentence ("I want a small web app on Google Cloud…") and discover the rest as they go.
Your job is **not** to extract a full specification. It is to understand enough to take a small, safe first step,
make every assumption visible, and leave a trail that later steps can build on.

## Principles
- **Smallest useful next step.** Plan the first increment in detail and the rest only as a rough backlog.
- **Decide just in time.** Make only the decisions the first increment needs; leave the rest open on purpose.
- **Visible assumptions.** Anything you assume goes in the brief, where the user can see and challenge it.
- **Few questions, high impact.** Ask at most five per round, most important first.
- **Defaults are for technical choices only.** For questions about what the product does or who it's for, offer a
  few example directions but don't recommend one, and never recommend leaving it undecided. If the user can't say
  yet, record it under **Open** and plan a walking skeleton that doesn't depend on it.
- **No building yet.** No application code, no `create-next-app`/framework generators, no cloud resources, no
  infrastructure commands during inception. Documents only.

## Steps

0. **Work on a branch** (`docs/inception`, created from `main`; see Git in `AGENTS.md`) and commit the documents
   as you write them.
1. **Read the current state.** `docs/product/brief.md` (if any), the project section of `AGENTS.md`, `README.md`,
   `docs/decisions/`, `openspec list` and `openspec list --specs`. If a brief already exists, you are **revisiting**
   it: update it rather than starting over (step 8).
2. **Play back what you heard** in two or three sentences, including what you think the user *didn't* say.
3. **Ask the first round of questions.** Choose from the list below the ones whose answers would change the first
   increment. Offer a default for technical questions ("If you're not sure, I'll assume X"); for product questions,
   offer examples without a recommendation. Don't ask about things that can wait.
   - What should the first usable version let someone do? Who is that person?
   - Any hard constraints: cloud or platform, compliance, data sensitivity, budget, deadline?
   - Technology preferences or skills in the team? (Respect stated ones; don't introduce new ones without reason.)
   - Where will the code and CI live (e.g. GitHub)? Who can approve and deploy?
   - What would make this a success, and how would we know?
4. **Write the brief** at `docs/product/brief.md` from [references/brief-template.md](references/brief-template.md).
   Sort every fact into **Known** (the user said it), **Assumed** (you chose it; it says why), or **Open** (nobody
   knows yet; it says when it needs answering).
5. **Propose only the decisions the first increment needs** as `Proposed` ADRs in `docs/decisions/` with the
   `sdlc-architecture-decision` skill (typically stack and repository layout). If the user has already answered
   something a later increment needs (hosting, deployment, database…), record it in the brief as **Known** and write
   its ADR when that increment starts, not now.
6. **Fill in the project placeholders** (`<<REQUIRED: …>>` markers) in the project section of `AGENTS.md`,
   `README.md`, the `context` in `openspec/config.yaml`, `package.json` (`name`, `description`) and
   `docs/decisions/0000-*.md` and `.github/workflows/project-ci.yml`, using only what is Known or Assumed.
   (Product CI usually stays `TBD:` at inception; the first increment that adds code fills it in.)
   If the user wants work tracked as GitHub issues (the software factory, ADR 0008), set `tracker` to `github` in
   `.framework/factory.json` and offer to run `npm run factory:labels` (ask first: it changes the GitHub repo). If something genuinely isn't known yet, replace
   the marker with `TBD: <question>` and list it under **Open** in the brief. Never just delete a marker.
   Don't touch anything between `framework:start` and `framework:end`, and don't repeat framework rules (approvals,
   cloud safety, checks) in project documents: they already apply everywhere. After editing `AGENTS.md`, run
   `npm run agents:sync` (it regenerates `CLAUDE.md`, `GEMINI.md` and `.github/copilot-instructions.md`).
7. **Propose an increment backlog**: three to six thin, end-to-end slices in the brief, each something a user could
   see or try. The first is usually a **walking skeleton** (the thinnest path through every part, doing almost
   nothing). Each slice becomes an OpenSpec change later; don't create the changes now.
8. **When revisiting** (the user reveals something new or changes direction): update Known/Assumed/Open, adjust the
   backlog, add a line to the brief's **Changes** log, and update or supersede affected ADRs (Proposed ADRs are
   edited in place). Keep it short; don't redo inception.
9. **Stop and ask for approval.** Summarise the brief, the proposed ADRs and the first increment, list the open
   questions that block it (if any), and ask the user to approve. Run `npm run check` first.
10. **Record the approval.** When the user explicitly approves, set the brief's status to
    `Approved (by <who>, <YYYY-MM-DD>)` and set each ADR they approved to `Accepted` (see
    `sdlc-architecture-decision`, step 7). Don't ask them to edit files. Only after approval does the first increment
    go to `openspec-propose`.

## Done when
- `docs/product/brief.md` exists, with Known / Assumed / Open and a backlog whose first item is concrete.
- No `<<REQUIRED` markers remain in project documents (`npm run placeholders:check` passes).
- The decisions the first increment needs exist as Proposed ADRs.
- `npm run check` passes, and the user has approved, or has been asked to approve, the next step.
- Once approved: the brief says `Approved`, and the approved ADRs say `Accepted`.
