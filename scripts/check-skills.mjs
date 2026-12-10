// Gate: every skill is valid and every mirror matches the canonical folder (ADR 0004, 0005).
import { existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { CANONICAL, MIRRORS, ROOT, frontmatter, listFiles, read, report, skillDirs } from './lib.mjs';

const errors = [];
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const skills = skillDirs(CANONICAL);
for (const s of skills) {
  const file = join(CANONICAL, s, 'SKILL.md');
  if (!existsSync(file)) { errors.push(`${s}: missing SKILL.md`); continue; }
  const fm = frontmatter(read(file));
  if (!fm) { errors.push(`${s}: SKILL.md has no YAML frontmatter`); continue; }
  if (fm.name !== s) errors.push(`${s}: frontmatter name "${fm.name}" must equal folder name`);
  if (!NAME.test(s) || s.length > 64) errors.push(`${s}: name must be kebab-case, max 64 chars`);
  if (!fm.description) errors.push(`${s}: description is required`);
  else if (fm.description.length > 1024) errors.push(`${s}: description over 1024 chars`);
}

for (const mirror of MIRRORS) {
  const rel = relative(ROOT, mirror);
  if (!existsSync(mirror)) { errors.push(`${rel} missing: run npm run skills:sync`); continue; }
  const want = skills.flatMap((s) => listFiles(join(CANONICAL, s)).map((f) => join(s, f)));
  const have = skillDirs(mirror).flatMap((s) => listFiles(join(mirror, s)).map((f) => join(s, f)));
  const drift = [
    ...want.filter((f) => !have.includes(f)).map((f) => `missing ${f}`),
    ...have.filter((f) => !want.includes(f)).map((f) => `extra ${f}`),
    ...want.filter((f) => have.includes(f) && read(join(CANONICAL, f)) !== read(join(mirror, f))).map((f) => `differs ${f}`),
  ];
  for (const d of drift) errors.push(`${rel} out of sync (${d}): edit .agents/skills, then run npm run skills:sync`);
}

report(errors, `${skills.length} skills valid; mirrors in sync`);
