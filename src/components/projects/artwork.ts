import type { Locale } from '~/lib/i18n';
import type { Plot } from './plots';

/** Associate optional diagrams and homepage abbreviations with stable project slugs. */
export const artwork: Partial<Record<string, { plot: Plot; shortTitle?: Record<Locale, string> }>> =
  {
    'pca-covariance-forecasting': {
      plot: 'correlation',
      shortTitle: { de: 'Kovarianzprognosen mit PCA', en: 'PCA covariance forecasting' },
    },
    'local-voice-agent': { plot: 'voice' },
    'spline-vgp-projekt': { plot: 'sigmoid' },
  };
