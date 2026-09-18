import { getCollection, type CollectionEntry } from 'astro:content';
import { getLatestCommitDate } from '~/lib/github';
import { defaultLocale, localizePath, locales } from '~/lib/i18n';

type GitHubExternal = {
  github?: {
    repo?: string;
    branch?: string;
  };
};

type SitemapEntry = {
  path: string;
  lastmod?: string;
};

function toIsoOrUndefined(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString();
}

/**
 * Generate a localized sitemap that favors project metadata and external GitHub
 * commit timestamps when available. Astro calls this handler at build time.
 */
export async function GET({ site }: { site: URL }) {
  const projects: CollectionEntry<'projects'>[] = await getCollection('projects');
  const blogs: CollectionEntry<'blogs'>[] = await getCollection('blogs');

  // Pre-fetch external updated dates for projects with GitHub metadata
  const externalUpdated = new Map<string, string>();
  await Promise.all(
    projects.map(async (p: CollectionEntry<'projects'>) => {
      const gh = (p.data.external as GitHubExternal | undefined)?.github;
      if (gh?.repo) {
        const dt = await getLatestCommitDate(gh.repo, gh.branch ?? 'main');
        if (dt) externalUpdated.set(p.slug, dt);
      }
    }),
  );

  const projectLastmod = (p: CollectionEntry<'projects'>) =>
    externalUpdated.get(p.slug) ??
    p.data.dates?.updated ??
    p.data.dates?.completed ??
    p.data.dates?.created ??
    undefined;

  const entries: SitemapEntry[] = [];

  const staticPaths = ['/', '/projects'];
  if (blogs.some((blog) => blog.data.visibility !== 'private')) {
    staticPaths.push('/blogs');
  }
  for (const path of staticPaths) {
    entries.push({ path });
  }

  for (const p of projects) {
    if (p.data.visibility === 'private') continue;
    const lastmod = projectLastmod(p);
    entries.push({
      path: `/projects/${p.slug}`,
      lastmod: toIsoOrUndefined(lastmod),
    });
  }

  for (const b of blogs) {
    if (b.data.visibility === 'private') continue;
    const lastmod = b.data.dates?.updated ?? b.data.dates?.created;
    entries.push({
      path: `/blogs/${b.slug}`,
      lastmod: toIsoOrUndefined(lastmod),
    });
  }

  const xmlItems = entries
    .map((entry) => {
      const localized = locales.map((locale) => ({
        locale,
        href: new URL(localizePath(entry.path, locale), site).href,
      }));
      const defaultHref =
        localized.find((item) => item.locale === defaultLocale)?.href ??
        new URL(entry.path, site).href;
      const lastmodTag = entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : '';
      const alternateLinks =
        localized
          .map(
            (item) =>
              `<xhtml:link rel="alternate" hreflang="${item.locale}" href="${item.href}" />`,
          )
          .join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${defaultHref}" />`;
      return `<url><loc>${defaultHref}</loc>${lastmodTag}${alternateLinks}</url>`;
    })
    .join('');

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${xmlItems}</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
