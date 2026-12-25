import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Atelier Chapters & Curated Collections',
  description:
    'Explore Tantukala Designs editorial capsules: Vriksha & Jharokha Stoles, Matsya Riverine Silks, Gaja-Kamal Ceremonial Sarees, and Earthy Home & Bamboo Craft.',
  path: '/collections',
  image: '/media/p/bird-stole-2.jpg',
  imageAlt: 'Tantukala Designs Curated Atelier Chapters',
  keywords: [
    'Tantukala collections',
    'Madhubani stole collection',
    'Matsya fish silk saree',
    'Gaja Kamal bridal saree',
    'Indian handloom editorial capsules',
  ],
});

export default function CollectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Collections', path: '/collections' },
        ])}
      />
      {children}
    </>
  );
}
