import React from 'react';
import { Hero } from '@/components/home/Hero';
import { Bestsellers } from '@/components/home/Bestsellers';
import { MacroStrip } from '@/components/home/MacroStrip';
import { HeritageSpotlight } from '@/components/home/HeritageSpotlight';

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Bleed Atelier Gallery Hero */}
      <Hero />

      {/* 2. Three Featured Works in Asymmetric Layout */}
      <Bestsellers />

      {/* 3. Horizontal Macro Detail Strip */}
      <MacroStrip />

      {/* 4. From the Atelier & Private Viewing Invitation */}
      <HeritageSpotlight />
    </>
  );
}
