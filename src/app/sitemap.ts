import { docsPath, lessons } from '@/util/tutorials';
import type { MetadataRoute } from 'next';
import { getPosts } from '@/util/posts';
import { SITE_URL } from '@/util/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/posts', '/about', '/wgpudl', docsPath, ...lessons.map(lesson => lesson.href), ...getPosts().map((post) => post.path)];
  return paths.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
