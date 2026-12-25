'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { store } from '@/lib/store';
import { initialSiteSettings, initialFaqs } from '@/lib/data/initialData';
import { SiteSettings, FAQItem } from '@/types';

export default function ConnectPage() {
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);
  const [faqs, setFaqs] = useState<FAQItem[]>(initialFaqs);
  const [enquiryData, setEnquiryData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Private Viewing / Atelier Appointment',
    message: '',
  });
  const [enquirySent, setEnquirySent] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSettings(store.getSettings());
      setFaqs(store.getFaqs());
    };
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    store.createContactInquiry({
      name: enquiryData.name,
      email: enquiryData.email,
      phone: enquiryData.phone,
      subject: enquiryData.subject,
      message: enquiryData.message,
    });
    setEnquirySent(true);
    setEnquiryData({
      name: '',
      email: '',
      phone: '',
      subject: 'Private Viewing / Atelier Appointment',
      message: '',
    });
  };

  return (
    <div className="py-10 sm:py-20 lg:py-24 bg-ivory-100 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
        {/* Editorial Header */}
        <div className="max-w-2xl mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block">
            Connect to Us
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal leading-tight">
            Reach the {settings.brandName} Studio.
          </h1>
          <p className="text-sm sm:text-base text-charcoal/75 font-light leading-relaxed">
            Arrange a private viewing, inquire about a piece in our collection, or speak with our curatorial desk regarding artisanal care, shipping, and press.
          </p>
        </div>

        {/* Main Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-16 sm:mb-24">
          {/* Left Column: Studio Coordinates & Bespoke Cross-Link (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-ivory-50 border border-parchment/80 p-6 sm:p-8 space-y-5">
              <span className="text-[10px] uppercase tracking-[0.24em] text-terracotta font-medium block">
                Studio Coordinates
              </span>

              <div className="space-y-4 text-xs sm:text-sm text-charcoal/80 font-light">
                <div className="flex items-start space-x-3.5">
                  <Phone className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <strong className="block text-charcoal font-medium text-xs">
                      Direct Studio Contacts
                    </strong>
                    <a
                      href={`tel:${settings.supportPhone.replace(/\s+/g, '')}`}
                      className="hover:text-terracotta transition-colors block py-0.5"
                    >
                      Vikash Kumar: {settings.supportPhone}
                    </a>
                    <a
                      href="tel:+918285631919"
                      className="hover:text-terracotta transition-colors block py-0.5"
                    >
                      Akshiti Sharma: +91 82856 31919
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Mail className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 space-y-1">
                    <strong className="block text-charcoal font-medium text-xs">
                      Electronic Mail &amp; Instagram
                    </strong>
                    <a
                      href={`mailto:${settings.supportEmail}`}
                      className="hover:text-terracotta transition-colors break-all block py-0.5"
                    >
                      {settings.supportEmail}
                    </a>
                    <a
                      href="https://www.instagram.com/tantukala_/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-terracotta hover:text-brown transition-colors block py-0.5 font-medium"
                    >
                      Instagram: @tantukala_
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Clock className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-charcoal font-medium text-xs">
                      Atelier Hours
                    </strong>
                    <span>
                      {settings.workingHours || 'Monday – Saturday: 10:00 AM – 7:00 PM IST'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-charcoal font-medium text-xs">
                      Studio &amp; Artisan Centers
                    </strong>
                    <div className="text-charcoal/70 mt-1 space-y-1 text-xs">
                      {(settings.studioLocations && settings.studioLocations.length > 0
                        ? settings.studioLocations
                        : [
                            'Headquarters & Design Studio: Darbhanga, Bihar',
                            'Artisan Clusters: Madhubani & Darbhanga, Bihar (150 Women Artisans)',
                          ]
                      ).map((loc, idx) => (
                        <p key={idx}>&bull; {loc}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Cross-Link to Bespoke */}
            <div className="bg-brown-deep text-ivory-100 p-6 sm:p-8 space-y-3 border border-brown">
              <span className="text-[10px] uppercase tracking-[0.24em] text-turmeric-light font-medium block">
                Custom Commissions
              </span>
              <h2 className="font-serif text-xl sm:text-2xl text-ivory-50 font-normal">
                Looking for a Bespoke Creation?
              </h2>
              <p className="text-xs sm:text-sm text-ivory-100/75 font-light leading-relaxed">
                For custom-proportioned Tussar silk wall panels, bridal trousseaux, or hospitality editions, submit a dedicated commission brief directly to our artisans.
              </p>
              <div className="pt-1">
                <Link
                  href="/bespoke"
                  className="min-h-[44px] inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.22em] text-turmeric-light hover:text-ivory-50 font-medium border-b border-turmeric-light/50 hover:border-ivory-50 pb-1 transition-colors group"
                >
                  <span>Explore Bespoke</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Client Concierge Enquiry Form (7 Cols) */}
          <div className="lg:col-span-7 bg-ivory-50 border border-parchment/80 p-5 sm:p-10 lg:p-12">
            {enquirySent ? (
              <div className="py-12 text-center space-y-5">
                <CheckCircle2 className="w-10 h-10 text-forest mx-auto" />
                <h2 className="font-serif text-2xl text-charcoal font-normal">
                  Message Received
                </h2>
                <p className="text-xs sm:text-sm text-charcoal/70 font-light max-w-sm mx-auto leading-relaxed">
                  Thank you for writing to {settings.brandName}. Your note has been logged with our curatorial desk and we will respond within 24 hours.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setEnquirySent(false)}
                    className="min-h-[44px] px-6 py-2.5 border border-parchment-dark text-[11px] uppercase tracking-[0.2em] text-charcoal hover:border-charcoal transition-colors"
                  >
                    Send Another Note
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
              <form onSubmit={handleEnquirySubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-terracotta block mb-1">
                    Client Concierge
                  </span>
                  <h2 className="font-serif text-2xl text-charcoal font-normal">
                    Send a Note or Request a Private Viewing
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
                      value={enquiryData.name}
                      onChange={(e) => setEnquiryData({ ...enquiryData, name: e.target.value })}
                      className="w-full min-h-[44px] bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/60 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={enquiryData.email}
                      onChange={(e) => setEnquiryData({ ...enquiryData, email: e.target.value })}
                      className="w-full min-h-[44px] bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/60 mb-2">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={enquiryData.phone}
                      onChange={(e) => setEnquiryData({ ...enquiryData, phone: e.target.value })}
                      className="w-full min-h-[44px] bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/60 mb-2">
                      Subject
                    </label>
                    <select
                      value={enquiryData.subject}
                      onChange={(e) => setEnquiryData({ ...enquiryData, subject: e.target.value })}
                      className="w-full min-h-[44px] bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal focus:outline-none focus:border-charcoal"
                    >
                      <option>Private Viewing / Atelier Appointment</option>
                      <option>Product &amp; Loom Availability</option>
                      <option>General Craft Inquiry</option>
                      <option>Shipping, Care &amp; Orders</option>
                      <option>Press &amp; Exhibition</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/60 mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={enquiryData.message}
                    onChange={(e) => setEnquiryData({ ...enquiryData, message: e.target.value })}
                    placeholder="Tell us about the piece you are looking for, preferred viewing dates, or any question for our curators..."
                    className="w-full bg-transparent border-b border-parchment-dark py-2 text-sm text-charcoal placeholder-charcoal/35 focus:outline-none focus:border-charcoal resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] py-4 bg-brown hover:bg-terracotta text-ivory-50 text-[11px] uppercase tracking-[0.22em] font-medium transition-colors"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <section id="faq" className="bg-ivory-50 border border-parchment/80 p-6 sm:p-12">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
            <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block mb-1.5">
              Frequently Addressed Questions
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-charcoal font-normal">
              Artisanal Care, Shipping &amp; Studio Policies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-4xl mx-auto">
            {faqs.map((faq) => (
              <div key={faq.id} className="p-5 bg-ivory-100/70 border border-parchment space-y-2">
                <h3 className="font-serif text-sm sm:text-base font-medium text-charcoal">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed font-light">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
