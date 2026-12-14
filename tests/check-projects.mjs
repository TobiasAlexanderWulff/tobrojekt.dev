import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'yaml';

/** Build expectations from the public content, independently of the rendered index. */
async function publicProjects() {
  const root = 'src/content/projects';
  const entries = [];
  for (const file of await readdir(root)) {
    if (!file.endsWith('.mdx')) continue;
    const raw = await readFile(join(root, file), 'utf8');
    const data = parse(raw.split(/^---\s*$/m)[1]);
    if (data.visibility === 'private') continue;
    entries.push({ slug: file.slice(0, -4), data });
  }
  return entries;
}

/** Read the HTML attributes of a single generated element. */
function attributes(node) {
  return Object.fromEntries(node.attrs.map((attr) => [attr.name, attr.value]));
}

/** Check public membership, editorial priority, one article link and any distinct demo per row. */
export async function checkProjectIndex(doc, prefix, elements) {
  const main = [...elements(doc)].find((node) => node.tagName === 'main');
  const nodes = [...elements(main)];
  assert(!nodes.some((node) => node.tagName === 'iframe'), 'Do not load demos in the index.');
  const rows = nodes.filter((node) => attributes(node).class?.split(' ').includes('project-row'));
  const projects = await publicProjects();
  const expected = new Map(projects.map(({ slug, data }) => [prefix + '/projects/' + slug, data]));
  let priority = -Infinity;
  for (const row of rows) {
    const children = [...elements(row)];
    const links = children.filter((node) => node.tagName === 'a').map(attributes);
    const href = links[0]?.href;
    const data = expected.get(href);
    assert(data, 'Missing, unexpected or duplicate project link: ' + href);
    expected.delete(href);
    assert((data.priority ?? 999) >= priority, 'Unexpected priority for ' + href);
    priority = data.priority ?? 999;
    const demo = data.links?.find((link) => link.rel === 'demo' && /^https?:\/\//i.test(link.url));
    assert.deepEqual(
      links.slice(1).map((link) => link.href),
      demo ? [demo.url] : [],
      href,
    );
    if (demo) {
      assert.equal(links[1].target, '_blank', href);
      assert(links[1].rel?.split(' ').includes('noopener'), href);
    }
    assert.equal(children.filter((node) => node.tagName === 'h2').length, 1, href);
  }
  assert.deepEqual([...expected.keys()], [], 'Unlisted public projects.');
}
