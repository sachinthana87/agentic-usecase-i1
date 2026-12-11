// Software factory configuration (ADR 0008): .framework/factory.json, project-owned.
// tracker "none" (the default) keeps the factory off and the interactive flow unchanged.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, read } from '../lib.mjs';

export const CONFIG_PATH = '.framework/factory.json';
export const TRACKERS = ['none', 'github'];
export const AUTONOMY_LEVELS = ['L0', 'L1', 'L2', 'L3'];
export const SUPPORTED_AUTONOMY = ['L0']; // raised as the factory gains those capabilities
export const LIMIT_KEYS = ['maxAttempts', 'maxFixLoops', 'maxReviewLoops', 'maxMinutesPerRun', 'maxCostUsdPerRun'];

export const LABELS = [
  { name: 'factory:go', color: '0e8a16', description: 'Approved by a human: the factory may start work' },
  { name: 'factory:needs-info', color: 'fbca04', description: 'Waiting for an answer from a human' },
  { name: 'factory:running', color: '1d76db', description: 'The factory is working on this' },
  { name: 'factory:needs-human', color: 'd93f0b', description: 'Finished or stuck: needs a human decision' },
  { name: 'factory:failed', color: 'b60205', description: 'The factory gave up: reasons are in a comment' },
];

/** The parsed config, or null when the file doesn't exist (factory off). Throws on invalid JSON. */
export function loadConfig(root = ROOT) {
  const p = join(root, CONFIG_PATH);
  return existsSync(p) ? JSON.parse(read(p)) : null;
}

/** Validation errors for a parsed config (empty when valid). */
export function validateConfig(c) {
  const errors = [];
  const allowed = new Set(['$comment', 'tracker', 'autonomy', 'trustedAuthors', 'limits']);
  if (typeof c !== 'object' || c === null || Array.isArray(c)) return ['must be a JSON object'];
  for (const k of Object.keys(c)) if (!allowed.has(k)) errors.push(`unknown setting "${k}"`);
  if (!TRACKERS.includes(c.tracker)) errors.push(`tracker must be one of ${TRACKERS.join(', ')} (got ${JSON.stringify(c.tracker)})`);
  if (!AUTONOMY_LEVELS.includes(c.autonomy)) errors.push(`autonomy must be one of ${AUTONOMY_LEVELS.join(', ')}`);
  else if (!SUPPORTED_AUTONOMY.includes(c.autonomy)) errors.push(`autonomy ${c.autonomy} is not supported by this framework version yet (supported: ${SUPPORTED_AUTONOMY.join(', ')})`);
  if (!Array.isArray(c.trustedAuthors) || c.trustedAuthors.some((a) => typeof a !== 'string' || !a.trim())) {
    errors.push('trustedAuthors must be a list of user names (may be empty)');
  }
  const limits = c.limits;
  if (typeof limits !== 'object' || limits === null || Array.isArray(limits)) errors.push('limits must be an object');
  else {
    for (const k of Object.keys(limits)) if (!LIMIT_KEYS.includes(k)) errors.push(`unknown limit "${k}"`);
    for (const k of LIMIT_KEYS) {
      if (!(Number.isFinite(limits[k]) && limits[k] > 0)) errors.push(`limits.${k} must be a positive number`);
    }
  }
  return errors;
}
