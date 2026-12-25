'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';
import { store } from '@/lib/store';
import { Product } from '@/types';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setResults([]);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const all = store.getProducts().filter((p) => p.isPublished);
    const filtered = all.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.craftType.toLowerCase().includes(q) ||
        p.regionProvenance.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q)
    );
    setResults(filtered);
  }, [query]);

  if (!isOpen) return null;

  const popularKeywords = ['Saree', 'Chanderi', 'Tussar Silk', 'Linen', 'Godna', 'T-Shirt', 'Geeta Mandal'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-3 sm:pt-20 px-3 sm:px-4 bg-charcoal/80 backdrop-blur-md transition-opacity"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-ivory-50 rounded-2xl shadow-2xl border border-parchment overflow-hidden flex flex-col max-h-[86dvh]"
        role="dialog"
        aria-modal="true"
        aria-label="Search Catalog"
      >
        {/* Header / Input */}
        <div className="px-4 py-3 sm:p-5 border-b border-parchment flex items-center space-x-2.5 bg-white/80">
          <Search className="w-5 h-5 text-terracotta flex-shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search silk, craft, motif, or village..."
            className="w-full min-w-0 bg-transparent border-none text-charcoal placeholder-charcoal/40 text-base sm:text-lg focus:outline-none focus:ring-0"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-charcoal/50 hover:text-charcoal transition-colors"
              aria-label="Clear search input"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-parchment/60 text-charcoal/80 hover:bg-parchment transition-colors flex-shrink-0"
            aria-label="Close search"
          >
            <X className="w-4 h-4 sm:hidden" />
            <span className="hidden sm:inline text-xs tracking-wider uppercase px-1.5">Esc</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto divide-y divide-parchment/40">
          {!query.trim() && (
            <div className="py-1">
              <div className="flex items-center space-x-1.5 text-[11px] uppercase tracking-widest text-charcoal/60 font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5 text-terracotta" />
                <span>Popular Atelier Searches</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {popularKeywords.map((kw) => (
                  <button
                    key={kw}
                    onClick={() => setQuery(kw)}
                    className="min-h-[38px] text-xs px-3.5 py-1.5 rounded-full bg-parchment/50 hover:bg-terracotta hover:text-white text-charcoal transition-all border border-parchment"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query.trim() && results.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <p className="text-[11px] uppercase tracking-wider text-charcoal/50 mb-2">
                Found {results.length} handcrafted {results.length === 1 ? 'creation' : 'creations'}
              </p>
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center space-x-3.5 p-2 rounded-xl hover:bg-parchment/40 active:bg-parchment/60 transition-colors group"
                >
                  <div className="relative w-14 h-16 rounded-lg overflow-hidden bg-parchment/60 flex-shrink-0 border border-parchment">
                    <Image
                      src={product.images[0] || '/media/p/bird-stole-1.jpg'}
                      alt={product.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase tracking-wider text-terracotta font-medium block truncate">
                      {product.craftType} &middot; {product.regionProvenance}
                    </span>
                    <h4 className="text-sm font-serif font-medium text-charcoal line-clamp-2 group-hover:text-terracotta transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-xs font-medium text-charcoal/70 mt-0.5">
                      ₹{(product.salePrice ?? product.price).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-charcoal/35 flex-shrink-0" />
                </Link>
              ))}
            </div>
          )}

          {query.trim() && results.length === 0 && (
            <div className="py-8 text-center">
              <p className="text-sm text-charcoal/75">
                No creations found matching &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-charcoal/55 mt-1">
                Try searching for &quot;Madhubani&quot;, &quot;Tussar&quot;, &quot;Saree&quot;, or &quot;Bamboo&quot;.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-parchment/30 border-t border-parchment text-center">
          <Link
            href="/shop"
            onClick={onClose}
            className="text-xs tracking-wider uppercase text-terracotta font-medium hover:underline inline-flex items-center space-x-1 py-1"
          >
            <span>Browse Full Collection</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};
