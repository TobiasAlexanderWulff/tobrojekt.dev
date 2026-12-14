# 0003 • Static build and public project imports

Proposed for local review on 2026-12-14.

## Context

The previous setup resolved a different dependency tree on each install. Project pages filtered private entries, but the importer could already have copied images into the static public directory. Removing a route cannot protect those files.

## Decision

Use npm with a committed lockfile and Node 24 for local and future production builds. Move to Astro 7's file-based content loaders, retain static output, the existing English and German routes and Tailwind 3 through PostCSS. Keep the metadata identifier separate from the filename used in URLs. Both language trees already have explicit routes, so a second locale fallback route is unnecessary.

Import only explicitly public exports. Make that decision and the existing-article check before preparing media. Resolve and check the complete list of images first. Block builds when private projects still have public media directories or a conflicting public article. Leave removal and any history or CDN cleanup to a deliberate review. This does not make the repository a private data store.

## Alternatives and consequences

Continuing with the older framework would minimise the diff but retain dependency warnings. Combining a Tailwind rewrite with the migration would complicate visual verification. A separate local design branch keeps the migration testable. Check the Node version, Pages build command, lockfile installation and preview deployment before releasing the upgrade.

See the [maintenance notes](../development/maintenance.md) and Astro's [v6](https://docs.astro.build/en/guides/upgrade-to/v6/) and [v7](https://docs.astro.build/en/guides/upgrade-to/v7/) migration guides.
