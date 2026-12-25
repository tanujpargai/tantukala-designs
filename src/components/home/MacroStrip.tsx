'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { store } from '@/lib/store';
import { initialHomepageContent } from '@/lib/data/initialData';
import { HomepageContent } from '@/types';

export const MacroStrip: React.FC = () => {
  const [content, setContent] = useState<HomepageContent>(initialHomepageContent);

  useEffect(() => {
    const sync = () => setContent(store.getHomepageContent());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  const items =
    content.macroItems && content.macroItems.length > 0
      ? content.macroItems
      : initialHomepageContent.macroItems;

  return (
    <section className="py-14 sm:py-24 bg-ivory-50 border-y border-parchment/70">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-2 sm:gap-3">
          <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium">
            {content.macroEyebrow || 'Material Studies'}
          </span>
          <p className="text-xs text-charcoal/65 font-light tracking-wide">
            {content.macroSummary || 'Pigment · Weave · Brushstroke · Bamboo · Silk Edge'}
          </p>
        </div>

        {/* Edge-to-edge swipeable snap carousel on mobile, calm 5-column grid on desktop */}
        <div
          className="flex lg:grid lg:grid-cols-5 gap-4 sm:gap-6 overflow-x-auto -mx-5 px-5 sm:mx-0 sm:px-0 pb-2 lg:pb-0 snap-x snap-mandatory scrollbar-none"
          role="region"
          aria-label="Material Studies Gallery"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="min-w-[68vw] max-w-[260px] sm:min-w-[230px] sm:max-w-none lg:min-w-0 snap-start group flex-shrink-0"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-parchment/30 mb-3">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="(max-width: 640px) 70vw, (max-width: 1024px) 230px, 20vw"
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
