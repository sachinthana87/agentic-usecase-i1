// Shared helpers for framework checks. No dependencies on purpose.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

export const ROOT = new URL('..', import.meta.url).pathname;
export const CANONICAL = join(ROOT, '.agents/skills');
export const MIRRORS = [join(ROOT, '.claude/skills')];

/** Skill folders in a skills dir (ignores dotfiles such as .openspec-target). */
export function skillDirs(dir) {
  return readdirSync(dir).filter((n) => !n.startsWith('.') && statSync(join(dir, n)).isDirectory()).sort();
}

/** All files under dir, as paths relative to dir. */
export function listFiles(dir, base = dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? listFiles(p, base) : [relative(base, p)];
  }).sort();
}

/** Minimal YAML frontmatter reader: top-level `key: value` pairs only. */
export function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^["']|["']$/g, '').trim();
  }
  return out;
}

export const read = (p) => readFileSync(p, 'utf8');

export function report(errors, okMessage) {
  if (errors.length) {
    for (const e of errors) console.error(`✗ ${e}`);
    process.exit(1);
  }
  console.log(`✓ ${okMessage}`);
}

/**
 * Build .github/copilot-instructions.md from AGENTS.md (ADR 0002).
 * Copilot code review and some IDEs read only that file, and it has no import syntax,
 * so it is a generated copy. Relative links are re-rooted for the .github/ folder.
 */
export function copilotInstructions(agentsMd) {
  const body = agentsMd.replace(/\]\((?!https?:|#|mailto:|\/)([^)]+)\)/g, '](../$1)');
  return '<!-- GENERATED from AGENTS.md by `npm run agents:sync`. Do not edit: change AGENTS.md instead. -->\n\n' + body;
}

// ---------- Framework metadata, ownership and managed blocks (ADR 0006) ----------
export const MANIFEST = '.framework/manifest.json'; // framework repo only
export const LOCK = '.framework/lock.json';         // exported projects

/** Framework metadata from the manifest (framework repo) or the lock (projects). */
export function frameworkMeta(root = ROOT) {
  for (const [file, source] of [[MANIFEST, 'manifest'], [LOCK, 'lock']]) {
    const p = join(root, file);
    if (existsSync(p)) return { source, file, ...JSON.parse(read(p)) };
  }
  return null;
}

/** Glob → RegExp. Supports **, * and ?. Patterns are repo-relative with forward slashes. */
export function globToRegExp(glob) {
  let re = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '*' && glob[i + 1] === '*') {
      i++;
      if (glob[i + 1] === '/') { i++; re += '(?:.*/)?'; } else re += '.*';
    } else if (c === '*') re += '[^/]*';
    else if (c === '?') re += '[^/]';
    else re += c.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  }
  return new RegExp(`^${re}$`);
}

/** Category of a path by ordered rules (first match wins), or null if unclassified. */
export function classify(path, rules) {
  for (const r of rules) if (r.paths.some((g) => globToRegExp(g).test(path))) return r.category;
  return null;
}

