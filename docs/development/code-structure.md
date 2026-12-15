# Code Structure

This document captures the current stack-specific implementation details that complement the tech-neutral guidance in `AGENTS.md`.

## Build Overview

- [Astro](https://astro.build/) drives the site. Components live under `src/components/`, layouts under `src/layouts/`, and routes under `src/pages/`.
- Styling uses Tailwind 3 through `postcss.config.cjs` and `tailwind.config.mjs` with global resets in `src/styles/global.css`.
- TypeScript is enabled across server/runtime code. Set `strict` flags in `tsconfig.json` remain on.
- The dev server runs via `npm run dev`; production builds use `npm run build` and output to `dist/`.

## Content Pipeline

- Astro 7 loads file collections with `glob`. Routes use the file-based `entry.id`. The stable business identifier is `entry.data.id`. Use `render(entry)` from `astro:content` for articles. Schemas are defined in `src/content.config.ts` and mirror the shared model in `AGENTS.md`.
- Project entries are MDX files under `src/content/projects/`. Use localized fields when more than one locale is required.
- Tags live in `src/content/tags/` as JSON. The current site displays tags as project metadata; there is no tag index.
- `getCollection()` is the single source for content in routes and components. Keep computed data in frontmatter or utilities rather than duplicating in multiple pages.

## Localization

- German project bodies live with canonical metadata. English bodies live in `src/content/projectTranslations/` and reference the canonical `project` slug. The project template selects the translated body and headings for the current locale. See `docs/adr/0002-project-body-translations.md`.
- Supported locales are maintained in `src/lib/i18n.ts`. Add copy for both `en` and `de` when expanding text keys.
- Use `resolveLocalizedValue()` inside components/layouts to pick a language-specific variant while maintaining sensible fallbacks.
- `LangToggle.astro` keeps the current path when switching locales and stores the preference under `preferred-locale` in `localStorage`.
- Route helpers `localizePath()` and `stripLocaleFromPath()` ensure URLs stay canonical. Prefer them over manual string concatenation.

## Shared navigation

- `src/layouts/Base.astro` renders `SiteHeader.astro` and `SiteFooter.astro` from `src/components/site/`. The primary links and GitHub URL come from `config/site.json`. The localized menu labels and back-to-top label live in `src/lib/i18n.ts`.
- `navigation.ts` handles Escape, clicks, focus changes and homepage fragments. Keep its desktop media query in sync with `SiteHeader.astro`. Closing on click avoids moving a link under a finger during a tap. The native `#top` target also works without scripts.
- The two `brand-*.webp` files are 192 px WebP encodings of the artwork in `public/logo-light.svg` and `public/logo-dark.svg`. CSS selects the matching version. The browser tab uses the existing ICO. Astro builds the decorative footer landscape at 1× and 2×.
- `tests/check-navigation.mjs` checks both language versions of each built route, including the menu target, language links, project state and footer anchor.

## Project index

- The home page and project list share the diagrams in `src/components/projects/`. A project without a plot can use its local `media.social_card`. Text-only entries are supported. `summary` supplies the homepage introduction, detail metadata and the default article introduction. The optional localized `indexSummary` overrides only the short introduction on the project index. Existing entries require no migration.
- Keep status, priority, tags, visibility and demo URLs in the project collection. The index displays the first four tags. A game with a public demo gets a play link in addition to the local article link. No demo is embedded on the index.
- `src/components/home/About.astro` renders the localized profile and `Toolbox.astro` lists the tools. Keep the `{project}` placeholder once in each translation of `aboutGame`. The paragraph is conditional on the public Tetris article. Its fragment matches the localized heading on combo sound.
- The desk is a decorative `picture` with a light fallback. `ThemeToggle.astro` selects the responsive dark source through its media attribute. Astro generates WebP sizes from the two local PNGs. The browser requests one variant at a time. `LangToggle.astro` keeps `#about` and `#projects` only on the homepage.

## Project previews and keyboard access

- `ProjectImage.astro` asks Astro to generate WebP sizes for referenced local PNGs under `public/projects/<slug>/`. Keep the original URL as `src` and as the destination of gallery and plot links. Other sources keep their original URL without a generated `srcset`. The project import and public visibility checks still apply.
- The first link in `Base.astro` jumps to `#main-content`. The article outline is a labelled navigation region. Keep visible focus rings outside clipping containers. The gallery respects reduced motion.
- The game menu cycles Tab within its own dialog. The new-tab link before the frame provides keyboard access to the same URL. Keep the live game available for pointer and touch input. When changing the embed, check for unsolicited focus both during loading and after the menu appears. See the [local review](../design/Portfolio-vNext-Abnahme.md).

## Project detail pages

- `src/pages/projects/[slug].astro` resolves the public entry and its translated MDX headings. The shared model in `src/lib/project-detail.ts` supplies links, dates and status for the components in `src/components/projects/detail/`.
- The four slug mappings select `StoryHeader`, `StoryNavigation` and the reading styles in `src/styles/project-story.css`. Future articles without a mapping use `StandardHeader` and `StandardAside`. See [ADR 0004](../adr/0004-project-detail-layouts.md).
- When changing the article's rounded results, update `study.ts` with the same values. When renaming the results heading, check both localized anchors. `npm run check` verifies the generated pages, including the comparison and game links. For an actual game test use `http://localhost:4321` and exercise start, pause, resume, language and image navigation.
- `ComparisonFigure.astro` switches between two or three panels using native radio controls and CSS. Supply one direct child for each label, in order. Browsers without `:has()` show the first example. Text descriptions and the complete table remain available. The voice tracks use illustrative SVG paths and no audio APIs.
- `spline.ts` holds the percentages reported in the article. The interactive chart and `SplineTable.astro` use the same values. Review the prose in both languages and the independent expectations in `tests/check-stories.mjs` when updating results. Keep legacy fragment identifiers when editing the headings linked in `introductions.ts`.

## Search & Metadata

- `Base.astro` emits the canonical directory URL for each indexed page. `pagePath` in `i18n.ts` keeps this address in sync with `sitemap.xml.ts`. The sitemap lists both languages separately and supplies the same [alternate links](https://developers.google.com/search/docs/specialty/international/localized-versions) on each side.
- The shared 404 template and empty blog index use `noindex` and exclude their body from [Pagefind](https://pagefind.app/docs/indexing/). The language switch on an error page leads to the chosen homepage.
- The `postbuild` script prepares the localized 404 files, then writes Pagefind assets to `dist/pagefind/`. See the [release guide](release.md) for Pages behavior and local checks.
- A dedicated search route is not wired yet; Pagefind indexing is in place for future integration.
- `src/pages/sitemap.xml.ts` builds a localized sitemap at build time, merging project timestamps with optional GitHub commit dates.
- `src/pages/robots.txt.ts` references the sitemap and allows all crawlers by default.
- When adding new routes, update the sitemap handler if they should be indexed.

## Automation & Scripts

- `scripts/import-portfolio-export.mjs` imports project exports into content collections, rewrites media paths, and keeps YAML tidy. See the header comment for usage examples (`--slug`, `--force`).
- `scripts/portfolio-media.mjs` handles images only for explicit public imports. `npm run validate:content` runs before every build and flags remaining public project folders and articles for private exports.
- `npm run check` includes the tests in `tests/*.test.mjs` and validates bilingual generated pages, local links, anchors, sitemap entries and Pagefind output via `tests/check-site.mjs`. The delivery checks in `tests/check-delivery.mjs` compare the actual HTML with canonical URLs, language pairs, redirects and search counts.
- Keep new scripts colocated under `scripts/` with a short usage block at the top.

## Conventions

- Prefer small utilities under `src/lib/` with JSDoc docstrings to explain contract and fallback behaviour.
- When introducing new dictionaries or content schemas, document the intent and expected shape either inline (via JSDoc) or in this folder.
- Update `CHANGELOG.md` for user-visible changes once they land on `main`.
