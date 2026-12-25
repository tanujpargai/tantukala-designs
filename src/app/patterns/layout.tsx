import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'The Art of Patterns — Sacred Madhubani Motifs & Mineral Pigments',
  description:
    'An interactive exhibition decoding the symbolism, Kachni linework, and earth pigment chemistry behind sacred Indian folk motifs: Matsya fish, Kalpavriksha, Kamal lotus, and Airavata.',
  path: '/patterns',
  image: '/media/p/fish-linework-1.jpg',
  imageAlt: 'Sacred Kachni fish linework motif exhibition at Tantukala Designs',
  keywords: [
    'Madhubani motif symbolism',
    'Kachni and Bharni styles',
    'Matsya fish Mithila art meaning',
    'Kalpavriksha tree of life India',
    'Indian textile pattern archive',
  ],
});

export default function PatternsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'The Art of Patterns', path: '/patterns' },
        ])}
      />
      {children}
    </>
  );
}
