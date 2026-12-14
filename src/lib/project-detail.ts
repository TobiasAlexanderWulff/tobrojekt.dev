import type { CollectionEntry } from 'astro:content';
import { getDictionary, resolveLocalizedValue, type Locale } from './i18n';
import { formatYMD, getLatestCommitDate } from './github';
import { resolveProjectLink } from './links';

type Entry = CollectionEntry<'projects'>;
type Heading = { depth: number; slug: string; text: string };
type Story = 'game' | 'study' | 'voice' | 'spline';
const stories = new Map<string, Story>([
  ['tetris', 'game'],
  ['local-voice-agent', 'voice'],
  ['spline-vgp-projekt', 'spline'],
  ['pca-covariance-forecasting', 'study'],
]);

/** Use the same public links, dates and translated article headings in both layouts. */
export async function projectDetail(entry: Entry, locale: Locale, headings: Heading[]) {
  const { data } = entry;
  const dictionary = getDictionary(locale);
  const copy = dictionary.projectDetail;
  const { dates, status } = data;
  const github = data.external?.github;
  const updated = github ? await getLatestCommitDate(github.repo, github.branch) : null;
  const headerMeta = [
    {
      label: dates?.started ? copy.started : copy.created,
      value: dates?.started ?? dates?.created,
    },
    {
      label: dates?.completed ? copy.completed : copy.updated,
      value: dates?.completed ?? updated ?? dates?.updated,
    },
  ]
    .map(({ label, value }) => ({ label, value: value ? formatYMD(value) : '' }))
    .filter(({ value }) => value);

  const demoLink = data.links.find((link) => link.rel === 'demo');
  const demo = demoLink && new URL(demoLink.url);
  const inlineDemoUrl = demo?.protocol === 'https:' ? demo.href : null;
  return {
    entry,
    locale,
    dictionary,
    status,
    headerMeta,
    demoLink,
    inlineDemoUrl,
    story: stories.get(entry.id),
    statusLabel: status && copy.statusLabels[status],
    tocTitle: copy.contents,
    tocHeadings: headings.filter(({ depth, slug }) => (depth === 2 || depth === 3) && slug),
    localizedTitle: resolveLocalizedValue(data.title, locale) ?? '',
    localizedSummary: resolveLocalizedValue(data.summary, locale) ?? '',
    resolvedLinks: data.links.map((link) => resolveProjectLink(link, dictionary)),
  };
}

export type ProjectDetail = Awaited<ReturnType<typeof projectDetail>>;
