import type { Locale } from '~/lib/i18n';

type Intro = { intro: string; action: string; anchor: string };

/** The primary action leads to the existing localized article section for each figure. */
export const introductions = {
  voice: {
    de: {
      intro:
        'Was passiert, wenn ich meinem Sprachassistenten ins Wort falle? In Python verbinde ich lokale Modelle für Spracherkennung, Antworten und Sprachausgabe.',
      action: 'So funktioniert Barge-in',
      anchor: 'unterbrechen-gehört-zum-gespräch',
    },
    en: {
      intro:
        'What happens when I interrupt my voice assistant? I use Python to connect local models that recognise speech, generate replies and read them aloud.',
      action: 'How barge-in works',
      anchor: 'handling-interruptions',
    },
  },
  spline: {
    de: {
      intro:
        'Wie gut lernt ein tiefes Netz, wenn ich die Sigmoid-Funktion mit Splines verändere? In PyTorch habe ich drei Aktivierungsfunktionen auf drei Datensätzen verglichen.',
      action: 'Zu den Ergebnissen',
      anchor: 'ergebnisse',
    },
    en: {
      intro:
        'How well does a deep network learn if I modify the sigmoid function with splines? I compared three activation functions on three datasets using PyTorch.',
      action: 'See the results',
      anchor: 'results',
    },
  },
} satisfies Record<string, Record<Locale, Intro>>;
