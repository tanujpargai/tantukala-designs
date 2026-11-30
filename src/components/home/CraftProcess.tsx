'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Feather, Flame, Scissors, PackageCheck } from 'lucide-react';

export const CraftProcess: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: '01',
      title: 'Freehand Nib Tracing on Sheer Silk',
      subtitle: 'Unbleached Tussar & Kora Linen',
      desc: 'We begin with ethically harvested Bhagalpur Tussar silk and hand-spun Kora linen. Without industrial stencils, our master artists draw sacred fish (Matsya), cranes, and lotus outlines directly onto the cloth using fine nib pens.',
      icon: Feather,
      details: ['Wild Forest Tussar & Kora Silk Preparation', 'Freehand Metal Nib & Bamboo Quill Outlining', 'Zero Synthetic Stencils or Digital Prints'],
      image: '/media/p/tracing-1.jpg',
      video: '/media/v/tracing.mp4',
    },
    {
      number: '02',
      title: 'Kachni Linework & Earth Pigments',
      subtitle: 'Micro-Fine Cross-Hatching',
      desc: 'Once the primary contours set, artisans fill every fish scale, bird wing, and jharokha dome with thousands of parallel Kachni strokes and luminous Bharni washes of clay terracotta, moss green, and golden ochre.',
      icon: Flame,
      details: ['Rhythmic Parallel Kachni Hatching', 'Clay, Moss, Ochre & Lampblack Mineral Palette', 'Sun-Cured Botanical & Earth Binders'],
      image: '/media/p/fish-linework-1.jpg',
      video: '/media/v/fish-linework.mp4',
    },
    {
      number: '03',
      title: 'Collaborative Saree & Mandala Painting',
      subtitle: 'Courtyard Guild Mastery',
      desc: 'For ceremonial 6.5-meter Gaja-Kamal sarees and large lotus mandalas, two to four women artisans sit around the stretched textile in unison — harmonizing their brush tension across weeks of patient work.',
      icon: Scissors,
      details: ['Multi-Artisan Courtyard Collaboration', 'Checkered Madhubani Pallu & Border Detailing', 'Hand-Twisted Raw Silk Fringe Finishing'],
      image: '/media/p/saree-1.jpg',
      video: '/media/v/saree-painting.mp4',
    },
    {
      number: '04',
      title: 'Bamboo Soop, Wood & Archival Seal',
      subtitle: 'Beyond Fabric Into Living Spaces',
      desc: 'Alongside wearable silks, our artists hand-paint seasoned bamboo winnowing platters (Soop) and hardwood folk-fauna coasters. Every finished creation receives our woven Tantukala hallmark seal.',
      icon: PackageCheck,
      details: ['Hand-Plaited Bamboo Soop Priming & Painting', 'Water-Resistant Archival Wood Sealing', 'Woven Tantukala Provenance Label'],
      image: '/media/p/sikki-3.jpg',
      video: '/media/v/sikki-painting.mp4',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-parchment-light/40 border-y border-parchment">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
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

        {/* Step Tabs / Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-12">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={s.number}
                onClick={() => setActiveStep(idx)}
                className={`p-4 sm:p-5 rounded-2xl text-left transition-all border ${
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
        <div className="bg-ivory-50 rounded-3xl overflow-hidden border border-parchment shadow-craft p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-terracotta font-bold">
                  Phase {steps[activeStep].number} of 04 • {steps[activeStep].subtitle}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-charcoal font-medium mt-1">
                  {steps[activeStep].title}
                </h3>
              </div>

              <p className="text-sm text-charcoal/80 leading-relaxed font-light">
                {steps[activeStep].desc}
              </p>

              {/* Details List */}
              <div className="space-y-2.5 pt-2">
                {steps[activeStep].details.map((item, i) => (
                  <div key={i} className="flex items-center space-x-2.5 text-xs text-charcoal/90">
                    <CheckCircle2 className="w-4 h-4 text-forest flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center space-x-4">
                <button
                  onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                  className="px-6 py-2.5 rounded-full bg-brown text-ivory-50 hover:bg-terracotta transition-colors text-xs uppercase tracking-widest font-semibold flex items-center space-x-1.5"
                >
                  <span>Next Phase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs text-charcoal/60">
                  Step {activeStep + 1} of {steps.length}
                </span>
              </div>
            </div>

            {/* Right: Live Video Loop of that Exact Craft Step */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-2xl overflow-hidden bg-brown shadow-md border border-parchment-dark">
                <video
                  key={steps[activeStep].video}
                  src={steps[activeStep].video}
                  poster={steps[activeStep].image}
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
