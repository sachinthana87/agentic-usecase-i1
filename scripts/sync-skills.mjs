// Mirror .agents/skills (canonical) into harness folders that don't read it (ADR 0004).
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { CANONICAL, MIRRORS, skillDirs } from './lib.mjs';

const skills = skillDirs(CANONICAL);
for (const mirror of MIRRORS) {
  mkdirSync(mirror, { recursive: true });
  for (const stale of skillDirs(mirror).filter((s) => !skills.includes(s))) {
    rmSync(join(mirror, stale), { recursive: true });
    console.log(`removed ${stale} from ${mirror}`);
  }
  for (const s of skills) {
    const dest = join(mirror, s);
    if (existsSync(dest)) rmSync(dest, { recursive: true });
    cpSync(join(CANONICAL, s), dest, { recursive: true });
  }
  console.log(`synced ${skills.length} skills → ${mirror}`);
}
