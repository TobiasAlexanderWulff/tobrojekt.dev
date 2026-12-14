import { parse } from 'parse5';
import { checkProjectIndex } from './check-projects.mjs';
import { checkStory } from './check-stories.mjs';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const files = new Set(await readdir('dist', { recursive: true }));
const pages = new Map();
const links = [];
const site = 'https://tobrojekt.dev';

/** Walk the generated document, ignoring scripts and comments as sources of markup. */
function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

/** Map an extensionless route to its static file while preserving file URLs. */
function localFile(url) {
  const name = decodeURIComponent(url.pathname.slice(1));
  return files.has(join(name, 'index.html')) ? join(name, 'index.html') : name;
}

/** Both homepages must lead into the same local projects without duplicate tab stops. */
function checkHomepage(doc, localePrefix) {
  const links = [];
  let decoration = false;
  for (const node of elements(doc)) {
    const attrs = Object.fromEntries(node.attrs.map((a) => [a.name, a.value]));
    if (node.tagName === 'a') links.push(attrs.href);
    if (node.tagName === 'img' && attrs.srcset && attrs.alt === '' && attrs.width && attrs.height)
      decoration = true;
  }
  assert(decoration, 'The homepage illustration needs responsive sizes and an empty alt.');
  assert(links.includes('#projects'), 'Missing jump to selected projects.');
  assert(links.includes(localePrefix + '/projects'), 'Missing local project list.');
  const featured = links.filter((link) => link?.startsWith(localePrefix + '/projects/'));
  assert.equal(new Set(featured).size, featured.length, 'Duplicate featured links.');
  return featured.map((href) => href.slice(localePrefix.length));
}

const featuredByLocale = new Map();
for (const file of files) {
  if (!file.endsWith('index.html')) continue;
  const url = new URL('/' + file.slice(0, -10), site);
  const doc = parse(await readFile(join('dist', file), 'utf8'));
  if (file === 'index.html' || file === 'de/index.html') {
    const prefix = file.startsWith('de/') ? '/de' : '';
    featuredByLocale.set(prefix, checkHomepage(doc, prefix));
  }
  if (file === 'projects/index.html' || file === 'de/projects/index.html') {
    await checkProjectIndex(doc, file.startsWith('de/') ? '/de' : '', elements);
  }
  checkStory(doc, url.pathname, elements);
  const ids = new Set();
  const counts = new Map();
  for (const node of elements(doc)) {
    const attrs = Object.fromEntries(node.attrs.map((a) => [a.name, a.value]));
    counts.set(node.tagName, (counts.get(node.tagName) ?? 0) + 1);
    if (attrs.id) {
      assert(!ids.has(attrs.id), file + ' duplicate id ' + attrs.id);
      ids.add(attrs.id);
    }
    if (node.tagName === 'html')
      assert.equal(attrs.lang, file.startsWith('de/') ? 'de' : 'en', file);
    if (node.tagName === 'img') assert('alt' in attrs, file + ' missing alt');
    for (const value of [
      attrs.href,
      attrs.src,
      ...(attrs.srcset ?? '').split(',').map((item) => item.trim().split(/\s+/)[0]),
      attrs['data-theme-src-light'],
      attrs['data-theme-src-dark'],
    ]) {
      if (!value) continue;
      const link = new URL(value, url);
      if (link.origin === site) links.push([file, link]);
    }
  }
  for (const tag of ['main', 'title', 'h1']) assert.equal(counts.get(tag), 1, file + ' ' + tag);
  pages.set(file, ids);
}
for (const [file, url] of links) {
  const target = localFile(url);
  assert(files.has(target), file + ' broken link ' + url);
  if (url.hash && pages.has(target))
    assert(
      pages.get(target).has(decodeURIComponent(url.hash.slice(1))),
      file + ' missing anchor ' + url,
    );
}
for (const file of pages.keys()) {
  const alternate = file.startsWith('de/') ? file.slice(3) : 'de/' + file;
  assert(pages.has(alternate), file + ' missing translation ' + alternate);
}
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
for (const [, loc, href] of sitemap.matchAll(/<loc>(.*?)<\/loc>|href="([^"]+)"/g)) {
  const link = loc ?? href;
  assert(pages.has(localFile(new URL(link))), 'missing sitemap page ' + link);
}
assert.deepEqual(featuredByLocale.get(''), featuredByLocale.get('/de'));
assert(pages.has('index.html') && pages.has('de/index.html'));
assert(
  files.has('pagefind/pagefind.js') && files.has('pagefind/pagefind-entry.json'),
  'Missing search index',
);
console.log(`Checked ${pages.size} pages and ${links.length} internal links and assets.`);
