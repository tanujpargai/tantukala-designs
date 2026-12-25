import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Wholesale & Trade Partnerships — Boutique & Hospitality Curation',
  description:
    'Partner with Tantukala Designs for verified Indian handloom textiles, Madhubani art panels, and bespoke hospitality collections with export documentation and direct loom traceability.',
  path: '/wholesale',
  image: '/media/p/saree-2.jpg',
  imageAlt: 'Tantukala Designs Wholesale & Hospitality Trade Partnerships',
  keywords: [
    'Indian handloom wholesale supplier',
    'Madhubani silk sarees bulk B2B',
    'luxury hotel Indian textile art',
    'export authentic Indian craft',
    'Tantukala trade partnerships',
  ],
});

export default function WholesaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Wholesale & Trade', path: '/wholesale' },
        ])}
      />
      {children}
    </>
  );
}
