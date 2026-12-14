import assert from 'node:assert/strict';

/** Read visible text without depending on the wrapping or the non-breaking spaces in percentages. */
function text(node) {
  if (node.nodeName === '#text') return node.value;
  return node.childNodes.map(text).join('').replace(/\s+/gu, ' ').trim();
}

/** Get an HTML attribute without treating an empty boolean attribute as missing. */
function attr(node, name) {
  return node.attrs.find((attribute) => attribute.name === name)?.value;
}

/** Test both localized story layouts when the project is public and has a generated route. */
export function checkStory(doc, path, elements) {
  const match = path.match(/^\/(de\/)?projects\/(tetris|pca-covariance-forecasting)\/$/);
  if (!match) return;
  const de = Boolean(match[1]);
  const article = [...elements(doc)].find((node) => node.tagName === 'article');
  assert(article, path);
  const nodes = [...elements(article)];
  const links = nodes.filter((node) => node.tagName === 'a');
  const sections = nodes.filter((node) => ['h2', 'h3'].includes(node.tagName) && attr(node, 'id'));
  const contents = links.filter((node) => attr(node, 'data-toc-link') !== undefined);
  assert(sections.length > 0, path + ' lost the article');
  assert.deepEqual(
    contents.map((node) => attr(node, 'href')),
    sections.map((node) => '#' + attr(node, 'id')),
    path,
  );
  assert.deepEqual(contents.map(text), sections.map(text), path);
  assert.equal(attr(links[0], 'href'), de ? '/de/projects' : '/projects', path);

  const frames = nodes.filter((node) => node.tagName === 'iframe');
  if (match[2] === 'tetris') {
    assert.equal(frames.length, 1, path);
    assert(attr(frames[0], 'title'));
    assert.equal(attr(frames[0], 'src'), 'https://tetris.tobrojekt.dev/');
    const repo = 'https://github.com/TobiasAlexanderWulff/tetris';
    for (const href of [attr(frames[0], 'src'), repo, repo + '/releases/tag/v2.0.0']) {
      const link = links.find((node) => attr(node, 'href') === href);
      assert(link, path + ' lost ' + href);
      assert.equal(attr(link, 'target'), '_blank');
      assert(attr(link, 'rel').split(' ').includes('noopener'));
    }
    const gallery = links.filter((node) => attr(node, 'data-gallery-open') !== undefined);
    assert.equal(gallery.length, 3, path);
    assert.match(attr(gallery[0], 'aria-label'), de ? /zehnten/ : /tenth/);
    return;
  }

  assert.equal(frames.length, 0, path);
  const target = de ? '#ergebnisse-einordnen' : '#interpreting-the-results';
  assert.equal(attr(links[1], 'href'), target, path);
  const figure = nodes.find((node) => node.tagName === 'figure');
  const prose = nodes.find((node) => attr(node, 'class')?.split(' ').includes('content-prose'));
  assert(figure && prose, path);
  const comparison = text(figure);
  const report = text(prose);
  const measures = de ? ['8.784', '22,70 %', '35,3 %'] : ['8,784', '22.70%', '35.3%'];
  for (const value of measures) {
    assert(
      comparison.includes(value) && report.includes(value),
      path + ' inconsistent result ' + value,
    );
  }
  assert.match(comparison, /RMSE/);
  const values = [...elements(figure)].filter((node) => node.tagName === 'dd').map(text);
  assert.deepEqual(values, ['100', de ? '77,30' : '77.30'], path);
}
