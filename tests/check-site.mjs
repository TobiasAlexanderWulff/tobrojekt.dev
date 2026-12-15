import { parse } from 'parse5';
import { checkProjectIndex } from './check-projects.mjs';
import { checkNavigation } from './check-navigation.mjs';
import { checkStory } from './check-stories.mjs';
import { checkDelivery, checkMetadata } from './check-delivery.mjs';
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

/** Read a rendered attribute without confusing a missing value with an empty alt. */
function attr(node, name) {
  return node.attrs.find((attribute) => attribute.name === name)?.value;
}

/** Check the profile separately from the selected projects, including its optional story link. */
function checkAbout(section, prefix) {
  const de = prefix === '/de';
  const content = [...elements(section)];
  /** Find the elements belonging to this section only. */
  const only = (tag) => content.filter((node) => node.tagName === tag);
  assert.equal(attr(section, 'aria-labelledby'), 'about-heading');
  assert.equal(attr(only('h2')[0], 'id'), 'about-heading');
  assert.equal(only('dt').length, 3);
  assert.equal(only('dd').length, 3);
  assert.equal(only('img').length, 1, 'Use one responsive image for both desk variants.');
  const [image] = only('img');
  const [source] = only('source');
  assert.equal(attr(image, 'alt'), '');
  assert.equal(attr(image, 'loading'), 'lazy');
  assert(attr(image, 'width') && attr(image, 'height'));
  assert.equal(attr(source, 'data-theme-image'), 'dark');
  assert.equal(attr(source, 'media'), 'not all');
  assert(attr(source, 'srcset') && attr(image, 'srcset'));
  assert.notEqual(attr(source, 'srcset'), attr(image, 'srcset'));
  const published = files.has((de ? 'de/' : '') + 'projects/tetris/index.html');
  const chapter = de ? 'wann-klingt-eine-combo-gut' : 'what-should-a-combo-sound-like';
  const story = prefix + '/projects/tetris#' + chapter;
  assert.deepEqual(
    only('a').map((link) => attr(link, 'href')),
    published ? [story] : [],
  );
}

/** Both homepages must lead into the same local projects without duplicate tab stops. */
function checkHomepage(doc, localePrefix) {
  const nodes = [...elements(doc)];
  /** Find an anchored section of the home page. */
  const section = (id) => nodes.find((node) => attr(node, 'id') === id);
  const links = nodes.filter((node) => node.tagName === 'a').map((link) => attr(link, 'href'));
  const hero = nodes.find((node) => attr(node, 'aria-labelledby') === 'intro-title');
  const image = [...elements(hero)].find((node) => node.tagName === 'img');
  assert(attr(image, 'srcset') && attr(image, 'width') && attr(image, 'height'));
  assert.equal(attr(image, 'alt'), '');
  assert(links.includes('#projects'), 'Missing jump to selected projects.');
  assert(links.includes(localePrefix + '/projects'), 'Missing local project list.');
  assert(links.includes(localePrefix + '/#about'), 'Missing localized profile link.');
  checkAbout(section('about'), localePrefix);
  const featured = [...elements(section('projects'))]
    .filter((node) => node.tagName === 'a')
    .map((node) => attr(node, 'href'))
    .filter((link) => link?.startsWith(localePrefix + '/projects/'));
  assert.equal(new Set(featured).size, featured.length, 'Duplicate featured links.');
  return featured.map((href) => href.slice(localePrefix.length));
}

/** Keep responsive previews and the unmodified public images reachable independently. */
function checkProjectImage(attrs, file) {
  assert(attrs.width && attrs.height && attrs.sizes, file + ' incomplete preview dimensions');
  assert.equal(attrs.loading, 'lazy', file);
  const variants = attrs.srcset?.split(',') ?? [];
  assert(variants.length >= 2, file + ' missing image sizes');
  for (const variant of variants) assert.match(variant.trim(), /\.webp \d+w$/, file);
}

/** An empty blog index should give visitors one way back to the work. */
function checkBlogIndex(doc, file) {
  const main = [...elements(doc)].find((node) => node.tagName === 'main');
  const nodes = [...elements(main)];
  const prefix = file.startsWith('de/') ? '/de/' : '/';
  const empty = ![...files].some(
    (item) =>
      item.startsWith(prefix.slice(1) + 'blogs/') && item !== file && item.endsWith('/index.html'),
  );
  if (empty) {
    assert.equal(nodes.filter((node) => node.tagName === 'p').length, 1, file);
    const links = nodes.filter((node) => node.tagName === 'a');
    assert.deepEqual(
      links.map((node) => attr(node, 'href')),
      [prefix + 'projects'],
      file,
    );
  }
  return empty;
}

const featuredByLocale = new Map();
const indexed = new Set();
for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const url = new URL('/' + file.replace(/index\.html$/, ''), site);
  const doc = parse(await readFile(join('dist', file), 'utf8'), {
    /** Reject duplicates before the HTML parser silently discards them. */
    onParseError(issue) {
      assert.notEqual(
        issue.code,
        'duplicate-attribute',
        file + ' duplicate attribute at ' + issue.startOffset,
      );
    },
  });
  if (file === 'index.html' || file === 'de/index.html') {
    const prefix = file.startsWith('de/') ? '/de' : '';
    featuredByLocale.set(prefix, checkHomepage(doc, prefix));
  }
  if (file === 'projects/index.html' || file === 'de/projects/index.html') {
    await checkProjectIndex(doc, file.startsWith('de/') ? '/de' : '', elements);
  }
  const emptyBlog =
    (file === 'blogs/index.html' || file === 'de/blogs/index.html') && checkBlogIndex(doc, file);
  if (checkMetadata(doc, url, elements, attr, emptyBlog)) indexed.add(url.href);
  checkNavigation(doc, url.pathname, elements, attr);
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
    if (node.tagName === 'img') {
      assert('alt' in attrs, file + ' missing alt');
      if (/^\/projects\/(tetris|spline-vgp-projekt)\/[^/]+\.png$/.test(attrs.src)) {
        checkProjectImage(attrs, file);
      }
    }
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
await checkDelivery(site, pages, indexed);
assert.deepEqual(featuredByLocale.get(''), featuredByLocale.get('/de'));
assert(pages.has('index.html') && pages.has('de/index.html'));
assert(
  files.has('pagefind/pagefind.js') && files.has('pagefind/pagefind-entry.json'),
  'Missing search index',
);
console.log(`Checked ${pages.size} pages and ${links.length} internal links and assets.`);
