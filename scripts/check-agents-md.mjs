// Gate: AGENTS.md files are the single instruction source; harness files only point at them (ADR 0002).
// Covers the root AGENTS.md and every nested one (e.g. apps/web/AGENTS.md, which some tools generate).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, harnessFiles, read, report, staleHarnessFiles } from './lib.mjs';

const errors = [];
const fix = 'edit the AGENTS.md, then run npm run agents:sync';

if (!existsSync(join(ROOT, 'AGENTS.md'))) errors.push('AGENTS.md is missing');
else if (read(join(ROOT, 'AGENTS.md')).trim().length < 200) errors.push('AGENTS.md looks empty');

const files = harnessFiles();
for (const [path, want] of Object.entries(files)) {
  const p = join(ROOT, path);
  if (!existsSync(p)) errors.push(`${path} is missing: ${fix}`);
  else if (read(p) !== want) {
    errors.push(want === '@AGENTS.md\n'
      ? `${path} must contain only "@AGENTS.md": ${fix}`
      : `${path} is out of sync with its AGENTS.md: ${fix}`);
  }
}
for (const stale of staleHarnessFiles(files)) errors.push(`${stale} was generated for an AGENTS.md that no longer exists: run npm run agents:sync`);

const nested = Object.keys(files).filter((p) => p.endsWith('/CLAUDE.md')).length;
report(errors, `AGENTS.md is the single instruction source; harness files in sync${nested ? ` (incl. ${nested} nested)` : ''}`);
