'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play } from 'lucide-react';
import { initialCollections } from '@/lib/data/initialData';

export const FeaturedCollections: React.FC = () => {
  const collections = initialCollections;
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="featured-collections-section"
      className="py-20 sm:py-28 bg-parchment-light/50 border-b border-parchment"
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-semibold block mb-2">
              Curated Atelier Capsules
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal">
              Featured Collections
            </h2>
            <p className="text-sm text-charcoal/75 mt-3 font-light leading-relaxed">
              Organized by sacred motif families and natural materials. Hover over any capsule to preview the collection in motion.
            </p>
          </div>

          <Link
            href="/collections"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-charcoal hover:text-terracotta transition-colors group self-start md:self-end"
          >
            <span>View All Curations</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 4-Column Vertical Editorial Gallery on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {collections.map((col) => {
            const isHovered = hoveredId === col.id;
            return (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                onMouseEnter={() => setHoveredId(col.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative aspect-[3/4] rounded-3xl overflow-hidden bg-brown shadow-craft border border-parchment-dark flex flex-col justify-end"
              >
                {isHovered && col.videoUrl ? (
                  <video
                    src={col.videoUrl}
                    poster={col.imageUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-700"
                  />
                ) : (
                  <Image
                    src={col.imageUrl}
                    alt={col.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/35 to-transparent" />

                {/* Top Live Motion Indicator */}
                {col.videoUrl && (
                  <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full bg-brown/80 backdrop-blur-md text-ivory-50 text-[9px] uppercase tracking-widest font-semibold border border-ivory-100/20 flex items-center space-x-1">
                    <Play className="w-2.5 h-2.5 fill-current text-turmeric-light" />
                    <span>{isHovered ? 'Playing' : 'Motion'}</span>
                  </div>
                )}

                <div className="relative z-10 p-6 sm:p-7 text-ivory-50">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-turmeric-light font-semibold block mb-1">
                    {col.subtitle}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-ivory-50 mb-2 group-hover:text-turmeric-light transition-colors">
                    {col.title}
                  </h3>
                  <p className="text-xs text-ivory-100/85 line-clamp-2 mb-4 font-light leading-relaxed">
                    {col.description}
                  </p>
                  <span className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-ivory-50 group-hover:text-turmeric-light transition-colors">
                    <span>Explore Capsule</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
