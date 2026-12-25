'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { X, SlidersHorizontal, Search, ArrowUpDown } from 'lucide-react';
import { Product, Category } from '@/types';
import { ProductCard } from '@/components/ecommerce/ProductCard';
import { store } from '@/lib/store';
import { initialCategories, initialProducts } from '@/lib/data/initialData';

type SortOption = 'curated' | 'price-asc' | 'price-desc' | 'newest';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get('category');
  const initialCraftParam = searchParams.get('craft');
  const initialQueryParam = searchParams.get('q') || '';

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [dbCategories, setDbCategories] = useState<Category[]>(initialCategories);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filters: Search, Object, Textile/Medium, Technique, Colour, Availability + Sort
  const [searchQuery, setSearchQuery] = useState<string>(initialQueryParam);
  const [selectedObject, setSelectedObject] = useState<string>(initialCategoryParam || 'all');
  const [selectedTextile, setSelectedTextile] = useState<string>('all');
  const [selectedTechnique, setSelectedTechnique] = useState<string>(initialCraftParam || 'all');
  const [selectedColour, setSelectedColour] = useState<string>('all');
  const [selectedAvailability, setSelectedAvailability] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('curated');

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

  // Lock body scroll and listen for Escape when mobile filter drawer is open
  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileFiltersOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileFiltersOpen]);

  const publishedProducts = useMemo(
    () => products.filter((p) => p.isPublished),
    [products]
  );

  const objects = useMemo(
    () => [
      { id: 'all', name: 'All Works', count: publishedProducts.length },
      ...dbCategories.map((c) => ({
        id: c.id,
        name: c.name,
        count: publishedProducts.filter((p) => p.categoryId === c.id).length,
      })),
    ],
    [dbCategories, publishedProducts]
  );

  const textiles = [
    { id: 'all', name: 'All Textiles & Media' },
    { id: 'silk-cotton', name: 'Silk Cotton' },
    { id: 'chanderi', name: 'Chanderi' },
    { id: 'tussar', name: 'Tussar Silk' },
    { id: 'linen', name: 'Linen & Linen Cotton' },
    { id: 'cotton', name: 'Handwoven Cotton' },
    { id: 'canvas-paper', name: 'Canvas & Handmade Paper' },
    { id: 'bamboo-wood', name: 'Bamboo & Wood' },
  ];

  const techniques = [
    { id: 'all', name: 'All Techniques' },
    { id: 'godna', name: 'Godna' },
    { id: 'kachni', name: 'Kachni' },
    { id: 'bharni', name: 'Bharni' },
    { id: 'madhubani', name: 'Madhubani Handpainting' },
    { id: 'chanderi', name: 'Chanderi Weaving' },
  ];

  const colours = [
    { id: 'all', name: 'All Colours' },
    { id: 'ivory', name: 'Ivory & White' },
    { id: 'clay', name: 'Clay, Rose & Terracotta' },
    { id: 'moss', name: 'Moss, Olive & Sage' },
    { id: 'indigo', name: 'Indigo & River Blue' },
    { id: 'earth', name: 'Taupe, Sand & Ochre' },
  ];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = publishedProducts.filter((p) => {
      if (q) {
        const haystack =
          `${p.name} ${p.sku} ${p.shortDescription} ${p.artisanNotes} ${p.craftType} ${p.material} ${p.categoryName} ${p.collectionName}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (selectedObject !== 'all' && p.categoryId !== selectedObject) return false;

      if (selectedTextile !== 'all') {
        const mat = p.material.toLowerCase();
        if (selectedTextile === 'silk-cotton' && !mat.includes('silk cotton') && !mat.includes('cotton silk')) return false;
        if (selectedTextile === 'chanderi' && !mat.includes('chanderi')) return false;
        if (selectedTextile === 'tussar' && !mat.includes('tussar')) return false;
        if (selectedTextile === 'linen' && !mat.includes('linen')) return false;
        if (selectedTextile === 'cotton' && !mat.includes('cotton')) return false;
        if (selectedTextile === 'canvas-paper' && !mat.includes('canvas') && !mat.includes('paper')) return false;
        if (selectedTextile === 'bamboo-wood' && !mat.includes('bamboo') && !mat.includes('wood')) return false;
      }

      if (selectedTechnique !== 'all') {
        const techHaystack = `${p.craftType} ${p.name} ${p.shortDescription} ${p.artisanNotes}`.toLowerCase();
        if (selectedTechnique === 'godna' && !techHaystack.includes('godna')) return false;
        if (selectedTechnique === 'kachni' && !techHaystack.includes('kachni')) return false;
        if (selectedTechnique === 'bharni' && !techHaystack.includes('bharni')) return false;
        if (selectedTechnique === 'madhubani' && !techHaystack.includes('madhubani')) return false;
        if (selectedTechnique === 'chanderi' && !techHaystack.includes('chanderi')) return false;
      }

      if (selectedColour !== 'all') {
        const colorText = `${p.name} ${p.shortDescription} ${p.variants
          .map((v) => v.colorName || v.name)
          .join(' ')}`.toLowerCase();
        if (selectedColour === 'ivory' && !colorText.includes('ivory') && !colorText.includes('white') && !colorText.includes('oat')) return false;
        if (selectedColour === 'clay' && !colorText.includes('clay') && !colorText.includes('terracotta') && !colorText.includes('rose') && !colorText.includes('coral') && !colorText.includes('peach')) return false;
        if (selectedColour === 'moss' && !colorText.includes('moss') && !colorText.includes('green') && !colorText.includes('olive') && !colorText.includes('sage')) return false;
        if (selectedColour === 'indigo' && !colorText.includes('indigo') && !colorText.includes('blue') && !colorText.includes('slate')) return false;
        if (selectedColour === 'earth' && !colorText.includes('ochre') && !colorText.includes('taupe') && !colorText.includes('sand') && !colorText.includes('earth') && !colorText.includes('natural')) return false;
      }

      if (selectedAvailability === 'in-stock' && p.stock <= 0) return false;
      if (selectedAvailability === 'limited' && p.stock > 3) return false;

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return sorted;
  }, [
    publishedProducts,
    searchQuery,
    selectedObject,
    selectedTextile,
    selectedTechnique,
    selectedColour,
    selectedAvailability,
    sortBy,
  ]);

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

  // Shared Filter Controls rendered in Left Desktop Sidebar & Mobile Slide-Over Drawer
  const renderFilterControls = () => (
    <div className="space-y-7">
      {/* Inline Search */}
      <div>
        <label
          htmlFor="collection-search"
          className="text-[10px] uppercase tracking-[0.22em] text-charcoal/55 font-medium block mb-2"
        >
          Search Works
        </label>
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-charcoal/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="collection-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="SKU, motif, artist..."
            className="w-full min-h-[42px] pl-9 pr-3 py-2 bg-ivory-50 border border-parchment text-xs text-charcoal placeholder-charcoal/40 focus:outline-none focus:border-charcoal transition-colors"
          />
        </div>
      </div>

      {/* Object / Category List */}
      <div className="border-t border-parchment/80 pt-5">
        <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal/55 font-medium block mb-3">
          Category
        </span>
        <div className="space-y-1">
          {objects.map((o) => {
            const active = selectedObject === o.id;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => setSelectedObject(o.id)}
                className={`w-full min-h-[38px] px-2.5 py-1.5 flex items-center justify-between text-left text-xs transition-colors ${
                  active
                    ? 'bg-brown text-ivory-50 font-medium'
                    : 'text-charcoal/80 hover:bg-parchment/45 hover:text-charcoal'
                }`}
              >
                <span className="truncate pr-2">{o.name}</span>
                <span
                  className={`text-[10px] flex-shrink-0 ${
                    active ? 'text-ivory-100/80' : 'text-charcoal/45'
                  }`}
                >
                  {o.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Textile / Medium */}
      <div className="border-t border-parchment/80 pt-5">
        <label
          htmlFor="filter-textile"
          className="text-[10px] uppercase tracking-[0.22em] text-charcoal/55 font-medium block mb-2"
        >
          Textile &amp; Medium
        </label>
        <select
          id="filter-textile"
          value={selectedTextile}
          onChange={(e) => setSelectedTextile(e.target.value)}
          className="w-full min-h-[42px] px-3 py-2 bg-ivory-50 border border-parchment text-xs text-charcoal focus:outline-none focus:border-charcoal cursor-pointer"
        >
          {textiles.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      {/* Technique */}
      <div className="border-t border-parchment/80 pt-5">
        <label
          htmlFor="filter-technique"
          className="text-[10px] uppercase tracking-[0.22em] text-charcoal/55 font-medium block mb-2"
        >
          Technique
        </label>
        <select
          id="filter-technique"
          value={selectedTechnique}
          onChange={(e) => setSelectedTechnique(e.target.value)}
          className="w-full min-h-[42px] px-3 py-2 bg-ivory-50 border border-parchment text-xs text-charcoal focus:outline-none focus:border-charcoal cursor-pointer"
        >
          {techniques.map((tech) => (
            <option key={tech.id} value={tech.id}>
              {tech.name}
            </option>
          ))}
        </select>
      </div>

      {/* Colour */}
      <div className="border-t border-parchment/80 pt-5">
        <label
          htmlFor="filter-colour"
          className="text-[10px] uppercase tracking-[0.22em] text-charcoal/55 font-medium block mb-2"
        >
          Colour Palette
        </label>
        <select
          id="filter-colour"
          value={selectedColour}
          onChange={(e) => setSelectedColour(e.target.value)}
          className="w-full min-h-[42px] px-3 py-2 bg-ivory-50 border border-parchment text-xs text-charcoal focus:outline-none focus:border-charcoal cursor-pointer"
        >
          {colours.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Availability */}
      <div className="border-t border-parchment/80 pt-5">
        <label
          htmlFor="filter-availability"
          className="text-[10px] uppercase tracking-[0.22em] text-charcoal/55 font-medium block mb-2"
        >
          Availability
        </label>
        <select
          id="filter-availability"
          value={selectedAvailability}
          onChange={(e) => setSelectedAvailability(e.target.value)}
          className="w-full min-h-[42px] px-3 py-2 bg-ivory-50 border border-parchment text-xs text-charcoal focus:outline-none focus:border-charcoal cursor-pointer"
        >
          <option value="all">All Releases</option>
          <option value="in-stock">Ready in Studio</option>
          <option value="limited">One-of-a-Kind / Limited</option>
        </select>
      </div>

      {hasActiveFilters && (
        <div className="border-t border-parchment/80 pt-4">
          <button
            type="button"
            onClick={resetFilters}
            className="w-full min-h-[42px] border border-terracotta/40 text-terracotta hover:bg-terracotta hover:text-ivory-50 text-[10px] uppercase tracking-[0.22em] font-medium transition-colors flex items-center justify-center space-x-1.5"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset All Filters</span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="py-8 sm:py-14 lg:py-20 bg-ivory-100 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">
        {/* Editorial Page Header */}
        <div className="max-w-2xl mb-6 sm:mb-10 lg:mb-12 space-y-2 sm:space-y-3">
          <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block">
            Tantukala Designs LLP · Catalogue
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal">
            The Collection
          </h1>
          <p className="text-xs sm:text-base text-charcoal/75 font-light leading-relaxed">
            Hand-painted Silk Cotton, Chanderi, Linen &amp; Tussar textiles, contemporary T-shirts, and original Madhubani paintings — painted freehand in Darbhanga &amp; Madhubani.
          </p>
        </div>

        {/* MOBILE & TABLET TOP BAR (< lg): Quick Category Pills + Left-Drawer Filter Button + Sort */}
        <div className="lg:hidden mb-6 space-y-3">
          {/* Quick Scrollable Category Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto scrollbar-none -mx-4 px-4 sm:-mx-8 sm:px-8 pb-1">
            {objects.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setSelectedObject(o.id)}
                className={`min-h-[40px] px-3.5 py-2 text-[11px] uppercase tracking-[0.15em] whitespace-nowrap flex-shrink-0 border transition-colors ${
                  selectedObject === o.id
                    ? 'bg-brown text-ivory-50 border-brown font-medium'
                    : 'bg-ivory-50 text-charcoal/75 border-parchment'
                }`}
              >
                {o.name}
              </button>
            ))}
          </div>

          {/* Compact Filter Trigger & Sort Row */}
          <div className="flex items-center justify-between gap-3 border-y border-parchment/80 py-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="min-h-[42px] px-3.5 py-2 bg-ivory-50 border border-parchment inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium active:bg-parchment/50 transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-terracotta" />
              <span>
                Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
            </button>

            <div className="flex items-center space-x-2.5 min-w-0">
              <span className="text-[11px] text-charcoal/55 font-light whitespace-nowrap">
                {filteredProducts.length} works
              </span>
              <select
                aria-label="Sort collection"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[40px] px-2.5 py-1.5 bg-ivory-50 border border-parchment text-xs text-charcoal focus:outline-none"
              >
                <option value="curated">Curated</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>

        {/* MAIN LAPTOP / DESKTOP TWO-COLUMN LAYOUT: Sticky Left Filter Sidebar + Right Product Gallery */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-8 xl:gap-12">
          {/* LEFT STICKY SIDEBAR (Laptop & Desktop lg+) */}
          <aside
            aria-label="Collection Filters"
            className="hidden lg:block w-[248px] xl:w-[268px] flex-shrink-0 sticky top-24 self-start max-h-[calc(100dvh-7rem)] overflow-y-auto pr-4 pb-8 border-r border-parchment/80 scrollbar-none"
          >
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-parchment/80">
              <div className="flex items-center space-x-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-terracotta" />
                <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-charcoal">
                  Filters
                </span>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[10px] uppercase tracking-[0.18em] text-terracotta hover:text-brown transition-colors"
                >
                  Clear ({activeFilterCount})
                </button>
              )}
            </div>

            {renderFilterControls()}
          </aside>

          {/* RIGHT MAIN PRODUCT GALLERY */}
          <div className="flex-1 min-w-0">
            {/* Desktop Utility Strip: Count + Active Filter Chips + Sort */}
            <div className="hidden lg:flex items-center justify-between gap-4 pb-5 mb-8 border-b border-parchment/80">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-charcoal/65 font-light mr-2">
                  Showing <strong className="font-medium text-charcoal">{filteredProducts.length}</strong>{' '}
                  {filteredProducts.length === 1 ? 'work' : 'works'}
                </span>

                {selectedObject !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedObject('all')}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 bg-ivory-50 border border-parchment text-[10px] uppercase tracking-[0.14em] text-charcoal hover:border-terracotta"
                  >
                    <span>{objects.find((o) => o.id === selectedObject)?.name}</span>
                    <X className="w-3 h-3 text-terracotta" />
                  </button>
                )}
                {selectedTextile !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedTextile('all')}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 bg-ivory-50 border border-parchment text-[10px] uppercase tracking-[0.14em] text-charcoal hover:border-terracotta"
                  >
                    <span>{textiles.find((t) => t.id === selectedTextile)?.name}</span>
                    <X className="w-3 h-3 text-terracotta" />
                  </button>
                )}
                {selectedTechnique !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedTechnique('all')}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 bg-ivory-50 border border-parchment text-[10px] uppercase tracking-[0.14em] text-charcoal hover:border-terracotta"
                  >
                    <span>{techniques.find((t) => t.id === selectedTechnique)?.name}</span>
                    <X className="w-3 h-3 text-terracotta" />
                  </button>
                )}
                {selectedColour !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedColour('all')}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 bg-ivory-50 border border-parchment text-[10px] uppercase tracking-[0.14em] text-charcoal hover:border-terracotta"
                  >
                    <span>{colours.find((c) => c.id === selectedColour)?.name}</span>
                    <X className="w-3 h-3 text-terracotta" />
                  </button>
                )}
              </div>

              <div className="flex items-center space-x-2 flex-shrink-0">
                <ArrowUpDown className="w-3.5 h-3.5 text-charcoal/45" />
                <label htmlFor="desktop-sort" className="text-[10px] uppercase tracking-[0.2em] text-charcoal/55">
                  Sort
                </label>
                <select
                  id="desktop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-transparent border-b border-parchment-dark py-1 pr-2 text-xs text-charcoal focus:outline-none focus:border-charcoal cursor-pointer"
                >
                  <option value="curated">Curated Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest Releases</option>
                </select>
              </div>
            </div>

            {/* Responsive Product Grid: 2-col on mobile, 3-col on tablet/desktop */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-x-4 sm:gap-x-7 xl:gap-x-9 gap-y-8 sm:gap-y-12">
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
                  Adjust your filters on the left or explore the complete Tantukala collection.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="min-h-[46px] px-7 py-3 bg-brown text-ivory-50 text-[11px] uppercase tracking-[0.2em] hover:bg-terracotta transition-colors"
                >
                  View All Works
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET LEFT SLIDE-OVER FILTER DRAWER (< lg) */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Collection"
        >
          <div
            className="fixed inset-0 bg-charcoal/50 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-[86vw] max-w-xs h-[100dvh] bg-ivory-100 border-r border-parchment flex flex-col shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-parchment bg-ivory-50">
              <div className="flex items-center space-x-2">
                <SlidersHorizontal className="w-4 h-4 text-terracotta" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-charcoal">
                  Filter Collection
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-charcoal/70 hover:text-charcoal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Filters Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {renderFilterControls()}
            </div>

            {/* Sticky Safe-Area Footer CTA */}
            <div className="px-5 pt-3 pb-safe border-t border-parchment bg-ivory-50">
              <div className="pb-3 flex items-center gap-2.5">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="min-h-[46px] px-4 border border-parchment-dark text-[11px] uppercase tracking-[0.18em] text-charcoal"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 min-h-[46px] bg-brown hover:bg-terracotta text-ivory-50 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
                >
                  Show {filteredProducts.length} {filteredProducts.length === 1 ? 'Work' : 'Works'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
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
