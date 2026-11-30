'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, Eye } from 'lucide-react';

const HERO_REELS = [
  {
    id: 'vriksha',
    label: 'Vriksha & Parrots Stole',
    tag: 'Hand-Painted Linen-Silk',
    video: '/media/v/bird-stole.mp4',
    poster: '/media/p/bird-stole-1.jpg',
    caption: 'Freehand Kachni banyan leaves, ochre jackfruit clusters & twin folk parrots.',
    href: '/product/tree-of-life-sacred-mithila-art-panel',
  },
  {
    id: 'jharokha',
    label: 'Jharokha Parakeet Silk',
    tag: 'Pure Tussar Drape',
    video: '/media/v/birdcage-stole.mp4',
    poster: '/media/p/birdcage-1.jpg',
    caption: 'Arched temple domes & soaring parakeets on warm clay-peach Tussar silk.',
    href: '/product/nomadic-rabari-hand-mirrored-stole',
  },
  {
    id: 'mural',
    label: 'Kalpavriksha Clay Mural',
    tag: 'Live Atelier Wall Art',
    video: '/media/v/mural.mp4',
    poster: '/media/p/mural-1.jpg',
    caption: 'Two master artists painting the sacred Tree of Life on an earthen clay wall.',
    href: '/craft',
  },
  {
    id: 'matsya',
    label: 'Matsya Riverine Tussar',
    tag: 'Kachni Sacred Fish',
    video: '/media/v/peach-fish-stole.mp4',
    poster: '/media/p/peach-fish-2.jpg',
    caption: 'Monumental sacred fish swimming through white river currents on taupe-ochre silk.',
    href: '/product/kutch-jat-counted-cross-stitch-stole',
  },
];

export const Hero: React.FC = () => {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [hoveredPanel, setHoveredPanel] = useState<'main' | 'top' | 'bottom' | null>(null);
  const activeReel = HERO_REELS[activeReelIdx];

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
                    Mithila Craft House &bull; Estd. Bihar
                  </span>
                  <span className="font-serif text-sm text-charcoal">
                    Hand-Painted Tussar Silks, Sarees &amp; Bamboo Craft
                  </span>
                </div>
              </div>

              {/* 3 Miniature Thumbnails of Signature Works */}
              <div className="hidden sm:flex items-center -space-x-2">
                {[
                  '/media/p/birdcage-1.jpg',
                  '/media/p/peach-fish-2.jpg',
                  '/media/p/sikki-1.jpg',
                ].map((thumb, i) => (
                  <div
                    key={thumb}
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
                Threads of a Living Heritage &bull; Mithila Atelier
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl xl:text-[64px] font-normal tracking-tight text-charcoal leading-[1.06]">
                An Art Drawn <br />
                &amp; Woven Through{' '}
                <span className="italic font-light text-terracotta">Generations.</span>
              </h1>

              <p className="text-sm sm:text-base text-charcoal/80 max-w-lg font-light leading-relaxed">
                Every thread carries a story. Every freehand Kachni stroke preserves a memory. Discover hand-painted Bhagalpur Tussar silk stoles, ceremonial Gaja-Kamal sarees, and woven bamboo heirlooms crafted directly in our Mithila studio.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <Link
                  href="/shop"
                  className="px-8 py-4 bg-brown text-ivory-50 text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-terracotta transition-colors inline-flex items-center space-x-3 group shadow-xs"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/craft"
                  className="text-[11px] uppercase tracking-[0.22em] font-medium text-charcoal hover:text-terracotta transition-colors border-b border-charcoal/35 hover:border-terracotta pb-1"
                >
                  Witness The Process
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
                  {HERO_REELS.map((reel, idx) => (
                    <button
                      key={reel.id}
                      onClick={() => setActiveReelIdx(idx)}
                      className={`px-3.5 py-2 rounded-full text-xs transition-all flex items-center space-x-1.5 ${
                        activeReelIdx === idx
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
                <div>
                  <span className="font-serif font-semibold text-charcoal block">100% Hand-Painted</span>
                  <span className="text-[11px] text-charcoal/65">Freehand Kachni nib &amp; brush</span>
                </div>
                <div>
                  <span className="font-serif font-semibold text-terracotta block">Pure Tussar &amp; Linen</span>
                  <span className="text-[11px] text-charcoal/65">Unbleached Bhagalpur silks</span>
                </div>
                <div>
                  <span className="font-serif font-semibold text-forest block">Direct Guild</span>
                  <span className="text-[11px] text-charcoal/65">Signed by Mithila artisans</span>
                </div>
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
                {/* Top Companion: Kalpavriksha Clay Wall Mural */}
                <Link
                  href="/craft"
                  onMouseEnter={() => handlePlay(topVideoRef, 'top')}
                  onMouseLeave={() => handlePause(topVideoRef)}
                  className="relative flex-1 rounded-2xl overflow-hidden border border-parchment-dark shadow-craft bg-terracotta group"
                >
                  <video
                    ref={topVideoRef}
                    src="/media/v/mural.mp4"
                    poster="/media/p/mural-1.jpg"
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
                      Clay Wall Tradition
                    </span>
                    <span className="font-serif text-sm font-normal block">
                      Kalpavriksha Mural
                    </span>
                  </div>
                </Link>

                {/* Bottom Companion: Gaja-Kamal Saree Brushwork */}
                <Link
                  href="/product/sujni-embroidered-tussar-silk-saree"
                  onMouseEnter={() => handlePlay(bottomVideoRef, 'bottom')}
                  onMouseLeave={() => handlePause(bottomVideoRef)}
                  className="relative flex-1 rounded-2xl overflow-hidden border border-parchment-dark shadow-craft bg-forest group"
                >
                  <video
                    ref={bottomVideoRef}
                    src="/media/v/saree-painting.mp4"
                    poster="/media/p/saree-1.jpg"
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
                      Bridal Tussar Silk
                    </span>
                    <span className="font-serif text-sm font-normal block">
                      Gaja-Kamal Saree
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
