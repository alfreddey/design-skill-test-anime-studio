'use client';

import React, { useState } from 'react';
import { TopBar } from '@/components/TopBar';
import { HeroSection } from '@/components/HeroSection';
import { FilmSlate, FilmWork } from '@/components/FilmSlate';
import { GengaLightbox } from '@/components/GengaLightbox';
import { PipelineCraft } from '@/components/PipelineCraft';
import { AtelierManifesto } from '@/components/AtelierManifesto';
import { InquirySection } from '@/components/InquirySection';
import { Footer } from '@/components/Footer';
import { ReelModal } from '@/components/ReelModal';
import { FilmDetailModal } from '@/components/FilmDetailModal';

export default function Home() {
  const [isReelOpen, setIsReelOpen] = useState(false);
  const [selectedFilm, setSelectedFilm] = useState<FilmWork | null>(null);
  const [inquiryTab, setInquiryTab] = useState<'screening' | 'recruitment'>('screening');

  const handleOpenInquiry = (tab: 'screening' | 'recruitment' = 'screening') => {
    setInquiryTab(tab);
    const el = document.getElementById('recruitment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectFilmForInquiry = (filmTitle: string) => {
    setInquiryTab('screening');
    const el = document.getElementById('recruitment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-[#080a0f] text-[#f2efe9] flex flex-col">
      {/* 1. Strict 3-zone Top Bar Contract */}
      <TopBar
        onOpenReel={() => setIsReelOpen(true)}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* 2. Hero Section: Split layout + 4-column production metrics */}
      <HeroSection
        onOpenReel={() => setIsReelOpen(true)}
        onOpenInquiry={() => handleOpenInquiry('screening')}
      />

      {/* 3. Works & Theatrical Slate Bento */}
      <FilmSlate
        onSelectFilm={(film) => setSelectedFilm(film)}
        onOpenReel={() => setIsReelOpen(true)}
      />

      {/* 4. Signature Interactive Feature: The Genga Lightbox comparison scrubber */}
      <GengaLightbox />

      {/* 5. Four Disciplines of Production Craft & Pipeline */}
      <PipelineCraft />

      {/* 6. Atelier Manifesto, Tokyo Studio Photo & Fair Labor Commitment */}
      <AtelierManifesto
        onOpenInquiry={handleOpenInquiry}
      />

      {/* 7. Production Office Inquiries & Animator Recruitment */}
      <InquirySection
        initialTab={inquiryTab}
      />

      {/* 8. Quiet Editorial Footer */}
      <Footer
        onOpenReel={() => setIsReelOpen(true)}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* Master 2026 Studio Reel Cinema Modal */}
      <ReelModal
        isOpen={isReelOpen}
        onClose={() => setIsReelOpen(false)}
      />

      {/* Production Archive Detail Modal */}
      <FilmDetailModal
        film={selectedFilm}
        onClose={() => setSelectedFilm(null)}
        onOpenReel={() => setIsReelOpen(true)}
        onOpenInquiry={handleSelectFilmForInquiry}
      />
    </main>
  );
}
