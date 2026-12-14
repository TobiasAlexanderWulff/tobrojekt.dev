import type { Locale } from '~/lib/i18n';

/** Rounded, paired results as reported in the article. The baseline index is 100. */
export const holdout = {
  forecasts: 8784,
  rmseReduction: 22.7,
  shareWithLowerLoss: 35.3,
};

/** The short title is reserved for the introduction. Keep the full title in metadata. */
const studyCopy = {
  de: {
    title: 'Kovarianzprognosen mit PCA',
    intro:
      'Kann ein einziger Indikator die Entwicklung einer ganzen Kovarianzmatrix vorhersagen? Für meine Bachelorarbeit habe ich das an den Kursen von Bitcoin, Ether und BNB untersucht.',
    action: 'Zur Auswertung',
    anchor: 'ergebnisse-einordnen',
    heading: 'Prognosefehler im Vergleich',
    metric: 'RMSE als Index',
    forecasts: 'Prognosen im Testzeitraum',
    baseline: 'Direkte Kovarianzpersistenz',
    model: 'PCA mit ARFIMA',
  },
  en: {
    title: 'Covariance forecasting with PCA',
    intro:
      'Can a single indicator predict how an entire covariance matrix changes? For my bachelor’s thesis, I explored this question using prices for Bitcoin, Ether and BNB.',
    action: 'See the results',
    anchor: 'interpreting-the-results',
    heading: 'Comparing forecast errors',
    metric: 'Indexed RMSE',
    forecasts: 'holdout forecasts',
    baseline: 'Direct covariance persistence',
    model: 'PCA with ARFIMA',
  },
} satisfies Record<Locale, Record<string, string>>;

export default studyCopy;
