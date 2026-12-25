'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { store } from '@/lib/store';
import { initialSiteSettings, initialCategories } from '@/lib/data/initialData';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);
  const [settings, setSettings] = useState(initialSiteSettings);
  const [categories, setCategories] = useState(initialCategories);

  useEffect(() => {
    const sync = () => {
      setSettings(store.getSettings());
      setCategories(store.getCategories());
    };
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    const res = store.subscribeNewsletter(email);
    setStatus(res.message);
    if (res.success) setEmail('');
  };

  return (
    <footer className="bg-brown-deep text-ivory-100 pt-14 pb-24 sm:py-20 border-t border-brown">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12 pb-12 sm:pb-14 border-b border-ivory-100/15">
          {/* Col 1: Brand Identity (5 Cols) */}
          <div className="md:col-span-5 space-y-3.5">
            <Link href="/" className="inline-block" aria-label={settings.brandName}>
              <Image
                src="/media/brand/logo-wordmark-light.png"
                alt={settings.brandName}
                width={185}
                height={40}
                className="h-9 sm:h-10 w-auto object-contain opacity-95 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-xs text-ivory-100/75 max-w-xs leading-relaxed font-light">
              {settings.footerBio ||
                'Contemporary Indian craft house preserving freehand Mithila silk painting and traditional handloom heritage.'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ivory-100/65 font-light">
              <a href={`mailto:${settings.supportEmail}`} className="hover:text-ivory-50 transition-colors">
                {settings.supportEmail}
              </a>
              <span aria-hidden="true">&bull;</span>
              <a
                href={`tel:${settings.supportPhone.replace(/\s+/g, '')}`}
                className="hover:text-ivory-50 transition-colors"
              >
                {settings.supportPhone}
              </a>
              <span aria-hidden="true">&bull;</span>
              <a
                href="https://www.instagram.com/tantukala_/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-turmeric-light hover:text-ivory-50 transition-colors"
              >
                @tantukala_
              </a>
            </div>
          </div>

          {/* Mobile 2-Column Nav Wrapper / Desktop 4 Cols (2+2) */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4 md:gap-8">
            {/* Collection */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-turmeric-light font-medium block">
                Collection
              </span>
              <ul className="space-y-2.5 text-xs text-ivory-100/75 font-light">
                <li>
                  <Link href="/shop" className="inline-block py-0.5 hover:text-ivory-50 transition-colors">
                    All Works
                  </Link>
                </li>
                {categories.slice(0, 4).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/shop?category=${cat.id}`}
                      className="inline-block py-0.5 hover:text-ivory-50 transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Explore */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-turmeric-light font-medium block">
                Explore
              </span>
              <ul className="space-y-2.5 text-xs text-ivory-100/75 font-light">
                <li>
                  <Link href="/shop" className="inline-block py-0.5 hover:text-ivory-50 transition-colors">
                    Collection
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="inline-block py-0.5 hover:text-ivory-50 transition-colors">
                    Journal
                  </Link>
                </li>
                <li>
                  <Link href="/story" className="inline-block py-0.5 hover:text-ivory-50 transition-colors">
                    About the Founders
                  </Link>
                </li>
                <li>
                  <Link href="/bespoke" className="inline-block py-0.5 hover:text-ivory-50 transition-colors">
                    Bespoke
                  </Link>
                </li>
                <li>
                  <Link href="/connect" className="inline-block py-0.5 hover:text-ivory-50 transition-colors">
                    Connect to Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Col 4: Minimal Newsletter (3 Cols) */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.22em] text-turmeric-light font-medium block">
              Letters from the Loom
            </span>
            <form onSubmit={handleSubscribe} className="flex items-center border-b border-ivory-100/35 pb-1.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="bg-transparent min-h-[40px] text-xs text-ivory-50 placeholder-ivory-100/45 focus:outline-none flex-1 min-w-0"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center text-ivory-100/75 hover:text-turmeric-light transition-colors flex-shrink-0"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {status && <p className="text-[11px] text-turmeric-light">{status}</p>}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between text-[11px] text-ivory-100/55 font-light gap-4 text-center sm:text-left">
          <span>&copy; {new Date().getFullYear()} {settings.brandName}. All rights reserved.</span>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/connect#faq" className="py-1 hover:text-ivory-100 transition-colors">Shipping &amp; Returns</Link>
            <Link href="/account" className="py-1 hover:text-ivory-100 transition-colors">Account</Link>
            <Link href="/admin" className="py-1 hover:text-turmeric-light transition-colors">Curator Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
