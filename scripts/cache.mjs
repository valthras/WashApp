// Keep the checked-in worker usable directly from GitHub Pages without a bundler.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const worker = new URL('sw.js', root);
function files(dir, match) {
  return readdirSync(new URL(dir, root))
    .filter((name) => match.test(name))
    .map((name) => dir + name);
}
const assets = [
  ...files('', /\.(html|js|css|webmanifest)$/).filter((name) => name !== 'sw.js'),
  ...files('icons/', /\.(png|svg)$/),
  ...files('fonts/', /\.(woff2|css)$/),
].sort();
const hash = createHash('sha256');
for (const asset of assets)
  hash
    .update(asset)
    .update('\0')
    .update(readFileSync(new URL(asset, root)));
const revision = hash.digest('hex').slice(0, 16);
const current = readFileSync(worker, 'utf8');
const updated = current
  .replace(/const cacheName = prefix \+ 'v2[^']*';/, `const cacheName = prefix + 'v2-${revision}';`)
  .replace(/const files = \[[\s\S]*?\]\.map\(/, `const files = ${JSON.stringify(assets, null, 2)}.map(`);
if (!updated.includes('v2-' + revision) || !updated.includes(JSON.stringify(assets, null, 2)))
  throw Error('Cannot locate worker asset list or version.');
if (process.argv.includes('--check')) {
  if (updated !== current)
    throw Error('Offline files changed. Run npm run cache and commit sw.js with your changes.');
} else if (updated !== current) writeFileSync(worker, updated);
console.log(`WashApp ${revision} · ${assets.length} offline files`);
