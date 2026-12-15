/** Run after Astro builds. Pages looks for a 404.html file in each localized directory. */
import { existsSync } from 'node:fs';
import { access, rename, rmdir } from 'node:fs/promises';

const nested = 'dist/de/404/index.html';
const fallback = 'dist/de/404.html';
if (existsSync(nested)) {
  await rename(nested, fallback);
  await rmdir('dist/de/404');
}

await access('dist/404.html');
await access(fallback);
