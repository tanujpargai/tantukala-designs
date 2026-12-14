'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-[84vh] min-h-[560px] max-h-[880px] overflow-hidden bg-brown-deep">
      {/* Full-bleed Atmospheric Atelier Visual */}
      <video
        src="/media/v/tracing.mp4"
        poster="/media/p/tracing-1.jpg"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
      />

      {/* Restrained Editorial Scrim for Legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/85 via-charcoal-dark/30 to-charcoal-dark/20" />

      {/* Quiet Bottom-Left Positioning Statement & Single CTA */}
      <div className="relative z-10 h-full max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col justify-end pb-14 sm:pb-20 lg:pb-24">
        <div className="max-w-2xl space-y-6">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-ivory-100/80 font-medium block">
            Mithila Atelier &middot; Bhagalpur Tussar
          </span>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal text-ivory-50 leading-[1.12] tracking-tight">
            Hand-painted Tussar textiles from the living ateliers of Mithila.
          </h1>

          <div className="pt-2">
            <Link
              href="/craft"
              className="inline-flex items-center space-x-3 text-[11px] uppercase tracking-[0.24em] text-ivory-50 hover:text-turmeric-light font-medium border-b border-ivory-50/50 hover:border-turmeric-light pb-2 transition-colors group"
            >
              <span>Explore the Atelier</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
