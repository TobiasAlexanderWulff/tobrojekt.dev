# Project article translations

Status: accepted for the portfolio update, 2026-09-18.

Project metadata already supports German and English, but the article body was shared in German on both routes. Duplicating entire project entries would also duplicate identifiers, ordering, links and dates.

Keep canonical project metadata and the German body in `src/content/projects/`. Store English bodies in the `projectTranslations` content collection with `project` (the canonical slug) and `locale: en`. The shared detail template selects the matching body before rendering, including its own table of contents. Translations do not generate independent routes.

Gallery descriptions now follow the same convention as project summaries. A single `alt` string still works in both languages. An `alt` object with `en` and `de` keeps each translation next to its image. The gallery resolves it once for the thumbnail, dialog and navigation label. This avoids maintaining two lists of image paths.

Existing project URLs and identifiers stay unchanged. All currently published projects have an English body. If a future entry has no translation, the template falls back to its canonical body; add the translation before publishing a bilingual project.
