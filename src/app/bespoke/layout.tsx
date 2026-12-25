import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Bespoke Commissions — Custom Hand-Painted Silk & Wall Murals',
  description:
    'Commission bespoke hand-painted Tussar silk sarees, bridal trousseaux, custom stoles, and architectural Kalpavriksha murals crafted directly with our Mithila artisans.',
  path: '/bespoke',
  image: '/media/p/mural-1.jpg',
  imageAlt: 'Bespoke Kalpavriksha Mural & Custom Madhubani Silk Commissions by Tantukala Designs',
  keywords: [
    'bespoke Madhubani saree',
    'custom hand-painted Tussar silk India',
    'architectural textile wall mural India',
    'bridal Mithila trousseau commission',
    'Tantukala Designs bespoke',
  ],
});

export default function BespokeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Bespoke', path: '/bespoke' },
        ])}
      />
      {children}
    </>
  );
}
