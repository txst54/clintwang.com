import type { Metadata } from 'next';

export const SITE_URL = 'https://www.clintwang.com';
export const SITE_NAME = 'Clint Wang';

export function sitePageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', url: path, title, description, siteName: SITE_NAME },
    twitter: { card: 'summary', title, description },
  };
}
