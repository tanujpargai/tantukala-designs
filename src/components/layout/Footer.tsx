'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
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
    <footer className="bg-brown-deep text-ivory-100 py-16 sm:py-20 border-t border-brown">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-ivory-100/15">
          {/* Col 1: Brand Identity (5 Cols) */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-xl tracking-[0.18em] text-ivory-50 uppercase">
                {settings.brandName.split(' ')[0] || 'TANTUKALA'}
              </span>
            </Link>
            <p className="text-xs text-ivory-100/70 max-w-xs leading-relaxed font-light">
              {settings.footerBio ||
                'Contemporary Indian craft house preserving freehand Mithila silk painting and traditional handloom heritage.'}
            </p>
            <p className="text-xs text-ivory-100/60 font-light">
              {settings.supportEmail} &bull; {settings.supportPhone}
            </p>
          </div>

          {/* Col 2: Navigation (2 Cols) */}
          <div className="md:col-span-2 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.22em] text-turmeric-light font-medium block">
              Collection
            </span>
            <ul className="space-y-2 text-xs text-ivory-100/75 font-light">
              <li><Link href="/shop" className="hover:text-ivory-50 transition-colors">Current Works</Link></li>
              <li><Link href="/collections" className="hover:text-ivory-50 transition-colors">Editorial Releases</Link></li>
              <li><Link href="/bespoke" className="hover:text-ivory-50 transition-colors">Bespoke Commissions</Link></li>
              {categories.slice(0, 3).map((cat) => (
                <li key={cat.id}>
                  <Link href={`/shop?category=${cat.id}`} className="hover:text-ivory-50 transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Atelier (2 Cols) */}
          <div className="md:col-span-2 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.22em] text-turmeric-light font-medium block">
              Atelier
            </span>
            <ul className="space-y-2 text-xs text-ivory-100/75 font-light">
              <li><Link href="/craft" className="hover:text-ivory-50 transition-colors">Craft &amp; Materials</Link></li>
              <li><Link href="/artisans" className="hover:text-ivory-50 transition-colors">The Makers</Link></li>
              <li><Link href="/patterns" className="hover:text-ivory-50 transition-colors">Pattern Archive</Link></li>
              <li><Link href="/story" className="hover:text-ivory-50 transition-colors">Our Story</Link></li>
              <li><Link href="/journal" className="hover:text-ivory-50 transition-colors">Journal</Link></li>
              <li><Link href="/contact" className="hover:text-ivory-50 transition-colors">Private Viewing</Link></li>
            </ul>
          </div>

          {/* Col 4: Minimal Newsletter (3 Cols) */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.22em] text-turmeric-light font-medium block">
              Letters from the Loom
            </span>
            <form onSubmit={handleSubscribe} className="flex items-center border-b border-ivory-100/30 pb-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="bg-transparent text-xs text-ivory-50 placeholder-ivory-100/40 focus:outline-none flex-1"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="text-ivory-100/70 hover:text-turmeric-light transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
            {status && <p className="text-[11px] text-turmeric-light">{status}</p>}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-ivory-100/50 font-light gap-4">
          <span>&copy; {new Date().getFullYear()} {settings.brandName}. All rights reserved.</span>
          <div className="flex items-center space-x-6">
            <Link href="/contact" className="hover:text-ivory-100 transition-colors">Shipping &amp; Returns</Link>
            <Link href="/account" className="hover:text-ivory-100 transition-colors">Account</Link>
            <Link href="/admin" className="hover:text-turmeric-light transition-colors">Curator Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
