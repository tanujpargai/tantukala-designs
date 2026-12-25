import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Master Artisans — Hands That Preserve Mithila Heritage',
  description:
    'Meet the master Mithila painters and silk craftspeople of Jitwarpur, Ranti, and Darbhanga behind Tantukala Designs. Direct artisan patronage with zero middlemen.',
  path: '/artisans',
  image: '/media/p/saree-1.jpg',
  imageAlt: 'Master Mithila silk artisans of Tantukala Designs',
  keywords: [
    'Mithila master artisans',
    'Jitwarpur Madhubani artists',
    'ethical handloom patronage India',
    'Bihar silk painters',
    'Tantukala Designs artisans',
  ],
});

export default function ArtisansLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Master Artisans', path: '/artisans' },
        ])}
      />
      {children}
    </>
  );
}
