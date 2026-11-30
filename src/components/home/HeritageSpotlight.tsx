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
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setContent(store.getHomepageContent());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  const doorways =
    content.spotlightDoorways?.length >= 2
      ? content.spotlightDoorways
      : initialHomepageContent.spotlightDoorways;

  const quickDestinations =
    content.quickDestinations?.length > 0
      ? content.quickDestinations
      : initialHomepageContent.quickDestinations;

  return (
    <section className="py-20 sm:py-28 bg-ivory-50 border-t border-parchment/60">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Quiet Editorial Quote */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium block">
            {content.spotlightEyebrow}
          </span>
          <p className="font-serif text-2xl sm:text-3xl font-normal text-charcoal leading-relaxed">
            &ldquo;{content.spotlightQuote}&rdquo;
          </p>
        </div>

        {/* Two Primary Editorial Doorways with Hover Video & Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 mb-16">
          {doorways.map((door) => (
            <div
              key={door.id}
              onMouseEnter={() => setHoveredCard(door.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group flex flex-col justify-between bg-ivory-100/70 rounded-2xl p-5 sm:p-6 border border-parchment/80"
            >
              <div>
                <Link
                  href={door.href}
                  className="block relative aspect-[4/3] rounded-xl overflow-hidden bg-parchment/40 mb-5"
                >
                  {hoveredCard === door.id && door.video ? (
                    <video
                      src={door.video}
                      poster={door.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover scale-[1.03] transition-transform duration-700"
                    />
                  ) : (
                    <Image
                      src={door.image}
                      alt={door.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                    />
                  )}
                </Link>
                <span className="text-[10px] uppercase tracking-[0.22em] text-terracotta font-medium block mb-1">
                  {door.eyebrow}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-charcoal mb-2">
                  {door.title}
                </h3>
                <p className="text-xs text-charcoal/70 font-light leading-relaxed mb-5">
                  {door.description}
                </p>
              </div>
              <div>
                <Link
                  href={door.href}
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-brown text-ivory-50 hover:bg-terracotta text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
                >
                  <span>{door.buttonText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Visual Navigation Cards */}
        <div className="pt-10 border-t border-parchment/70">
          <span className="text-[10px] uppercase tracking-[0.24em] text-charcoal/55 font-medium block mb-6 text-center">
            More From The Atelier
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {quickDestinations.map((dest) => (
              <Link
                key={dest.id || dest.href}
                href={dest.href}
                className="group p-3 rounded-2xl bg-ivory-100/80 hover:bg-brown border border-parchment hover:border-brown transition-all duration-300 flex items-center justify-between gap-3"
              >
                <div className="flex items-center space-x-3.5 min-w-0">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-parchment flex-shrink-0 border border-parchment-dark/40">
                    <Image
                      src={dest.image}
                      alt={dest.label}
                      fill
                      sizes="48px"
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-serif text-sm font-medium text-charcoal group-hover:text-ivory-50 block truncate transition-colors">
                      {dest.label}
                    </span>
                    <span className="text-[11px] text-charcoal/60 group-hover:text-ivory-100/75 block truncate transition-colors">
                      {dest.desc}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 flex-shrink-0 text-charcoal/40 group-hover:text-ivory-50 group-hover:translate-x-1 transition-all mr-1" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
