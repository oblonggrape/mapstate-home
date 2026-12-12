// Validate real generated URLs and prevent accidentally deploying internal files.
// Run after a build, using the same BASE_PATH as the build.
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('dist');
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const failures = [];
async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? filesIn(file) : [file];
  }));
  return nested.flat();
}
async function isFile(file) {
  try { return (await stat(file)).isFile(); } catch { return false; }
}
const files = await filesIn(root).catch(() => {
  console.error('No dist folder found. Run pnpm build first.');
  process.exit(1);
});
const htmlFiles = files.filter((file) => file.endsWith('.html'));
let checked = 0;
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const relative = path.relative(root, file).split(path.sep).join('/');
  const pagePath = relative.endsWith('index.html') ? relative.slice(0, -10) : relative;
  const pageURL = new URL(`${base}/${pagePath}`, 'https://site-check.invalid');
  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    if (/^(?:https?:|mailto:|tel:|data:|javascript:|#|\/\/)/i.test(href)) continue;
    const url = new URL(href, pageURL);
    let target = decodeURIComponent(url.pathname);
    if (base && target !== base && !target.startsWith(`${base}/`)) {
      failures.push(`${relative}: URL is missing BASE_PATH: ${href}`);
      continue;
    }
    target = target.slice(base.length).replace(/^\//, '');
    const absolute = path.resolve(root, target);
    if (absolute !== root && !absolute.startsWith(root + path.sep)) {
      failures.push(`${relative}: URL leaves the output directory: ${href}`);
      continue;
    }
    const found = await isFile(absolute) || await isFile(path.join(absolute, 'index.html'));
    if (!found) failures.push(`${relative}: missing target ${href}`);
    checked++;
  }
}
for (const file of files) {
  if (/(?:^|\/)(?:internal|templates|node_modules|\.git)(?:\/|$)/.test(path.relative(root, file).split(path.sep).join('/'))) {
    failures.push(`Private or source-only directory in build: ${path.relative(root, file)}`);
  }
}
if (!files.some((file) => file.endsWith('/pagefind/pagefind.js'))) failures.push('Search index is missing.');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`Passed: ${htmlFiles.length} HTML pages, ${checked} local links/assets, search index, and no internal/source-only directories in dist.`);
