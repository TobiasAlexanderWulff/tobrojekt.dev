# 0004 • Project-specific introductions and shared article bodies

Local preview, 2026-12-14.

## Context

The game needs a playable first screen. The thesis needs a comparison that keeps the aggregate error and the frequency of smaller errors together. The existing project template repeats links and dates, placing the interactive demo below the first screen.

## Decision

Resolve metadata, the public route and translated MDX once. A small map in `src/lib/project-detail.ts` selects the game or study by stable slug. All other entries use the standard header and sidebar. The two new introductions share the article layout, navigation and existing lightbox. The study has a short display title. Its full title remains in the project index and document title.

Use the existing demo URL and the existing HTTPS restriction. The comparison uses static HTML, text and proportional CSS bars. It loads no study data, notebooks or third-party chart libraries. Use the rounded values already reported in both languages of the article. Set the direct persistence RMSE to 100 and calculate the second bar as 100 minus the reported percentage reduction. Keep the 35.3% share separate from this scale.

## Consequences

No content migration, URL change, or new public source link is needed. A second route per locale or a general chart schema would duplicate work for these two examples. Removing an entry from the map restores the standard layout. If a number, translation, anchor, or project type changes, review the corresponding expectations in `tests/check-stories.mjs`.
