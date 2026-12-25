import React from 'react';
import type { Metadata } from 'next';
import { initialFaqs } from '@/lib/data/initialData';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getFaqSchema,
} from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Connect to Us — Studio Concierge, Private Viewings & FAQs',
  description:
    'Connect with the Tantukala Designs studio in Mithila and Gandhinagar for private viewings, collection availability, artisanal care guidance, and shipping inquiries.',
  path: '/connect',
  image: '/media/p/mural-1.jpg',
  imageAlt: 'Connect to Tantukala Designs Atelier Studio',
  keywords: [
    'connect Tantukala Designs',
    'contact Tantukala studio',
    'private viewing Indian handloom',
    'Tussar silk care FAQ',
    'Madhubani textile studio India',
  ],
});

export default function ConnectLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Connect to Us', path: '/connect' },
          ]),
          getFaqSchema(initialFaqs),
        ]}
      />
      {children}
    </>
  );
}
