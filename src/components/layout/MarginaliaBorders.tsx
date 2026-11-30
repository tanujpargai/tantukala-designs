'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUp,
  ShoppingBag,
  Search,
  Compass,
  Sparkles,
  Grid,
  Feather,
  BookOpen,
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

  useEffect(() => {
    const handleScroll = () => {
      // Reveal floating navigation bar once user scrolls past the first hero screen
      setShowFloatingNav(window.scrollY > 420);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Shop', href: '/shop', icon: Grid },
    { label: 'Collections', href: '/collections', icon: Compass },
    { label: 'Craft', href: '/craft', icon: Feather },
    { label: 'Patterns', href: '/patterns', icon: Sparkles },
    { label: 'Story', href: '/story', icon: BookOpen },
  ];

  return (
    <>
      {/* Floating Navigation Dock — Appears when scrolling past the first frame */}
      <div
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${
          showFloatingNav
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        <div className="flex items-center space-x-1 sm:space-x-2 px-3 sm:px-4 py-2 rounded-full bg-brown-deep/95 backdrop-blur-md text-ivory-50 border border-taupe/35 shadow-craft">
          {/* Quick Page Navigation Buttons */}
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[0.16em] font-medium transition-colors flex items-center space-x-1.5 ${
                  isActive
                    ? 'bg-terracotta text-ivory-50'
                    : 'text-ivory-100/85 hover:bg-brown hover:text-ivory-50'
                }`}
              >
                <Icon className="w-3 h-3 hidden sm:inline-block" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="h-4 w-[1px] bg-ivory-100/20 mx-1" />

          {/* Quick Search Trigger */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-2 rounded-full text-ivory-100/85 hover:bg-brown hover:text-turmeric-light transition-colors"
            title="Quick Search"
            aria-label="Quick Search"
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          {/* Quick Shopping Bag Drawer Trigger */}
          <button
            onClick={openCart}
            className="px-3 py-1.5 rounded-full bg-terracotta hover:bg-terracotta-dark text-ivory-50 text-[11px] uppercase tracking-[0.15em] font-medium transition-colors flex items-center space-x-1.5"
            title="Open Shopping Bag"
            aria-label="Open Shopping Bag"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{totalItems}</span>
          </button>

          {/* Back to Top Button */}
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
