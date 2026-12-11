# Factory issue body

Use exactly these `###` headings, in this order. They match the fields of
`.github/ISSUE_TEMPLATE/factory-feature.yml`, so issues created by an agent and by hand read the same way, and
code can parse them later. Write `_No response_` under an optional heading that has nothing.

```markdown
### Summary

<One sentence: what someone will be able to do, or what will be fixed.>

### Type

<Feature | Bug | Change to existing behaviour | Maintenance>

### Problem

<Who needs this and why. For a bug: what happens, what should happen, and how to reproduce it.>

### Acceptance criteria

- [ ] **<short name>**: Given <context>, when <action>, then <observable result>.
- [ ] **<short name>**: Given …, when …, then ….

### Out of scope

- <What this issue deliberately does not do.>

### Assumptions

- <What was assumed rather than stated by the user, and why.>

### Open questions

_No response_

### Risk

<Low | Medium | High> — <one line: what could break, and the areas it touches (e.g. data, auth, infrastructure, CI, dependencies)>

### Related

<Links: product brief increment, specs (`openspec/specs/<capability>`), ADRs, other issues. `_No response_` if none.>
```

## Rules
- **Acceptance criteria** are the contract: each one is observable and testable, and becomes at least one OpenSpec
  scenario and one test. No "should be fast" or "works well": give a number or an example.
- **Open questions** must be empty for an issue to be ready. If something can't be answered now, either make it
  an explicit assumption or move it out of scope.
- **Risk** is a first estimate from intake. Later automation decides risk by rules and may only raise it.
- Never paste secrets, personal data or credentials into an issue.
