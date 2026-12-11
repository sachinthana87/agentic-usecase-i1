// Create or update the factory:* labels in the GitHub repository (ADR 0008). Uses the gh CLI.
// Usage: npm run factory:labels [-- --dry-run]
import { execFileSync } from 'node:child_process';
import { LABELS, loadConfig } from './config.mjs';

const dryRun = process.argv.includes('--dry-run');
const config = loadConfig();
if (config?.tracker !== 'github') {
  console.warn(`⚠ .framework/factory.json tracker is ${JSON.stringify(config?.tracker ?? 'missing')}, not "github": labels are only used with GitHub Issues`);
}

for (const l of LABELS) {
  const args = ['label', 'create', l.name, '--color', l.color, '--description', l.description, '--force'];
  if (dryRun) { console.log(`would run: gh ${args.map((a) => (/\s/.test(a) ? JSON.stringify(a) : a)).join(' ')}`); continue; }
  try {
    execFileSync('gh', args, { stdio: ['ignore', 'ignore', 'pipe'] });
    console.log(`✓ ${l.name}`);
  } catch (e) {
    console.error(`✗ ${l.name}: ${e.stderr?.toString().trim() || e.message}`);
    process.exitCode = 1;
  }
}
if (!dryRun && !process.exitCode) console.log('✓ factory labels in place');
