import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'The Atelier & Craftsmanship — Mithila Silk Painting & Bhagalpur Tussar',
  description:
    'Step inside the Tantukala Designs atelier. Discover freehand Kachni nib hatching, Bhagalpur wild Tussar silk weaving, natural mineral pigments, and our indigenous material library.',
  path: '/craft',
  image: '/media/p/tracing-1.jpg',
  imageAlt: 'Freehand Mithila nib tracing on pure Tussar silk at Tantukala Atelier',
  keywords: [
    'Mithila silk painting process',
    'Kachni linework technique',
    'Bhagalpur Tussar silk weaving',
    'natural earth pigments textile',
    'Tantukala atelier craft',
  ],
});

export default function CraftLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'The Atelier & Craft', path: '/craft' },
        ])}
      />
      {children}
    </>
  );
}
