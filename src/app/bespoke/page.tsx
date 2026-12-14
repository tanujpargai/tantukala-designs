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
    }, 500);
  };

  return (
    <div className="py-16 sm:py-24 bg-ivory-100 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Editorial Header */}
        <div className="max-w-2xl mb-16 space-y-4">
          <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium block">
            Bespoke Commissions &amp; Interiors
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal leading-tight">
            Works conceived in dialogue with our Mithila atelier.
          </h1>
          <p className="text-sm sm:text-base text-charcoal/75 font-light leading-relaxed">
            We partner with private collectors, interior architects, and bridal patrons to create custom-scale Tussar panels, ceremonial drapes, and site-specific Mithila art.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left: Capabilities & Visual (6 Cols) */}
          <div className="lg:col-span-6 space-y-10">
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
              <div className="py-5 space-y-1">
                <h2 className="font-serif text-lg text-charcoal">Architectural &amp; Interior Panels</h2>
                <p className="text-xs text-charcoal/70 font-light leading-relaxed">
                  Custom-proportioned Tussar silk tapestries, Kalpavriksha wall murals, and framed Kachni studies tailored to residential and hospitality interiors.
                </p>
              </div>
              <div className="py-5 space-y-1">
                <h2 className="font-serif text-lg text-charcoal">Bridal &amp; Ceremonial Trousseaux</h2>
                <p className="text-xs text-charcoal/70 font-light leading-relaxed">
                  One-of-a-kind hand-painted sarees and stoles incorporating personal motifs, regional blessings, and custom earth-pigment palettes.
                </p>
              </div>
              <div className="py-5 space-y-1">
                <h2 className="font-serif text-lg text-charcoal">Trade &amp; Gallery Curation</h2>
                <p className="text-xs text-charcoal/70 font-light leading-relaxed">
                  Small-batch editions for design galleries and boutiques, accompanied by signed provenance dossiers.{' '}
                  <Link href="/wholesale" className="text-terracotta hover:underline">
                    View trade specifications &rarr;
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Right: Quiet Commission Form (6 Cols) */}
          <div className="lg:col-span-6 bg-ivory-50 border border-parchment/80 p-8 sm:p-12">
            {isSuccess ? (
              <div className="py-12 text-center space-y-5">
                <CheckCircle2 className="w-8 h-8 text-forest mx-auto" />
                <h3 className="font-serif text-2xl text-charcoal">Commission Enquiry Received</h3>
                <p className="text-xs text-charcoal/70 font-light max-w-sm mx-auto leading-relaxed">
                  Our studio director will review your brief and respond within 48 hours to arrange a private consultation.
                </p>
                <div className="pt-2">
                  <Link
                    href="/shop"
                    className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.2em] text-terracotta hover:text-brown"
                  >
                    <span>Return to Collection</span>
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
                      className="w-full bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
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
                      className="w-full bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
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
                      className="w-full bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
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
                      className="w-full bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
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
                      className="w-full bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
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
                      className="w-full bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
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
                    placeholder="Share approximate dimensions, preferred textiles, or occasion timeline..."
                    className="w-full bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal placeholder-charcoal/35 focus:outline-none focus:border-charcoal resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-brown hover:bg-terracotta text-ivory-50 text-[11px] uppercase tracking-[0.22em] font-medium transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Request Consultation'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
