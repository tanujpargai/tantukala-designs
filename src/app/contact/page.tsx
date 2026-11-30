'use client';

import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { store } from '@/lib/store';
import { initialSiteSettings, initialFaqs } from '@/lib/data/initialData';
import { SiteSettings, FAQItem } from '@/types';

export default function ContactPage() {
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);
  const [faqs, setFaqs] = useState<FAQItem[]>(initialFaqs);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Craft Inquiry',
    message: '',
  });

  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSettings(store.getSettings());
      setFaqs(store.getFaqs());
    };
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    store.createContactInquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject,
      message: formData.message,
    });
    setIsSent(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: 'General Craft Inquiry', message: '' });
    }, 1500);
  };

  return (
    <div className="py-14 sm:py-24 bg-ivory-100 min-h-screen">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-semibold block mb-2">
            Atelier &amp; Client Services
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-charcoal">
            Connect with {settings.brandName}
          </h1>
          <p className="text-sm text-charcoal/70 mt-3 font-light leading-relaxed">
            Whether inquiring about a specific weave, arranging a private studio appointment, or exploring custom heirloom commissions, our curatorial team is at your service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Left Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-ivory-50 rounded-3xl border border-parchment p-8 shadow-craft space-y-6">
              <h3 className="font-serif text-2xl text-charcoal font-medium">Studio Information</h3>

              <div className="space-y-4 text-xs sm:text-sm text-charcoal/80">
                <div className="flex items-start space-x-3">
                  <Phone className="w-4 h-4 text-terracotta flex-shrink-0 mt-1" />
                  <div>
                    <strong className="block text-charcoal font-medium">Concierge Telephone</strong>
                    <a
                      href={`tel:${settings.supportPhone.replace(/\s+/g, '')}`}
                      className="hover:text-terracotta transition-colors"
                    >
                      {settings.supportPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-4 h-4 text-terracotta flex-shrink-0 mt-1" />
                  <div>
                    <strong className="block text-charcoal font-medium">Electronic Inquiries</strong>
                    <a
                      href={`mailto:${settings.supportEmail}`}
                      className="hover:text-terracotta transition-colors"
                    >
                      {settings.supportEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-terracotta flex-shrink-0 mt-1" />
                  <div>
                    <strong className="block text-charcoal font-medium">Studio Working Hours</strong>
                    <span>{settings.workingHours || 'Monday – Saturday: 10:00 AM – 7:00 PM IST'}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-terracotta flex-shrink-0 mt-1" />
                  <div>
                    <strong className="block text-charcoal font-medium">Artisan Centers</strong>
                    <div className="text-charcoal/70 mt-0.5 space-y-1">
                      {(settings.studioLocations && settings.studioLocations.length > 0
                        ? settings.studioLocations
                        : [
                            'Mithila Painting Atelier: Jitwarpur, Madhubani, Bihar',
                            'Weaving & Silk Center: Bhagalpur & Darbhanga, Bihar',
                            'Design Studio: Gandhinagar, Gujarat 392007',
                          ]
                      ).map((loc, idx) => (
                        <p key={idx}>• {loc}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form (7 cols) */}
          <div className="lg:col-span-7 bg-ivory-50 rounded-3xl border border-parchment p-8 sm:p-10 shadow-craft">
            {isSent ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-forest mx-auto" />
                <h3 className="font-serif text-2xl text-charcoal font-medium">Message Received</h3>
                <p className="text-xs text-charcoal/70 max-w-sm mx-auto">
                  Thank you for reaching out to {settings.brandName}. Your inquiry has been logged in our curatorial desk and we will respond within 24 hours.
                </p>
                <button
                  onClick={() => setIsSent(false)}
                  className="mt-4 px-6 py-2 rounded-full border border-parchment text-xs font-semibold hover:bg-parchment/50"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-serif text-2xl text-charcoal font-medium mb-2">
                  Send a Note to Our Curators
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-charcoal mb-1">Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                    >
                      <option>General Craft Inquiry</option>
                      <option>Product &amp; Loom Availability</option>
                      <option>Custom Commission</option>
                      <option>Press &amp; Exhibition</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1">Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your inquiry..."
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-terracotta text-white font-semibold text-xs uppercase tracking-[0.2em] hover:bg-terracotta-dark transition-all flex items-center justify-center space-x-2 shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-ivory-50 rounded-3xl border border-parchment p-8 sm:p-12">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-semibold block mb-1">
              Frequently Addressed Questions
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-charcoal font-medium">
              Artisanal Care &amp; Ordering
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq) => (
              <div key={faq.id} className="p-5 rounded-2xl bg-white border border-parchment space-y-2">
                <h4 className="font-serif text-sm font-semibold text-charcoal">{faq.question}</h4>
                <p className="text-xs text-charcoal/70 leading-relaxed font-light">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
