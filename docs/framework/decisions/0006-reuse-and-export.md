# 0006. Reuse: one working repo, an ownership manifest, and an export

- Status: Proposed
- Date: 2026-12-09

## Context
We build and test the framework by running a dummy use case through it in this repo. Other projects must
get only the framework, plus placeholder documents they fill in, and must never receive the dummy use case.
The harnesses only find their files at the project root (`AGENTS.md`, `.agents/skills/`, `openspec/`,
`.github/`), so the dummy use case has to live at the root too for the test to be realistic.

## Options considered
1. **Folder convention + manual copy**: no tooling / example content leaks; no upgrades.
2. **GitHub template repository**: one click / copies everything, including the example; no upgrades.
3. **Template branch + example branch**: clean template / constant merging; develop and test on different branches.
4. **Separate framework and reference-app repos**: clean split / slow cross-repo loop while in draft.
5. **Nested `examples/` folder**: common open-source layout / harness files aren't at the root, so the test isn't realistic.
6. **Ownership manifest + export script**: dogfood at the real root, exclusion enforced by CI / one-time export only.
7. **Copier / Cookiecutter generator**: placeholders; Copier also has `update` / adds Python; root can't be a working instance.
8. **Own `init`/`update` CLI package**: full control, safe upgrades, same toolchain / most work to build.
9. **Git submodule / subtree**: version pinning / files must still be copied to the root; known friction.
10. **Harness plugins / marketplaces**: native install / different for every harness (conflicts with ADR 0001).

## Decision
**Option 6 now, growing into option 8** once a second project adopts the framework.

- **This repo's root is a working instance**: the framework plus the dummy use case.
- **`.framework/manifest.json`** holds the framework's `name`, `version` and `status` (`draft` | `published`),
  and classifies every path. The first matching rule wins:

  | Category | Meaning | On export |
  |---|---|---|
  | `dev` | Tooling for developing the framework itself | Not exported |
  | `generated` | Derived from other files (`CLAUDE.md`, `GEMINI.md`, Copilot file, `.claude/skills`) | Regenerated or copied |
  | `scaffold` | Project-owned; created once | From `.framework/scaffold/<path>` if a placeholder exists, else copied as-is |
  | `managed` | Framework-owned; projects don't edit | Copied as-is; replaced on upgrade |
  | `example` | The dummy use case | **Never exported** |

- **Managed blocks.** Files shared by framework and project (`AGENTS.md`, `openspec/config.yaml`) keep the
  framework part between `framework:start` and `framework:end` markers. The export puts the current block into
  the scaffold placeholder.
- **Placeholders** are marked `<<REQUIRED: …>>`. `npm run placeholders:check` fails while any remain
  (a project can relax this to a warning in `.framework/lock.json`).
- **Exported projects** get `.framework/lock.json` recording the framework name, version and status, so they know which
  version they run.
- **Framework ADRs** live in `docs/framework/decisions/` (managed). Project ADRs live in `docs/decisions/` (scaffold).
- **Draft vs published** is `status` in the manifest, not `package.json`'s version (which belongs to the product
  once the framework is reused). When `published`, no framework ADR may be `Proposed`, and an `Accepted` ADR may
  only have its status line changed (`npm run adrs:check`, CI).
- **The framework repo's CI** (`framework-dev.yml`) fails if any file is unclassified and runs an export test:
  export to a temporary folder, assert no example paths or `leakStrings` are present, install, run the framework
  gates, and expect the placeholder gate to list the required documents.

## Consequences
- Every new path must be added to the manifest, and CI enforces it. This is deliberate friction against leaks.
- Exports are one-time copies until option 8 adds `update`. The manifest and managed blocks are already what
  `update` needs.
- Projects need Node 22+ for the framework tooling, even if the product isn't a Node project.
