import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'About the Founders — The Story of Tantukala Designs',
  description:
    'Read the story behind Tantukala Designs and the founders’ vision: bridging rural craft ateliers of Bihar, Gujarat, and Bengal with collectors worldwide through pure provenance and artisan dignity.',
  path: '/story',
  image: '/media/p/mural-1.jpg',
  imageAlt: 'About the Founders — The Story of Tantukala Designs',
  keywords: [
    'About Tantukala Designs founders',
    'Tantukala Designs company story',
    'Indian heritage textile house',
    'sustainable luxury handloom India',
    'meaning of Tantukala',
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
