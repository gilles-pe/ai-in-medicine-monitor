import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MONITOR_PACKAGE_FILES } from '../lib/monitor-export.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
// Relative links are checked against the project-site path so they keep working
// both at https://gilles-pe.github.io/ai-in-medicine-monitor/ and at the custom
// domain root https://ai.gillespenning.com/ (GitHub Pages serves this project there).
// Canonical, Open Graph, sitemap and JSON-LD use the custom-domain origin.
const base = new URL('https://gilles-pe.github.io/ai-in-medicine-monitor/');
const CANONICAL = 'https://ai.gillespenning.com/';
let checked = 0;

async function localTarget(reference, source) {
  if (!reference || /^(?:#|mailto:|data:|https?:)/i.test(reference)) return;
  const url = new URL(reference.replaceAll('&amp;', '&'), new URL(source, base));
  assert.ok(url.origin === base.origin && url.pathname.startsWith(base.pathname), `${source}: path leaves the project site: ${reference}`);
  let filename = path.join(root, decodeURIComponent(url.pathname.slice(base.pathname.length)));
  if ((await stat(filename)).isDirectory()) filename = path.join(filename, 'index.html');
  assert.ok((await stat(filename)).isFile(), `${source}: missing ${reference}`);
  checked++;
}

async function walk(folder) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const filename = path.join(folder, entry.name);
    if (entry.isDirectory()) { await walk(filename); continue; }
    const relative = path.relative(root, filename).split(path.sep).join('/');
    if (entry.name.endsWith('.html')) {
      const text = await readFile(filename, 'utf8');
      for (const match of text.matchAll(/<link rel="canonical" href="([^"]+)"/g)) {
        assert.ok(match[1].startsWith(CANONICAL), `${relative}: canonical must use ${CANONICAL}`);
      }
      assert.ok(!text.includes('fonts.googleapis.com'), `${relative}: external font host`);
      for (const match of text.matchAll(/(?:href|src)="([^"]+)"/g)) await localTarget(match[1], relative);
    } else if (entry.name.endsWith('.js')) {
      const text = await readFile(filename, 'utf8');
      for (const match of text.matchAll(/\b(?:from\s*|import\s*)['"](\.{1,2}\/[^'"]+)['"]/g)) await localTarget(match[1], relative);
    }
  }
}

await walk(root);
for (const filename of MONITOR_PACKAGE_FILES) await localTarget('./' + filename, 'index.html');
await localTarget('./news/?lang=en', 'index.html');
await localTarget('../?lang=de', 'news/index.html');
await stat(path.join(root, '.nojekyll'));
await stat(path.join(root, 'robots.txt'));
await stat(path.join(root, 'sitemap.xml'));
await stat(path.join(root, 'og-image.png'));
for (const name of ['favicon.ico','favicon-16.png','favicon-32.png','favicon-48.png','apple-touch-icon.png','icon-192.png','site.webmanifest']) await stat(path.join(root,name));
const home = await readFile(path.join(root, 'index.html'), 'utf8');
assert.match(home, /href="\.\/favicon\.ico\?v=20261120"/);
assert.match(home, /rel="apple-touch-icon"/);
const news = await readFile(path.join(root, 'news/index.html'), 'utf8');
const newsEntry = news.match(/src="\.\/(news\.([a-f0-9]{12})\.js)"/);
assert.ok(newsEntry, 'News archive must use a versioned module');
const archiveModule = await readFile(path.join(root, 'news', newsEntry[1]), 'utf8');
assert.ok(archiveModule.includes("'../data/news." + newsEntry[2] + ".json'"), 'Archive module and news data must use the same release version');
const homeEntry = home.match(/src="\.\/(app\.[a-f0-9]{12}\.js)"/);
assert.ok(homeEntry, 'Dashboard must use a versioned module');
const dashboardModule = await readFile(path.join(root, homeEntry[1]), 'utf8');
assert.ok(dashboardModule.includes("'./data/news." + newsEntry[2] + ".json'"), 'Dashboard and archive must load the same released news data');
const robots = await readFile(path.join(root, 'robots.txt'), 'utf8');
const sitemap = await readFile(path.join(root, 'sitemap.xml'), 'utf8');
assert.match(robots, new RegExp('Sitemap: ' + CANONICAL.replace(/[.]/g, '\\.') + 'sitemap\\.xml'));
assert.match(sitemap, new RegExp('<loc>' + CANONICAL.replace(/[.]/g, '\\.')));
console.log(`GitHub Pages: ${checked} local paths checked. Relative assets stay inside /ai-in-medicine-monitor/; public URLs use ${CANONICAL}.`);
