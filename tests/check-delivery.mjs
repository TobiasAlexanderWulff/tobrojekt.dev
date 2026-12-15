import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

/** Check the machine-readable URL or the explicit exclusion on each generated page. */
export function checkMetadata(doc, url, elements, attr, emptyBlog) {
  const nodes = [...elements(doc)];
  const canonical = nodes.filter((node) => attr(node, 'rel') === 'canonical');
  const robots = nodes.find((node) => node.tagName === 'meta' && attr(node, 'name') === 'robots');
  const body = nodes.find((node) => node.tagName === 'body');
  const missing = url.pathname.endsWith('/404.html');
  if (missing) {
    const prefix = url.pathname.startsWith('/de/') ? '/de' : '';
    const main = nodes.find((node) => node.tagName === 'main');
    const links = [...elements(main)].filter((node) => node.tagName === 'a');
    assert.deepEqual(
      links.map((node) => attr(node, 'href')),
      [prefix + '/projects/', prefix + '/'],
    );
  }
  if (missing || emptyBlog) {
    assert.equal(attr(robots, 'content'), 'noindex', url.href);
    assert.equal(attr(body, 'data-pagefind-ignore'), 'all', url.href);
    assert.equal(canonical.length, 0, url.href);
    return false;
  }
  assert(!robots, url.href);
  assert.equal(canonical.length, 1, url.href);
  assert.equal(attr(canonical[0], 'href'), url.href, url.href);
  return true;
}

/** Keep both sides of each locale pair in the sitemap, with the direct public directory URLs. */
async function checkSitemap(site, indexed) {
  const robots = await readFile('dist/robots.txt', 'utf8');
  assert(robots.split('\n').includes('Sitemap: ' + site + '/sitemap.xml'));
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const entries = [...sitemap.matchAll(/<url>(.*?)<\/url>/gs)];
  assert.equal(entries.length, indexed.size);
  const found = new Set();
  for (const [, entry] of entries) {
    const loc = entry.match(/<loc>(.*?)<\/loc>/)?.[1];
    assert(indexed.has(loc), 'Unexpected sitemap location ' + loc);
    found.add(loc);
    const path = new URL(loc).pathname.replace(/^\/de\//, '/');
    const links = [...entry.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)];
    assert.equal(links.length, 3, loc);
    assert.deepEqual(Object.fromEntries(links.map(([, lang, href]) => [lang, href])), {
      en: site + path,
      de: site + '/de' + path,
      'x-default': site + path,
    });
  }
  assert.deepEqual(found, indexed);
}

/** Check the actual files served by Pages, including the paused blog and retired links. */
export async function checkDelivery(site, pages, indexed) {
  await checkSitemap(site, indexed);
  const redirects = await readFile('dist/_redirects', 'utf8');
  const rules = redirects
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));
  const index = JSON.parse(await readFile('dist/pagefind/pagefind-entry.json', 'utf8'));
  for (const prefix of ['', '/de']) {
    assert(pages.has(prefix ? 'de/404.html' : '404.html'), 'Missing fallback for ' + prefix);
    assert.equal(index.languages[prefix ? 'de' : 'en'].page_count, indexed.size / 2);
    for (const source of [
      '/search',
      '/search/',
      '/tags',
      '/tags/*',
      '/projects/tobrojekt-dev',
      '/projects/tobrojekt-dev/',
    ]) {
      assert(rules.includes(`${prefix}${source} ${prefix}/projects/ 301`), source);
    }
    const paused = !indexed.has(site + prefix + '/blogs/');
    for (const source of ['/blogs', '/blogs/*']) {
      assert.equal(rules.includes(`${prefix}${source} ${prefix}/ 302`), paused, source);
    }
  }
  console.log(`Checked ${indexed.size} public URLs, redirects and both localized 404 pages.`);
}
