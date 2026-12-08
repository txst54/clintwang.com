// src/app/posts/[slug]/page.tsx
import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import Image from 'next/image';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import { Metadata } from 'next';
import remarkDirective from 'remark-directive';
import { visit } from 'unist-util-visit';
import React from 'react';
import { getPost, getPostSlugs } from '@/util/posts';
import { SITE_NAME, SITE_URL } from '@/util/site';
import './post-media.css';

export const dynamicParams = false;

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  const images = post.cover ? [{ url: post.cover, alt: post.title }] : undefined;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.path },
    authors: post.authors.map((name) => ({ name })),
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      url: post.path,
      siteName: SITE_NAME,
      publishedTime: post.publication?.publishedTime,
      images,
    },
    twitter: {
      card: images ? 'summary_large_image' : 'summary',
      title: post.title,
      description: post.description,
      images,
    },
  };
}

function remarkTwoCol() {
  return (tree: any) => {
    visit(tree, (node: any) => {
      if (
        node.type === 'containerDirective' &&
        node.name === 'twocol'
      ) {
        node.data = {
          hName: 'twocol',
          hProperties: {},
        };
      }
    });
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: new URL(post.path, SITE_URL).href,
    headline: post.title,
    description: post.description,
    datePublished: post.publication?.publishedTime,
    image: post.cover ? new URL(post.cover, SITE_URL).href : undefined,
    author: post.authors.map((name) => ({
      '@type': 'Person',
      name,
      url: name === SITE_NAME ? `${SITE_URL}/about` : undefined,
    })),
  };

  const components: Components & {
    twocol?: React.ElementType;
  } = {
    img: (props) => {
      const { src, alt = '', className, width, height, sizes, style } = props;
      const imageSrc = `/entries/${slug}/${src}`;

      if (className === 'post-photo' && width && height) {
        return (
          <Image
            src={imageSrc}
            alt={alt}
            className={className}
            width={Number(width)}
            height={Number(height)}
            sizes={sizes}
            style={style}
          />
        );
      }

      return (
        <span className="flex justify-center">
          <Image
            {...props}
            src={imageSrc}
            className="m-4 w-2/3"
            width={800}
            height={600}
            style={{ width: '60%', height: 'auto' }}
            alt={alt}
          />
        </span>
      );
    },

    h1: (props) => (
      <h1
        className="text-2xl sm:text-4xl font-serif my-4"
        {...props}
      />
    ),

    h2: (props) => (
      <h2
        className="text-xl sm:text-2xl font-serif my-3"
        {...props}
      />
    ),

    h3: (props) => (
      <h3
        className="text-lg sm:text-xl font-serif my-2"
        {...props}
      />
    ),

    p: (props) => (
      <p className="mb-4 leading-relaxed" {...props} />
    ),

    a: (props) => (
      <a
        className="text-blue-500 hover:text-blue-400 underline"
        {...props}
      />
    ),

    ol: (props) => (
      <ol className="list-decimal ml-6" {...props} />
    ),

    ul: (props) => (
      <ul className="list-disc ml-6" {...props} />
    ),

    li: (props) => (
      <li className="mb-2" {...props} />
    ),

    twocol: ({
               children,
             }: {
      children?: React.ReactNode;
    }) => {
      const items = React.Children.toArray(children);

      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
          {items.map((child, i) => (
            <div key={i}>{child}</div>
          ))}
        </div>
      );
    },
  };

  return (
    <article className="mx-auto my-12 max-w-4xl px-4">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-5xl font-serif">
          {post.title}
        </h1>

        <p className="text-gray-500 mt-2">
          {post.authors.join(', ')}
          {post.authors.length > 0 && post.publication && ' · '}
          {post.publication && (
            <time dateTime={post.publication.dateTime}>{post.publication.label}</time>
          )}
        </p>
      </header>

      <div className="prose prose-lg prose-headings:font-serif prose-a:text-blue-500 prose-a:hover:text-blue-400 mx-auto break-words hyphens-auto">
        <ReactMarkdown
          remarkPlugins={[
            remarkGfm,
            remarkMath,
            remarkDirective,
            remarkTwoCol,
          ]}
          rehypePlugins={[rehypeKatex, rehypeRaw]}
          components={components}
        >
          {post.content}
        </ReactMarkdown>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData).replace(/</g, '\\u003c') }}
      />
    </article>
  );
}
