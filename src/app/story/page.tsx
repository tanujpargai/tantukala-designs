'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BrandCampaign } from '@/components/home/BrandCampaign';
import { store } from '@/lib/store';
import { initialStoryContent } from '@/lib/data/initialData';
import { StoryPageContent } from '@/types';

export default function StoryPage() {
  const [story, setStory] = useState<StoryPageContent>(initialStoryContent);

  useEffect(() => {
    const sync = () => setStory(store.getStoryContent());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  return (
    <div className="py-10 sm:py-24 bg-ivory-100 min-h-screen">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-semibold block mb-2">
            {story.eyebrow}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-charcoal">
            {story.title}
          </h1>
          <p className="text-sm text-charcoal/70 mt-3 font-light leading-relaxed">
            {story.subtitle}
          </p>
        </div>

        {/* Narrative Section 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center mb-14 sm:mb-24">
          <div className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="relative aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden bg-brown shadow-craft border border-parchment-dark">
              <video
                key={story.videoUrl}
                src={story.videoUrl}
                poster={story.videoPoster}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden bg-parchment shadow-craft border border-parchment mt-5 sm:mt-8">
              <Image
                src={story.secondaryImage}
                alt={story.title}
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] text-turmeric font-semibold block">
              {story.ethosEyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl text-charcoal font-medium">
              {story.ethosTitle}
            </h2>
            <div className="space-y-4 text-sm text-charcoal/80 leading-relaxed font-light">
              {story.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        {/* The 3 Core Commitments */}
        <div className="bg-charcoal text-ivory-100 rounded-2xl sm:rounded-3xl p-6 sm:p-14 mb-14 sm:mb-24">
          <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-turmeric font-semibold block mb-2">
              {story.covenantEyebrow}
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl font-medium text-ivory-50">
              {story.covenantTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 text-xs sm:text-sm text-ivory-200/80 leading-relaxed">
            {story.principles.map((pr, idx) => (
              <div key={idx} className="p-5 sm:p-6 rounded-2xl bg-charcoal-dark border border-charcoal-muted">
                <span
                  className={`font-serif text-2xl font-bold block mb-2 ${
                    idx === 0 ? 'text-turmeric' : idx === 1 ? 'text-terracotta' : 'text-turmeric-light'
                  }`}
                >
                  {pr.number}
                </span>
                <h4 className="font-serif text-base text-ivory-50 font-semibold mb-2">
                  {pr.title}
                </h4>
                <p>{pr.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Campaign Manifesto Banner */}
        <div className="mb-14 sm:mb-24 rounded-2xl sm:rounded-3xl overflow-hidden shadow-craft">
          <BrandCampaign />
        </div>

        {/* Closing Action */}
        <div className="text-center max-w-xl mx-auto space-y-4">
          <h3 className="font-serif text-2xl text-charcoal font-medium">
            Carry the Story Forward
          </h3>
          <p className="text-xs sm:text-sm text-charcoal/70 font-light">
            Every piece you select sustains living Indian weaving and hand-painting lineages crafted slowly by hand.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
            <Link
              href="/shop"
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-full bg-terracotta text-white font-semibold text-xs uppercase tracking-widest hover:bg-terracotta-dark transition-all shadow-md"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/bespoke"
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-full border border-charcoal/30 text-charcoal hover:bg-charcoal hover:text-white font-semibold text-xs uppercase tracking-widest transition-all"
            >
              <span>Bespoke Commissions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
