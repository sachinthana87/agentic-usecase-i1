// Gate: ADR lifecycle (ADR 0006).
// - Framework status (manifest or lock) must be "draft" or "published".
// - draft: framework ADRs must not be Accepted yet. published: none may still be Proposed.
// - With BASE_REF set (PRs): an Accepted ADR may only have its Status line changed.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, frameworkMeta, read, report } from './lib.mjs';

const errors = [];
const STATUS = /^- Status:\s*(.+)$/m;
const status = (text) => text.match(STATUS)?.[1].trim() ?? '';
const ADR = /^docs\/(framework\/)?decisions\/\d{4}-[^/]+\.md$/;

const meta = frameworkMeta();
if (!meta) errors.push('no .framework/manifest.json or .framework/lock.json');
else if (!['draft', 'published'].includes(meta.status)) errors.push(`framework status must be "draft" or "published", got "${meta.status}"`);
else {
  const dir = join(ROOT, 'docs/framework/decisions');
  const adrs = existsSync(dir) ? readdirSync(dir).filter((f) => /^\d{4}-.*\.md$/.test(f)) : [];
  for (const f of adrs) {
    const s = status(read(join(dir, f)));
    if (meta.status === 'draft' && /^Accepted/.test(s)) errors.push(`${f} is Accepted but the framework is still draft (set status to published in the same change)`);
    if (meta.status === 'published' && /^Proposed/.test(s)) errors.push(`${f} is still Proposed but the framework is published`);
  }
}

const base = process.env.BASE_REF;
if (base) {
  const changed = execFileSync('git', ['diff', '--name-only', '--diff-filter=MD', `${base}...HEAD`], { cwd: ROOT, encoding: 'utf8' })
    .split('\n').filter((f) => ADR.test(f));
  for (const f of changed) {
    let before;
    try { before = execFileSync('git', ['show', `${base}:${f}`], { cwd: ROOT, encoding: 'utf8' }); } catch { continue; }
    if (!/^Accepted/.test(status(before))) continue;
    if (!existsSync(join(ROOT, f))) { errors.push(`${f} is Accepted and must not be deleted; supersede it instead`); continue; }
    const strip = (t) => t.replace(STATUS, '');
    if (strip(before) !== strip(read(join(ROOT, f)))) errors.push(`${f} is Accepted: only its Status line may change. Write a new ADR that supersedes it`);
  }
}

report(errors, `ADR lifecycle ok (framework ${meta?.status ?? '?'}${base ? `; accepted ADRs unchanged vs ${base}` : ''})`);
