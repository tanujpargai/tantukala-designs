'use client';

import React from 'react';
import Image from 'next/image';

const MACRO_DETAILS = [
  {
    id: 'pigment',
    label: 'Pigment',
    detail: 'Lampblack soot & earth washes',
    image: '/media/p/tracing-1.jpg',
  },
  {
    id: 'weave',
    label: 'Weave',
    detail: 'Unbleached Bhagalpur Tussar',
    image: '/media/p/bird-stole-3.jpg',
  },
  {
    id: 'brushstroke',
    label: 'Linework',
    detail: 'Freehand Kachni nib strokes',
    image: '/media/p/fish-linework-1.jpg',
  },
  {
    id: 'bamboo',
    label: 'Bamboo',
    detail: 'Hand-split herringbone weave',
    image: '/media/p/sikki-2.jpg',
  },
  {
    id: 'edge',
    label: 'Silk Edge',
    detail: 'Hand-knotted raw fringes',
    image: '/media/p/saree-2.jpg',
  },
];

export const MacroStrip: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-ivory-50 border-y border-parchment/70">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
          <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium">
            Material Studies
          </span>
          <p className="text-xs text-charcoal/65 font-light tracking-wide">
            Pigment &middot; Weave &middot; Brushstroke &middot; Bamboo &middot; Silk Edge
          </p>
        </div>

        <div className="flex lg:grid lg:grid-cols-5 gap-5 sm:gap-6 overflow-x-auto pb-4 lg:pb-0 snap-x snap-mandatory scrollbar-none">
          {MACRO_DETAILS.map((item) => (
            <div
              key={item.id}
              className="min-w-[210px] sm:min-w-[230px] lg:min-w-0 snap-start group"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-parchment/30 mb-3.5">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="(max-width: 1024px) 230px, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal font-medium block">
                {item.label}
              </span>
              <span className="text-xs text-charcoal/60 font-light block mt-0.5">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
