'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, Pause } from 'lucide-react';
import { store } from '@/lib/store';
import { initialHomepageContent } from '@/lib/data/initialData';
import { HomepageContent } from '@/types';

export const HeritageSpotlight: React.FC = () => {
  const [content, setContent] = useState<HomepageContent>(initialHomepageContent);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const sync = () => setContent(store.getHomepageContent());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  return (
    <>
      {/* From the Atelier: Artisan Hands & Process */}
      <section className="py-16 sm:py-24 lg:py-32 bg-ivory-100">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Left: Crisp Artisan Hands & Process Visual (6 Cols) — Hover on desktop, Tap on mobile */}
            <div className="lg:col-span-6 flex justify-center lg:justify-start">
              <div
                onMouseEnter={() => setIsPlaying(true)}
                onMouseLeave={() => setIsPlaying(false)}
                onClick={() => content.atelierVideo && setIsPlaying((prev) => !prev)}
                className="relative w-full max-w-[520px] aspect-[4/3] overflow-hidden bg-parchment/30 cursor-pointer border border-parchment/70"
              >
              {isPlaying && content.atelierVideo ? (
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

              {/* Subtle Touch Play/Pause Indicator on Mobile */}
              {content.atelierVideo && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsPlaying((prev) => !prev);
                  }}
                  aria-label={isPlaying ? 'Pause atelier film' : 'Play atelier film'}
                  className="lg:hidden absolute bottom-3.5 right-3.5 min-w-[44px] min-h-[44px] rounded-full bg-brown-deep/80 backdrop-blur-sm text-ivory-50 flex items-center justify-center border border-ivory-100/20"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5 fill-current" />}
                </button>
              )}
              </div>
            </div>

            {/* Right: Quiet Editorial Statement (6 Cols) */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6 lg:pl-4">
              <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block">
                {content.atelierEyebrow}
              </span>

              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal leading-[1.15]">
                {content.atelierTitle}
              </h2>

              <p className="text-sm sm:text-base text-charcoal/75 font-light leading-relaxed max-w-md">
                {content.atelierDescription}
              </p>

              <div className="pt-1 sm:pt-2">
                <Link
                  href={content.atelierCtaHref || '/story'}
                  className="min-h-[44px] inline-flex items-center space-x-3 text-[11px] uppercase tracking-[0.22em] text-charcoal hover:text-terracotta font-medium border-b border-charcoal/40 hover:border-terracotta pb-1.5 transition-colors group"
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
      <section className="py-16 sm:py-28 bg-ivory-50 border-t border-parchment/70">
        <div className="max-w-2xl mx-auto px-5 sm:px-6 text-center space-y-5 sm:space-y-6">
          <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block">
            {content.viewingEyebrow}
          </span>

          <h2 className="font-serif text-2xl sm:text-4xl font-normal text-charcoal leading-snug">
            {content.viewingTitle}
          </h2>

          <p className="text-sm text-charcoal/70 font-light leading-relaxed">
            {content.viewingSubtitle}
          </p>

          <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
            <Link
              href={content.viewingPrimaryHref || '/connect'}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 bg-brown text-ivory-50 hover:bg-terracotta text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
            >
              {content.viewingPrimaryText}
            </Link>
            <Link
              href={content.viewingSecondaryHref || '/bespoke'}
              className="min-h-[44px] inline-flex items-center text-[11px] uppercase tracking-[0.22em] text-charcoal hover:text-terracotta font-medium border-b border-charcoal/40 hover:border-terracotta pb-1.5 transition-colors"
            >
              {content.viewingSecondaryText}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
