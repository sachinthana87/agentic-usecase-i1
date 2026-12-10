// Gate: project documents still marked <<REQUIRED: ...>> must be filled in (ADR 0006).
// Scans project-owned files only (not framework-managed, generated or dev files).
// Projects can relax this to a warning: set "placeholderGate": "warn" in .framework/lock.json.
import { join } from 'node:path';
import { PLACEHOLDER, ROOT, classify, frameworkMeta, read, repoFiles, report } from './lib.mjs';

const meta = frameworkMeta();
const rules = meta?.rules ?? [];
const SKIP = new Set(['managed', 'generated', 'dev']);
const found = [];

for (const f of repoFiles()) {
  if (SKIP.has(classify(f, rules))) continue;
  let text;
  try { text = read(join(ROOT, f)); } catch { continue; }
  if (text.includes('\0')) continue; // binary
  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(PLACEHOLDER)) found.push(`${f}:${i + 1}  ${m[0]}`);
  });
}

if (found.length && meta?.placeholderGate === 'warn') {
  for (const f of found) console.warn(`⚠ ${f}`);
  console.log(`⚠ ${found.length} required placeholder(s) still to fill in (placeholderGate: warn)`);
} else {
  report(found.map((f) => `placeholder not filled in: ${f}`), 'no required placeholders left');
}
