'use client';

import React, { useState, useEffect } from 'react';
import {
  Building2,
  Mail,
  Phone,
  Save,
  MessageSquare,
  Trash2,
  Users,
  Plus,
  Copy,
  Check,
} from 'lucide-react';
import { store } from '@/lib/store';
import { WholesaleEnquiry, ContactInquiry } from '@/types';

export default function AdminWholesalePage() {
  const [activeTab, setActiveTab] = useState<'inquiries' | 'wholesale' | 'subscribers'>('inquiries');
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [enquiries, setEnquiries] = useState<WholesaleEnquiry[]>([]);
  const [subscribers, setSubscribers] = useState<string[]>([]);
  const [newSubscriberEmail, setNewSubscriberEmail] = useState('');
  const [copiedNotice, setCopiedNotice] = useState(false);

  const [activeNotes, setActiveNotes] = useState<{ [id: string]: string }>({});
  const [inquiryNotes, setInquiryNotes] = useState<{ [id: string]: string }>({});

  const refresh = () => {
    const inqList = store.getContactInquiries();
    const whList = store.getWholesaleEnquiries();
    setInquiries(inqList);
    setEnquiries(whList);
    setSubscribers(store.getSubscribers());

    const whNotes: { [id: string]: string } = {};
    whList.forEach((e) => {
      whNotes[e.id] = e.internalNotes || '';
    });
    setActiveNotes(whNotes);

    const cNotes: { [id: string]: string } = {};
    inqList.forEach((i) => {
      cNotes[i.id] = i.internalNotes || '';
    });
    setInquiryNotes(cNotes);
  };

  useEffect(() => {
    refresh();
    window.addEventListener('tantukala-store-updated', refresh);
    return () => window.removeEventListener('tantukala-store-updated', refresh);
  }, []);

  const handleCopySubscribers = () => {
    navigator.clipboard.writeText(subscribers.join(', '));
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-terracotta font-semibold">
            Client Communications &amp; Patronage Circle
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal mt-1">
            Inquiries, Custom Requests &amp; Subscribers
          </h1>
        </div>

        <div className="flex overflow-x-auto scrollbar-none bg-ivory-50 p-1.5 rounded-2xl border border-parchment text-xs gap-1.5 whitespace-nowrap max-w-full">
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`flex-shrink-0 min-h-[40px] px-4 py-2 rounded-xl font-semibold flex items-center space-x-1.5 transition-all ${
              activeTab === 'inquiries'
                ? 'bg-brown text-ivory-50 shadow-xs'
                : 'text-charcoal/70 hover:text-charcoal'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Contact Inquiries ({inquiries.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('wholesale')}
            className={`flex-shrink-0 min-h-[40px] px-4 py-2 rounded-xl font-semibold flex items-center space-x-1.5 transition-all ${
              activeTab === 'wholesale'
                ? 'bg-brown text-ivory-50 shadow-xs'
                : 'text-charcoal/70 hover:text-charcoal'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Bespoke &amp; Trade ({enquiries.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('subscribers')}
            className={`flex-shrink-0 min-h-[40px] px-4 py-2 rounded-xl font-semibold flex items-center space-x-1.5 transition-all ${
              activeTab === 'subscribers'
                ? 'bg-brown text-ivory-50 shadow-xs'
                : 'text-charcoal/70 hover:text-charcoal'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Newsletter ({subscribers.length})</span>
          </button>
        </div>
      </div>

      {/* TAB 1: CONTACT FORM INQUIRIES (/contact submissions) */}
      {activeTab === 'inquiries' && (
        <div className="space-y-5">
          {inquiries.length === 0 ? (
            <div className="bg-ivory-50 rounded-2xl sm:rounded-3xl border border-parchment p-8 sm:p-12 text-center text-xs text-charcoal/60">
              No customer contact inquiries logged yet. Submissions from /connect appear here automatically.
            </div>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq.id}
                className="bg-ivory-50 rounded-2xl sm:rounded-3xl border border-parchment p-4 sm:p-8 shadow-craft space-y-4 text-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-parchment gap-3">
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase tracking-wider text-terracotta font-bold">
                      {inq.subject}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-charcoal">{inq.name}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-charcoal/70 mt-1">
                      <a href={`mailto:${inq.email}`} className="hover:underline flex items-center space-x-1 break-all">
                        <Mail className="w-3.5 h-3.5 text-terracotta flex-shrink-0" />
                        <span>{inq.email}</span>
                      </a>
                      {inq.phone && (
                        <a href={`tel:${inq.phone}`} className="hover:underline flex items-center space-x-1">
                          <Phone className="w-3.5 h-3.5 text-terracotta flex-shrink-0" />
                          <span>{inq.phone}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <select
                      value={inq.status}
                      onChange={(e) => {
                        store.updateContactInquiryStatus(
                          inq.id,
                          e.target.value as ContactInquiry['status'],
                          inquiryNotes[inq.id]
                        );
                        refresh();
                      }}
                      className={`min-h-[40px] px-3 py-1.5 rounded-xl border font-semibold ${
                        inq.status === 'new'
                          ? 'bg-terracotta text-white border-terracotta'
                          : inq.status === 'replied'
                          ? 'bg-forest/15 text-forest border-forest'
                          : 'bg-white border-parchment text-charcoal'
                      }`}
                    >
                      <option value="new">New Inquiry</option>
                      <option value="replied">Replied</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      onClick={() => {
                        if (confirm('Delete this inquiry?')) {
                          store.deleteContactInquiry(inq.id);
                          refresh();
                        }
                      }}
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50 bg-white"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="bg-white p-4 rounded-2xl border border-parchment text-charcoal/85 leading-relaxed font-light">
                  &ldquo;{inq.message}&rdquo;
                </p>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={inquiryNotes[inq.id] || ''}
                    onChange={(e) =>
                      setInquiryNotes({ ...inquiryNotes, [inq.id]: e.target.value })
                    }
                    placeholder="Add internal curator follow-up notes..."
                    className="flex-1 min-w-0 min-h-[42px] px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                  <button
                    onClick={() => {
                      store.updateContactInquiryStatus(inq.id, inq.status, inquiryNotes[inq.id]);
                      refresh();
                    }}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-brown text-ivory-50 font-semibold flex items-center justify-center space-x-1 flex-shrink-0"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Note</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: WHOLESALE & CUSTOM BULK REQUESTS */}
      {activeTab === 'wholesale' && (
        <div className="space-y-5 sm:space-y-6">
          {enquiries.map((enq) => (
            <div
              key={enq.id}
              className="bg-ivory-50 rounded-2xl sm:rounded-3xl border border-parchment p-4 sm:p-8 shadow-craft space-y-4 sm:space-y-5 text-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-parchment gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-terracotta font-bold">
                    {enq.businessType} &bull; {enq.city}, {enq.country}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-charcoal">
                    {enq.businessName}
                  </h3>
                </div>

                <div className="flex items-center space-x-2">
                  <select
                    value={enq.status}
                    onChange={(e) => {
                      store.updateWholesaleStatus(
                        enq.id,
                        e.target.value as WholesaleEnquiry['status']
                      );
                      refresh();
                    }}
                    className="min-h-[40px] text-xs px-3 py-1.5 rounded-xl border border-parchment bg-white font-semibold"
                  >
                    <option value="new">new inquiry</option>
                    <option value="contacted">contacted</option>
                    <option value="quoted">quoted</option>
                    <option value="in_progress">in progress</option>
                    <option value="closed">closed</option>
                  </select>
                  <button
                    onClick={() => {
                      if (confirm('Delete this enquiry?')) {
                        store.deleteWholesaleEnquiry(enq.id);
                        refresh();
                      }
                    }}
                    className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl border border-red-200 text-red-600 bg-white hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-parchment/30 p-4 rounded-2xl border border-parchment">
                <div>
                  <span className="text-charcoal/50 text-[10px] uppercase font-bold block mb-1">
                    Contact
                  </span>
                  <p className="font-medium text-charcoal">{enq.contactPerson}</p>
                  <p className="text-charcoal/70 break-all">{enq.email}</p>
                  <p className="text-charcoal/70">{enq.phone}</p>
                </div>
                <div>
                  <span className="text-charcoal/50 text-[10px] uppercase font-bold block mb-1">
                    Est. Quantity
                  </span>
                  <p className="font-medium text-charcoal">{enq.estimatedQuantity}</p>
                </div>
                <div>
                  <span className="text-charcoal/50 text-[10px] uppercase font-bold block mb-1">
                    Interests
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {enq.productInterests.map((item, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-full bg-white border border-parchment text-[10px]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <p className="bg-white p-3.5 rounded-xl border border-parchment font-light">
                &ldquo;{enq.message}&rdquo;
              </p>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={activeNotes[enq.id] || ''}
                  onChange={(e) => setActiveNotes({ ...activeNotes, [enq.id]: e.target.value })}
                  placeholder="Internal follow-up log..."
                  className="flex-1 min-w-0 min-h-[42px] px-3 py-2 rounded-xl bg-white border border-parchment"
                />
                <button
                  onClick={() => {
                    store.updateWholesaleStatus(enq.id, enq.status, activeNotes[enq.id]);
                    refresh();
                  }}
                  className="min-h-[42px] px-4 py-2 bg-brown text-ivory-50 rounded-xl font-semibold flex items-center justify-center space-x-1 flex-shrink-0"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: NEWSLETTER SUBSCRIBERS */}
      {activeTab === 'subscribers' && (
        <div className="bg-ivory-50 rounded-2xl sm:rounded-3xl border border-parchment p-4 sm:p-8 shadow-craft space-y-5 sm:space-y-6 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-parchment pb-4">
            <div>
              <h2 className="font-serif text-xl font-medium text-charcoal">
                Letters from the Loom Subscriber List ({subscribers.length})
              </h2>
              <p className="text-charcoal/60">
                Visitors who subscribe via the footer newsletter form appear here.
              </p>
            </div>
            <button
              onClick={handleCopySubscribers}
              className="w-full sm:w-auto min-h-[42px] px-4 py-2 rounded-xl bg-brown text-ivory-50 font-semibold flex items-center justify-center space-x-1.5 flex-shrink-0"
            >
              {copiedNotice ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedNotice ? 'Copied All Emails!' : 'Copy All Emails'}</span>
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newSubscriberEmail.trim()) return;
              store.subscribeNewsletter(newSubscriberEmail);
              setNewSubscriberEmail('');
              refresh();
            }}
            className="flex flex-col sm:flex-row gap-2 max-w-md"
          >
            <input
              type="email"
              required
              value={newSubscriberEmail}
              onChange={(e) => setNewSubscriberEmail(e.target.value)}
              placeholder="Add subscriber email manually..."
              className="flex-1 min-w-0 min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-parchment"
            />
            <button
              type="submit"
              className="min-h-[42px] px-4 py-2 rounded-xl bg-terracotta text-white font-semibold flex items-center justify-center space-x-1 flex-shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {subscribers.map((email) => (
              <div
                key={email}
                className="p-3 rounded-2xl bg-white border border-parchment flex items-center justify-between gap-2"
              >
                <span className="font-medium text-charcoal truncate">{email}</span>
                <button
                  onClick={() => {
                    store.removeSubscriber(email);
                    refresh();
                  }}
                  className="min-w-[36px] min-h-[36px] flex items-center justify-center text-red-500 hover:text-red-700 rounded-lg flex-shrink-0"
                  title="Remove subscriber"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
