import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'The Tantukala Journal — Essays on Indian Textiles & Folk Art',
  description:
    'Read curatorial essays on Mithila painting anthropology, natural earth pigment chemistry, wild Bhagalpur Tussar silk care, and oral histories from Indian weaving ateliers.',
  path: '/journal',
  image: '/media/p/tracing-1.jpg',
  imageAlt: 'The Tantukala Journal on Indian Textile Anthropology',
  keywords: [
    'Indian textile journal',
    'Madhubani art history essays',
    'Tussar silk care guide',
    'natural dye chemistry India',
    'Mithila craft stories',
  ],
});

export default function JournalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Journal', path: '/journal' },
        ])}
      />
      {children}
    </>
  );
}
