import React from 'react';
import type { Metadata } from 'next';
import { initialCollections, initialProducts } from '@/lib/data/initialData';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getCollectionItemListSchema,
  getCollectionMetaDescription,
} from '@/lib/seo';

interface CollectionLayoutProps {
  children: React.ReactNode;
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const collection = initialCollections.find((c) => c.slug === params.slug);

  if (!collection) {
    return createPageMetadata({
      title: 'Curated Collection',
      description:
        'Discover curated Indian handloom capsules and Mithila silk editions by Tantukala Designs.',
      path: `/collections/${params.slug}`,
    });
  }

  return createPageMetadata({
    title: `${collection.title} — ${collection.subtitle}`,
    description: getCollectionMetaDescription(collection),
    path: `/collections/${collection.slug}`,
    image: collection.bannerUrl || collection.imageUrl,
    imageAlt: `${collection.title} — Tantukala Designs`,
    keywords: [
      collection.title,
      collection.subtitle,
      'Tantukala Designs',
      'hand-painted silk India',
      'Mithila craft collection',
    ],
  });
}

export default function SingleCollectionLayout({
  children,
  params,
}: CollectionLayoutProps) {
  const collection = initialCollections.find((c) => c.slug === params.slug);
  const collectionProducts = collection
    ? initialProducts.filter((p) => p.collectionId === collection.id && p.isPublished)
    : [];

  return (
    <>
      {collection && (
        <JsonLd
          data={[
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Collections', path: '/collections' },
              { name: collection.title, path: `/collections/${collection.slug}` },
            ]),
            getCollectionItemListSchema(
              collection.title,
              collection.editorialStory,
              `/collections/${collection.slug}`,
              collectionProducts
            ),
          ]}
        />
      )}
      {children}
    </>
  );
}
