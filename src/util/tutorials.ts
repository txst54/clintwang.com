import fs from 'node:fs';
import path from 'node:path';

export const docsPath = '/wgpudl/docs';
const folder = path.join(process.cwd(), 'vendor/wgpudl/docs');
export const guide = fs.readFileSync(path.join(folder, 'README.md'), 'utf8');

// The numbered list in Markdown defines the reading order and site map.
export const lessons = Array.from(guide.matchAll(/^\d+\. \[(.*?)\]\(([\w-]+)\.md\)/gm),
  ([, title, slug]) => ({ title, slug, href: `${docsPath}/${slug}` }));

export function readLesson(slug: string) {
  return fs.readFileSync(path.join(folder, slug + '.md'), 'utf8');
}
