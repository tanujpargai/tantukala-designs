'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { store } from '@/lib/store';

export default function BespokePage() {
  const [formData, setFormData] = useState({
    contactPerson: '',
    businessName: '',
    email: '',
    phone: '',
    commissionType: 'Interior Wall Panel / Mural',
    city: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      store.createWholesaleEnquiry({
        businessName: formData.businessName || 'Private Client',
        contactPerson: formData.contactPerson,
        email: formData.email,
        phone: formData.phone,
        businessType: formData.commissionType,
        country: 'India',
        city: formData.city || 'Not specified',
        estimatedQuantity: 'Bespoke Commission',
        productInterests: [formData.commissionType],
        message: formData.message,
      });
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        contactPerson: '',
        businessName: '',
        email: '',
        phone: '',
        commissionType: 'Interior Wall Panel / Mural',
        city: '',
        message: '',
      });
    }, 450);
  };

  return (
    <div className="py-10 sm:py-20 lg:py-24 bg-ivory-100 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
        {/* Editorial Header */}
        <div className="max-w-2xl mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block">
            Bespoke Commissions
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal leading-tight">
            Works conceived in dialogue with the atelier.
          </h1>
          <p className="text-sm sm:text-base text-charcoal/75 font-light leading-relaxed">
            For collectors, interior architects, and bridal trousseaux. We undertake a limited number of custom hand-painted silk drapes, wall panels, and living objects each season.
          </p>
        </div>

        {/* Quiet Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left: Imagery & Capabilities (6 Cols) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="relative aspect-[4/3] overflow-hidden bg-parchment/30">
              <Image
                src="/media/p/mural-1.jpg"
                alt="Bespoke Kalpavriksha mural work in Mithila atelier"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="divide-y divide-parchment/80 border-y border-parchment/80">
              <div className="py-5 space-y-1.5">
                <h2 className="font-serif text-lg text-charcoal">Architectural &amp; Interior Panels</h2>
                <p className="text-xs sm:text-sm text-charcoal/70 font-light leading-relaxed">
                  Custom-proportioned Tussar silk tapestries, Kalpavriksha murals, and framed Kachni studies for residential and hospitality spaces.
                </p>
              </div>
              <div className="py-5 space-y-1.5">
                <h2 className="font-serif text-lg text-charcoal">Bridal &amp; Ceremonial Trousseaux</h2>
                <p className="text-xs sm:text-sm text-charcoal/70 font-light leading-relaxed">
                  One-of-a-kind hand-painted sarees and stoles incorporating personal motifs, regional blessings, and custom earth-pigment palettes.
                </p>
              </div>
              <div className="py-5 space-y-1.5">
                <h2 className="font-serif text-lg text-charcoal">Gallery &amp; Private Curation</h2>
                <p className="text-xs sm:text-sm text-charcoal/70 font-light leading-relaxed">
                  Small-batch editions accompanied by signed provenance dossiers. Prefer a general studio conversation first?{' '}
                  <Link href="/connect" className="text-terracotta hover:underline">
                    Connect to Us &rarr;
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Right: Quiet Commission Brief Form (6 Cols) */}
          <div className="lg:col-span-6 bg-ivory-50 border border-parchment/80 p-5 sm:p-10 lg:p-12">
            {isSuccess ? (
              <div className="py-12 text-center space-y-5">
                <CheckCircle2 className="w-10 h-10 text-forest mx-auto" />
                <h2 className="font-serif text-2xl text-charcoal font-normal">
                  Commission Brief Received
                </h2>
                <p className="text-xs sm:text-sm text-charcoal/70 font-light max-w-sm mx-auto leading-relaxed">
                  Our studio director will review your brief and respond within 48 hours to arrange a private design consultation.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="min-h-[44px] px-6 py-2.5 border border-parchment-dark text-[11px] uppercase tracking-[0.2em] text-charcoal hover:border-charcoal transition-colors"
                  >
                    Submit Another Brief
                  </button>
                  <Link
                    href="/shop"
                    className="min-h-[44px] inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.2em] text-terracotta hover:text-brown px-4"
                  >
                    <span>Explore Collection</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-terracotta block mb-1">
                    Initiate a Conversation
                  </span>
                  <h2 className="font-serif text-2xl text-charcoal font-normal">
                    Commission Brief
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/60 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="w-full min-h-[44px] bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/60 mb-2">
                      Studio / Practice (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full min-h-[44px] bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/60 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full min-h-[44px] bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/60 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full min-h-[44px] bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/60 mb-2">
                      Commission Type
                    </label>
                    <select
                      value={formData.commissionType}
                      onChange={(e) => setFormData({ ...formData, commissionType: e.target.value })}
                      className="w-full min-h-[44px] bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
                    >
                      <option value="Interior Wall Panel / Mural">Interior Wall Panel / Mural</option>
                      <option value="Bridal / Ceremonial Saree">Bridal / Ceremonial Saree</option>
                      <option value="Custom Stole Edition">Custom Stole Edition</option>
                      <option value="Hospitality / Trade Curation">Hospitality / Trade Curation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/60 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full min-h-[44px] bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/60 mb-2">
                    Dimensions, Palette &amp; Timeline *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share approximate dimensions, preferred textiles, motifs, or occasion timeline..."
                    className="w-full bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal placeholder-charcoal/35 focus:outline-none focus:border-charcoal resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] py-4 bg-brown hover:bg-terracotta text-ivory-50 text-[11px] uppercase tracking-[0.22em] font-medium transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending Brief...' : 'Request Consultation'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
