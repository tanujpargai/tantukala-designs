'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, Pause } from 'lucide-react';
import { store } from '@/lib/store';
import {
  initialArtisans,
  initialCraftDisciplines,
  initialMaterialLibrary,
} from '@/lib/data/initialData';
import { ArtisanStory, CraftDiscipline, MaterialLibraryItem } from '@/types';

export default function CraftPage() {
  const [artisans, setArtisans] = useState<ArtisanStory[]>(initialArtisans);
  const [practices, setPractices] = useState<CraftDiscipline[]>(initialCraftDisciplines);
  const [materials, setMaterials] = useState<MaterialLibraryItem[]>(initialMaterialLibrary);
  const [playingPractice, setPlayingPractice] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      setArtisans(store.getArtisans());
      setPractices(store.getCraftDisciplines());
      setMaterials(store.getMaterialLibrary());
    };
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  return (
    <div className="bg-ivory-100 min-h-screen">
      {/* 1. Opening Full-Width Still/Video Sequence */}
      <section className="relative w-full h-[58dvh] sm:h-[68dvh] min-h-[380px] sm:min-h-[460px] max-h-[720px] overflow-hidden bg-brown-deep">
        <video
          src="/media/v/lotus-workshop.mp4"
          poster="/media/p/lotus-1.jpg"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/85 via-charcoal-dark/30 to-transparent" />
        <div className="relative z-10 h-full max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16 flex flex-col justify-end pb-10 sm:pb-20">
          <div className="max-w-2xl space-y-3 sm:space-y-4">
            <span className="text-[10px] uppercase tracking-[0.26em] text-ivory-100/85 font-medium block">
              The Atelier &middot; Material &amp; Hand
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-ivory-50 leading-[1.14]">
              A living atelier for silk, pigment, and hand.
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Signature Practices (Hover on desktop, Tap-to-Play on mobile) */}
      <section className="py-16 sm:py-24 lg:py-32">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16 space-y-16 sm:space-y-24 lg:space-y-32">
          {practices.map((practice, idx) => {
            const isReversed = idx % 2 !== 0;
            const isPlaying = playingPractice === practice.id;
            return (
              <div
                key={practice.id || practice.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center"
              >
                <div
                  onMouseEnter={() => setPlayingPractice(practice.id)}
                  onMouseLeave={() => setPlayingPractice(null)}
                  onClick={() =>
                    practice.video &&
                    setPlayingPractice((prev) => (prev === practice.id ? null : practice.id))
                  }
                  className={`lg:col-span-7 relative aspect-[4/3] overflow-hidden bg-parchment/30 cursor-pointer ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {isPlaying && practice.video ? (
                    <video
                      key={practice.video}
                      src={practice.video}
                      poster={practice.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={practice.image}
                      alt={practice.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                    />
                  )}

                  {practice.video && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPlayingPractice((prev) => (prev === practice.id ? null : practice.id));
                      }}
                      aria-label={isPlaying ? 'Pause practice video' : 'Play practice video'}
                      className="lg:hidden absolute bottom-3.5 right-3.5 min-w-[44px] min-h-[44px] rounded-full bg-brown-deep/80 backdrop-blur-sm text-ivory-50 flex items-center justify-center border border-ivory-100/20"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5 fill-current" />
                      )}
                    </button>
                  )}
                </div>

                <div
                  className={`lg:col-span-5 space-y-4 sm:space-y-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-[0.24em] text-terracotta font-medium block">
                    {practice.region}
                  </span>

                  <h2 className="font-serif text-2xl sm:text-4xl font-normal text-charcoal">
                    {practice.title}
                  </h2>

                  <p className="text-sm text-charcoal/75 font-light leading-relaxed">
                    {practice.desc}
                  </p>

                  <p className="text-xs text-charcoal/60 font-light border-t border-parchment/70 pt-4">
                    {practice.materials}
                  </p>

                  <div className="pt-1 sm:pt-2">
                    <Link
                      href={`/shop?category=${practice.shopCategory}`}
                      className="min-h-[44px] inline-flex items-center space-x-2.5 text-[11px] uppercase tracking-[0.22em] text-charcoal hover:text-terracotta font-medium border-b border-charcoal/35 hover:border-terracotta pb-1 transition-colors group"
                    >
                      <span>{practice.ctaLabel || 'Explore Works'}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Horizontal Material Library (Edge-to-edge mobile swipe carousel) */}
      <section className="py-16 sm:py-28 bg-ivory-50 border-y border-parchment/70">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-3 sm:gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block mb-2">
                Raw Matter
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-normal text-charcoal">
                Material Library
              </h2>
            </div>
            <p className="text-xs text-charcoal/65 font-light max-w-sm">
              Every work begins with unbleached fibres, earthen minerals, and hand-prepared inks.
            </p>
          </div>

          <div
            className="flex lg:grid lg:grid-cols-5 gap-4 sm:gap-6 overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 lg:pb-0 snap-x snap-mandatory scrollbar-none"
            role="region"
            aria-label="Material Library"
          >
            {materials.map((mat) => (
              <div
                key={mat.id || mat.name}
                className="min-w-[68vw] max-w-[260px] sm:min-w-[220px] sm:max-w-none lg:min-w-0 snap-start space-y-3 group flex-shrink-0"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-parchment/30">
                  <Image
                    src={mat.image}
                    alt={mat.name}
                    fill
                    sizes="(max-width: 640px) 70vw, (max-width: 1024px) 220px, 20vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-terracotta block">
                    {mat.origin}
                  </span>
                  <h3 className="font-serif text-base text-charcoal mt-0.5">{mat.name}</h3>
                  <p className="text-xs text-charcoal/65 font-light leading-relaxed mt-1">
                    {mat.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Short Artisan Section with Portraits & Region */}
      <section className="py-16 sm:py-28 bg-ivory-100">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 pb-5 sm:pb-6 border-b border-parchment/70 gap-3 sm:gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block mb-2">
                The Makers
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-normal text-charcoal">
                Mithila Studio Collective
              </h2>
            </div>
            <Link
              href="/artisans"
              className="min-h-[40px] inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.2em] text-charcoal hover:text-terracotta transition-colors self-start sm:self-auto"
            >
              <span>Meet All Artisans</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {artisans.slice(0, 3).map((artisan) => (
              <div key={artisan.id} className="space-y-3.5">
                <div className="relative aspect-[4/5] overflow-hidden bg-parchment/30">
                  <Image
                    src={artisan.portraitImage}
                    alt={artisan.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-terracotta block">
                    {artisan.villageRegion}, {artisan.state}
                  </span>
                  <h3 className="font-serif text-xl text-charcoal mt-1">{artisan.name}</h3>
                  <p className="text-xs text-charcoal/65 font-light mt-1">
                    {artisan.craftSpecialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Closing CTA: Commission a Piece */}
      <section className="py-16 sm:py-24 bg-ivory-50 border-t border-parchment/70 text-center">
        <div className="max-w-xl mx-auto px-5 sm:px-6 space-y-5 sm:space-y-6">
          <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block">
            Bespoke Atelier
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-normal text-charcoal">
            Commission a singular work for your space or wardrobe.
          </h2>
          <div className="pt-2">
            <Link
              href="/bespoke"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-4 bg-brown text-ivory-50 hover:bg-terracotta text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
            >
              Commission a Piece
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
