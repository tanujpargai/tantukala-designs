'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';
import { QuickSearchModal } from './QuickSearchModal';
import { store } from '@/lib/store';
import { initialSiteSettings } from '@/lib/data/initialData';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { totalItems, openCart } = useCart();
  const { totalWishlist } = useWishlist();
  const { isAdmin } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [settings, setSettings] = useState(initialSiteSettings);

  useEffect(() => {
    const sync = () => setSettings(store.getSettings());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: 'Collection', href: '/shop' },
    { label: 'Atelier', href: '/craft' },
    { label: 'Bespoke', href: '/bespoke' },
    { label: 'Journal', href: '/journal' },
    { label: 'Enquire', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-ivory-100/95 backdrop-blur-md border-b border-parchment py-4'
            : 'bg-ivory-100 border-b border-parchment/50 py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between">
            {/* Left: Mobile Menu Toggle + Brand Wordmark */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden p-1.5 -ml-1.5 text-charcoal hover:text-terracotta transition-colors"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link href="/" className="inline-block">
                <span className="font-serif text-xl sm:text-2xl font-normal tracking-[0.18em] text-charcoal hover:text-terracotta transition-colors uppercase">
                  {settings.brandName.split(' ')[0] || 'TANTUKALA'}
                </span>
              </Link>
            </div>

            {/* Center: Clean Minimalist Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-10 text-[11px] uppercase tracking-[0.22em] font-medium text-charcoal/80">
              {navLinks.map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`hover:text-terracotta transition-colors py-1 ${
                      isActive ? 'text-terracotta font-semibold' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Minimal Actions */}
            <div className="flex items-center space-x-4 sm:space-x-6">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="text-charcoal/80 hover:text-terracotta transition-colors"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>

              <Link
                href="/account?tab=wishlist"
                className="relative text-charcoal/80 hover:text-terracotta transition-colors hidden sm:block"
                aria-label="Wishlist"
              >
                <Heart className="w-4 h-4" />
                {totalWishlist > 0 && (
                  <span className="absolute -top-1.5 -right-2 text-[9px] font-semibold text-terracotta">
                    {totalWishlist}
                  </span>
                )}
              </Link>

              <Link
                href={isAdmin ? '/admin' : '/account'}
                className="text-charcoal/80 hover:text-terracotta transition-colors"
                aria-label="Account"
              >
                <User className="w-4 h-4" />
              </Link>

              <button
                onClick={openCart}
                className="text-charcoal hover:text-terracotta transition-colors flex items-center space-x-1.5"
                aria-label={`Shopping bag with ${totalItems} items`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="text-[11px] uppercase tracking-[0.18em] font-medium">
                  ({totalItems})
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <QuickSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Minimalist Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-xs"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-ivory-100 border-r border-parchment flex flex-col justify-between p-8 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-parchment">
                <span className="font-serif text-lg tracking-[0.18em] text-charcoal uppercase">
                  {settings.brandName.split(' ')[0] || 'TANTUKALA'}
                </span>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="p-1 text-charcoal/60 hover:text-charcoal"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="py-8 space-y-5">
                {[
                  { label: 'Home', href: '/' },
                  { label: 'The Collection', href: '/shop' },
                  { label: 'Curated Releases', href: '/collections' },
                  { label: 'The Atelier', href: '/craft' },
                  { label: 'Bespoke Commissions', href: '/bespoke' },
                  { label: 'Artisans', href: '/artisans' },
                  { label: 'Pattern Archive', href: '/patterns' },
                  { label: 'Our Story', href: '/story' },
                  { label: 'Journal', href: '/journal' },
                  { label: 'Enquire', href: '/contact' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block text-xs uppercase tracking-[0.22em] text-charcoal hover:text-terracotta transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-parchment text-[11px] text-charcoal/60 space-y-1">
              <p>{settings.supportEmail}</p>
              <p>{settings.supportPhone}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
