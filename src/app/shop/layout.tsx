import React from 'react';
import type { Metadata } from 'next';
import { initialProducts } from '@/lib/data/initialData';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getCollectionItemListSchema,
} from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Shop Hand-Painted Mithila Silks & Indian Handlooms',
  description:
    'Browse numbered editions of hand-painted Bhagalpur Tussar silk sarees, freehand Kachni stoles, Madhubani textile panels, and woven bamboo home objects crafted in India.',
  path: '/shop',
  image: '/media/p/bird-stole-1.jpg',
  imageAlt: 'Tantukala Designs Hand-Painted Tussar Silk Collection',
  keywords: [
    'buy Madhubani silk saree online',
    'hand-painted Tussar silk stole',
    'Mithila dupatta India',
    'Bhagalpur silk handloom',
    'artisan bamboo craft India',
    'Tantukala Designs shop',
  ],
});

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  const publishedProducts = initialProducts.filter((p) => p.isPublished);

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'The Collection', path: '/shop' },
          ]),
          getCollectionItemListSchema(
            'Tantukala Designs — The Collection',
            'Hand-painted Bhagalpur Tussar silks, ceremonial sarees, Madhubani art panels, and woven bamboo objects made in small, numbered editions.',
            '/shop',
            publishedProducts
          ),
        ]}
      />
      {children}
    </>
  );
}
