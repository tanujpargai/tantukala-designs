'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, Eye } from 'lucide-react';
import { store } from '@/lib/store';
import { initialHomepageContent } from '@/lib/data/initialData';
import { HomepageContent } from '@/types';

export const Hero: React.FC = () => {
  const [content, setContent] = useState<HomepageContent>(initialHomepageContent);
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [hoveredPanel, setHoveredPanel] = useState<'main' | 'top' | 'bottom' | null>(null);

  useEffect(() => {
    const sync = () => setContent(store.getHomepageContent());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  const reels = content.heroReels.length > 0 ? content.heroReels : initialHomepageContent.heroReels;
  const safeIdx = Math.min(activeReelIdx, reels.length - 1);
  const activeReel = reels[safeIdx];

  const topCompanion = content.companionReels[0] || initialHomepageContent.companionReels[0];
  const bottomCompanion = content.companionReels[1] || initialHomepageContent.companionReels[1];

  const mainVideoRef = useRef<HTMLVideoElement | null>(null);
  const topVideoRef = useRef<HTMLVideoElement | null>(null);
  const bottomVideoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlay = (
    ref: React.RefObject<HTMLVideoElement | null>,
    panel: 'main' | 'top' | 'bottom'
  ) => {
    setHoveredPanel(panel);
    if (ref.current) {
      ref.current.play().catch(() => {});
    }
  };

  const handlePause = (ref: React.RefObject<HTMLVideoElement | null>) => {
    setHoveredPanel(null);
    if (ref.current) {
      ref.current.pause();
    }
  };

  return (
    <section className="relative bg-ivory-100 border-b border-parchment/60 py-10 sm:py-14 lg:py-16">
      <div className="max-w-[1360px] mx-auto w-full px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LEFT COLUMN: Top-to-Bottom Balanced Editorial Column (6 Cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 lg:space-y-0 lg:py-1">
            {/* Top-Left Atelier Crest & Miniature Preview Strip */}
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-parchment/80">
              <div className="flex items-center space-x-3.5">
                <div className="w-11 h-11 rounded-full bg-brown text-ivory-50 flex items-center justify-center font-serif text-sm font-semibold tracking-wider shadow-xs flex-shrink-0">
                  तन्तु
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-terracotta font-semibold block">
                    {content.crestTitle}
                  </span>
                  <span className="font-serif text-sm text-charcoal">
                    {content.crestSubtitle}
                  </span>
                </div>
              </div>

              {/* 3 Miniature Thumbnails of Signature Works */}
              <div className="hidden sm:flex items-center -space-x-2">
                {content.miniThumbnails.slice(0, 3).map((thumb, i) => (
                  <div
                    key={`${thumb}-${i}`}
                    className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-ivory-100 shadow-xs bg-parchment"
                    style={{ zIndex: 3 - i }}
                  >
                    <Image src={thumb} alt="Atelier piece" fill sizes="40px" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Middle-Left: Core Editorial Headline & Story */}
            <div className="space-y-5 my-auto py-2">
              <span className="text-[11px] uppercase tracking-[0.28em] font-semibold text-terracotta block">
                {content.eyebrow}
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl xl:text-[64px] font-normal tracking-tight text-charcoal leading-[1.06]">
                {content.headlineLine1} <br />
                {content.headlineLine2}{' '}
                <span className="italic font-light text-terracotta">{content.headlineAccent}</span>
              </h1>

              <p className="text-sm sm:text-base text-charcoal/80 max-w-lg font-light leading-relaxed">
                {content.description}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  href={content.primaryCtaHref || '/shop'}
                  className="px-8 py-4 bg-brown text-ivory-50 text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-terracotta transition-colors inline-flex items-center space-x-3 group shadow-xs"
                >
                  <span>{content.primaryCtaText}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href={content.secondaryCtaHref || '/craft'}
                  className="text-[11px] uppercase tracking-[0.22em] font-medium text-charcoal hover:text-terracotta transition-colors border-b border-charcoal/35 hover:border-terracotta pb-1"
                >
                  {content.secondaryCtaText}
                </Link>
              </div>
            </div>

            {/* Bottom-Left: Interactive Reel Switcher Pills & Provenance Bar */}
            <div className="pt-5 border-t border-parchment/80 space-y-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal/60 font-semibold block mb-2.5">
                  Select Atelier Study (Hover Frame to Play):
                </span>
                <div className="flex flex-wrap gap-2">
                  {reels.map((reel, idx) => (
                    <button
                      key={reel.id}
                      onClick={() => setActiveReelIdx(idx)}
                      className={`px-3.5 py-2 rounded-full text-xs transition-all flex items-center space-x-1.5 ${
                        safeIdx === idx
                          ? 'bg-brown text-ivory-50 font-medium shadow-xs'
                          : 'bg-ivory-50/85 text-charcoal/75 border border-parchment hover:border-terracotta'
                      }`}
                    >
                      <Play className="w-2.5 h-2.5 fill-current" />
                      <span>{reel.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3 Compact Provenance Highlights */}
              <div className="grid grid-cols-3 gap-4 pt-2 text-xs">
                {content.provenanceHighlights.slice(0, 3).map((item, idx) => (
                  <div key={idx}>
                    <span
                      className={`font-serif font-semibold block ${
                        idx === 1 ? 'text-terracotta' : idx === 2 ? 'text-forest' : 'text-charcoal'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="text-[11px] text-charcoal/65">{item.subtitle}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Side-by-Side Photo & Video Atelier Triptych (Hover to Play Each Video) */}
          <div className="lg:col-span-6">
            <div className="flex flex-col sm:flex-row gap-4 h-auto sm:h-[540px] lg:h-[580px]">
              {/* Primary Tall Portrait Reel (58% width) — Plays ONLY when hovered */}
              <div
                onMouseEnter={() => handlePlay(mainVideoRef, 'main')}
                onMouseLeave={() => handlePause(mainVideoRef)}
                className="w-full sm:w-[58%] h-[440px] sm:h-full relative rounded-2xl overflow-hidden border border-parchment-dark shadow-craft bg-brown flex-shrink-0 group cursor-pointer"
              >
                <video
                  ref={mainVideoRef}
                  key={activeReel.video}
                  src={activeReel.video}
                  poster={activeReel.poster}
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/15 pointer-events-none" />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
                  <span className="px-3 py-1 rounded-full bg-brown/85 backdrop-blur-md text-ivory-50 text-[10px] uppercase tracking-widest font-medium border border-ivory-100/20">
                    {activeReel.tag}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full bg-brown/80 backdrop-blur-md text-ivory-50 flex items-center justify-center border border-ivory-100/20 transition-opacity duration-300 ${
                      hoveredPanel === 'main' ? 'opacity-0' : 'opacity-90'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-ivory-50 space-y-1.5">
                  <h3 className="font-serif text-lg sm:text-xl font-normal leading-snug">
                    {activeReel.label}
                  </h3>
                  <p className="text-[11px] text-ivory-100/80 line-clamp-2 font-light">
                    {activeReel.caption}
                  </p>
                  <Link
                    href={activeReel.href}
                    className="inline-flex items-center space-x-1.5 text-[10px] uppercase tracking-widest text-turmeric-light font-medium hover:underline pt-1"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Inspect Piece</span>
                  </Link>
                </div>
              </div>

              {/* Right Stacked Companion Reels (42% width) — Each plays ONLY when hovered */}
              <div className="w-full sm:w-[42%] flex flex-col gap-4 h-[440px] sm:h-full">
                {/* Top Companion */}
                <Link
                  href={topCompanion.href}
                  onMouseEnter={() => handlePlay(topVideoRef, 'top')}
                  onMouseLeave={() => handlePause(topVideoRef)}
                  className="relative flex-1 rounded-2xl overflow-hidden border border-parchment-dark shadow-craft bg-terracotta group"
                >
                  <video
                    ref={topVideoRef}
                    key={topCompanion.video}
                    src={topCompanion.video}
                    poster={topCompanion.poster}
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent" />
                  <span
                    className={`absolute top-3 right-3 w-7 h-7 rounded-full bg-brown/80 backdrop-blur-md text-ivory-50 flex items-center justify-center border border-ivory-100/20 transition-opacity duration-300 ${
                      hoveredPanel === 'top' ? 'opacity-0' : 'opacity-90'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </span>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-ivory-50">
                    <span className="text-[9px] uppercase tracking-widest text-turmeric-light font-semibold block">
                      {topCompanion.eyebrow}
                    </span>
                    <span className="font-serif text-sm font-normal block">
                      {topCompanion.title}
                    </span>
                  </div>
                </Link>

                {/* Bottom Companion */}
                <Link
                  href={bottomCompanion.href}
                  onMouseEnter={() => handlePlay(bottomVideoRef, 'bottom')}
                  onMouseLeave={() => handlePause(bottomVideoRef)}
                  className="relative flex-1 rounded-2xl overflow-hidden border border-parchment-dark shadow-craft bg-forest group"
                >
                  <video
                    ref={bottomVideoRef}
                    key={bottomCompanion.video}
                    src={bottomCompanion.video}
                    poster={bottomCompanion.poster}
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent" />
                  <span
                    className={`absolute top-3 right-3 w-7 h-7 rounded-full bg-brown/80 backdrop-blur-md text-ivory-50 flex items-center justify-center border border-ivory-100/20 transition-opacity duration-300 ${
                      hoveredPanel === 'bottom' ? 'opacity-0' : 'opacity-90'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current ml-0.5" />
                  </span>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-ivory-50">
                    <span className="text-[9px] uppercase tracking-widest text-turmeric-light font-semibold block">
                      {bottomCompanion.eyebrow}
                    </span>
                    <span className="font-serif text-sm font-normal block">
                      {bottomCompanion.title}
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
