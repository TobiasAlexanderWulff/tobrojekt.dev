# Changelog

The website follows Semantic Versioning. The version of a featured project is independent of the portfolio version.

## [Unreleased]

## [1.0.0] - 2026-12-15

First stable portfolio release. The site uses the same content, layout and routing as the approved `1.0.0-rc.1` preview (`34e1f8a`). The previous production commit was `3aaf034`.

### Added

- A bilingual homepage with an orange and blue landscape, three illustrated projects, a personal introduction and grouped tools.
- Four project introductions with a playable Tetris demo, a forecast comparison, an interactive example of voice interruptions and a comparison across three image datasets.
- Localized error pages with direct links back to the project list and homepage.
- Checks for public imports, generated links, bilingual metadata, redirects and search coverage.

### Changed

- Unified navigation, footer and project list across both languages and colour schemes. The mobile menu supports keyboard dismissal and keeps links available without JavaScript.
- Added responsive WebP previews while keeping the original PNGs available. The gallery respects reduced motion.
- Moved the static build to Astro 7 and Node 24 with a committed npm lockfile. Only explicitly public exports are imported. Existing articles retain their images unless replacement is requested.

### Fixed

- The game menu no longer takes the reader's keyboard focus when loading. A skip link and visible focus indicators support keyboard navigation.
- Missing URLs now have real error pages in both languages. Retired links point directly to the localized project index. The paused blog and error pages stay out of search.
- The sitemap now lists each public language version with its canonical URL and reciprocal language links.

## Before versioned releases

The following notes cover work already present in the production baseline.

### Content

- Rewrote the Tetris article in English and German for v2.0.0, with new screenshots, localised gallery descriptions and a link to the release. The embedded game uses a taller viewport on phones in portrait mode.

### Added

- Cloudflare redirects for retired search, tag and portfolio-project URLs, plus temporary redirects while the blog is paused.

- German and English project articles for the PCA covariance forecasting bachelor thesis and the private Local Voice Agent.
- English article bodies for the existing Spline and Tetris projects, using shared canonical project metadata.
- Personal About section with the completed assessments and pending formal degree status, plus a concise technology overview.

- Tech‑agnostic repo scaffolding: directories and placeholders under `content/`, `public/`, `assets/`, `config/`, `docs/`, `tests/`.
- Initial `AGENTS.md` with goals, workflows, and quality standards.
- Minimal `README.md` and `CHANGELOG.md`.
- JSON Schemas for `Project`, `Tag`, and `SiteMetadata` under `config/schemas/`.
- Example content: `content/projects/tobrojekt-dev.json` and tags under `content/tags/`.
- ADR template and ADR 0001 documenting the content model and schemas.
- Astro scaffold with MDX, Tailwind, and Pagefind integration:
  - `package.json`, `astro.config.mjs`, `tsconfig.json`, `tailwind.config.mjs`, `postcss.config.cjs`.
  - Content Collections in `src/content/config.ts`.
  - Example MDX project at `src/content/projects/tobrojekt-dev.mdx`.
  - Tags data at `src/content/tags/`.
  - Pages: home, projects list, project detail, blogs.
- Sitemap and robots endpoints: `src/pages/sitemap.xml.ts`, `src/pages/robots.txt.ts`.
- Project detail page now shows tags, status, and dates.
- Tetris project entry updated with `dates.updated` and `priority`.
- Optional GitHub integration: Fetch latest commit date for projects with `external.github` metadata.
- Link icons: You can provide a per-link `icon` to override favicon fetching; added `public/icons/tetris.svg` and set it for the Tetris demo link.
- Project detail hero image: Renders `media.social_card` as a centered hero with a max width.
- Project gallery: Renders `media.images` as a responsive grid below the content (lazy-loaded).
- Project detail pages inline an `<iframe>` demo when a project provides a secure `links` entry with `rel: "demo"`.
- Docs: Updated `docs/agent-templates/project-export.md` to use `media.social_card` and `media.images` with guidance on sizes and alt text.
- Shared gallery lightbox component (`src/components/GalleryLightbox.astro`) and reuse across project/blog detail pages.
- Content/config validation test script at `tests/validate-content.mjs` with `npm run test`.

### Changed

- Focus the homepage on Python, data and local AI, with three selected projects and links to the complete project list and GitHub.
- Simplify the project index to one ordered list and localize the Projects / About navigation.
- Limit Spline conclusions to the investigated experiments and add image dimensions.
- Keep email addresses, contact forms and CV downloads off the public site.

- Temporarily hide the blog section from the homepage and navigation, mark the placeholder post private, and omit the blog index from the sitemap while no public posts exist.

- Base layout now reads site metadata and primary navigation from `config/site.json`.
- Sitemap date serialization now skips invalid date values instead of throwing.

### Fixed

- Corrected tag metadata typo `descritpion` to `description` in tag JSON files.
