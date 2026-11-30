'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin } from 'lucide-react';
import { CraftProcess } from '@/components/home/CraftProcess';

export default function CraftPage() {
  const craftDisciplines = [
    {
      title: 'Kachni & Bharni Silk Painting',
      region: 'Jitwarpur & Ranti, Mithila, Bihar',
      era: 'Sacred Nib & Brush Lineage',
      desc: 'Painted freehand using fine nibs, bamboo quills, and mineral pigments on unbleached Tussar and Kora linen-silk. The two iconic streams — Kachni (micro-fine parallel contour hatching) and Bharni (warm clay, moss, and ochre color fills) — honor cosmological symbols such as the Vriksha Tree of Life, Jharokha arches, and Matsya Sacred Fish.',
      materials: 'Hand-spun Bhagalpur Tussar silk, lampblack soot ink, clay terracotta, moss & ochre mineral pigments.',
      image: '/media/p/bird-stole-2.jpg',
      video: '/media/v/bird-stole.mp4',
      shopCategory: 'cat-dupattas',
    },
    {
      title: 'Gaja-Kamal Ceremonial Saree Art',
      region: 'Madhubani & Bhagalpur, Bihar',
      era: 'Courtyard Guild Tradition',
      desc: 'Our 6.5-meter heirloom sarees are stretched across the studio floor and painted collaboratively by master women artists. Royal Airavata elephants draped in blooming lotus petals parade across the pallu, framed by intricate hand-checkered borders.',
      materials: '100% wild forest Tussar silk, organic tamarind-seed & acacia gum pigment binders.',
      image: '/media/p/saree-1.jpg',
      video: '/media/v/saree-painting.mp4',
      shopCategory: 'cat-sarees',
    },
    {
      title: 'Kalpavriksha Earthen Wall Murals',
      region: 'Mithila Courtyard Architecture, Bihar',
      era: 'Ancestral Kohbar & Aripan Rites',
      desc: 'Before Mithila art ever touched paper or silk, it lived on freshly plastered terracotta-clay walls. Our mural guild continues this monumental discipline — hand-painting sprawling white-and-ochre Trees of Life with nesting owls, sun-flowers, and forest birds.',
      materials: 'Terracotta clay plaster, natural chalk-ivory & ochre washes, handmade squirrel-hair brushes.',
      image: '/media/p/mural-1.jpg',
      video: '/media/v/mural.mp4',
      shopCategory: 'cat-madhubani',
    },
    {
      title: 'Woven Bamboo Soop (Winnowing Platter) Art',
      region: 'Darbhanga & Madhubani, Bihar',
      era: 'Sacred Harvest & Chhath Vessels',
      desc: 'Transforming the traditional hand-plaited bamboo winnowing basket (Soop) into sculptural wall art. Artisans prime the split-bamboo herringbone weave and paint blossoming terracotta boughs, lotus leaves, and songbirds.',
      materials: 'Seasoned hand-split bamboo, rattan rim binding, natural mineral-acrylic sealants.',
      image: '/media/p/sikki-1.jpg',
      video: '/media/v/sikki-finished.mp4',
      shopCategory: 'cat-living',
    },
    {
      title: 'Miniature Folk Fauna on Seasoned Wood',
      region: 'Mithila Atelier, Bihar',
      era: 'Functional Tabletop Heirlooms',
      desc: 'Bringing sacred storytelling to everyday dining. Smooth hardwood squares are hand-painted with charming Mithila fauna — rabbits, squirrels, swans, turtles, giraffes, and auspicious deities — finished with a heat-resistant matte seal.',
      materials: 'Seasoned hardwood coasters, 000 miniature detail brushes, water-resistant archival varnish.',
      image: '/media/p/coasters-1.jpg',
      video: '/media/v/coasters.mp4',
      shopCategory: 'cat-living',
    },
  ];

  return (
    <div className="py-14 sm:py-24 bg-ivory-100 min-h-screen">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.25em] text-terracotta font-semibold block mb-2">
            Living Intangible Heritage
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-charcoal">
            The Regional Crafts
          </h1>
          <p className="text-sm text-charcoal/75 mt-3 font-light leading-relaxed">
            Trace the freehand nib work, natural earth pigments, and generational studio disciplines preserved in our atelier.
          </p>
        </div>

        {/* Craft Sections */}
        <div className="space-y-24">
          {craftDisciplines.map((craft, idx) => {
            const isReversed = idx % 2 !== 0;
            return (
              <div
                key={craft.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Visual Video + Still Pair (6 Cols) */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="grid grid-cols-2 gap-4 items-stretch">
                    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-craft border border-parchment-dark bg-brown">
                      <video
                        src={craft.video}
                        poster={craft.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 bg-brown/85 backdrop-blur-sm text-ivory-50 text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full font-semibold">
                        Live Atelier
                      </div>
                    </div>
                    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-craft border border-parchment bg-parchment group">
                      <Image
                        src={craft.image}
                        alt={craft.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute bottom-3 left-3 right-3 bg-brown/85 backdrop-blur-sm text-ivory-50 text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full font-semibold text-center">
                        {craft.era}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Narrative (6 Cols) */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center space-x-1.5 text-xs text-terracotta font-semibold uppercase tracking-wider">
                    <MapPin className="w-4 h-4" />
                    <span>{craft.region}</span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-medium">
                    {craft.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-charcoal/80 leading-relaxed font-light">
                    {craft.desc}
                  </p>

                  <div className="p-4 bg-ivory-50 rounded-2xl border border-parchment text-xs text-charcoal/80 space-y-1">
                    <span className="font-bold text-charcoal block">Natural Materiality:</span>
                    <p className="text-charcoal/75">{craft.materials}</p>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/shop?category=${craft.shopCategory}`}
                      className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-charcoal hover:text-terracotta transition-colors group"
                    >
                      <span>Explore Handcrafted Pieces</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Craft Process Steps */}
      <div className="mt-24">
        <CraftProcess />
      </div>

      {/* Cultural Links */}
      <div className="py-16 bg-ivory-50 border-t border-parchment text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-4">
          <span className="text-xs uppercase tracking-widest text-turmeric font-bold block">
            Explore Further
          </span>
          <h3 className="font-serif text-2xl text-charcoal">
            Continue Your Journey Into Living Heritage
          </h3>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/patterns"
              className="px-6 py-3 rounded-full bg-brown text-ivory-50 hover:bg-terracotta text-xs uppercase tracking-widest font-semibold transition-colors"
            >
              The Art of Patterns &rarr;
            </Link>
            <Link
              href="/artisans"
              className="px-6 py-3 rounded-full border border-brown text-charcoal hover:bg-brown hover:text-ivory-50 text-xs uppercase tracking-widest font-semibold transition-colors"
            >
              Our Master Artisans &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
