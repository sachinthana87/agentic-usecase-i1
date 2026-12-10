// Gate (PRs): code changes must be backed by an OpenSpec change or carry the no-spec label (ADR 0005).
// Inputs (env): BASE_REF (e.g. origin/main), PR_BODY, PR_LABELS (comma-separated).
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, report } from './lib.mjs';

// Paths that are framework/docs/meta, not product behaviour.
const EXEMPT = [/^openspec\//, /^docs\//, /^\.agents\//, /^\.claude\//, /^\.github\//, /^scripts\//,
  /(^|\/)(AGENTS|CLAUDE|GEMINI|README|CHANGELOG|LICENSE)(\.md)?$/i, /^package(-lock)?\.json$/, /^\.gitignore$/];

const base = process.env.BASE_REF || 'origin/main';
const labels = (process.env.PR_LABELS || '').split(',').map((s) => s.trim());
const body = process.env.PR_BODY || '';

const changed = execFileSync('git', ['diff', '--name-only', `${base}...HEAD`], { cwd: ROOT, encoding: 'utf8' })
  .split('\n').filter(Boolean);
const code = changed.filter((f) => !EXEMPT.some((r) => r.test(f)));
const errors = [];

if (code.length && !labels.includes('no-spec')) {
  const touchesChange = changed.some((f) => f.startsWith('openspec/changes/'));
  const id = body.match(/^\s*OpenSpec:\s*([a-z0-9][a-z0-9-]*)\s*$/im)?.[1];
  const idExists = id && (existsSync(join(ROOT, 'openspec/changes', id))
    || execFileSync('git', ['ls-files', 'openspec/changes/archive'], { cwd: ROOT, encoding: 'utf8' }).includes(`-${id}/`));
  if (!touchesChange && !idExists) {
    errors.push(`${code.length} code file(s) changed (e.g. ${code[0]}) without an OpenSpec change.`);
    errors.push('Fix: add/update openspec/changes/<id>/, or put "OpenSpec: <change-id>" in the PR body, or ask a human for the no-spec label.');
  }
}

report(errors, code.length ? 'code changes are linked to an OpenSpec change (or labelled no-spec)' : 'no code changes; spec link not required');
