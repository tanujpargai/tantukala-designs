'use client';

import React, { useState, useEffect } from 'react';
import {
  Save,
  Check,
  Settings,
  Download,
  Upload,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { store } from '@/lib/store';
import { SiteSettings } from '@/types';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings>(store.getSettings());
  const [isSaved, setIsSaved] = useState(false);
  const [backupMessage, setBackupMessage] = useState<string | null>(null);

  useEffect(() => {
    setSettings(store.getSettings());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    store.updateSettings(settings);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleExportBackup = () => {
    const json = store.exportAllData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tantukala-full-site-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMessage('Full site JSON backup downloaded!');
    setTimeout(() => setBackupMessage(null), 3000);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = store.importAllData(reader.result);
        setBackupMessage(res.message);
        setSettings(store.getSettings());
        setTimeout(() => setBackupMessage(null), 3500);
      }
    };
    reader.readAsText(file);
  };

  const handleFactoryReset = () => {
    if (
      confirm(
        'Reset all products, categories, collections, homepage content, and settings back to original Tantukala studio defaults?'
      )
    ) {
      store.resetAllToDefaults();
      setSettings(store.getSettings());
      setBackupMessage('Store reset to original studio defaults!');
      setTimeout(() => setBackupMessage(null), 3000);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <span className="text-xs uppercase tracking-widest text-terracotta font-semibold">
          Global Identity, Shipping &amp; Data Snapshots
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal mt-1">
          Store Settings &amp; Full Backup
        </h1>
        <p className="text-xs text-charcoal/60 mt-1">
          Control global brand identity, top announcement bar, footer bio, shipping thresholds, and export/import full site backups.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-ivory-50 rounded-2xl sm:rounded-3xl border border-parchment p-4 sm:p-10 shadow-craft space-y-7 sm:space-y-8 text-xs"
      >
        {/* 1. Top Announcement Bar */}
        <div className="space-y-3 pb-6 border-b border-parchment">
          <h3 className="font-serif text-base font-semibold text-charcoal flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-terracotta flex-shrink-0" />
            <span>Top Storefront Announcement Bar</span>
          </h3>

          <label className="flex items-start space-x-2.5 py-1 cursor-pointer font-medium text-charcoal">
            <input
              type="checkbox"
              checked={settings.announcementActive}
              onChange={(e) =>
                setSettings({ ...settings, announcementActive: e.target.checked })
              }
              className="w-4 h-4 mt-0.5 rounded text-terracotta focus:ring-terracotta flex-shrink-0"
            />
            <span>Show Top Announcement Bar Across All Pages</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-charcoal mb-1">
                Announcement Text
              </label>
              <input
                type="text"
                value={settings.announcementText}
                onChange={(e) =>
                  setSettings({ ...settings, announcementText: e.target.value })
                }
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment"
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal mb-1">
                Target Link (Optional)
              </label>
              <input
                type="text"
                value={settings.announcementLink}
                onChange={(e) =>
                  setSettings({ ...settings, announcementLink: e.target.value })
                }
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment font-mono"
              />
            </div>
          </div>
        </div>

        {/* 2. Brand Identity, Footer Bio & Contact Concierge */}
        <div className="space-y-4 pb-6 border-b border-parchment">
          <h3 className="font-serif text-base font-semibold text-charcoal">
            Brand Identity, Footer Bio &amp; Contact Coordinates
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-charcoal mb-1">Brand Name</label>
              <input
                type="text"
                value={settings.brandName}
                onChange={(e) => setSettings({ ...settings, brandName: e.target.value })}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment"
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal mb-1">Primary Tagline</label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-charcoal mb-1">Support Telephone</label>
              <input
                type="text"
                value={settings.supportPhone}
                onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment"
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal mb-1">Support Email</label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment"
              />
            </div>
            <div>
              <label className="block font-semibold text-charcoal mb-1">Working Hours</label>
              <input
                type="text"
                value={settings.workingHours || ''}
                onChange={(e) => setSettings({ ...settings, workingHours: e.target.value })}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-charcoal mb-1">Footer Brand Bio</label>
            <textarea
              rows={2}
              value={settings.footerBio || ''}
              onChange={(e) => setSettings({ ...settings, footerBio: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-parchment"
            />
          </div>
        </div>

        {/* 3. Shipping Calculation Rules */}
        <div className="space-y-4">
          <h3 className="font-serif text-base font-semibold text-charcoal flex items-center space-x-2">
            <Settings className="w-4 h-4 text-terracotta flex-shrink-0" />
            <span>Shipping &amp; Commercial Calculation Rules</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-charcoal mb-1">
                Free Shipping Threshold (₹)
              </label>
              <input
                type="number"
                value={settings.freeShippingThreshold}
                onChange={(e) =>
                  setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) })
                }
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment"
              />
            </div>

            <div>
              <label className="block font-semibold text-charcoal mb-1">
                Standard Courier Rate (₹)
              </label>
              <input
                type="number"
                value={settings.standardShippingRate}
                onChange={(e) =>
                  setSettings({ ...settings, standardShippingRate: Number(e.target.value) })
                }
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment"
              />
            </div>

            <div>
              <label className="block font-semibold text-charcoal mb-1">
                Priority Air Express Rate (₹)
              </label>
              <input
                type="number"
                value={settings.expressShippingRate}
                onChange={(e) =>
                  setSettings({ ...settings, expressShippingRate: Number(e.target.value) })
                }
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment"
              />
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
          <button
            type="submit"
            className="w-full sm:w-auto min-h-[46px] px-6 py-3 rounded-xl bg-terracotta text-white font-semibold uppercase tracking-wider text-xs hover:bg-terracotta-dark transition-colors flex items-center justify-center space-x-2 shadow-sm"
          >
            <Save className="w-4 h-4" />
            <span>Save All Global Settings</span>
          </button>
          {isSaved && (
            <span className="text-forest font-semibold flex items-center space-x-1">
              <Check className="w-4 h-4" />
              <span>Published live across the site!</span>
            </span>
          )}
        </div>
      </form>

      {/* Full Site JSON Backup, Restore & Reset */}
      <div className="bg-ivory-50 rounded-2xl sm:rounded-3xl border border-parchment p-4 sm:p-8 shadow-craft space-y-4 text-xs">
        <div>
          <h3 className="font-serif text-lg font-medium text-charcoal">
            Full Site Data Snapshot &amp; Backup Manager
          </h3>
          <p className="text-charcoal/65 mt-0.5">
            Export all your products, categories, collections, homepage reels, artisans, journal posts, coupons, and orders as a single JSON file, or restore from a backup at any time.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleExportBackup}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-brown text-ivory-50 font-semibold flex items-center justify-center space-x-2 hover:bg-terracotta transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export Full Site JSON Backup</span>
          </button>

          <label className="min-h-[44px] px-5 py-2.5 rounded-xl border border-parchment bg-white text-charcoal font-semibold flex items-center justify-center space-x-2 cursor-pointer hover:bg-parchment/50 transition-colors">
            <Upload className="w-4 h-4 text-terracotta" />
            <span>Import JSON Snapshot</span>
            <input
              type="file"
              accept="application/json"
              onChange={handleImportBackup}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={handleFactoryReset}
            className="min-h-[44px] px-5 py-2.5 rounded-xl border border-red-200 bg-white text-red-600 font-semibold flex items-center justify-center space-x-2 hover:bg-red-50 transition-colors sm:ml-auto"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset to Studio Defaults</span>
          </button>
        </div>

        {backupMessage && (
          <div className="p-3 rounded-xl bg-forest/15 text-forest font-semibold flex items-center space-x-2">
            <Check className="w-4 h-4 flex-shrink-0" />
            <span>{backupMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}
