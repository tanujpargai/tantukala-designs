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
    <section className="relative w-full bg-ivory-100 border-b border-parchment/70 py-10 sm:py-16 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left: Crisp Editorial Typography & Primary CTAs (7 Cols) */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] sm:tracking-[0.28em] text-terracotta font-medium block">
              {content.eyebrow}
            </span>

            <h1 className="font-serif text-[30px] sm:text-5xl lg:text-[52px] font-normal text-charcoal leading-[1.14] tracking-tight max-w-2xl">
              {content.heroHeadline}
            </h1>

            <p className="text-sm sm:text-base text-charcoal/70 font-light leading-relaxed max-w-xl">
              Hand-painted freehand without pre-drawn outlines by 150 women artisans across Darbhanga and Madhubani, Bihar.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6 sm:gap-8">
              <Link
                href={content.primaryCtaHref || '/shop'}
                className="min-h-[46px] inline-flex items-center space-x-3 px-7 py-3 bg-brown hover:bg-terracotta text-ivory-50 text-[11px] uppercase tracking-[0.22em] font-medium transition-colors group"
              >
                <span>{content.primaryCtaText}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/story"
                className="min-h-[44px] inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.22em] text-charcoal hover:text-terracotta font-medium border-b border-charcoal/40 hover:border-terracotta pb-1 transition-colors"
              >
                <span>About the Founders</span>
              </Link>
            </div>
          </div>

          {/* Right: Compact, Unstretched Crisp Atelier Video Frame (5 Cols) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] max-h-[460px] overflow-hidden bg-brown-deep border border-parchment shadow-craft">
              <video
                key={content.heroVideo}
                src={content.heroVideo || '/media/v/tracing.mp4'}
                poster={content.heroPoster || '/media/p/tracing-1.jpg'}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-dark/75 via-charcoal-dark/20 to-transparent px-4 py-3">
                <span className="text-[10px] uppercase tracking-[0.22em] text-ivory-100/90 font-medium">
                  Freehand Nib &amp; Brush · Mithila Studio
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
