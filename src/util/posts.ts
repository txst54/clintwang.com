import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const entriesPath = path.join(process.cwd(), 'public', 'entries');

export function getPostSlugs() {
  return fs.readdirSync(entriesPath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() &&
      fs.existsSync(path.join(entriesPath, entry.name, 'main.md')))
    .map((entry) => entry.name);
}

function getPublicationDate(value: unknown) {
  const raw = Array.isArray(value) ? value[0] : value;
  const monthOnly = typeof raw === 'string' && /^[a-z]+ \d{4}$/i.test(raw);
  const date = raw instanceof Date ? raw :
    typeof raw === 'string' ? new Date(monthOnly ? `1 ${raw} UTC` : raw) : undefined;

  if (!date || !Number.isFinite(date.getTime())) return undefined;

  return {
    timestamp: date.getTime(),
    dateTime: monthOnly ? date.toISOString().slice(0, 7) : date.toISOString(),
    publishedTime: monthOnly ? undefined : date.toISOString(),
    label: date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: monthOnly ? undefined : 'numeric',
      timeZone: 'UTC',
    }),
  };
}

export function getPost(slug: string) {
  const source = fs.readFileSync(path.join(entriesPath, slug, 'main.md'), 'utf8');
  const { data, content } = matter(source);
  const title = typeof data.title === 'string' ? data.title : slug;
  const authorList: unknown[] = Array.isArray(data.author) ? data.author : [data.author];
  const authors = authorList
    .flatMap((author) => typeof author === 'string' ? author.split(',') : [])
    .map((author) => author.trim())
    .filter(Boolean);
  const intro = content.split(/\r?\n\s*\r?\n/).find((block) => /^[a-z]/i.test(block.trim()));
  const description = typeof data.description === 'string' ? data.description :
    intro?.trim().replace(/\s+/g, ' ').slice(0, 160) || title;

  return {
    slug,
    path: `/posts/${slug}`,
    title,
    description,
    authors,
    publication: getPublicationDate(data.date),
    cover: typeof data.cover === 'string' ? `/entries/${slug}/${data.cover}` : undefined,
    content,
  };
}

export function getPosts() {
  return getPostSlugs().map(getPost).sort((a, b) => {
    const aDate = a.publication?.timestamp ?? -Infinity;
    const bDate = b.publication?.timestamp ?? -Infinity;
    return (bDate - aDate) || a.slug.localeCompare(b.slug);
  });
}
