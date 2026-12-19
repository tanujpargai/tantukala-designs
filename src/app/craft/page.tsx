'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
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
  const [hoveredPractice, setHoveredPractice] = useState<string | null>(null);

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
      <section className="relative w-full h-[68vh] min-h-[460px] max-h-[720px] overflow-hidden bg-brown-deep">
        <video
          src="/media/v/lotus-workshop.mp4"
          poster="/media/p/lotus-1.jpg"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/80 via-charcoal-dark/25 to-transparent" />
        <div className="relative z-10 h-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col justify-end pb-14 sm:pb-20">
          <div className="max-w-2xl space-y-4">
            <span className="text-[10px] uppercase tracking-[0.28em] text-ivory-100/80 font-medium block">
              The Atelier &middot; Material &amp; Hand
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-ivory-50 leading-[1.14]">
              A living atelier for silk, pigment, and hand.
            </h1>
          </div>
        </div>
      </section>

      {/* 2. Signature Practices (Alternating Image-Text Blocks, managed via Admin CMS) */}
      <section className="py-24 sm:py-32">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16 space-y-24 sm:space-y-32">
          {practices.map((practice, idx) => {
            const isReversed = idx % 2 !== 0;
            const isHovered = hoveredPractice === practice.id;
            return (
              <div
                key={practice.id || practice.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                <div
                  onMouseEnter={() => setHoveredPractice(practice.id)}
                  onMouseLeave={() => setHoveredPractice(null)}
                  className={`lg:col-span-7 relative aspect-[4/3] overflow-hidden bg-parchment/30 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {isHovered && practice.video ? (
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
                </div>

                <div
                  className={`lg:col-span-5 space-y-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block">
                    {practice.region}
                  </span>

                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                    {practice.title}
                  </h2>

                  <p className="text-sm text-charcoal/75 font-light leading-relaxed">
                    {practice.desc}
                  </p>

                  <p className="text-xs text-charcoal/60 font-light border-t border-parchment/70 pt-4">
                    {practice.materials}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={`/shop?category=${practice.shopCategory}`}
                      className="inline-flex items-center space-x-2.5 text-[11px] uppercase tracking-[0.22em] text-charcoal hover:text-terracotta font-medium border-b border-charcoal/35 hover:border-terracotta pb-1 transition-colors group"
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

      {/* 3. Horizontal Material Library (managed via Admin CMS) */}
      <section className="py-20 sm:py-28 bg-ivory-50 border-y border-parchment/70">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium block mb-2">
                Raw Matter
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                Material Library
              </h2>
            </div>
            <p className="text-xs text-charcoal/65 font-light max-w-sm">
              Every work begins with unbleached fibres, earthen minerals, and hand-prepared inks.
            </p>
          </div>

          <div className="flex lg:grid lg:grid-cols-5 gap-6 overflow-x-auto pb-4 lg:pb-0 snap-x snap-mandatory scrollbar-none">
            {materials.map((mat) => (
              <div
                key={mat.id || mat.name}
                className="min-w-[220px] lg:min-w-0 snap-start space-y-3 group"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-parchment/30">
                  <Image
                    src={mat.image}
                    alt={mat.name}
                    fill
                    sizes="(max-width: 1024px) 220px, 20vw"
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
      <section className="py-24 sm:py-28 bg-ivory-100">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-6 border-b border-parchment/70 gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium block mb-2">
                The Makers
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                Mithila Studio Collective
              </h2>
            </div>
            <Link
              href="/artisans"
              className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.2em] text-charcoal hover:text-terracotta transition-colors"
            >
              <span>Meet All Artisans</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {artisans.slice(0, 3).map((artisan) => (
              <div key={artisan.id} className="space-y-4">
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
      <section className="py-24 bg-ivory-50 border-t border-parchment/70 text-center">
        <div className="max-w-xl mx-auto px-6 space-y-6">
          <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium block">
            Bespoke Atelier
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
            Commission a singular work for your space or wardrobe.
          </h2>
          <div className="pt-2">
            <Link
              href="/bespoke"
              className="inline-block px-8 py-4 bg-brown text-ivory-50 hover:bg-terracotta text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
            >
              Commission a Piece
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
