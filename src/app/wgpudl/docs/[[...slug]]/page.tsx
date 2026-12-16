import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { notFound } from 'next/navigation';
import { docsPath, guide, lessons, readLesson } from '@/util/tutorials';
import './tutorial.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] }, ...lessons.map(({ slug }) => ({ slug: [slug] }))];
}

type Props = { params: Promise<{ slug?: string[] }> };

function chapter(slug?: string[]) {
  if (!slug?.length) return -1;
  const index = lessons.findIndex(lesson => lesson.slug === slug[0]);
  if (index < 0 || slug.length !== 1) notFound();
  return index;
}

export async function generateMetadata({ params }: Props) {
  const lesson = lessons[chapter((await params).slug)];
  return {
    title: lesson ? `${lesson.title} · wgpudl` : 'Learn wgpudl',
    alternates: { canonical: lesson?.href ?? docsPath },
  };
}

// Keep the same Markdown useful on GitHub and on the site.
function destination(href = '') {
  if (/^[\w-]+\.md$/.test(href)) return docsPath + '/' + href.slice(0, -3);
  if (href.startsWith('../')) {
    const view = href.endsWith('.dae') ? 'raw' : 'blob';
    return `https://github.com/txst54/wgpudl/${view}/main/${href.slice(3)}`;
  }
  return href.replace(/^https:\/\/clintwang\.com\/wgpudl/, '/wgpudl');
}

export default async function Tutorial({ params }: Props) {
  const index = chapter((await params).slug);
  const lesson = lessons[index];
  const next = lessons[index + 1];
  return (
    <article className="tutorial">
      <nav aria-label="Tutorial">
        <a href="/wgpudl">Playground</a>
        {lesson && <a href={docsPath}>All tutorials</a>}
      </nav>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
        a: ({ href, children }) => <a href={destination(href)}>{children}</a>,
        code: ({ className, children }) => {
          const kind = className?.slice('language-'.length);
          const label = kind === 'preview' ? 'Preview · replace at the next step' : kind;
          return <code data-label={label}>{children}</code>;
        },
      }}>
        {lesson ? readLesson(lesson.slug) : guide}
      </ReactMarkdown>
      <nav aria-label="Reading order">
        {index > 0 && <a href={lessons[index - 1].href}>← {lessons[index - 1].title}</a>}
        {next && <a href={next.href}>{next.title} →</a>}
        {!next && <a href={docsPath}>All tutorials →</a>}
      </nav>
    </article>
  );
}
