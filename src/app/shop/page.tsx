'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { X } from 'lucide-react';
import { Product, Category } from '@/types';
import { ProductCard } from '@/components/ecommerce/ProductCard';
import { store } from '@/lib/store';
import { initialCategories, initialProducts } from '@/lib/data/initialData';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get('category');
  const initialCraftParam = searchParams.get('craft');

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [dbCategories, setDbCategories] = useState<Category[]>(initialCategories);

  // Filters limited to: Object, Textile, Technique, Colour, Availability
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
    return products.filter((p) => {
      if (!p.isPublished) return false;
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
  }, [products, selectedObject, selectedTextile, selectedTechnique, selectedColour, selectedAvailability]);

  const resetFilters = () => {
    setSelectedObject('all');
    setSelectedTextile('all');
    setSelectedTechnique('all');
    setSelectedColour('all');
    setSelectedAvailability('all');
  };

  const hasActiveFilters =
    selectedObject !== 'all' ||
    selectedTextile !== 'all' ||
    selectedTechnique !== 'all' ||
    selectedColour !== 'all' ||
    selectedAvailability !== 'all';

  return (
    <div className="py-16 sm:py-24 bg-ivory-100 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Large Collection Title & One-Sentence Description */}
        <div className="max-w-2xl mb-14 space-y-3">
          <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium block">
            Current Release
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
            The Collection
          </h1>
          <p className="text-sm sm:text-base text-charcoal/75 font-light leading-relaxed">
            Hand-painted Bhagalpur Tussar silks, ceremonial sarees, and woven bamboo objects made in small, numbered editions.
          </p>
        </div>

        {/* Hairline Filter Bar: Textile, Object, Technique, Colour, Availability */}
        <div className="border-y border-parchment/80 py-5 mb-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {/* Object */}
          <div className="flex flex-col space-y-1">
            <span className="text-[9px] uppercase tracking-[0.22em] text-charcoal/50">Object</span>
            <select
              value={selectedObject}
              onChange={(e) => setSelectedObject(e.target.value)}
              className="bg-transparent text-xs text-charcoal focus:outline-none cursor-pointer"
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
            <span className="text-[9px] uppercase tracking-[0.22em] text-charcoal/50">Textile</span>
            <select
              value={selectedTextile}
              onChange={(e) => setSelectedTextile(e.target.value)}
              className="bg-transparent text-xs text-charcoal focus:outline-none cursor-pointer"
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
            <span className="text-[9px] uppercase tracking-[0.22em] text-charcoal/50">Technique</span>
            <select
              value={selectedTechnique}
              onChange={(e) => setSelectedTechnique(e.target.value)}
              className="bg-transparent text-xs text-charcoal focus:outline-none cursor-pointer"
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
            <span className="text-[9px] uppercase tracking-[0.22em] text-charcoal/50">Colour</span>
            <select
              value={selectedColour}
              onChange={(e) => setSelectedColour(e.target.value)}
              className="bg-transparent text-xs text-charcoal focus:outline-none cursor-pointer"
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
            <span className="text-[9px] uppercase tracking-[0.22em] text-charcoal/50">Availability</span>
            <select
              value={selectedAvailability}
              onChange={(e) => setSelectedAvailability(e.target.value)}
              className="bg-transparent text-xs text-charcoal focus:outline-none cursor-pointer"
            >
              <option value="all">All Releases</option>
              <option value="in-stock">Ready in Atelier</option>
              <option value="limited">Limited Edition</option>
            </select>
          </div>

          {/* Clear / Count */}
          <div className="flex items-center justify-end">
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

        {/* Calm 2–3 Column Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center border border-parchment/70 bg-ivory-50">
            <p className="font-serif text-2xl text-charcoal font-normal">
              No works match this selection.
            </p>
            <p className="text-xs text-charcoal/60 mt-2 mb-6 font-light">
              Adjust your filters or explore the full current release.
            </p>
            <button
              onClick={resetFilters}
              className="px-7 py-3 bg-brown text-ivory-50 text-[11px] uppercase tracking-[0.2em] hover:bg-terracotta transition-colors"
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
