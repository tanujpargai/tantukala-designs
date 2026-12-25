import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'About the Founders — Vikash Kumar & Akshiti Sharma | Tantukala Designs LLP',
  description:
    'Founded in 2024 in Darbhanga, Bihar by textile designers Vikash Kumar (NID, Ahmedabad) and Akshiti Sharma, Tantukala Designs LLP empowers 150 women artisans across Madhubani and Darbhanga.',
  path: '/story',
  image: '/media/catalogue/studio-palette-work.jpg',
  imageAlt: 'Tantukala Designs LLP Studio — Founded by Vikash Kumar and Akshiti Sharma in Darbhanga, Bihar',
  keywords: [
    'Vikash Kumar NID Ahmedabad',
    'Akshiti Sharma Tantukala',
    'Tantukala Designs LLP founders',
    'Darbhanga textile design studio',
    'Madhubani women artisans Bihar',
  ],
});

export default function StoryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About the Founders', path: '/story' },
        ])}
      />
      {children}
    </>
  );
}
