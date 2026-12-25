'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { store } from '@/lib/store';
import { initialHomepageContent } from '@/lib/data/initialData';
import { HomepageContent } from '@/types';

export const Hero: React.FC = () => {
  const [content, setContent] = useState<HomepageContent>(initialHomepageContent);

  useEffect(() => {
    const sync = () => setContent(store.getHomepageContent());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  return (
    <section className="relative w-full h-[76dvh] sm:h-[84dvh] min-h-[480px] sm:min-h-[560px] max-h-[880px] overflow-hidden bg-brown-deep">
      {/* Full-bleed Atmospheric Atelier Visual */}
      <video
        key={content.heroVideo}
        src={content.heroVideo || '/media/v/tracing.mp4'}
        poster={content.heroPoster || '/media/p/tracing-1.jpg'}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
      />

      {/* Restrained Editorial Scrim for Legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/88 via-charcoal-dark/35 to-charcoal-dark/20" />

      {/* Quiet Bottom-Left Positioning Statement & Single CTA */}
      <div className="relative z-10 h-full max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16 flex flex-col justify-end pb-12 sm:pb-20 lg:pb-24">
        <div className="max-w-2xl space-y-4 sm:space-y-6">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] sm:tracking-[0.28em] text-ivory-100/85 font-medium block">
            {content.eyebrow}
          </span>

          <h1 className="font-serif text-[28px] sm:text-5xl lg:text-[54px] font-normal text-ivory-50 leading-[1.14] tracking-tight">
            {content.heroHeadline}
          </h1>

          <div className="pt-1 sm:pt-2">
            <Link
              href={content.primaryCtaHref || '/shop'}
              className="min-h-[44px] inline-flex items-center space-x-3 text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.24em] text-ivory-50 hover:text-turmeric-light font-medium border-b border-ivory-50/50 hover:border-turmeric-light pb-2 transition-colors group"
            >
              <span>{content.primaryCtaText}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
