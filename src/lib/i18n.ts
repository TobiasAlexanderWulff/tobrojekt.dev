/**
 * Locale primitives and helpers used to drive language-aware routing and copy.
 * Prefer consuming through these utilities so UI components stay decoupled
 * from the raw dictionary implementation.
 */
export const locales = ['en', 'de'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';
export const LOCALE_STORAGE_KEY = 'preferred-locale';

export type LocalizedValue<T = string> =
  | T
  | {
      en?: T;
      de?: T;
    };

export type Dictionary = {
  site: {
    name: string;
    description: string;
    languageLabel: string;
    localeNames: Record<Locale, string>;
    toggleAria: string;
    themeToggle: string;
  };
  notFound: {
    title: string;
    description: string;
    home: string;
  };
  nav: {
    primary: string;
    skipToContent: string;
    menu: string;
    home: string;
    projects: string;
    blogs: string;
    about: string;
  };
  footer: {
    rights: string;
    backToTop: string;
  };
  links: Record<'demo' | 'docs' | 'github' | 'source' | 'related' | 'other', string>;
  homepage: {
    metaDescription: string;
    projectsCta: string;
    allProjectsCta: string;
    aboutHeading: string;
    aboutStudy: string;
    aboutGame: string;
    aboutLab: string;
    toolsHeading: string;
    tools: { icon: 'code' | 'data' | 'terminal'; label: string; items: string }[];
    heroTitle: string;
    heroIntro: string;
    featuredProjectsHeading: string;
    featuredProjectsEmpty: string;
    featuredBlogsHeading: string;
    featuredBlogsEmpty: string;
  };
  projectsIndex: {
    heading: string;
    metaDescription: string;
    play: string;
    tagLabels: Record<string, string>;
    allEmpty: string;
  };
  projectDetail: {
    status: string;
    started: string;
    created: string;
    completed: string;
    updated: string;
    contents: string;
    playInTab: string;
    inlineDemoFallback: string;
    openDemo: string;
    viewImage: string;
    closeImage: string;
    previousImage: string;
    nextImage: string;
    imageCounterTemplate: string;
    statusLabels: Record<'planned' | 'active' | 'completed' | 'archived', string>;
  };
  blogIndex: {
    heading: string;
    metaDescription: string;
    description: string;
    recentHeading: string;
    allHeading: string;
    allEmpty: string;
  };
};

// In-memory dictionaries kept small so they can be treeshaken by Astro.
const dictionaries: Record<Locale, Dictionary> = {
  en: {
    site: {
      name: 'tobrojekt.dev',
      description: 'Projects hub and portfolio',
      languageLabel: 'Language',
      localeNames: {
        en: 'English',
        de: 'Deutsch',
      },
      toggleAria: 'Change language',
      themeToggle: 'Dark mode',
    },
    notFound: {
      title: 'Page not found',
      description: 'The link may be out of date or the address may be incorrect.',
      home: 'Back to home',
    },
    nav: {
      primary: 'Main navigation',
      skipToContent: 'Skip to content',
      menu: 'Menu',
      home: 'Home',
      projects: 'Projects',
      blogs: 'Blogs',
      about: 'About me',
    },
    footer: {
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
    },
    links: {
      demo: 'Live demo',
      docs: 'Documentation',
      github: 'GitHub',
      source: 'Source code',
      related: 'Related link',
      other: 'External link',
    },
    homepage: {
      metaDescription:
        'Tobias Wulff builds software with Python, data and local AI. Explore his bachelor thesis, voice agent and web projects.',
      projectsCta: 'Explore my work',
      allProjectsCta: 'All projects',
      aboutHeading: 'About me',
      aboutStudy:
        'One thing I loved about studying Computer Visualistics and Design was switching between programming and design.',
      aboutGame:
        'In my version of {project}, I spent a lot of time fine-tuning the sound of a combo. I wanted it to feel like the music was playing along.',
      aboutLab:
        'I run my own services on Linux with Docker in my homelab. I also look after monitoring and backups.',
      toolsHeading: 'What I work with',
      tools: [
        { icon: 'code', label: 'Software', items: 'Python · TypeScript · React · FastAPI' },
        { icon: 'data', label: 'Data & AI', items: 'pandas · NumPy · PyTorch · Ollama' },
        {
          icon: 'terminal',
          label: 'Development & operations',
          items: 'Git · Linux · Docker · automated tests',
        },
      ],
      heroTitle: 'Hey, I’m Tobias',
      heroIntro:
        'I build software with Python. I’m curious about how we turn data into forecasts and how AI runs on our own computers.',
      featuredProjectsHeading: 'Selected projects',
      featuredProjectsEmpty: 'No featured projects yet.',
      featuredBlogsHeading: 'Featured Blogs',
      featuredBlogsEmpty: 'No featured blogs yet.',
    },
    projectsIndex: {
      heading: 'Projects',
      metaDescription:
        'Explore my work on covariance forecasting, a local voice assistant, neural networks and a playable browser game.',
      play: 'Play now',
      tagLabels: { 'deep-learning': 'Deep Learning', 'activation-function': 'Activation Function' },
      allEmpty: 'No projects found.',
    },
    projectDetail: {
      status: 'Status',
      started: 'Started',
      created: 'Created',
      completed: 'Completed',
      updated: 'Updated',
      contents: 'On this page',
      playInTab: 'Play in a new tab',
      inlineDemoFallback: 'If the demo fails to load in your browser, open it in a new tab:',
      openDemo: 'Open demo',
      viewImage: 'View image',
      closeImage: 'Close image preview',
      previousImage: 'Previous image',
      nextImage: 'Next image',
      imageCounterTemplate: 'Image %current% of %total%',
      statusLabels: {
        planned: 'Planned',
        active: 'Active',
        completed: 'Completed',
        archived: 'Archived',
      },
    },
    blogIndex: {
      heading: 'Blog',
      metaDescription: 'Notes on programming and software projects by Tobias Wulff.',
      description: 'I write about programming and my software projects here.',
      recentHeading: 'Recently Added',
      allHeading: 'All posts',
      allEmpty: 'I haven’t published any posts here yet.',
    },
  },
  de: {
    site: {
      name: 'tobrojekt.dev',
      description: 'Projektübersicht und Portfolio',
      languageLabel: 'Sprache',
      localeNames: {
        en: 'English',
        de: 'Deutsch',
      },
      toggleAria: 'Sprache ändern',
      themeToggle: 'Dunkelmodus',
    },
    notFound: {
      title: 'Seite nicht gefunden',
      description: 'Vielleicht ist der Link veraltet oder die Adresse stimmt nicht.',
      home: 'Zur Startseite',
    },
    nav: {
      primary: 'Hauptnavigation',
      skipToContent: 'Zum Inhalt',
      menu: 'Menü',
      home: 'Start',
      projects: 'Projekte',
      blogs: 'Blogs',
      about: 'Über mich',
    },
    footer: {
      rights: 'Alle Rechte vorbehalten.',
      backToTop: 'Nach oben',
    },
    links: {
      demo: 'Live-Demo',
      docs: 'Dokumentation',
      github: 'GitHub',
      source: 'Quellcode',
      related: 'Verwandter Link',
      other: 'Externer Link',
    },
    homepage: {
      metaDescription:
        'Tobias Wulff entwickelt Software mit Python, Daten und lokaler AI. Bachelorarbeit, Voice Agent und Webprojekte im Überblick.',
      projectsCta: 'Projekte entdecken',
      allProjectsCta: 'Alle Projekte',
      aboutHeading: 'Über mich',
      aboutStudy:
        'Schon im Studium „Computervisualistik und Design“ mochte ich den Wechsel zwischen Programmieren und Gestalten.',
      aboutGame:
        'Bei meiner Version von {project} habe ich lange am Klang einer Combo getüftelt. Ich wollte, dass es sich anfühlt, als würde die Musik mitspielen.',
      aboutLab:
        'In meinem Homelab betreibe ich eigene Dienste mit Linux und Docker. Dort kümmere ich mich auch um Monitoring und Backups.',
      toolsHeading: 'Womit ich arbeite',
      tools: [
        { icon: 'code', label: 'Software', items: 'Python · TypeScript · React · FastAPI' },
        { icon: 'data', label: 'Daten & KI', items: 'pandas · NumPy · PyTorch · Ollama' },
        {
          icon: 'terminal',
          label: 'Entwicklung & Betrieb',
          items: 'Git · Linux · Docker · automatisierte Tests',
        },
      ],
      heroTitle: 'Hey, ich bin Tobias',
      heroIntro:
        'Ich entwickle Software mit Python. Mich interessiert, wie aus Daten Prognosen werden und wie KI auf dem eigenen Rechner läuft.',
      featuredProjectsHeading: 'Ausgewählte Projekte',
      featuredProjectsEmpty: 'Keine hervorgehobenen Projekte.',
      featuredBlogsHeading: 'Hervorgehobene Blogs',
      featuredBlogsEmpty: 'Keine hervorgehobenen Blogs.',
    },
    projectsIndex: {
      heading: 'Projekte',
      metaDescription:
        'Meine Projekte zu Kovarianzprognosen, lokaler Sprachassistenz und neuronalen Netzen. Tetris kannst du direkt im Browser spielen.',
      play: 'Jetzt spielen',
      tagLabels: {
        'deep-learning': 'Deep Learning',
        'activation-function': 'Aktivierungsfunktion',
        game: 'Spiel',
        reproducibility: 'Reproduzierbarkeit',
        visualization: 'Visualisierung',
      },
      allEmpty: 'Keine Projekte gefunden.',
    },
    projectDetail: {
      status: 'Status',
      started: 'Begonnen',
      created: 'Erstellt',
      completed: 'Abgeschlossen',
      updated: 'Aktualisiert',
      contents: 'Auf dieser Seite',
      playInTab: 'Im neuen Tab spielen',
      inlineDemoFallback:
        'Wenn die Demo in deinem Browser nicht geladen wird, öffne sie in einem neuen Tab:',
      openDemo: 'Demo öffnen',
      viewImage: 'Bild anzeigen',
      closeImage: 'Bildvorschau schließen',
      previousImage: 'Vorheriges Bild',
      nextImage: 'Nächstes Bild',
      imageCounterTemplate: 'Bild %current% von %total%',
      statusLabels: {
        planned: 'Geplant',
        active: 'Aktiv',
        completed: 'Abgeschlossen',
        archived: 'Archiviert',
      },
    },
    blogIndex: {
      heading: 'Blog',
      metaDescription: 'Beiträge von Tobias Wulff über Programmierung und Softwareprojekte.',
      description: 'Hier schreibe ich übers Programmieren und meine Softwareprojekte.',
      recentHeading: 'Kürzlich hinzugefügt',
      allHeading: 'Alle Beiträge',
      allEmpty: 'Hier habe ich noch keine Beiträge veröffentlicht.',
    },
  },
};

/**
 * Type guard for locales coming from user input (URL segments, storage, etc.).
 */
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Return the matching dictionary or fall back to the default language.
 */
export function getDictionary(locale: string | undefined): Dictionary {
  if (locale && isLocale(locale)) {
    return dictionaries[locale];
  }
  return dictionaries[defaultLocale];
}

/**
 * Resolve a safe Locale value from external input.
 */
export function resolveLocale(locale: string | undefined): Locale {
  return isLocale(locale ?? '') ? (locale as Locale) : defaultLocale;
}

/**
 * Expand localized content down to a single value using an explicit locale,
 * falling back to the default language and finally the first available entry.
 */
export function resolveLocalizedValue<T>(
  value: LocalizedValue<T> | undefined,
  locale: Locale,
): T | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'object') {
    return value as T;
  }

  const localized = (value as Record<Locale, T | undefined>)[locale];
  if (localized !== undefined) {
    return localized;
  }

  const fallback = (value as Record<Locale, T | undefined>)[defaultLocale];
  if (fallback !== undefined) {
    return fallback;
  }

  const first = Object.values(value).find((entry) => entry !== undefined);
  return first;
}

/**
 * Remove any non-default locale prefix from a pathname while preserving root.
 */
export function stripLocaleFromPath(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    const prefix = `/${locale}`;
    if (normalized === prefix) {
      return '/';
    }
    if (normalized.startsWith(`${prefix}/`)) {
      const stripped = normalized.slice(prefix.length);
      return stripped.length ? stripped : '/';
    }
  }
  return normalized || '/';
}

/**
 * Prefix a path with the locale unless it represents the default locale.
 */
export function localizePath(pathname: string, locale: Locale): string {
  const normalized = stripLocaleFromPath(pathname);
  if (locale === defaultLocale) {
    return normalized;
  }
  if (normalized === '/') {
    return `/${locale}`;
  }
  return `/${locale}${normalized}`;
}

/** Return the public directory URL that Pages serves directly for a localized HTML page. */
export function pagePath(pathname: string, locale: Locale): string {
  const path = localizePath(pathname, locale);
  return path.endsWith('/') ? path : path + '/';
}
