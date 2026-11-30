'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

interface PatternData {
  id: string;
  name: string;
  regionalOrigin: string;
  centuryOrigin: string;
  symbolism: string;
  pigmentRecipe: string;
  lineworkTechnique: string;
  quote: string;
  videoUrl: string;
  posterUrl: string;
  diagramSvg: React.ReactNode;
}

export const PatternExhibition: React.FC = () => {
  const [activePatternIndex, setActivePatternIndex] = useState(0);

  const patterns: PatternData[] = [
    {
      id: 'matsya',
      name: 'Matsya (The Sacred Fish & Lotus)',
      regionalOrigin: 'Mithila Region, Northern Bihar',
      centuryOrigin: 'Vedic Antiquity & Tantric Folk Lineage',
      symbolism: 'Cosmic fertility, fluid adaptation, riverine abundance, and matrimonial harmony.',
      pigmentRecipe: 'Lampblack soot (Kajal) mixed with acacia gum, ochre palash flower yellow, and clay terracotta.',
      lineworkTechnique: 'Kachni (fine double contour lines filled with micro-fine parallel cross-hatching done with nibs and wild bamboo twigs).',
      quote: 'The fish swims where water gives life; the lotus rises pure above the mire. In Mithila art, they form the primordial dance of balance.',
      videoUrl: '/media/v/fish-linework.mp4',
      posterUrl: '/media/p/fish-linework-1.jpg',
      diagramSvg: (
        <svg viewBox="0 0 400 300" className="w-full h-full text-brown">
          <rect x="10" y="10" width="380" height="280" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.35" />
          <rect x="20" y="20" width="360" height="260" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />

          {/* Sacred Lotus */}
          <path d="M200 90 C180 50, 160 80, 200 130 C240 80, 220 50, 200 90 Z" fill="none" stroke="#B96548" strokeWidth="2" />
          <path d="M175 110 C140 80, 130 110, 190 140 C190 140, 160 120, 175 110 Z" fill="none" stroke="#B96548" strokeWidth="1.5" />
          <path d="M225 110 C260 80, 270 110, 210 140 C210 140, 240 120, 225 110 Z" fill="none" stroke="#B96548" strokeWidth="1.5" />

          {/* Twin Sacred Fish (Matsya Yugma) */}
          <g transform="translate(140, 170)">
            <path d="M0 20 C20 -5, 60 -5, 80 20 C60 45, 20 45, 0 20 Z" fill="none" stroke="#76513B" strokeWidth="2" />
            <path d="M80 20 L105 5 L95 20 L105 35 Z" fill="none" stroke="#76513B" strokeWidth="2" />
            <path d="M25 10 C35 25, 45 25, 55 10" fill="none" stroke="#C28B32" strokeWidth="1.2" />
            <path d="M35 15 C45 30, 55 30, 65 15" fill="none" stroke="#C28B32" strokeWidth="1.2" />
            <circle cx="15" cy="18" r="2.5" fill="#76513B" />
          </g>

          <g transform="translate(180, 215) scale(0.9)">
            <path d="M80 20 C60 -5, 20 -5, 0 20 C20 45, 60 45, 80 20 Z" fill="none" stroke="#76513B" strokeWidth="2" />
            <path d="M0 20 L-25 5 L-15 20 L-25 35 Z" fill="none" stroke="#76513B" strokeWidth="2" />
            <path d="M55 10 C45 25, 35 25, 25 10" fill="none" stroke="#C28B32" strokeWidth="1.2" />
            <circle cx="65" cy="18" r="2.5" fill="#76513B" />
          </g>

          {/* River waves */}
          <path d="M50 250 Q100 240 150 250 T250 250 T350 250" fill="none" stroke="#7C7A4D" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M60 265 Q110 255 160 265 T260 265 T360 265" fill="none" stroke="#7C7A4D" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      ),
    },
    {
      id: 'kalpavriksha',
      name: 'Kalpavriksha & Vriksha Parrots',
      regionalOrigin: 'Jitwarpur & Darbhanga, Bihar',
      centuryOrigin: 'Courtyard Kohbar & Silk Lineage',
      symbolism: 'The sacred Tree of Life uniting roots and heavens, sheltering twin parrots and jackfruit clusters.',
      pigmentRecipe: 'Earthen clay terracotta, moss green leaf pigments, golden ochre fruit washes, and deep roasted earth brown.',
      lineworkTechnique: 'Striated tree bark waves paired with cross-hatched moss foliage and stippled bird plumage.',
      quote: 'Every branch shelters a songbird; every leaf drinks the sun. The Tree of Life remembers our ancestors.',
      videoUrl: '/media/v/bird-stole.mp4',
      posterUrl: '/media/p/bird-stole-2.jpg',
      diagramSvg: (
        <svg viewBox="0 0 400 300" className="w-full h-full">
          <rect x="20" y="20" width="360" height="260" fill="none" stroke="#A89983" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map((idx) => (
            <path
              key={idx}
              d={`M35 ${65 + idx * 45} Q 115 ${45 + idx * 45}, 200 ${65 + idx * 45} T 365 ${65 + idx * 45}`}
              fill="none"
              stroke={idx % 2 === 0 ? '#B96548' : '#C28B32'}
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
          ))}

          {/* Stylized Folk Bird */}
          <g transform="translate(155, 110)">
            <path d="M10 50 C20 20, 50 15, 70 35 C85 45, 75 60, 60 65 C40 70, 20 60, 10 50 Z" fill="none" stroke="#76513B" strokeWidth="2.5" />
            <path d="M70 35 L85 30 L75 42" fill="none" stroke="#76513B" strokeWidth="2" />
            <path d="M30 45 C35 35, 45 35, 50 45" fill="none" stroke="#B96548" strokeWidth="1.5" strokeDasharray="2 2" />
            <circle cx="65" cy="38" r="2" fill="#76513B" />
          </g>
        </svg>
      ),
    },
    {
      id: 'kamal-mandala',
      name: 'Kamal Mandala (Thousand-Petaled Lotus)',
      regionalOrigin: 'Mithila Atelier Collective, Bihar',
      centuryOrigin: 'Tantric & Folk Courtyard Aripan',
      symbolism: 'Spiritual unfolding, solar radiance, and the harmony of collaborative women’s artistry.',
      pigmentRecipe: 'Crushed rose-madder, moss verdigris green, and fine carbon nib ink on handloom silk.',
      lineworkTechnique: 'Concentric circular petal rings filled with radiating parallel Kachni veins.',
      quote: 'When four pairs of hands paint one lotus circle together, individual ego dissolves into shared rhythm.',
      videoUrl: '/media/v/lotus-workshop.mp4',
      posterUrl: '/media/p/lotus-2.jpg',
      diagramSvg: (
        <svg viewBox="0 0 400 300" className="w-full h-full">
          <circle cx="200" cy="150" r="45" fill="none" stroke="#B96548" strokeWidth="3" />
          <circle cx="200" cy="150" r="35" fill="#F4EFE2" stroke="#C28B32" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="200" cy="150" r="22" fill="#E8DDC4" stroke="#76513B" strokeWidth="2" />
          <path d="M190 140 Q200 135 210 145" fill="none" stroke="#C28B32" strokeWidth="2" />

          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <g key={angle} transform={`translate(200, 150) rotate(${angle}) translate(0, -68)`}>
              <path d="M-12 0 C-15 -18, 15 -18, 12 0 Z" fill="none" stroke="#76513B" strokeWidth="2" />
              <circle cx="0" cy="-8" r="5" fill="#F4EFE2" stroke="#B96548" strokeWidth="1.5" />
            </g>
          ))}
          <path d="M40 40 L360 40 L360 260 L40 260 Z" fill="none" stroke="#7C7A4D" strokeWidth="1" strokeDasharray="8 6" />
        </svg>
      ),
    },
    {
      id: 'jharokha',
      name: 'Jharokha & Checked Pallu Matrix',
      regionalOrigin: 'Mithila & Bhagalpur, Bihar',
      centuryOrigin: 'Classical Palace & Courtyard Motifs',
      symbolism: 'Sacred threshold between inner sanctuary and nature; interlocking geometry of earth and sky.',
      pigmentRecipe: 'Earth brown contour ink, clay-coral washes, moss-green foliage, and golden ochre centers.',
      lineworkTechnique: 'Alternating checkered cells (Khat) filled with miniature lotus florets and hatched temple domes.',
      quote: 'Through the arched Jharokha window, the parakeet greets the morning banyan grove.',
      videoUrl: '/media/v/birdcage-stole.mp4',
      posterUrl: '/media/p/birdcage-1.jpg',
      diagramSvg: (
        <svg viewBox="0 0 400 300" className="w-full h-full text-forest">
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => {
              const x = 50 + col * 80;
              const y = 45 + row * 80;
              return (
                <g key={`${row}-${col}`} transform={`translate(${x}, ${y})`}>
                  <rect x="0" y="0" width="60" height="60" fill="none" stroke="#7C7A4D" strokeWidth="1.5" />
                  <circle cx="30" cy="30" r="18" fill="none" stroke="#B96548" strokeWidth="1.5" />
                  <path d="M30 12 L30 48 M12 30 L48 30" stroke="#C28B32" strokeWidth="1.2" />
                  <circle cx="30" cy="30" r="4" fill="#76513B" />
                </g>
              );
            })
          )}
        </svg>
      ),
    },
  ];

  const current = patterns[activePatternIndex];

  return (
    <section className="py-24 sm:py-32 bg-charcoal text-ivory-100 overflow-hidden relative">
      {/* Decorative background aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brown/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-turmeric-light" />
            <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-turmeric-light">
              Interactive Curatorial Archive
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-ivory-50 tracking-tight">
            The Art of Patterns
          </h2>
          <p className="text-sm sm:text-base text-ivory-200/75 mt-3 font-light leading-relaxed">
            Indian motifs are not merely decorative flourishes; they are visual treatises encoding river ecology, sacred flora, and generational memory.
          </p>
        </div>

        {/* Pattern Selectors */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {patterns.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setActivePatternIndex(idx)}
              className={`text-xs px-5 py-3 rounded-full uppercase tracking-wider font-semibold transition-all ${
                activePatternIndex === idx
                  ? 'bg-terracotta text-ivory-50 shadow-lg scale-105'
                  : 'bg-charcoal-dark border border-charcoal-muted text-ivory-200/75 hover:text-ivory-50 hover:border-ivory-200/40'
              }`}
            >
              {p.name.split(' (')[0]}
            </button>
          ))}
        </div>

        {/* Exhibition Display Showcase */}
        <div className="bg-charcoal-dark border border-charcoal-muted/60 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: SVG Diagram + Live Atelier Video Pair (6 Cols) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              <div className="sm:col-span-7 bg-ivory-50 rounded-2xl p-5 flex items-center justify-center border border-parchment shadow-inner relative">
                <div className="w-full aspect-[4/3]">
                  {current.diagramSvg}
                </div>
                <div className="absolute bottom-2.5 right-3 text-[9px] uppercase tracking-widest text-charcoal/55 font-mono">
                  Plate 0{activePatternIndex + 1} • Geometric Schema
                </div>
              </div>

              <div className="sm:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden border border-charcoal-muted bg-brown">
                <video
                  key={current.videoUrl}
                  src={current.videoUrl}
                  poster={current.posterUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 px-2.5 py-1 rounded-full bg-brown/85 backdrop-blur-sm text-ivory-50 text-[9px] uppercase tracking-widest text-center font-semibold">
                  On The Silk
                </div>
              </div>
            </div>

            {/* Right: Curatorial Breakdown (6 Cols) */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-turmeric-light font-semibold block mb-1">
                  {current.regionalOrigin} • {current.centuryOrigin}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-ivory-50 font-medium">
                  {current.name}
                </h3>
              </div>

              <blockquote className="text-sm italic text-ivory-100/85 border-l-2 border-turmeric pl-4 py-1 leading-relaxed">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              <div className="space-y-4 pt-4 border-t border-charcoal-muted/60 text-xs">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-turmeric-light font-bold block mb-1">
                    Symbolic &amp; Cultural Meaning
                  </span>
                  <p className="text-ivory-100/80 leading-relaxed">{current.symbolism}</p>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-widest text-turmeric-light font-bold block mb-1">
                    Natural Pigment &amp; Material Chemistry
                  </span>
                  <p className="text-ivory-100/80 leading-relaxed">{current.pigmentRecipe}</p>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-widest text-turmeric-light font-bold block mb-1">
                    Tacit Nib &amp; Brush Discipline
                  </span>
                  <p className="text-ivory-100/80 leading-relaxed">{current.lineworkTechnique}</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/craft"
                  className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-terracotta-light hover:text-turmeric-light transition-colors group"
                >
                  <span>Explore Regional Craft Documentation</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
