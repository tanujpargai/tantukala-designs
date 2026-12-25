import React from 'react';
import type { Metadata } from 'next';
import { initialJournalPosts } from '@/lib/data/initialData';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  createPageMetadata,
  getArticleSchema,
  getBreadcrumbSchema,
} from '@/lib/seo';

interface JournalPostLayoutProps {
  children: React.ReactNode;
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = initialJournalPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return createPageMetadata({
      title: 'Journal Essay',
      description:
        'Editorial essays on Indian handlooms, Mithila painting, and textile heritage from Tantukala Designs.',
      path: `/journal/${params.slug}`,
      type: 'article',
    });
  }

  return createPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/journal/${post.slug}`,
    image: post.coverImage,
    imageAlt: post.title,
    type: 'article',
    keywords: [
      post.category,
      'Tantukala Journal',
      'Mithila art',
      'Indian handloom essays',
    ],
  });
}

export default function SingleJournalLayout({
  children,
  params,
}: JournalPostLayoutProps) {
  const post = initialJournalPosts.find((p) => p.slug === params.slug);

  return (
    <>
      {post && (
        <JsonLd
          data={[
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Journal', path: '/journal' },
              { name: post.title, path: `/journal/${post.slug}` },
            ]),
            getArticleSchema(post),
          ]}
        />
      )}
      {children}
    </>
  );
}
