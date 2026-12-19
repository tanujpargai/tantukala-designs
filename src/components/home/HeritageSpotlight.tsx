'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { store } from '@/lib/store';
import { initialHomepageContent } from '@/lib/data/initialData';
import { HomepageContent } from '@/types';

export const HeritageSpotlight: React.FC = () => {
  const [content, setContent] = useState<HomepageContent>(initialHomepageContent);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const sync = () => setContent(store.getHomepageContent());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  return (
    <>
      {/* From the Atelier: Artisan Hands & Process */}
      <section className="py-24 sm:py-32 bg-ivory-100">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Large Artisan Hands & Process Imagery (7 Cols) */}
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="lg:col-span-7 relative aspect-[4/3] overflow-hidden bg-parchment/30"
            >
              {isHovered && content.atelierVideo ? (
                <video
                  key={content.atelierVideo}
                  src={content.atelierVideo}
                  poster={content.atelierImage}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <Image
                  src={content.atelierImage || '/media/p/lotus-1.jpg'}
                  alt={content.atelierTitle || 'Artisan hands painting freehand Kachni lines in Mithila'}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              )}
            </div>

            {/* Right: Quiet Editorial Statement (5 Cols) */}
            <div className="lg:col-span-5 space-y-6 lg:pl-4">
              <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium block">
                {content.atelierEyebrow}
              </span>

              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal leading-[1.15]">
                {content.atelierTitle}
              </h2>

              <p className="text-sm sm:text-base text-charcoal/75 font-light leading-relaxed max-w-md">
                {content.atelierDescription}
              </p>

              <div className="pt-2">
                <Link
                  href={content.atelierCtaHref || '/craft'}
                  className="inline-flex items-center space-x-3 text-[11px] uppercase tracking-[0.22em] text-charcoal hover:text-terracotta font-medium border-b border-charcoal/40 hover:border-terracotta pb-1.5 transition-colors group"
                >
                  <span>{content.atelierCtaText}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Invitation: Private Viewing & Bespoke Commissions */}
      <section className="py-24 sm:py-28 bg-ivory-50 border-t border-parchment/70">
        <div className="max-w-2xl mx-auto px-6 text-center space-y-6">
          <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium block">
            {content.viewingEyebrow}
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal leading-snug">
            {content.viewingTitle}
          </h2>

          <p className="text-sm text-charcoal/70 font-light leading-relaxed">
            {content.viewingSubtitle}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-8">
            <Link
              href={content.viewingPrimaryHref || '/contact'}
              className="px-8 py-4 bg-brown text-ivory-50 hover:bg-terracotta text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
            >
              {content.viewingPrimaryText}
            </Link>
            <Link
              href={content.viewingSecondaryHref || '/bespoke'}
              className="text-[11px] uppercase tracking-[0.22em] text-charcoal hover:text-terracotta font-medium border-b border-charcoal/40 hover:border-terracotta pb-1.5 transition-colors"
            >
              {content.viewingSecondaryText}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
