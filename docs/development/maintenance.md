# Local maintenance baseline • 2026-12-14

The published Tetris update at `3aaf034` is the comparison point. This maintenance work is a local preview. The deployed toolchain has not been changed.

| Check | Article baseline | Local maintenance build |
| --- | --- | --- |
| Install | No tracked npm lockfile | `npm ci` with Node 24.22.3 and npm 12.2.3 |
| `npm audit` on clean installs | 12 affected packages (1 critical, 3 high, 5 moderate, 3 low) | 0 at the time of review |
| Direct dependencies behind latest on clean installs | 12 | 3, all at the wanted versions |
| Content and build | Separate commands | `npm run check` includes seven importer/publication tests, lint, Astro checks, HTML and local links |
| Static output | German and English | 14 pages, 268 local links and resources, two Pagefind indexes |

The original developer installation had 19 outdated direct packages. A fresh resolution of its manifest is the baseline above. Audits cover build dependencies too. They do not establish that the public site was exposed. See [the Astro advisory](https://github.com/advisories/GHSA-26w7-cxv4-gfx2) and [ADR 0003](../adr/0003-static-build-and-public-exports.md).

## Repeat the checks

1. Select the Node version in `.node-version` and run `npm ci`, `npm outdated` and `npm audit`. The outdated check returns a nonzero status when newer majors exist.
2. Run `npm run check`. The prebuild check never removes files. Review any private/public discrepancies before proceeding.
3. Preview on `http://localhost:4321` and exercise both languages, desktop and touch layouts, project links, the gallery and the embedded game's start, pause and resume controls. The game restricts its allowed embedding origins.
4. Before a future deployment verify the Pages Node runtime and install command. Compare normal page loads and redirects from both locales with the preview. No Cloudflare settings are changed by these steps.

## Follow-up

- Keep Node types aligned with Node 24. Evaluate TypeScript separately when the Astro checker and lint parser support the new major. Treat the Tailwind 4 migration as a separate visual change.
- Recheck the scoped `postcss-selector-parser` override under Typography and `css-what` under SVGO at each upgrade. Remove each once its parent resolves a patched version unaided. Verify the SVG optimiser and article typography when changing them.
- Keep private material out of Git and public storage. The checks cover the project's named media directory and article, not arbitrary copies, history or cached deployments.
- The end-to-end browser pass is manual or external to the repository. `npm run check` needs no browser and does not test external availability.
