// Write the harness instruction files for every AGENTS.md (root and nested) (ADR 0002).
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { ROOT, harnessFiles, staleHarnessFiles } from './lib.mjs';

const files = harnessFiles();
for (const [path, content] of Object.entries(files)) {
  mkdirSync(dirname(join(ROOT, path)), { recursive: true });
  writeFileSync(join(ROOT, path), content);
}
for (const stale of staleHarnessFiles(files)) {
  rmSync(join(ROOT, stale));
  console.log(`removed stale ${stale}`);
}
const nested = Object.keys(files).filter((p) => p.endsWith('/CLAUDE.md')).length;
console.log(`synced harness files for AGENTS.md${nested ? ` and ${nested} nested AGENTS.md` : ''}`);
