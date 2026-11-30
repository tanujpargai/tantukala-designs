'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product, Category } from '@/types';
import { ProductCard } from '@/components/ecommerce/ProductCard';
import { QuickViewModal } from '@/components/ecommerce/QuickViewModal';
import { store } from '@/lib/store';
import { initialProducts, initialCategories } from '@/lib/data/initialData';

export const Bestsellers: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    const sync = () => {
      setProducts(store.getProducts().filter((p) => p.isPublished));
      setCategories(store.getCategories());
    };
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  const filterTabs = [
    { id: 'all', name: 'All Works' },
    ...categories.map((c) => ({ id: c.id, name: c.name })),
  ];

  const filtered =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.categoryId === activeCategory);

  const pageSize = 4;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(pageIndex, totalPages - 1);
  const visibleWorks = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setPageIndex(0);
  };

  return (
    <section id="featured-collections-section" className="py-20 sm:py-28 bg-ivory-100">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header + Category & Carousel Navigation Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6 pb-6 border-b border-parchment/70">
          <div>
            <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block mb-2">
              Curated Selection
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-normal text-charcoal">
              Selected Works
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.18em] transition-all ${
                  activeCategory === cat.id
                    ? 'bg-brown text-ivory-50 font-medium shadow-xs'
                    : 'bg-ivory-50/80 text-charcoal/75 border border-parchment hover:border-terracotta hover:text-charcoal'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* 4-Piece Gallery Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {visibleWorks.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>

        {/* Bottom Navigation Bar: Pagination Controls + Direct Page Buttons */}
        <div className="mt-12 pt-8 border-t border-parchment/60 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left: Prev / Next Page Buttons */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
              disabled={safePage === 0}
              className="w-10 h-10 rounded-full border border-parchment-dark bg-ivory-50 text-charcoal hover:bg-brown hover:text-ivory-50 disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors"
              aria-label="Previous works"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs uppercase tracking-[0.2em] text-charcoal/65 font-medium px-2">
              {safePage + 1} / {totalPages}
            </span>
            <button
              onClick={() => setPageIndex((p) => Math.min(totalPages - 1, p + 1))}
              disabled={safePage >= totalPages - 1}
              className="w-10 h-10 rounded-full border border-parchment-dark bg-ivory-50 text-charcoal hover:bg-brown hover:text-ivory-50 disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors"
              aria-label="Next works"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Direct Navigation Buttons to Shop & Collections */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/collections"
              className="px-6 py-3 rounded-full border border-parchment-dark bg-ivory-50/80 hover:bg-brown hover:text-ivory-50 text-charcoal text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
            >
              View Collections
            </Link>
            <Link
              href="/shop"
              className="px-7 py-3 rounded-full bg-terracotta hover:bg-terracotta-dark text-ivory-50 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors inline-flex items-center space-x-2 group shadow-xs"
            >
              <span>Shop All Works ({products.length})</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
};
