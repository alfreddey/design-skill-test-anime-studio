'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, ArrowUpRight, Compass, Layers, Film } from 'lucide-react';

interface HeroSectionProps {
  onOpenReel: () => void;
  onOpenInquiry: () => void;
}

export function HeroSection({ onOpenReel, onOpenInquiry }: HeroSectionProps) {
  const [shotInspectionActive, setShotInspectionActive] = useState(false);

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 genga-grid-bg border-b border-white/8">
      {/* Background ambient light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#ff4655]/10 blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Split Screen Hero: 2-column balanced grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Unboxed editorial kicker */}
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ff4655] mb-5">
              <span>Tokyo Atelier</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span>Hand-Drawn Keyframes</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span>Theatrical Motion</span>
            </div>

            {/* Headline with text-wrap balance */}
            <h1
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-black tracking-tight text-white leading-[1.08] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Where Hand-Drawn Soul Meets Celestial Cinema
            </h1>

            {/* Value proposition prose */}
            <p className="text-base sm:text-lg text-white/70 leading-relaxed font-normal mb-8 max-w-xl">
              Studio Kaisei (スタジオ回星) crafts feature-length theatrical anime and auteur limited series.
              We preserve the physical friction of 2B graphite on paper while pioneering volumetric atmospheric
              compositing and emotive orchestral storytelling.
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={onOpenReel}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-[#ff4655] hover:bg-[#e03a48] active:scale-[0.98] transition-all rounded-sm shadow-lg shadow-[#ff4655]/20 whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Watch 2026 Studio Reel</span>
              </button>

              <a
                href="#works"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Explore Feature Slate</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/50" />
              </a>
            </div>

            {/* Director quote subtext */}
            <div className="border-t border-white/10 pt-4 max-w-lg">
              <p className="text-xs italic text-white/50 leading-relaxed">
                “Every frame is an irrevocable human decision. When rain falls across a neon roof, the audience should taste the ozone.”
              </p>
              <div className="mt-1 text-[11px] font-mono text-white/40">
                — Sato Renjiro, Supervising Director & Co-Founder
              </div>
            </div>
          </div>

          {/* Right Column: High-Impact Visual Container with interactive shot inspection */}
          <div className="lg:col-span-6">
            <div className="relative group rounded-md overflow-hidden border border-white/15 bg-[#12151e] shadow-2xl transition-all">
              {/* Aspect Ratio 16:9 Image */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#0d1017]">
                <Image
                  src="/images/hero_anime_skyline_1797015860892.jpg"
                  alt="Studio Kaisei anime cinematic feature shot: Celestial city with floating lanterns and twilight aurora"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle vignette scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                {/* Production Slate Badge in Corner */}
                <div className="absolute top-4 left-4 z-10 font-mono text-[11px] bg-black/70 backdrop-blur-md px-2.5 py-1 text-white/90 border border-white/10 rounded-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff4655]" />
                  <span>KAISEI PROD #003 · SCENE 42 · CUT 19</span>
                </div>

                {/* Interactive Toggle for Shot Metadata */}
                <button
                  onClick={() => setShotInspectionActive(!shotInspectionActive)}
                  className="absolute top-4 right-4 z-10 font-mono text-[11px] bg-black/70 hover:bg-black/90 backdrop-blur-md px-2.5 py-1 text-white/80 hover:text-white border border-white/15 rounded-sm flex items-center gap-1.5 transition-colors"
                >
                  <Layers className="w-3 h-3 text-[#ff4655]" />
                  <span>{shotInspectionActive ? 'Hide Cut Data' : 'Inspect Cut Data'}</span>
                </button>

                {/* Shot Data Overlay Panel */}
                {shotInspectionActive && (
                  <div className="absolute inset-x-4 bottom-16 z-20 p-4 bg-black/90 backdrop-blur-md border border-white/20 rounded-sm text-xs font-mono text-white/80 animate-in fade-in duration-200">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-[11px]">
                      <div>
                        <div className="text-white/40 uppercase">Layout / Genga</div>
                        <div className="text-white font-semibold">T. Kenjiro (2B Graphite)</div>
                      </div>
                      <div>
                        <div className="text-white/40 uppercase">Background Art</div>
                        <div className="text-white font-semibold">M. Hayakawa (Poster Gouache)</div>
                      </div>
                      <div>
                        <div className="text-white/40 uppercase">Satsuei / FX</div>
                        <div className="text-white font-semibold">Volumetric Twilight Pass</div>
                      </div>
                      <div>
                        <div className="text-white/40 uppercase">Exposure Sheet</div>
                        <div className="text-white font-semibold">24 fps (3s hold)</div>
                      </div>
                      <div>
                        <div className="text-white/40 uppercase">Aspect Ratio</div>
                        <div className="text-white font-semibold">2.39:1 CinemaScope</div>
                      </div>
                      <div>
                        <div className="text-white/40 uppercase">Color Script</div>
                        <div className="text-white font-semibold">Nocturne Palette D-12</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom caption overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between text-xs">
                  <div>
                    <p className="text-sm font-semibold text-white tracking-wide">
                      Aethelgard: The Rain Architect (雨の建築士)
                    </p>
                    <p className="text-white/60 text-[11px] mt-0.5 font-mono">
                      Establishing Matte · Hand-Painted Gouache & 4K Digital Compositing
                    </p>
                  </div>
                  <button
                    onClick={onOpenReel}
                    className="flex items-center gap-1.5 text-xs font-mono text-[#ff4655] hover:text-white transition-colors bg-white/10 px-2 py-1 rounded-sm"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Watch Clip</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Production Metrics Strip below the hero split */}
        <div className="mt-16 lg:mt-20 pt-8 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-mono font-bold tracking-tight text-white tabular-nums">
                124,000<span className="text-[#ff4655]">+</span>
              </div>
              <div className="text-xs uppercase tracking-wider text-white/50 font-medium">
                Physical Genga Keyframes
              </div>
              <div className="text-[11px] text-white/40">
                Pencil on paper archives
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-mono font-bold tracking-tight text-white tabular-nums">
                3
              </div>
              <div className="text-xs uppercase tracking-wider text-white/50 font-medium">
                Theatrical Feature Releases
              </div>
              <div className="text-[11px] text-white/40">
                Nationwide & global distribution
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-mono font-bold tracking-tight text-white tabular-nums">
                14
              </div>
              <div className="text-xs uppercase tracking-wider text-white/50 font-medium">
                Film Festival Laurels
              </div>
              <div className="text-[11px] text-white/40">
                Including Annecy & Mainichi
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-mono font-bold tracking-tight text-white tabular-nums">
                24<span className="text-[#ff4655]">fps</span>
              </div>
              <div className="text-xs uppercase tracking-wider text-white/50 font-medium">
                Uncompromising Cadence
              </div>
              <div className="text-[11px] text-white/40">
                Full-motion character performance
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
