# tobrojekt.dev

Personal projects hub and portfolio for tobrojekt.dev. This repository will evolve to manage, present, and grow Tobias’s projects over time.

The site is built with Astro, MDX and Tailwind. For overarching goals, workflow, and quality standards, see `AGENTS.md`.

## Vision

- Central, accurate source for all relevant projects.
- Simple to maintain, easy to extend as needs grow.
- Strong defaults for accessibility, performance, and privacy.

## Project Structure

- `src/content/projects/` — canonical project metadata and German articles
- `src/content/projectTranslations/` — English project articles
- `src/content/tags/` — tag metadata
- `public/` — public static assets (e.g., favicons, social images)
- `assets/` — raw media to prepare/optimize for `public/`
- `config/` — site metadata and redirects map
- `docs/` — documentation, ADRs, design notes (see `docs/adr/`)
- `tests/` — automated checks (structure depends on chosen stack)

## Getting Started

- Use Node.js 24 (see `.node-version`) and npm. Keep the Pages runtime in sync.
- Install dependencies from the committed lockfile with `npm ci`.
- Lint code: `npm run lint`
- Format code: `npm run format`
- Start dev server: `npm run dev`
- Build: `npm run build` (generates `dist/`)
- Validate content and test the importer with `npm test`.
- Run the full local check with `npm run check`. This also runs lint, Astro type checks, a production build and checks on generated pages.
- Serve the production build with `npm run preview -- --host localhost --port 4321`. Use `localhost` for the Tetris embed. Stop with `npm run preview -- stop`.

Notes

- Site-wide metadata and primary navigation are loaded from `config/site.json`.
- Cloudflare Pages redirects are defined in `public/_redirects`. The older `config/redirects.json` placeholder is reserved and is not read by the deployment.
- Pagefind indexing runs in `postbuild` and generates `dist/pagefind` for full-text indexing.
- Content is managed via Astro Content Collections in `src/content/`. See schemas in `src/content.config.ts`.
- Optional external metadata: You can add `external.github` to a project entry to fetch the latest commit date at build time. Set `GITHUB_TOKEN` to raise rate limits; builds gracefully fall back if the API is unavailable.
- Favicons: The UI attempts `https://{host}/favicon.ico` with a fallback to DuckDuckGo's icon service. For hosts that don't expose a fetchable favicon, you can override per link by adding `icon: "/icons/<name>.svg"` (or any URL) in the project's `links` array. Place local icons under `public/icons/`.
- Playable demos: Provide a `links` entry with `rel: "demo"` and an `https://` URL to render the project inline via `<iframe>` on its detail page. The demo link still appears in the external links list for direct access.

## Content Model

The homepage introduces Tobias, highlights three projects and includes an About section. The projects index lists each public project once, ordered by priority. Contact details and CV downloads are intentionally omitted. Private repositories can be described publicly without a source link.

The blog is currently paused: it is hidden from the homepage and navigation, and the placeholder post is private. Blog templates remain available for later use. Cloudflare temporarily redirects blog URLs to the corresponding homepage. The blog index is only included in the sitemap when a public post exists.

See tech‑neutral fields and invariants in `AGENTS.md` (Projects, Tags/Categories, Site Metadata). Astro content schemas live in `src/content.config.ts`.
Projects are MDX files under `src/content/projects/`. Keep translated article bodies in `src/content/projectTranslations/<slug>.en.mdx`, with `project: <slug>` and `locale: en` in the frontmatter. Titles and summaries remain in the canonical project entry. Tags are JSON under `src/content/tags/`.

## Projekt‑Exporte und Import

- Agent‑Template: `docs/agent-templates/project-export.md` beschreibt, wie ein externer Agent alle Portfolio‑Daten sammelt und als Export bereitstellt.
- Ablage der Exporte: Lege jeden Export unter `portfolio-export/<slug>/project.json` ab; Medien relativ in `portfolio-export/<slug>/media/` (optional `social-card.png`).
- Import in diese Seite:
  - Alle Exporte importieren: `node scripts/import-portfolio-export.mjs`
  - Nur ein Projekt: `node scripts/import-portfolio-export.mjs --slug <slug>`
  - Vorhandene MDX überschreiben: `node scripts/import-portfolio-export.mjs --force`

Was der Import tut:

- Erzeugt `src/content/projects/<slug>.mdx` mit Frontmatter, die `src/content.config.ts` entspricht.
- Nur ausdrücklich mit `visibility: public` markierte Exporte werden importiert. Ohne `--force` bleiben vorhandene Artikel und Bilder zusammen erhalten. `--force` ersetzt auch redaktionelle Änderungen am Hauptartikel.
- Kopiert die im öffentlichen Export angegebenen Bilder nach `public/projects/<slug>/` und passt Pfade in der Frontmatter an. Eine private Markierung entfernt keine alten Dateien. Der Build stoppt bei zugehörigen öffentlichen Medien oder einem weiterhin öffentlichen Artikel.
- Vertrauliche Exporte gehören nicht ins Git-Repository. Prüfe bei einer Umstellung auf privat auch frühere Veröffentlichungen und Caches.
- Mappt Link‑Objektform (`source`/`demo`/`docs`/`related`) zu `links[]` mit `rel`/`url`/`label`.

## Roadmap

High‑level milestones (M0–M4) are outlined in `AGENTS.md` under Features & Roadmap.

## Contributing

- Follow the guidelines in `AGENTS.md` (operating principles, DoD, validation).
- For notable decisions, add a short ADR under `docs/adr/`.

## Additional Documentation

- [Local maintenance baseline](docs/development/maintenance.md)
- `docs/development/code-structure.md` — stack-specific overview (Astro layout, localization, search, scripts).

## Changelog

See `CHANGELOG.md` for notable changes.

## Release and deployment

The first stable portfolio release is [v1.0.0](CHANGELOG.md). See the [release guide](docs/development/release.md) for the local walkthrough, Cloudflare settings, publication steps and rollback. See the [design review](docs/design/Portfolio-vNext-Abnahme.md) for the visual and accessibility checks.

The Cloudflare Pages build uses `npm run build` from the repository root with `dist` as the output directory. Keep npm lifecycle scripts enabled. The `postbuild` step prepares localized error pages and the search index. Pages deploys `main` automatically. Automatic preview builds are disabled. Use `.node-version` and check the Pages build log when updating Node. Astro preview does not apply the [Pages routing rules](public/_redirects).
