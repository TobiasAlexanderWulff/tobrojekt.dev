import type { Locale } from '~/lib/i18n';

/** Rounded percentages from the original experiment. Keep the plot and both tables in sync. */
export const methods = ['ReLU', 'Sigmoid', 'Spline'] as const;
export const results = [
  { dataset: 'FashionMNIST', scores: [90.1, 10.0, 86.9] },
  { dataset: 'CIFAR-10', scores: [53.9, 10.0, 13.1] },
  { dataset: 'Tiny ImageNet', scores: [8.4, 0.5, 8.9] },
] as const;

/** Keep the decimal and percent sign conventions of the selected language. */
export function accuracy(score: number, locale: Locale) {
  return (score / 100).toLocaleString(locale, { style: 'percent', minimumFractionDigits: 1 });
}

/** Explain the gap in percentage points within this experiment, never as a relative change. */
export function contrast({ dataset, scores }: (typeof results)[number], locale: Locale) {
  const [relu, , spline] = scores;
  const gap = Math.abs(spline - relu).toLocaleString(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const close = dataset === 'FashionMNIST';
  if (locale === 'de') {
    return `Auf ${dataset} lag die Spline-Variante ${close ? 'nur ' : ''}${gap}\u00a0Prozentpunkte ${spline > relu ? 'vor' : 'hinter'} ReLU.`;
  }
  return `On ${dataset}, the spline variant finished ${close ? 'just ' : ''}${gap}\u00a0percentage points ${spline > relu ? 'ahead of' : 'behind'} ReLU.`;
}
