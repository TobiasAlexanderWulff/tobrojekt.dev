#!/usr/bin/env node
/**
 * Import projects from portfolio-export/<slug>/project.json
 * and generate MDX files under src/content/projects/<slug>.mdx.
 * Only exports explicitly marked public are imported, including their media.
 *
 * Usage:
 *   node scripts/import-portfolio-export.mjs            # import all
 *   node scripts/import-portfolio-export.mjs --slug foo # import one
 *   node scripts/import-portfolio-export.mjs --force    # overwrite existing MDX
 */
import { lstatSync, promises as fs } from 'node:fs';
import path from 'node:path';
import { stringify } from 'yaml';
import { copyPublicMedia } from './portfolio-media.mjs';

const repoRoot = process.cwd();
const exportRoot = path.join(repoRoot, 'portfolio-export');
const contentRoot = path.join(repoRoot, 'src', 'content', 'projects');
const publicRoot = path.join(repoRoot, 'public', 'projects');

const args = new Map();
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a === '--force') args.set('force', true);
  else if (a === '--slug') args.set('slug', process.argv[++i]);
  else throw new Error('Unknown option: ' + a);
}

/** Map the export format to project actions. */
function mapLinks(linksObj) {
  if (!linksObj || typeof linksObj !== 'object') return [];
  const arr = [];
  const mapping = ['source', 'demo', 'docs'];
  for (const key of mapping) {
    if (linksObj[key]) arr.push({ rel: key, url: linksObj[key] });
  }
  if (Array.isArray(linksObj.related)) {
    for (const r of linksObj.related) {
      if (r && r.url) arr.push({ rel: 'related', url: r.url, label: r.label });
    }
  }
  return arr;
}

/** Link GitHub-based project identifiers to their public repository metadata. */
function ghExternalFromId(id) {
  if (typeof id === 'string' && id.startsWith('gh:')) {
    const repo = id.slice(3);
    if (repo.includes('/')) return { github: { repo } };
  }
  return undefined;
}

/** Preserve stable IDs and omit empty optional fields. */
function buildFrontmatter(data, mappedLinks, mediaOut) {
  // Order keys to match collection expectations and keep diffs tidy
  const fm = {
    id: data.id,
    title: data.title,
    summary: data.summary,
    indexSummary: data.indexSummary,
    status: data.status,
    tags: data.tags || [],
    categories: data.categories || [],
    roles: data.roles || [],
    skills: data.skills || [],
    links: mappedLinks,
    media: {
      ...(mediaOut.social_card ? { social_card: mediaOut.social_card } : {}),
      ...(mediaOut.images && mediaOut.images.length ? { images: mediaOut.images } : {}),
    },
    dates: data.dates,
    metrics: data.metrics && Object.keys(data.metrics).length ? data.metrics : undefined,
    featured: !!data.featured,
    priority: typeof data.priority === 'number' ? data.priority : undefined,
    visibility: data.visibility,
    external: ghExternalFromId(data.id),
  };

  // Remove undefined keys to keep YAML clean
  Object.keys(fm).forEach((k) => fm[k] === undefined && delete fm[k]);
  if (fm.media && !Object.keys(fm.media).length) delete fm.media;
  return fm;
}

/** Decide whether this export should be imported before touching public files. */
async function importOne(slug, force = false) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error('Expected a lowercase project slug.');
  }
  const exportDir = path.join(exportRoot, slug);
  const jsonPath = path.join(exportDir, 'project.json');
  const mdxPath = path.join(contentRoot, `${slug}.mdx`);

  const buf = await fs.readFile(jsonPath, 'utf8').catch((error) => {
    if (error.code === 'ENOENT') return null;
    throw error;
  });
  if (!buf) {
    console.warn(`[skip] No project.json for slug: ${slug}`);
    return false;
  }
  const data = JSON.parse(buf);

  if (data.visibility === 'private') {
    console.log(`[skip] Private export: ${slug}`);
    return false;
  }
  if (
    data.visibility !== 'public' ||
    !data.id ||
    !data.title ||
    !data.summary ||
    data.slug !== slug
  ) {
    throw new Error(`Invalid public project in ${jsonPath}`);
  }

  const existing = lstatSync(mdxPath, { throwIfNoEntry: false });
  if (existing && !existing.isFile()) throw new Error('Invalid article destination.');
  if (!force && existing) {
    console.log(`[keep] ${slug}: article and media unchanged. Use --force to overwrite.`);
    return false;
  }

  const links = mapLinks(data.links);
  const mediaOut = await copyPublicMedia(exportDir, publicRoot, data);
  const frontmatter = buildFrontmatter(data, links, mediaOut);
  const body =
    data.description?.trim() || (typeof data.title === 'string' ? data.title : data.title.en);
  await fs.mkdir(contentRoot, { recursive: true });
  await fs.writeFile(mdxPath, `---\n${stringify(frontmatter)}---\n\n${body}\n`, {
    flag: force ? 'w' : 'wx',
  });
  console.log(`[ok] Wrote ${path.relative(repoRoot, mdxPath)}`);
  return true;
}

/** Import only the requested project, or every export when --slug is omitted. */
async function main() {
  // Ensure roots exist
  await fs.mkdir(exportRoot, { recursive: true });

  const force = !!args.get('force');
  const only = args.get('slug');

  if (args.has('slug')) {
    if (!only) throw new Error('Missing --slug value.');
    await importOne(only, force);
    return;
  }

  const entries = await fs.readdir(exportRoot, { withFileTypes: true });
  const slugs = entries.filter((e) => e.isDirectory()).map((e) => e.name);
  if (!slugs.length) {
    console.log(`[info] No exports found in ${path.relative(repoRoot, exportRoot)}.`);
    return;
  }
  for (const slug of slugs) {
    await importOne(slug, force);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
