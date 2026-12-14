'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { store } from '@/lib/store';
import { initialCollections } from '@/lib/data/initialData';
import { Collection } from '@/types';

export default function CollectionsPage() {
  const [collections, setCollections] = useState<Collection[]>(initialCollections);

  useEffect(() => {
    const sync = () => setCollections(store.getCollections());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  return (
    <div className="py-16 sm:py-24 bg-ivory-100 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Editorial Lookbook Header */}
        <div className="max-w-2xl mb-16 pb-10 border-b border-parchment/80 space-y-3">
          <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium block">
            Editorial Releases
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
            Atelier Chapters
          </h1>
          <p className="text-sm sm:text-base text-charcoal/70 font-light leading-relaxed">
            Each body of work explores a distinct Mithila motif, handloom fibre, and natural pigment study.
          </p>
        </div>

        {/* Lookbook Bands */}
        <div className="divide-y divide-parchment/80">
          {collections.map((col, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <article
                key={col.id}
                className="py-16 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Large Editorial Image (7 Cols) */}
                <div
                  className={`lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-parchment/30 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <Image
                    src={col.imageUrl}
                    alt={col.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover hover:scale-[1.02] transition-transform duration-700"
                  />
                </div>

                {/* Narrow Editorial Text Column (5 Cols) */}
                <div
                  className={`lg:col-span-5 space-y-5 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block">
                    {col.subtitle}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal">
                    {col.title}
                  </h2>
                  <p className="text-sm text-charcoal/75 leading-relaxed font-light">
                    {col.editorialStory}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/collections/${col.slug}`}
                      className="inline-flex items-center space-x-2.5 text-[11px] uppercase tracking-[0.22em] text-charcoal hover:text-terracotta font-medium border-b border-charcoal/35 hover:border-terracotta pb-1 transition-colors group"
                    >
                      <span>View Chapter</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
