'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Product } from '@/types';
import { store } from '@/lib/store';
import { initialProducts } from '@/lib/data/initialData';

export const Bestsellers: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      setProducts(store.getProducts().filter((p) => p.isPublished));
    };
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  // Select 3 signature works across categories: Original Painting (Kashyap Avatar), Stole, Saree (Tortoise in Pond)
  const panel =
    products.find((p) => p.categoryId === 'cat-madhubani') ||
    products.find((p) => p.categoryId === 'cat-living') ||
    products[2];
  const stole = products.find((p) => p.categoryId === 'cat-dupattas') || products[1];
  const saree = products.find((p) => p.categoryId === 'cat-sarees') || products[0];

  const featuredWorks = [panel, stole, saree].filter(Boolean).slice(0, 3) as Product[];

  // Asymmetric column spans & vertical offsets matching Atelier Gallery wireframe on desktop
  const layoutClasses = [
    'lg:col-span-5',
    'lg:col-span-4 lg:mt-16',
    'lg:col-span-3 lg:mt-6',
  ];

  const aspectClasses = [
    'aspect-square',
    'aspect-[4/5]',
    'aspect-[4/5] lg:aspect-[3/4]',
  ];

  return (
    <section id="featured-collections-section" className="py-16 sm:py-24 lg:py-32 bg-ivory-100">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
        {/* Quiet Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14 pb-5 sm:pb-6 border-b border-parchment/70 gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block mb-2">
              Current Release
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-normal text-charcoal">
              Three Works from the Atelier
            </h2>
          </div>

          <Link
            href="/shop"
            className="min-h-[40px] inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.22em] text-charcoal hover:text-terracotta transition-colors group self-start sm:self-auto"
          >
            <span>View the Collection</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Asymmetric Three-Work Gallery Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {featuredWorks.map((product, idx) => {
            const primaryImage = product.images[0] || '/media/p/bird-stole-1.jpg';
            const secondaryImage = product.images[1] || primaryImage;
            const isHovered = hoveredId === product.id;
            const displayPrice = product.salePrice ?? product.price;

            return (
              <article
                key={product.id}
                onMouseEnter={() => setHoveredId(product.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`group flex flex-col ${layoutClasses[idx] || 'lg:col-span-4'}`}
              >
                <Link
                  href={`/product/${product.slug}`}
                  className={`relative block w-full overflow-hidden bg-parchment/30 mb-4 sm:mb-5 ${
                    aspectClasses[idx] || 'aspect-[4/5]'
                  }`}
                >
                  <Image
                    src={isHovered ? secondaryImage : primaryImage}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal/55 block">
                    {product.craftType} &middot; {product.regionProvenance.split(',')[0]}
                  </span>

                  <h3 className="font-serif text-lg sm:text-xl font-normal text-charcoal group-hover:text-terracotta transition-colors leading-snug">
                    <Link href={`/product/${product.slug}`}>{product.name}</Link>
                  </h3>

                  <p className="text-xs text-charcoal/65 font-light line-clamp-1">
                    {product.material}
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-medium text-charcoal">
                      ₹{displayPrice.toLocaleString('en-IN')}
                    </span>

                    <Link
                      href={`/product/${product.slug}`}
                      className="min-h-[36px] inline-flex items-center text-[10px] uppercase tracking-[0.22em] text-terracotta hover:text-brown font-medium border-b border-transparent hover:border-brown pb-0.5 transition-colors"
                    >
                      Discover
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
