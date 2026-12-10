# 0003. OpenSpec for spec-driven development (Layer 2)

- Status: Proposed
- Date: 2026-12-07

## Decision
- Use [OpenSpec](https://github.com/Fission-AI/OpenSpec) for every change that alters behaviour.
- Pinned version: `@fission-ai/openspec@2.3.0` (devDependency, exact). Upgrade by ADR or PR.
- Schema: `spec-driven` (proposal → specs delta → design → tasks).
- Initialised with `--tools claude,github-copilot,antigravity --scope project`, so the OpenSpec
  workflow skills live in the repo and travel with it.
- Layout: `openspec/specs/` is the current truth; `openspec/changes/<id>/` is in-flight work;
  `openspec/changes/archive/` is history.
- Project-wide constraints for artifacts go in `openspec/config.yaml` (`context`, `rules`).
- Telemetry: run with `OPENSPEC_TELEMETRY=0` (set in CI; recommended locally).

## Lifecycle mapping
| SDLC phase | OpenSpec step | Gate |
|---|---|---|
| Discovery | `openspec-explore` | none |
| Requirements + design + plan | `openspec-propose` | Human approves the change folder in the PR |
| Build + test | `openspec-apply-change` | CI |
| Release | `openspec-archive-change` | Specs merged into `openspec/specs/` |

## Consequences
- Small fixes with no behaviour change may skip a change folder using the `no-spec` PR label.
- Security: OpenSpec 2.3.0 depends on `skills`, which pins `tar@^7`. Every `tar` 7 release has high-severity
  advisories (fixed in 8.0.2). Until upstream moves, `package.json` uses `"overrides": { "tar": "^8.1.5" }`.
  `skills` only calls `tar.x()` (unpacking downloaded skill archives), which is unchanged in `tar` 8. Verified with
  `openspec init`, `update` and `validate`. Remove the override once `skills`/OpenSpec depend on `tar` 8.
  `tar` 8 needs Node 22, so the framework requires Node 22+.
