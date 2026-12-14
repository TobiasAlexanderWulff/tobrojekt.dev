import { lstatSync, promises as fs } from 'node:fs';
import path from 'node:path';

/** Validate a public project's complete image list before writing any file. */
export async function copyPublicMedia(exportDir, publicRoot, project) {
  if (project.visibility !== 'public' || !project.media) return {};
  const { slug, media } = project;
  if (slug !== path.basename(exportDir) || (await fs.lstat(exportDir)).isSymbolicLink()) {
    throw new Error('Expected the project export directory.');
  }
  const sources = new Map();
  const base = await fs.realpath(exportDir);
  const target = path.join(publicRoot, slug);

  /** Restrict source files to this export and reject ambiguous destination names. */
  async function prepare(image) {
    const source = await fs.realpath(path.resolve(base, image.src));
    const filename = path.basename(source);
    if (
      !source.startsWith(base + path.sep) ||
      !(await fs.stat(source)).isFile() ||
      !/\.(?:png|webp|jpe?g|avif|gif|svg)$/i.test(filename)
    ) {
      throw new Error('Expected an image inside the project export.');
    }
    if (sources.has(filename) && sources.get(filename) !== source) {
      throw new Error(`Duplicate filename: ${filename}`);
    }
    sources.set(filename, source);
    return { ...image, src: `/projects/${slug}/${filename}` };
  }

  const cover = media.social_card ?? media.cover;
  const social_card = cover ? await prepare(cover) : undefined;
  const images = await Promise.all((media.images ?? []).map(prepare));
  if (sources.size) {
    if (lstatSync(publicRoot, { throwIfNoEntry: false })?.isSymbolicLink())
      throw new Error('Invalid public media root.');
    await fs.mkdir(target, { recursive: true });
    if ((await fs.lstat(target)).isSymbolicLink())
      throw new Error('Invalid public project directory.');
    for (const [name, source] of sources) {
      const dest = path.join(target, name);
      if (lstatSync(dest, { throwIfNoEntry: false })?.isSymbolicLink())
        throw new Error('Invalid image destination.');
      await fs.copyFile(source, dest);
    }
  }
  return { social_card, images };
}
