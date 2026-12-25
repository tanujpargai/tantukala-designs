'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, Feather, Flame, Scissors, PackageCheck } from 'lucide-react';
import { store } from '@/lib/store';
import { initialCraftProcessSteps } from '@/lib/data/initialData';
import { CraftProcessStep } from '@/types';

const STEP_ICONS = [Feather, Flame, Scissors, PackageCheck];

export const CraftProcess: React.FC = () => {
  const [steps, setSteps] = useState<CraftProcessStep[]>(initialCraftProcessSteps);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const sync = () => setSteps(store.getCraftSteps());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  const safeIdx = Math.min(activeStep, Math.max(0, steps.length - 1));
  const current = steps[safeIdx] || initialCraftProcessSteps[0];

  return (
    <section className="py-14 sm:py-24 lg:py-32 bg-parchment-light/40 border-y border-parchment">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-semibold block mb-2">
            The Journey of Making
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal">
            The Craftsmanship Process
          </h2>
          <p className="text-sm text-charcoal/75 mt-3 font-light leading-relaxed">
            Freehand Nib Tracing &rarr; Kachni Hatching &rarr; Collaborative Saree Painting &rarr; Final Archival Seal.
          </p>
        </div>

        {/* Step Tabs / Indicators — horizontal snap strip on narrow mobile, grid on sm+ */}
        <div className="flex sm:grid sm:grid-cols-2 md:grid-cols-4 overflow-x-auto scrollbar-none snap-x snap-mandatory gap-3 sm:gap-4 mb-8 sm:mb-12 -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0">
          {steps.map((s, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            const isActive = safeIdx === idx;
            return (
              <button
                key={s.id || s.number}
                onClick={() => setActiveStep(idx)}
                className={`min-w-[185px] sm:min-w-0 flex-shrink-0 snap-start p-4 sm:p-5 rounded-2xl text-left transition-all border min-h-[76px] ${
                  isActive
                    ? 'bg-ivory-50 border-terracotta shadow-craft'
                    : 'bg-transparent border-parchment hover:bg-ivory-50/60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono text-xs font-bold ${
                      isActive ? 'text-terracotta' : 'text-charcoal/45'
                    }`}
                  >
                    {s.number}
                  </span>
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-terracotta' : 'text-charcoal/45'
                    }`}
                  />
                </div>
                <h4
                  className={`font-serif text-sm font-medium ${
                    isActive ? 'text-charcoal' : 'text-charcoal/75'
                  }`}
                >
                  {s.title}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Active Step Showcase */}
        <div className="bg-ivory-50 rounded-2xl sm:rounded-3xl overflow-hidden border border-parchment shadow-craft p-5 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div>
                <span className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-terracotta font-bold">
                  Phase {current.number} of 0{steps.length} • {current.subtitle}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-charcoal font-medium mt-1">
                  {current.title}
                </h3>
              </div>

              <p className="text-sm text-charcoal/80 leading-relaxed font-light">
                {current.desc}
              </p>

              {/* Details List */}
              <div className="space-y-2.5 pt-2">
                {current.details.map((item, i) => (
                  <div key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm text-charcoal/90">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 sm:pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                  className="min-h-[44px] px-6 py-2.5 rounded-full bg-brown text-ivory-50 hover:bg-terracotta transition-colors text-xs uppercase tracking-widest font-semibold flex items-center space-x-1.5"
                >
                  <span>Next Phase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs text-charcoal/60">
                  Step {safeIdx + 1} of {steps.length}
                </span>
              </div>
            </div>

            {/* Right: Live Video Loop of that Exact Craft Step */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-2xl overflow-hidden bg-brown shadow-md border border-parchment-dark">
                <video
                  key={current.video}
                  src={current.video}
                  poster={current.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
