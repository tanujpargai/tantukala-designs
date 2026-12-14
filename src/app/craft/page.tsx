'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { store } from '@/lib/store';
import { initialArtisans } from '@/lib/data/initialData';
import { ArtisanStory } from '@/types';

const SIGNATURE_PRACTICES = [
  {
    id: 'kachni-silk',
    eyebrow: '01 · Jitwarpur & Ranti, Mithila',
    title: 'Kachni Silk Painting',
    description:
      'Drawn freehand with fine bamboo nibs on unbleached Tussar and linen-silk. Thousands of parallel contour strokes build the Vriksha banyan canopy, temple Jharokha arches, and sacred Matsya fish without a single traced stencil.',
    material: 'Hand-spun Bhagalpur Tussar, lampblack soot ink, and mineral washes.',
    image: '/media/p/bird-stole-2.jpg',
    video: '/media/v/bird-stole.mp4',
    href: '/shop?category=cat-dupattas',
    cta: 'View Hand-Painted Stoles',
  },
  {
    id: 'ceremonial-saree',
    eyebrow: '02 · Madhubani & Bhagalpur',
    title: 'Ceremonial Saree Painting',
    description:
      'Six-and-a-half meters of raw handloom Tussar silk are stretched across the atelier floor and painted collaboratively over weeks. Royal Gaja-Kamal processions and checkered Mithila pallus are composed to move gracefully with the body.',
    material: 'Wild forest Tussar silk with tamarind-seed and acacia gum binders.',
    image: '/media/p/saree-1.jpg',
    video: '/media/v/saree-painting.mp4',
    href: '/shop?category=cat-sarees',
    cta: 'View Ceremonial Sarees',
  },
  {
    id: 'bamboo-interior',
    eyebrow: '03 · Darbhanga & Mithila',
    title: 'Bamboo & Interior Craft',
    description:
      'Extending Mithila brushwork into architecture and living spaces—from earthen clay Kalpavriksha murals to hand-plaited bamboo Soop winnowing platters and seasoned hardwood objects.',
    material: 'Seasoned split bamboo, terracotta clay plaster, and natural mineral pigments.',
    image: '/media/p/sikki-1.jpg',
    video: '/media/v/sikki-finished.mp4',
    href: '/shop?category=cat-living',
    cta: 'View Interior Objects',
  },
];

const MATERIAL_LIBRARY = [
  {
    name: 'Tussar Silk',
    origin: 'Bhagalpur, Bihar',
    note: 'Wild, unbleached kora silk prized for its golden slub and luminous drape.',
    image: '/media/p/saree-2.jpg',
  },
  {
    name: 'Lampblack Ink',
    origin: 'Soot & Acacia Gum',
    note: 'Velvety charcoal linework applied with fine nibs for Kachni hatching.',
    image: '/media/p/tracing-1.jpg',
  },
  {
    name: 'Clay Pigment',
    origin: 'Terracotta Earth',
    note: 'Warm iron-rich clay washes rooted in Mithila courtyard wall painting.',
    image: '/media/p/mural-1.jpg',
  },
  {
    name: 'Muted Ochre',
    origin: 'Botanical & Mineral',
    note: 'Sun-warmed golden ochre used for sacred fruits, lotuses, and borders.',
    image: '/media/p/bird-stole-3.jpg',
  },
  {
    name: 'Split Bamboo',
    origin: 'Darbhanga Weavers',
    note: 'Hand-plaited herringbone bamboo primed for botanical brushwork.',
    image: '/media/p/sikki-2.jpg',
  },
];

export default function CraftPage() {
  const [artisans, setArtisans] = useState<ArtisanStory[]>(initialArtisans);
  const [hoveredPractice, setHoveredPractice] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setArtisans(store.getArtisans());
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

      {/* 2. Three Signature Practices (Alternating Image-Text Blocks) */}
      <section className="py-24 sm:py-32">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16 space-y-24 sm:space-y-32">
          {SIGNATURE_PRACTICES.map((practice, idx) => {
            const isReversed = idx % 2 !== 0;
            const isHovered = hoveredPractice === practice.id;
            return (
              <div
                key={practice.id}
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
                    {practice.eyebrow}
                  </span>

                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                    {practice.title}
                  </h2>

                  <p className="text-sm text-charcoal/75 font-light leading-relaxed">
                    {practice.description}
                  </p>

                  <p className="text-xs text-charcoal/60 font-light border-t border-parchment/70 pt-4">
                    {practice.material}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={practice.href}
                      className="inline-flex items-center space-x-2.5 text-[11px] uppercase tracking-[0.22em] text-charcoal hover:text-terracotta font-medium border-b border-charcoal/35 hover:border-terracotta pb-1 transition-colors group"
                    >
                      <span>{practice.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Horizontal Material Library */}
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
            {MATERIAL_LIBRARY.map((mat) => (
              <div
                key={mat.name}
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
