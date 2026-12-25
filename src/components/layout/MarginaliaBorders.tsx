'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUp,
  ShoppingBag,
  Search,
  Sparkles,
  Grid,
  Feather,
  BookOpen,
  Mail,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { QuickSearchModal } from './QuickSearchModal';

interface MarginaliaBordersProps {
  onReplayOpening?: () => void;
}

export const MarginaliaBorders: React.FC<MarginaliaBordersProps> = () => {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const [showFloatingNav, setShowFloatingNav] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Hide floating dock on admin, checkout, and product detail pages (where sticky Add-to-Bag lives)
  const shouldSuppress =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/checkout') ||
    pathname.startsWith('/product/');

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingNav(window.scrollY > 360);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (shouldSuppress) return null;

  const desktopNavItems = [
    { label: 'Collection', title: 'Collection', href: '/shop', icon: Grid },
    { label: 'Journal', title: 'Journal', href: '/journal', icon: Feather },
    { label: 'Founders', title: 'About the Founders', href: '/story', icon: BookOpen },
    { label: 'Bespoke', title: 'Bespoke', href: '/bespoke', icon: Sparkles },
    { label: 'Connect', title: 'Connect to Us', href: '/connect', icon: Mail },
  ];

  return (
    <>
      {/* Floating Navigation Dock — Adaptive Desktop Pill & Compact Safe-Area Mobile Thumb Bar */}
      <div
        className={`fixed left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md sm:w-auto sm:max-w-none transition-all duration-300 ${
          showFloatingNav
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
        style={{ bottom: 'max(0.85rem, env(safe-area-inset-bottom, 0px))' }}
      >
        {/* MOBILE COMPACT THUMB DOCK (< sm) — 44px touch targets, zero overflow down to 320px */}
        <div className="flex sm:hidden items-center justify-between px-2 py-1.5 rounded-full bg-brown-deep/95 backdrop-blur-md text-ivory-50 border border-taupe/35 shadow-craft">
          <Link
            href="/shop"
            className={`min-h-[44px] flex-1 rounded-full text-[10px] uppercase tracking-[0.14em] font-medium transition-colors flex flex-col items-center justify-center gap-0.5 ${
              pathname.startsWith('/shop')
                ? 'bg-terracotta text-ivory-50'
                : 'text-ivory-100/85 active:bg-brown'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Collection</span>
          </Link>

          <Link
            href="/bespoke"
            className={`min-h-[44px] flex-1 rounded-full text-[10px] uppercase tracking-[0.14em] font-medium transition-colors flex flex-col items-center justify-center gap-0.5 ${
              pathname.startsWith('/bespoke')
                ? 'bg-terracotta text-ivory-50'
                : 'text-ivory-100/85 active:bg-brown'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bespoke</span>
          </Link>

          <button
            onClick={() => setIsSearchOpen(true)}
            className="min-h-[44px] flex-1 rounded-full text-[10px] uppercase tracking-[0.14em] font-medium text-ivory-100/85 active:bg-brown transition-colors flex flex-col items-center justify-center gap-0.5"
            aria-label="Quick Search"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search</span>
          </button>

          <button
            onClick={openCart}
            className="min-h-[44px] flex-1 rounded-full bg-terracotta active:bg-terracotta-dark text-ivory-50 text-[10px] uppercase tracking-[0.14em] font-medium transition-colors flex flex-col items-center justify-center gap-0.5"
            aria-label="Open Shopping Bag"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Bag ({totalItems})</span>
          </button>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="min-h-[44px] min-w-[44px] rounded-full bg-brown active:bg-terracotta text-ivory-50 transition-colors flex items-center justify-center ml-1"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* DESKTOP EDITORIAL FLOATING DOCK (sm+) */}
        <div className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-full bg-brown-deep/95 backdrop-blur-md text-ivory-50 border border-taupe/35 shadow-craft">
          {desktopNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.title}
                className={`px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-medium transition-colors flex items-center space-x-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-terracotta text-ivory-50'
                    : 'text-ivory-100/85 hover:bg-brown hover:text-ivory-50'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="h-4 w-[1px] bg-ivory-100/20 mx-1" />

          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 rounded-full text-ivory-100/85 hover:bg-brown hover:text-turmeric-light transition-colors"
            title="Quick Search"
            aria-label="Quick Search"
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={openCart}
            className="px-3 py-1.5 rounded-full bg-terracotta hover:bg-terracotta-dark text-ivory-50 text-[11px] uppercase tracking-[0.15em] font-medium transition-colors flex items-center space-x-1.5"
            title="Open Shopping Bag"
            aria-label="Open Shopping Bag"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{totalItems}</span>
          </button>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-2 rounded-full bg-brown hover:bg-terracotta text-ivory-50 transition-colors"
            title="Back to Top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <QuickSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
