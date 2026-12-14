import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm, readdir } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { parse } from 'yaml';

const run = promisify(execFile);
const importer = resolve('scripts/import-portfolio-export.mjs');

/** Create an isolated project with synthetic media and remove only this fixture after the test. */
async function fixture(t, visibility = 'public', override = {}) {
  const cwd = await mkdtemp(join(tmpdir(), 'portfolio-import-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  const slug = 'probe';
  const base = join(cwd, 'portfolio-export', slug);
  const article = join(cwd, 'src/content/projects/probe.mdx');
  const media = join(cwd, 'public/projects/probe');
  const image = { src: 'preview.png', alt: { en: 'Preview', de: 'Vorschau' } };
  const data = {
    id: 'fixture',
    slug,
    visibility,
    title: 'Probe',
    summary: { en: 'Example', de: 'Beispiel' },
    media: { social_card: { src: 'cover.png', alt: 'Cover' }, images: [image] },
    ...override,
  };
  await mkdir(base, { recursive: true });
  await writeFile(join(base, 'project.json'), JSON.stringify(data));
  await writeFile(join(base, 'preview.png'), 'preview');
  await writeFile(join(base, 'cover.png'), 'cover');
  return {
    cwd,
    article,
    media,
    run: (...args) => run(process.execPath, [importer, '--slug', slug, ...args], { cwd }),
  };
}

test('private exports never create public media, even with --force', async (t) => {
  const f = await fixture(t, 'private');
  await f.run('--force');
  await assert.rejects(readdir(f.media), { code: 'ENOENT' });
  await assert.rejects(readFile(f.article), { code: 'ENOENT' });
});

test('existing articles keep both their text and images without --force', async (t) => {
  const f = await fixture(t);
  await f.run();
  await writeFile(f.article, 'edited');
  await writeFile(join(f.media, 'preview.png'), 'edited');
  await f.run();
  assert.equal(await readFile(f.article, 'utf8'), 'edited');
  assert.equal(await readFile(join(f.media, 'preview.png'), 'utf8'), 'edited');
  await f.run('--force');
  assert.equal(await readFile(join(f.media, 'preview.png'), 'utf8'), 'preview');
});

test('an optional bilingual index introduction leaves the main summary intact', async (t) => {
  const indexSummary = { en: 'Short introduction', de: 'Kurzer Einstieg' };
  const f = await fixture(t, 'public', { indexSummary });
  await f.run();
  const data = parse((await readFile(f.article, 'utf8')).split('---')[1]);
  assert.deepEqual(data.indexSummary, indexSummary);
  assert.deepEqual(data.summary, { en: 'Example', de: 'Beispiel' });
});

test('public galleries retain both languages and the social card', async (t) => {
  const f = await fixture(t);
  await f.run();
  const m = parse((await readFile(f.article, 'utf8')).split('---')[1]);
  assert.equal(m.media.social_card.src, '/projects/probe/cover.png');
  assert.equal(m.media.images[0].alt.de, 'Vorschau');
  assert.equal(m.media.images[0].alt.en, 'Preview');
  assert.deepEqual((await readdir(f.media)).sort(), ['cover.png', 'preview.png']);
});

test('invalid visibility cannot publish files', async (t) => {
  const f = await fixture(t, 'draft');
  await assert.rejects(f.run());
  await assert.rejects(readdir(f.media), { code: 'ENOENT' });
});

test('missing images fail before a cover is copied', async (t) => {
  const f = await fixture(t, 'public', {
    media: { cover: { src: 'cover.png' }, images: [{ src: 'missing.png' }] },
  });
  await assert.rejects(f.run());
  await assert.rejects(readdir(f.media), { code: 'ENOENT' });
});

test('missing visibility cannot create an article or publish images', async (t) => {
  const f = await fixture(t, 'public', { visibility: undefined });
  await assert.rejects(f.run('--force'), /Invalid public project/);
  await assert.rejects(readFile(f.article), { code: 'ENOENT' });
  await assert.rejects(readdir(f.media), { code: 'ENOENT' });
});

test('a private export with a stale public image prevents a build', async (t) => {
  const f = await fixture(t, 'private');
  for (const path of ['config', 'src/content/tags', 'src/content/projects', 'src/content/blogs']) {
    await mkdir(join(f.cwd, path), { recursive: true });
  }
  await writeFile(
    join(f.cwd, 'config/site.json'),
    JSON.stringify({ siteName: 'Fixture', owner: { name: 'Example' } }),
  );
  await writeFile(join(f.cwd, 'config/redirects.json'), '{}');
  await mkdir(f.media, { recursive: true });
  await writeFile(join(f.media, 'preview.png'), 'prior public image');
  const validate = resolve('tests/validate-content.mjs');
  await assert.rejects(
    run(process.execPath, [validate], { cwd: f.cwd }),
    /Check public media for private project/,
  );
  assert.equal(await readFile(join(f.media, 'preview.png'), 'utf8'), 'prior public image');
});
