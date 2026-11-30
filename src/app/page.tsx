import React from 'react';
import { Hero } from '@/components/home/Hero';
import { Bestsellers } from '@/components/home/Bestsellers';
import { HeritageSpotlight } from '@/components/home/HeritageSpotlight';

export default function HomePage() {
  return (
    <>
      {/* 1. Minimalist Editorial Hero */}
      <Hero />

      {/* 2. Selected Works (4 Curated Pieces) */}
      <Bestsellers />

      {/* 3. Quiet Philosophy & Dual Editorial Doorways */}
      <HeritageSpotlight />
    </>
  );
}
