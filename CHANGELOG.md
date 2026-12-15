# Changelog

All notable changes to this project will be documented in this file.

The format is inspired by Keep a Changelog. Semantic Versioning will be adopted once releases begin.

## [Unreleased]

### Changed

- Improved keyboard navigation, focus visibility and reduced motion in the local preview. Project images now use responsive WebP previews with the original PNGs available at full size. The empty blog index links back to the projects.
- Updated the local navigation and footer in both languages. The mobile menu supports keyboard dismissal and keeps links available without JavaScript. Smaller logo assets, active section markers, a dotted landscape and a back-to-top link now appear across the site.
- Refreshed the bilingual About section in the local preview with a personal note on the music in Tetris, day and night illustrations of a desk with a home server and grouped tools. The language switch preserves homepage anchors, and the mobile menu closes on a jump to About.
- Extended the local portfolio preview to Local Voice Agent and the sigmoid spline experiment in English and German. The articles now illustrate interruptions and compare three datasets with keyboard-accessible controls. All five experiment plots link to their full size. The German captions now follow the heatmaps' colour scale.
- Added local German and English previews of the Tetris and thesis articles. Tetris opens with the live game, while the thesis compares normalized forecast errors and links to the interpretation.
- Extended the local preview to the bilingual project index with shared illustrations, a separate play link and shorter introductions.
- Local design preview of the bilingual homepage with a shorter introduction, a point landscape and illustrated links to the existing featured projects.

- Updated the build to Astro 7 and Node 24, pinned the npm dependency tree and kept existing bilingual routes.
- Limited project imports to explicit public exports. Existing articles keep their media without `--force`. Builds now flag stale private project files and `npm run check` verifies generated pages.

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
