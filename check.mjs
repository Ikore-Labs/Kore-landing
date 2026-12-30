// Stops a launch build if any app link is missing, so no one lands on a dead button.
import { CONFIG } from './src/config.js';

if (CONFIG.launched) {
  const gaps = Object.entries(CONFIG.apps).flatMap(([app, ways]) => Object.entries(ways).filter(([, url]) => !/^https:\/\//.test(url)).map(([way]) => `apps.${app}.${way}`));
  if (gaps.length) {
    console.error(`\nNot ready to launch. Add these links in src/config.js:\n  ${gaps.join('\n  ')}\n`);
    process.exit(1);
  }
}
