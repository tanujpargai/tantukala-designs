'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ArrowRight,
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

  // Lock body scroll and listen for Escape when mobile drawer is open
  useEffect(() => {
    if (!isMobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileOpen]);

  const navLinks = [
    { label: 'Collection', href: '/shop' },
    { label: 'Journal', href: '/journal' },
    { label: 'About the Founders', href: '/story' },
    { label: 'Bespoke', href: '/bespoke' },
    { label: 'Connect to Us', href: '/connect' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-ivory-100/95 backdrop-blur-md border-b border-parchment py-2.5 sm:py-4'
            : 'bg-ivory-100 border-b border-parchment/50 py-3 sm:py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10 lg:px-14">
          <div className="flex items-center justify-between gap-2">
            {/* Left: Mobile Menu Toggle + Brand Wordmark */}
            <div className="flex items-center space-x-2 sm:space-x-4 min-w-0 flex-shrink-0">
              <button
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-charcoal hover:text-terracotta transition-colors"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <Link
                href="/"
                className="inline-flex items-center flex-shrink-0"
                aria-label={settings.brandName}
              >
                <Image
                  src="/media/brand/logo-wordmark.png"
                  alt={settings.brandName}
                  width={185}
                  height={40}
                  priority
                  className="h-7 sm:h-8 lg:h-9 w-auto object-contain hover:opacity-85 transition-opacity"
                />
              </Link>
            </div>

            {/* Center: Clean Minimalist Desktop Navigation (5 Core Sections) */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center space-x-6 xl:space-x-9 text-[11px] uppercase tracking-[0.18em] xl:tracking-[0.2em] font-medium text-charcoal/80"
            >
              {navLinks.map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`whitespace-nowrap hover:text-terracotta transition-colors py-1 ${
                      isActive ? 'text-terracotta font-semibold' : ''
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Touch-Friendly Minimal Actions */}
            <div className="flex items-center space-x-0.5 sm:space-x-4">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="min-w-[42px] min-h-[42px] flex items-center justify-center text-charcoal/80 hover:text-terracotta transition-colors"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>

              <Link
                href="/account?tab=wishlist"
                className="relative min-w-[42px] min-h-[42px] hidden sm:flex items-center justify-center text-charcoal/80 hover:text-terracotta transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-4 h-4" />
                {totalWishlist > 0 && (
                  <span className="absolute top-1.5 right-1 text-[9px] font-semibold text-terracotta">
                    {totalWishlist}
                  </span>
                )}
              </Link>

              <Link
                href={isAdmin ? '/admin' : '/account'}
                className="min-w-[42px] min-h-[42px] flex items-center justify-center text-charcoal/80 hover:text-terracotta transition-colors"
                aria-label="Account"
              >
                <User className="w-4 h-4" />
              </Link>

              <button
                onClick={openCart}
                className="min-h-[42px] px-2 sm:px-2.5 text-charcoal hover:text-terracotta transition-colors flex items-center space-x-1.5"
                aria-label={`Shopping bag with ${totalItems} items`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="text-[11px] uppercase tracking-[0.14em] font-medium">
                  ({totalItems})
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <QuickSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Minimalist Full-Height Mobile Navigation Drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-charcoal/45 backdrop-blur-xs"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-[86vw] max-w-xs h-[100dvh] bg-ivory-100 border-r border-parchment flex flex-col justify-between px-6 pt-5 pb-safe overflow-y-auto shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-parchment">
                <Link href="/" onClick={() => setIsMobileOpen(false)} aria-label={settings.brandName}>
                  <Image
                    src="/media/brand/logo-wordmark.png"
                    alt={settings.brandName}
                    width={150}
                    height={33}
                    className="h-7 w-auto object-contain"
                  />
                </Link>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-charcoal/70 hover:text-charcoal"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="py-5 divide-y divide-parchment/40">
                {[
                  { label: 'Home', href: '/' },
                  { label: 'Collection', href: '/shop' },
                  { label: 'Journal', href: '/journal' },
                  { label: 'About the Founders', href: '/story' },
                  { label: 'Bespoke', href: '/bespoke' },
                  { label: 'Connect to Us', href: '/connect' },
                ].map((item) => {
                  const active =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`min-h-[48px] flex items-center justify-between text-xs uppercase tracking-[0.2em] transition-colors ${
                        active
                          ? 'text-terracotta font-semibold'
                          : 'text-charcoal hover:text-terracotta'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-40" />
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-2 border-t border-parchment/60">
                <Link
                  href="/account?tab=wishlist"
                  className="min-h-[44px] flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-charcoal/70 hover:text-terracotta transition-colors"
                >
                  <span>Saved Wishlist ({totalWishlist})</span>
                  <Heart className="w-3.5 h-3.5 opacity-60" />
                </Link>
              </div>
            </div>

            <div className="pt-5 border-t border-parchment text-[11px] text-charcoal/65 space-y-2 pb-3">
              <a href={`mailto:${settings.supportEmail}`} className="block hover:text-terracotta">
                {settings.supportEmail}
              </a>
              <a
                href={`tel:${settings.supportPhone.replace(/\s+/g, '')}`}
                className="block hover:text-terracotta"
              >
                {settings.supportPhone}
              </a>
              <Link
                href="/admin"
                className="inline-block pt-1 text-[10px] uppercase tracking-[0.2em] text-terracotta font-semibold"
              >
                Curator Admin Panel &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
