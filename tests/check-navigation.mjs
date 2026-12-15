import assert from 'node:assert/strict';

/** Read just the body-level landmarks, apart from article headers and outlines. */
export function checkNavigation(doc, path, elements, attr) {
  const body = [...elements(doc)].find((node) => node.tagName === 'body');
  const firstLink = [...elements(body)].find((node) => node.tagName === 'a');
  const main = body.childNodes.find((node) => node.tagName === 'main');
  assert.equal(attr(firstLink, 'href'), '#main-content', path);
  assert.equal(attr(main, 'id'), 'main-content', path);
  assert.equal(attr(main, 'tabindex'), '-1', path);
  const headers = body.childNodes.filter((node) => node.tagName === 'header');
  const footers = body.childNodes.filter((node) => node.tagName === 'footer');
  assert.equal(headers.length, 1, path);
  assert.equal(footers.length, 1, path);
  const [header] = headers;
  const nodes = [...elements(header)];
  const footer = [...elements(footers[0])];
  const de = path.startsWith('/de/');
  const prefix = de ? '/de' : '';
  const route = path.slice(prefix.length);
  const languageTarget = route === '/404.html' ? '/' : route;
  const toggle = nodes.find((node) => attr(node, 'data-nav-toggle') !== undefined);
  const menu = nodes.find((node) => attr(node, 'data-nav-menu') !== undefined);
  const theme = nodes.find((node) => attr(node, 'data-theme-toggle') !== undefined);

  assert.equal(attr(toggle, 'aria-controls'), attr(menu, 'id'), path);
  assert.equal(attr(toggle, 'aria-expanded'), 'false', path);
  assert.equal(attr(toggle, 'aria-label'), de ? 'Menü' : 'Menu', path);
  assert.equal(attr(theme, 'aria-label'), de ? 'Dunkelmodus' : 'Dark mode', path);
  assert(![...elements(menu)].includes(theme), 'Keep the theme accessible with the menu closed.');

  const links = nodes.filter((node) => node.tagName === 'a');
  const languages = links.filter((node) => attr(node, 'hreflang'));
  assert.equal(languages.length, 2, path);
  for (const link of languages) {
    const lang = attr(link, 'hreflang');
    assert.equal(
      attr(link, 'href').replace(/\/$/, ''),
      ((lang === 'de' ? '/de' : '') + languageTarget).replace(/\/$/, ''),
      path,
    );
    assert.equal(
      attr(link, 'aria-current'),
      lang === (de ? 'de' : 'en') ? 'true' : undefined,
      path,
    );
  }

  const mainLinks = links.filter((node) => !attr(node, 'hreflang'));
  assert(
    mainLinks.some((link) => attr(link, 'href') === (prefix || '/')),
    path,
  );
  assert(
    mainLinks.some((link) => attr(link, 'href') === prefix + '/#about'),
    path,
  );
  const projects = mainLinks.find((link) => attr(link, 'href') === prefix + '/projects');
  const state =
    route === '/projects/' ? 'page' : route.startsWith('/projects/') ? 'true' : undefined;
  assert.equal(attr(projects, 'aria-current'), state, path);

  assert.equal(attr(header, 'tabindex'), '-1', path);
  assert(
    footer.some((node) => attr(node, 'href') === '#' + attr(header, 'id')),
    path,
  );
  const art = footer.find((node) => node.tagName === 'img');
  assert.equal(attr(art, 'alt'), '', path);
  assert.equal(attr(art, 'loading'), 'lazy', path);
}