/** Files in the repo that git would track (tracked + untracked, minus ignored). */
export function repoFiles(root = ROOT) {
  try {
    return execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' })
      .split('\n').filter(Boolean).filter((f) => existsSync(join(root, f))).sort();
  } catch {
    return listFiles(root).filter((f) => !/^(node_modules|\.git)\//.test(f));
  }
}

// Markers must be a whole comment line: `<!-- framework:start -->` (Markdown) or `# framework:start` (YAML).
const START = /^\s*(<!--\s*framework:start\s*-->|#\s*framework:start)\s*$/;
const END = /^\s*(<!--\s*framework:end\s*-->|#\s*framework:end)\s*$/;

/** The managed block (marker lines included) of a file's text, or null. */
export function managedBlock(text) {
  const lines = text.split('\n');
  const s = lines.findIndex((l) => START.test(l));
  const e = lines.findIndex((l, i) => i > s && END.test(l));
  return s >= 0 && e > s ? lines.slice(s, e + 1).join('\n') : null;
}

/** Replace the managed block in `text` with `block`. */
export function withManagedBlock(text, block) {
  const current = managedBlock(text);
  if (current === null) throw new Error('no framework:start/framework:end markers');
  return text.replace(current, () => block);
}

/** Placeholder marker for documents a project must provide. */
export const PLACEHOLDER = /<<REQUIRED:[^>]*>>/g;

// ---------- Harness instruction files for every AGENTS.md (ADR 0002) ----------

const IMPORT = '@AGENTS.md\n';
const INSTRUCTIONS_DIR = '.github/instructions';
const GENERATED_MARK = 'GENERATED from ';

/** Every AGENTS.md git would track (root first), ignoring framework scaffolding. */
export function agentsMdFiles(root = ROOT) {
  return repoFiles(root)
    .filter((f) => f === 'AGENTS.md' || f.endsWith('/AGENTS.md'))
    .filter((f) => !f.startsWith('.framework/') && !/(^|\/)node_modules\//.test(f))
    .sort((a, b) => (a === 'AGENTS.md' ? -1 : b === 'AGENTS.md' ? 1 : a.localeCompare(b)));
}

/** Copilot path-specific instructions file for a nested AGENTS.md in `dir`. */
export function nestedInstructionsPath(dir) {
  return `${INSTRUCTIONS_DIR}/agents-${dir.replace(/[^A-Za-z0-9]+/g, '-')}.instructions.md`;
}

function nestedCopilotInstructions(dir, agentsMd) {
  const prefix = `../../${dir}/`;
  const body = agentsMd.replace(/\]\((?!https?:|#|mailto:|\/)([^)]+)\)/g, `](${prefix}$1)`);
  return `---\napplyTo: "${dir}/**"\n---\n<!-- ${GENERATED_MARK}${dir}/AGENTS.md by \`npm run agents:sync\`. Do not edit: change ${dir}/AGENTS.md instead. -->\n\n${body}`;
}

/**
 * The harness files every AGENTS.md needs, as { path: content }:
 * - root: CLAUDE.md and GEMINI.md import it; .github/copilot-instructions.md is a copy.
 * - nested (e.g. apps/web/AGENTS.md): CLAUDE.md and GEMINI.md next to it (Claude Code reads only CLAUDE.md),
 *   and a Copilot path-specific instructions file scoped to that folder.
 */
export function harnessFiles(root = ROOT) {
  const out = {};
  for (const f of agentsMdFiles(root)) {
    const text = read(join(root, f));
    if (f === 'AGENTS.md') {
      out['CLAUDE.md'] = IMPORT;
      out['GEMINI.md'] = IMPORT;
      out['.github/copilot-instructions.md'] = copilotInstructions(text);
    } else {
      const dir = f.slice(0, -'/AGENTS.md'.length);
      out[`${dir}/CLAUDE.md`] = IMPORT;
      out[`${dir}/GEMINI.md`] = IMPORT;
      out[nestedInstructionsPath(dir)] = nestedCopilotInstructions(dir, text);
    }
  }
  return out;
}

/**
 * Generated harness files that no AGENTS.md produces any more: Copilot instruction files carrying the
 * generated marker, and CLAUDE.md / GEMINI.md that contain only "@AGENTS.md" with no AGENTS.md beside them.
 * Hand-written files are never reported.
 */
export function staleHarnessFiles(expected, root = ROOT) {
  const stale = [];
  const dir = join(root, INSTRUCTIONS_DIR);
  if (existsSync(dir)) {
    for (const n of readdirSync(dir)) {
      const p = `${INSTRUCTIONS_DIR}/${n}`;
      if (/^agents-[^/]+\.instructions\.md$/.test(n) && !(p in expected) && read(join(root, p)).includes(GENERATED_MARK)) stale.push(p);
    }
  }
  for (const f of repoFiles(root)) {
    if (!/(^|\/)(CLAUDE|GEMINI)\.md$/.test(f) || f in expected || f.startsWith('.framework/')) continue;
    if (read(join(root, f)) === IMPORT) stale.push(f);
  }
  return stale;
}
