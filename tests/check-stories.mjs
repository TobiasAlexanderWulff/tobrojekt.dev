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

/** Test the localized story layouts when the project is public and has a generated route. */
export function checkStory(doc, path, elements) {
  const match = path.match(
    /^\/(de\/)?projects\/(tetris|pca-covariance-forecasting|local-voice-agent|spline-vgp-projekt)\/$/,
  );
  if (!match) return;
  const de = Boolean(match[1]);
  const article = [...elements(doc)].find((node) => node.tagName === 'article');
  assert(article, path);
  const nodes = [...elements(article)];
  const links = nodes.filter((node) => node.tagName === 'a');
  const sections = nodes.filter((node) => ['h2', 'h3'].includes(node.tagName) && attr(node, 'id'));
  const contents = links.filter((node) => attr(node, 'data-toc-link') !== undefined);
  const guide = nodes.find((node) => attr(node, 'data-story-guide') !== undefined);
  const outline = [...elements(guide)].find((node) => node.tagName === 'nav');
  assert(attr(outline, 'aria-label'), path + ' missing outline name');
  assert.notEqual(guide.parentNode.tagName, 'aside', path + ' nested complementary landmark');
  assert.equal(
    [...elements(outline)].filter((n) => n.tagName === 'a').length,
    contents.length,
    path,
  );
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
    assert.equal(attr(frames[0], 'tabindex'), '-1');
    assert.equal(attr(frames[0], 'loading'), 'lazy');
    assert.equal(attr(links[1], 'href'), attr(frames[0], 'src'), 'Keyboard route to the game');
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
    for (const link of gallery) {
      const thumbnail = [...elements(link)].find((node) => node.tagName === 'img');
      assert.equal(attr(thumbnail, 'src'), attr(link, 'href'), path);
      assert.equal(attr(link, 'data-gallery-src'), attr(link, 'href'), path);
    }
    assert.match(attr(gallery[0], 'aria-label'), de ? /zehnten/ : /tenth/);
    return;
  }

  assert.equal(frames.length, 0, path);
  if (match[2] === 'local-voice-agent' || match[2] === 'spline-vgp-projekt') {
    checkInteractiveFigure(nodes, links, elements, de, match[2] === 'local-voice-agent');
    return;
  }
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

/** Require real radio groups and an accessible description of the current selection. */
function checkInteractiveFigure(nodes, links, elements, de, voice) {
  const figure = nodes.find((node) => node.tagName === 'figure');
  const chart = [...elements(figure)];
  const radios = chart.filter((node) => node.tagName === 'input');
  const choices = chart.filter((node) => node.tagName === 'label').map(text);
  assert.equal(radios.length, voice ? 2 : 3);
  assert(chart.some((node) => node.tagName === 'legend' && text(node)));
  const views = chart.find((node) => attr(node, 'aria-live') === 'polite');
  assert.equal(views.childNodes.filter((node) => node.tagName === 'div').length, radios.length);
  for (const [i, radio] of radios.entries()) {
    assert.equal(attr(radio, 'type'), 'radio');
    assert.equal(attr(radio, 'name'), voice ? 'barge-in' : 'dataset');
    assert.equal(attr(radio, 'value'), String(i));
    assert.equal(attr(radio, 'checked') !== undefined, i === 0);
  }

  if (voice) {
    assert.deepEqual(
      choices,
      de ? ['Mit Barge-in', 'Ohne Barge-in'] : ['With barge-in', 'Without barge-in'],
    );
    assert.equal(
      attr(links[1], 'href'),
      de ? '#unterbrechen-gehört-zum-gespräch' : '#handling-interruptions',
    );
    assert(links.every((link) => /^[#/]/.test(attr(link, 'href'))));
    assert(!nodes.some((node) => ['audio', 'video', 'embed', 'object'].includes(node.tagName)));
    assert.match(text(figure), de ? /Schematischer Gesprächsverlauf/ : /Illustrative conversation/);
    assert.match(text(figure), de ? /gleichzeitig/ : /overlap/);
    return;
  }

  assert.equal(attr(links[1], 'href'), de ? '#ergebnisse' : '#results');
  assert.equal(
    attr(links[2], 'href'),
    'https://github.com/TobiasAlexanderWulff/spline-vgp-project',
  );
  assert.deepEqual(choices, ['FashionMNIST', 'CIFAR-10', 'Tiny ImageNet']);
  const scores = [90.1, 10, 86.9, 53.9, 10, 13.1, 8.4, 0.5, 8.9];
  const localized = scores.map((value) =>
    de ? value.toFixed(1).replace('.', ',') + ' %' : value.toFixed(1) + '%',
  );
  const table = nodes.find((node) => node.tagName === 'table');
  assert.deepEqual(chart.filter((node) => node.tagName === 'dd').map(text), localized);
  assert.deepEqual(
    [...elements(table)].filter((node) => node.tagName === 'td').map(text),
    localized,
  );
  const bars = chart.filter((n) => attr(n, 'style')?.startsWith('width:'));
  assert.deepEqual(
    bars.map((bar) => parseFloat(attr(bar, 'style').slice(6))),
    scores,
  );
  assert.match(
    text(figure),
    de ? /0,5 Prozentpunkte vor ReLU/ : /0.5 percentage points ahead of ReLU/,
  );
  const pictures = nodes.filter((node) => node.tagName === 'img');
  assert.equal(pictures.length, 5);
  for (const picture of pictures) {
    assert(attr(picture, 'alt'));
    assert.equal(attr(picture.parentNode, 'href'), attr(picture, 'src'));
    assert.equal(attr(picture.parentNode, 'target'), '_blank');
  }
  if (de) {
    for (const id of ['methodik-das-worst-case-szenario', 'fazit--performance']) {
      assert(
        nodes.some((node) => attr(node, 'id') === id),
        'lost old anchor #' + id,
      );
    }
  }
}
