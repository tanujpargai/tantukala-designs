'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Layers,
  MessageSquare,
  FileEdit,
  Settings,
  ExternalLink,
  ShieldCheck,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, isAdmin, logout, quickAdminLogin } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isSidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isSidebarOpen]);

  const navigation = [
    { name: 'Overview', short: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Products & Inventory', short: 'Products', href: '/admin/products', icon: Package },
    { name: 'Collections & Categories', short: 'Collections', href: '/admin/collections', icon: Layers },
    { name: 'Content & Site CMS', short: 'Site CMS', href: '/admin/content', icon: FileEdit },
    { name: 'Orders & Coupons', short: 'Orders', href: '/admin/orders', icon: ShoppingCart },
    { name: 'Inquiries & Subscribers', short: 'Inbox', href: '/admin/wholesale', icon: MessageSquare },
    { name: 'Settings & Backup', short: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  if (!isAdmin) {
    return (
      <div className="min-h-[100dvh] bg-charcoal text-ivory-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-charcoal-dark border border-charcoal-muted p-6 sm:p-8 rounded-3xl text-center space-y-6 shadow-2xl">
          <div className="w-20 h-20 rounded-2xl bg-brown/40 border border-ivory-100/15 flex items-center justify-center mx-auto p-3">
            <Image
              src="/media/brand/logo-mark-light.png"
              alt="Tantukala Designs Logo"
              width={64}
              height={60}
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-medium text-ivory-50">
              Curator Admin Control Center
            </h1>
            <p className="text-xs text-ivory-200/70 mt-2 leading-relaxed">
              Manage every product, collection, category, homepage video reel, artisan story, craft discipline, coupon, order, and setting without touching the codebase.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <button
              onClick={quickAdminLogin}
              className="w-full min-h-[48px] py-3.5 rounded-xl bg-terracotta text-white font-semibold text-xs uppercase tracking-widest hover:bg-terracotta-dark transition-all shadow-md flex items-center justify-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4 text-turmeric-light" />
              <span>Enter Master Curator Panel</span>
            </button>
            <Link
              href="/"
              className="w-full min-h-[44px] flex items-center justify-center py-2 text-xs text-ivory-200/60 hover:text-white transition-colors"
            >
              Return to Public Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-ivory-100 text-charcoal flex flex-col">
      {/* Top Admin Bar */}
      <header className="bg-charcoal text-ivory-100 border-b border-charcoal-muted sticky top-0 z-30 pt-safe">
        <div className="px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              aria-label={isSidebarOpen ? 'Close admin navigation' : 'Open admin navigation'}
              className="lg:hidden min-w-[42px] min-h-[42px] -ml-1 flex items-center justify-center rounded-xl text-ivory-200 hover:text-white hover:bg-white/10 transition-colors"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link href="/admin" className="flex items-center space-x-2.5 min-w-0" aria-label="Tantukala Admin">
              <Image
                src="/media/brand/logo-mark-light.png"
                alt="Tantukala"
                width={30}
                height={28}
                className="sm:hidden h-7 w-auto object-contain"
              />
              <Image
                src="/media/brand/logo-wordmark-light.png"
                alt="Tantukala Designs"
                width={140}
                height={30}
                className="hidden sm:block h-7 w-auto object-contain"
              />
              <span className="hidden md:inline-block text-[10px] uppercase tracking-widest bg-terracotta px-2.5 py-0.5 rounded-full text-white font-semibold flex-shrink-0">
                Master Admin CMS
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4 text-xs flex-shrink-0">
            <Link
              href="/"
              target="_blank"
              className="min-h-[40px] px-2.5 sm:px-0 flex items-center space-x-1.5 text-ivory-200/85 hover:text-turmeric-light transition-colors"
            >
              <span className="hidden sm:inline">View Live Storefront</span>
              <span className="sm:hidden">Storefront</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <span className="text-charcoal-muted hidden sm:inline">|</span>
            <button
              type="button"
              onClick={logout}
              aria-label="Logout"
              className="min-w-[40px] min-h-[40px] sm:min-w-0 px-2 sm:px-0 rounded-lg text-ivory-200/80 hover:text-red-400 transition-colors flex items-center justify-center space-x-1"
            >
              <LogOut className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile Quick-Jump Horizontal Tab Bar (< lg) */}
        <nav
          aria-label="Admin sections"
          className="lg:hidden border-t border-charcoal-muted/60 bg-charcoal-dark/90 px-3 py-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none whitespace-nowrap"
        >
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex-shrink-0 min-h-[36px] px-3 py-1.5 rounded-xl text-[11px] font-medium flex items-center space-x-1.5 transition-colors ${
                  isActive
                    ? 'bg-terracotta text-white shadow-xs'
                    : 'text-ivory-200/75 hover:text-white bg-charcoal/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{item.short}</span>
              </Link>
            );
          })}
        </nav>
      </header>

      <div className="flex-1 flex min-w-0 relative">
        {/* Mobile Sidebar Backdrop */}
        {isSidebarOpen && (
          <div
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-charcoal/65 backdrop-blur-xs lg:hidden"
            aria-hidden="true"
          />
        )}

        {/* Sidebar Drawer */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 lg:z-20 w-[82vw] max-w-[280px] lg:w-64 h-[100dvh] lg:h-auto bg-charcoal-dark text-ivory-100 border-r border-charcoal-muted flex flex-col justify-between p-4 pb-safe overflow-y-auto transition-transform duration-300 lg:static lg:translate-x-0 ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center justify-between lg:hidden pb-3 mb-2 border-b border-charcoal-muted/70">
              <span className="font-serif text-base font-bold tracking-wider text-ivory-50">
                CURATOR MENU
              </span>
              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                aria-label="Close sidebar"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-ivory-200 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-turmeric-light font-bold px-3 py-2 block">
              Complete Site Control
            </span>
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center space-x-3 min-h-[44px] px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-terracotta text-white shadow-sm'
                      : 'text-ivory-200/70 hover:bg-charcoal hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 p-3.5 bg-charcoal rounded-2xl border border-charcoal-muted text-[11px] text-ivory-200/70 space-y-1">
            <p className="font-semibold text-turmeric-light">100% No-Code Store Sync</p>
            <p className="text-[10px] text-ivory-200/60">
              All changes publish immediately to the live storefront.
            </p>
            <p className="pt-1 text-ivory-100/80 truncate">Curator: {user?.fullName}</p>
          </div>
        </aside>

        {/* Main Content Area — min-w-0 prevents wide tables from expanding page horizontally */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pb-12 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
