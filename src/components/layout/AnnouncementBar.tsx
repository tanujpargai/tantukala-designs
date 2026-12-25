'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { store } from '@/lib/store';
import { initialSiteSettings } from '@/lib/data/initialData';

export const AnnouncementBar: React.FC = () => {
  const [settings, setSettings] = useState(initialSiteSettings);

  useEffect(() => {
    const sync = () => setSettings(store.getSettings());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  if (!settings.announcementActive) return null;

  return (
    <div className="bg-brown text-ivory-50/90 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.24em] leading-relaxed py-2 px-3 sm:px-4 text-center border-b border-brown-dark">
      {settings.announcementLink ? (
        <Link href={settings.announcementLink} className="hover:text-turmeric-light transition-colors inline-block">
          {settings.announcementText}
        </Link>
      ) : (
        <span>{settings.announcementText}</span>
      )}
    </div>
  );
};
