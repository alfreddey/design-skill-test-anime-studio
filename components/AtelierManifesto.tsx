'use client';

import React from 'react';
import Image from 'next/image';
import { MapPin, Compass, BookOpen, Clock, HeartHandshake } from 'lucide-react';

interface AtelierManifestoProps {
  onOpenInquiry: (tab: 'screening' | 'recruitment') => void;
}

export function AtelierManifesto({ onOpenInquiry }: AtelierManifestoProps) {
  return (
    <section id="atelier" className="py-20 lg:py-28 border-b border-white/8 bg-[#0a0c13]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Split Grid: Tokyo Studio Photo & Studio Manifesto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Documentary Studio Photo */}
          <div className="lg:col-span-6">
            <div className="relative rounded-md overflow-hidden border border-white/15 bg-[#12151e] shadow-2xl group">
              <div className="relative aspect-video w-full bg-[#0d1017]">
                <Image
                  src="/images/studio_atelier_tokyo_1797015862615.jpg"
                  alt="Director drafting desk at Studio Kaisei in Tokyo with lightbox, storyboard papers, and mechanical pencils"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                {/* Corner Location Pin */}
                <div className="absolute top-4 left-4 z-10 font-mono text-[11px] bg-black/80 backdrop-blur-md px-2.5 py-1 text-white/90 border border-white/10 rounded-sm flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#ff4655]" />
                  <span>Kanda-Surugadai, Tokyo · 東京神田駿河台</span>
                </div>

                {/* Bottom Photo Caption */}
                <div className="absolute bottom-4 left-4 right-4 z-10 text-xs">
                  <p className="font-semibold text-white">Desk of the Supervising Director</p>
                  <p className="text-white/60 font-mono text-[11px]">
                    Peg-bar lightbox, storyboard sheets, and custom gouache color swatches.
                  </p>
                </div>
              </div>
            </div>

            {/* Studio Facility Specs Below Photo */}
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-sm bg-white/[0.02] border border-white/8">
                <div className="font-mono text-base font-bold text-white">48</div>
                <div className="text-[11px] text-white/50 uppercase tracking-wider mt-0.5">Custom Drafting Lightboxes</div>
              </div>
              <div className="p-3 rounded-sm bg-white/[0.02] border border-white/8">
                <div className="font-mono text-base font-bold text-white">12,000+</div>
                <div className="text-[11px] text-white/50 uppercase tracking-wider mt-0.5">Archived Reference Folios</div>
              </div>
              <div className="p-3 rounded-sm bg-white/[0.02] border border-white/8">
                <div className="font-mono text-base font-bold text-white">35mm</div>
                <div className="text-[11px] text-white/50 uppercase tracking-wider mt-0.5">Optical Archive Vault</div>
              </div>
            </div>
          </div>

          {/* Right Column: Studio Manifesto & Story */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="text-xs font-mono uppercase tracking-widest text-[#ff4655] mb-2">
              Studio Manifesto · アトリエの理念
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-6">
              The Architecture of Stillness and Motion
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-white/70 leading-relaxed font-normal">
              <p>
                Studio Kaisei was founded in 2018 in Tokyo’s historic Jimbocho book quarter by four veteran
                animators and background painters. Our goal was simple: to create an unhurried sanctuary where
                filmmakers could spend months perfecting the subtle tilt of a character&apos;s chin or the reflection
                of rain on wet asphalt.
              </p>
              <p>
                In an era dominated by automated tweening and rapid volume metrics, we believe that emotional
                resonance only exists where human physical effort has been poured onto paper. When a drawing is
                held for three seconds on screen, that stillness must carry the weight of honest observation.
              </p>
            </div>

            {/* Atelier Core Pillars */}
            <div className="mt-8 pt-6 border-t border-white/10 space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="p-1 rounded-sm bg-[#ff4655]/10 text-[#ff4655] shrink-0 mt-0.5">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                    Fair Labor & Living Wage Commitment
                  </h4>
                  <p className="text-xs text-white/60 mt-0.5">
                    Every key animator and in-betweener at Studio Kaisei receives full salaried contracts, health benefits, and dedicated project sabbatical periods.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-1 rounded-sm bg-[#ff4655]/10 text-[#ff4655] shrink-0 mt-0.5">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                    Physical Archive & Heritage Preservation
                  </h4>
                  <p className="text-xs text-white/60 mt-0.5">
                    All original genga sheets and gouache background paintings are acid-free cataloged and stored in our climate-controlled Tokyo archive.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA action */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenInquiry('recruitment')}
                className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all rounded-sm whitespace-nowrap shrink-0"
              >
                Join the Atelier / Open Positions
              </button>
              <button
                onClick={() => onOpenInquiry('screening')}
                className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#ff4655] hover:text-white transition-colors text-xs font-mono"
              >
                Studio Visit & Press Inquiries →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
