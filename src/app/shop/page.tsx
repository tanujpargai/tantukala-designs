'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { X, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { Product, Category } from '@/types';
import { ProductCard } from '@/components/ecommerce/ProductCard';
import { store } from '@/lib/store';
import { initialCategories, initialProducts } from '@/lib/data/initialData';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get('category');
  const initialCraftParam = searchParams.get('craft');
  const initialQueryParam = searchParams.get('q') || '';

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [dbCategories, setDbCategories] = useState<Category[]>(initialCategories);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filters limited to: Object, Textile, Technique, Colour, Availability + optional URL ?q=
  const [searchQuery, setSearchQuery] = useState<string>(initialQueryParam);
  const [selectedObject, setSelectedObject] = useState<string>(initialCategoryParam || 'all');
  const [selectedTextile, setSelectedTextile] = useState<string>('all');
  const [selectedTechnique, setSelectedTechnique] = useState<string>(initialCraftParam || 'all');
  const [selectedColour, setSelectedColour] = useState<string>('all');
  const [selectedAvailability, setSelectedAvailability] = useState<string>('all');

  useEffect(() => {
    const sync = () => {
      setProducts(store.getProducts());
      setDbCategories(store.getCategories());
    };
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  useEffect(() => {
    if (initialCategoryParam) {
      setSelectedObject(initialCategoryParam);
    }
  }, [initialCategoryParam]);

  useEffect(() => {
    setSearchQuery(initialQueryParam);
  }, [initialQueryParam]);

  const objects = [
    { id: 'all', name: 'All Objects' },
    ...dbCategories.map((c) => ({ id: c.id, name: c.name })),
  ];

  const textiles = [
    { id: 'all', name: 'All Textiles' },
    { id: 'tussar', name: 'Tussar Silk' },
    { id: 'linen', name: 'Linen-Silk' },
    { id: 'bamboo', name: 'Bamboo & Wood' },
  ];

  const techniques = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.craftType).filter(Boolean)));
    return ['all', ...unique];
  }, [products]);

  const colours = [
    { id: 'all', name: 'All Colours' },
    { id: 'oat', name: 'Oat & Ivory' },
    { id: 'clay', name: 'Clay & Terracotta' },
    { id: 'moss', name: 'Moss & Sage' },
    { id: 'ochre', name: 'Ochre & Taupe' },
  ];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (!p.isPublished) return false;
      if (q) {
        const haystack =
          `${p.name} ${p.shortDescription} ${p.craftType} ${p.material} ${p.categoryName} ${p.collectionName}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (selectedObject !== 'all' && p.categoryId !== selectedObject) return false;

      if (selectedTextile !== 'all') {
        const mat = p.material.toLowerCase();
        if (selectedTextile === 'tussar' && !mat.includes('tussar')) return false;
        if (selectedTextile === 'linen' && !mat.includes('linen')) return false;
        if (selectedTextile === 'bamboo' && !mat.includes('bamboo') && !mat.includes('wood')) return false;
      }

      if (selectedTechnique !== 'all' && p.craftType !== selectedTechnique) return false;

      if (selectedColour !== 'all') {
        const text = `${p.name} ${p.shortDescription} ${p.variants.map((v) => v.colorName || v.name).join(' ')}`.toLowerCase();
        if (selectedColour === 'oat' && !text.includes('oat') && !text.includes('ivory') && !text.includes('kora')) return false;
        if (selectedColour === 'clay' && !text.includes('clay') && !text.includes('terracotta') && !text.includes('peach')) return false;
        if (selectedColour === 'moss' && !text.includes('moss') && !text.includes('green') && !text.includes('pistachio')) return false;
        if (selectedColour === 'ochre' && !text.includes('ochre') && !text.includes('taupe')) return false;
      }

      if (selectedAvailability === 'in-stock' && p.stock <= 0) return false;
      if (selectedAvailability === 'limited' && p.stock > 5) return false;

      return true;
    });
  }, [products, searchQuery, selectedObject, selectedTextile, selectedTechnique, selectedColour, selectedAvailability]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedObject('all');
    setSelectedTextile('all');
    setSelectedTechnique('all');
    setSelectedColour('all');
    setSelectedAvailability('all');
  };

  const activeFilterCount = [
    searchQuery.trim().length > 0,
    selectedObject !== 'all',
    selectedTextile !== 'all',
    selectedTechnique !== 'all',
    selectedColour !== 'all',
    selectedAvailability !== 'all',
  ].filter(Boolean).length;

  const hasActiveFilters = activeFilterCount > 0;

  return (
    <div className="py-10 sm:py-20 lg:py-24 bg-ivory-100 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
        {/* Large Collection Title & One-Sentence Description */}
        <div className="max-w-2xl mb-8 sm:mb-14 space-y-2.5 sm:space-y-3">
          <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block">
            Current Release
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal">
            The Collection
          </h1>
          <p className="text-sm sm:text-base text-charcoal/75 font-light leading-relaxed">
            Hand-painted Bhagalpur Tussar silks, ceremonial sarees, and woven bamboo objects made in small, numbered editions.
          </p>
        </div>

        {/* Mobile Quick Category Pills (< sm) */}
        <div className="sm:hidden flex items-center space-x-2 overflow-x-auto scrollbar-none -mx-5 px-5 pb-4">
          {objects.map((o) => (
            <button
              key={o.id}
              onClick={() => setSelectedObject(o.id)}
              className={`min-h-[40px] px-4 py-2 text-[11px] uppercase tracking-[0.16em] whitespace-nowrap flex-shrink-0 border transition-colors ${
                selectedObject === o.id
                  ? 'bg-brown text-ivory-50 border-brown font-medium'
                  : 'bg-ivory-50 text-charcoal/75 border-parchment'
              }`}
            >
              {o.name}
            </button>
          ))}
        </div>

        {/* Mobile Filter Toggle Row (< sm) */}
        <div className="sm:hidden flex items-center justify-between border-y border-parchment/80 py-2.5 mb-6">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="min-h-[42px] inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.2em] text-charcoal font-medium"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-terracotta" />
            <span>
              Refine {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${mobileFiltersOpen ? 'rotate-180' : ''}`}
            />
          </button>

          <div className="flex items-center space-x-3">
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="min-h-[40px] text-[10px] uppercase tracking-[0.18em] text-terracotta font-medium flex items-center space-x-1"
              >
                <X className="w-3 h-3" />
                <span>Clear</span>
              </button>
            )}
            <span className="text-[11px] text-charcoal/55 font-light">
              {filteredProducts.length} works
            </span>
          </div>
        </div>

        {/* Hairline Filter Bar (Always open on sm+, collapsible on mobile) */}
        <div
          className={`${
            mobileFiltersOpen ? 'grid' : 'hidden sm:grid'
          } border-b sm:border-y border-parchment/80 pb-5 sm:py-5 mb-8 sm:mb-14 grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center`}
        >
          {/* Object */}
          <div className="flex flex-col space-y-1">
            <label htmlFor="filter-object" className="text-[10px] sm:text-[9px] uppercase tracking-[0.22em] text-charcoal/55">
              Object
            </label>
            <select
              id="filter-object"
              value={selectedObject}
              onChange={(e) => setSelectedObject(e.target.value)}
              className="min-h-[44px] sm:min-h-0 px-3 sm:px-0 py-2 sm:py-1 bg-ivory-50 sm:bg-transparent border border-parchment sm:border-0 text-xs text-charcoal focus:outline-none cursor-pointer"
            >
              {objects.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
          </div>

          {/* Textile */}
          <div className="flex flex-col space-y-1">
            <label htmlFor="filter-textile" className="text-[10px] sm:text-[9px] uppercase tracking-[0.22em] text-charcoal/55">
              Textile
            </label>
            <select
              id="filter-textile"
              value={selectedTextile}
              onChange={(e) => setSelectedTextile(e.target.value)}
              className="min-h-[44px] sm:min-h-0 px-3 sm:px-0 py-2 sm:py-1 bg-ivory-50 sm:bg-transparent border border-parchment sm:border-0 text-xs text-charcoal focus:outline-none cursor-pointer"
            >
              {textiles.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          {/* Technique */}
          <div className="flex flex-col space-y-1">
            <label htmlFor="filter-technique" className="text-[10px] sm:text-[9px] uppercase tracking-[0.22em] text-charcoal/55">
              Technique
            </label>
            <select
              id="filter-technique"
              value={selectedTechnique}
              onChange={(e) => setSelectedTechnique(e.target.value)}
              className="min-h-[44px] sm:min-h-0 px-3 sm:px-0 py-2 sm:py-1 bg-ivory-50 sm:bg-transparent border border-parchment sm:border-0 text-xs text-charcoal focus:outline-none cursor-pointer"
            >
              {techniques.map((tech) => (
                <option key={tech} value={tech}>
                  {tech === 'all' ? 'All Techniques' : tech}
                </option>
              ))}
            </select>
          </div>

          {/* Colour */}
          <div className="flex flex-col space-y-1">
            <label htmlFor="filter-colour" className="text-[10px] sm:text-[9px] uppercase tracking-[0.22em] text-charcoal/55">
              Colour
            </label>
            <select
              id="filter-colour"
              value={selectedColour}
              onChange={(e) => setSelectedColour(e.target.value)}
              className="min-h-[44px] sm:min-h-0 px-3 sm:px-0 py-2 sm:py-1 bg-ivory-50 sm:bg-transparent border border-parchment sm:border-0 text-xs text-charcoal focus:outline-none cursor-pointer"
            >
              {colours.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Availability */}
          <div className="flex flex-col space-y-1">
            <label htmlFor="filter-availability" className="text-[10px] sm:text-[9px] uppercase tracking-[0.22em] text-charcoal/55">
              Availability
            </label>
            <select
              id="filter-availability"
              value={selectedAvailability}
              onChange={(e) => setSelectedAvailability(e.target.value)}
              className="min-h-[44px] sm:min-h-0 px-3 sm:px-0 py-2 sm:py-1 bg-ivory-50 sm:bg-transparent border border-parchment sm:border-0 text-xs text-charcoal focus:outline-none cursor-pointer"
            >
              <option value="all">All Releases</option>
              <option value="in-stock">Ready in Atelier</option>
              <option value="limited">Limited Edition</option>
            </select>
          </div>

          {/* Desktop Clear / Count */}
          <div className="hidden sm:flex items-center justify-end">
            {hasActiveFilters ? (
              <button
                onClick={resetFilters}
                className="text-[10px] uppercase tracking-[0.2em] text-terracotta hover:text-brown flex items-center space-x-1 transition-colors"
              >
                <X className="w-3 h-3" />
                <span>Clear</span>
              </button>
            ) : (
              <span className="text-[11px] text-charcoal/55 font-light">
                {filteredProducts.length} works
              </span>
            )}
          </div>
        </div>

        {/* Calm Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-10 gap-y-12 sm:gap-y-16">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-16 sm:py-24 px-5 text-center border border-parchment/70 bg-ivory-50">
            <p className="font-serif text-2xl text-charcoal font-normal">
              No works match this selection.
            </p>
            <p className="text-xs text-charcoal/60 mt-2 mb-6 font-light">
              Adjust your filters or explore the full current release.
            </p>
            <button
              onClick={resetFilters}
              className="min-h-[46px] px-7 py-3 bg-brown text-ivory-50 text-[11px] uppercase tracking-[0.2em] hover:bg-terracotta transition-colors"
            >
              View All Works
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 bg-ivory-100 min-h-screen text-center font-serif text-charcoal/60">
          Entering the Collection...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
