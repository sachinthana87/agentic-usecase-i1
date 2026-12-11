// Gate: .framework/factory.json, if present, is a valid software factory configuration (ADR 0008).
import { CONFIG_PATH, loadConfig, validateConfig } from './factory/config.mjs';
import { report } from './lib.mjs';

let config;
try { config = loadConfig(); } catch (e) { report([`${CONFIG_PATH} is not valid JSON: ${e.message}`], ''); }
if (config === null) {
  console.log(`✓ no ${CONFIG_PATH}: software factory off`);
} else {
  report(validateConfig(config).map((e) => `${CONFIG_PATH}: ${e}`),
    `${CONFIG_PATH} valid (tracker: ${config.tracker}, autonomy: ${config.autonomy})`);
}
