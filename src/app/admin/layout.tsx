import React from 'react';
import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { AdminShell } from '@/components/admin/AdminShell';

export const metadata: Metadata = createPageMetadata({
  title: 'Curator Admin CMS',
  description: 'Protected Tantukala Designs administrative dashboard.',
  path: '/admin',
  noIndex: true,
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
