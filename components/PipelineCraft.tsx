'use client';

import React, { useState } from 'react';
import { PenTool, Paintbrush, Sparkles, Volume2, ArrowRight } from 'lucide-react';

interface Discipline {
  number: string;
  kanji: string;
  title: string;
  lead: string;
  description: string;
  artisanQuote: string;
  artisan: string;
  details: string[];
}

const DISCIPLINES: Discipline[] = [
  {
    number: '01',
    kanji: '原画 · レイアウト',
    title: 'Layout & Key Animation (Genga)',
    lead: 'The organic weight of physical 2B graphite on peg-bar paper.',
    description:
      'Before a single pixel is rendered, every critical gesture, emotional twitch, and wind gust is drafted by hand. We reject automated interpolation in favor of intentional timing (on-ones, on-twos, and hold-frames) that gives characters true bodily momentum.',
    artisanQuote:
      '“A computer can ease an in-between frame mathematically, but only human muscle remembers the resistance of a soaked wool coat in autumn.”',
    artisan: 'Chieko Tanaka, Chief Animation Director',
    details: [
      'Authentic three-peg bar registration sheets',
      'Extensive action layout sheets specifying depth planes',
      'Hand-annotated exposure sheets (timesheets) for every cut',
    ],
  },
  {
    number: '02',
    kanji: '背景美術',
    title: 'Background Art & Scenography (Bijutsu)',
    lead: 'Hand-painted gouache and poster colors that breathe climate and memory.',
    description:
      'Our background department paints with traditional poster color and gouache on heavy watercolor boards, supplemented by custom digital matte painting. Every alleyway in Neo-Tokyo or meadow in the Wind Lantern Islands carries authentic humidity, rust patina, and morning dust.',
    artisanQuote:
      '“The background is not wallpaper for the characters. It is the emotional atmosphere in which their decisions become irreversible.”',
    artisan: 'Hayakawa Mitsuru, Background Art Director',
    details: [
      'Traditional Nicker poster color paints on Kent paper',
      'Extensive architectural field scouting across Tokyo & Nagano',
      'Layered multiplane parallax setups for cinematic depth',
    ],
  },
  {
    number: '03',
    kanji: '色彩設計 · 撮影',
    title: 'Color Timing & Cinematic Compositing (Satsuei)',
    lead: 'Volumetric light modeling harmonized with traditional line purity.',
    description:
      'In compositing (satsuei), the separate hand-drawn cels, gouache backgrounds, and optical effects converge. We engineer custom light diffusion shaders that mimic 1970s anamorphic lenses, incorporating dust motes, chromatic aberration, and authentic rain refraction.',
    artisanQuote:
      '“Our goal is never synthetic 3D gloss. It is to illuminate hand-drawn pencil lines as if sunlight passed through an antique glass prism.”',
    artisan: 'Renjiro Sato, Director of Photography',
    details: [
      'Custom DCI-P3 wide color gamut grading pipeline',
      'Organic 35mm Eastman 5247 film grain simulation',
      'Realistic optical halation around sodium lamps and lanterns',
    ],
  },
  {
    number: '04',
    kanji: '音響 · 劇伴音楽',
    title: 'Symphonic Orchestration & Foley (Onkyo)',
    lead: 'Analog tape acoustic recordings and room-specific foley design.',
    description:
      'We score our productions with live acoustic ensembles—cellos, traditional Japanese shakuhachi, felted upright pianos, and analog modular synthesis. Foley sound effects are physically recorded on site using real period materials to guarantee acoustic authenticity.',
    artisanQuote:
      '“Silence in anime is as potent as an orchestra. When characters stop speaking, the creak of wooden floorboards must tell the truth.”',
    artisan: 'Daisuke Inoue, Sound Supervisor',
    details: [
      'Dolby Atmos spatial sound mixing in Tokyo Studio A',
      'Real-world foley field recordings across historic archives',
      'Bespoke vinyl soundtrack pressings for all feature releases',
    ],
  },
];

export function PipelineCraft() {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section id="pipeline" className="py-20 lg:py-28 border-b border-white/8 bg-[#080a0f]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-xs font-mono uppercase tracking-widest text-[#ff4655] mb-2">
            The Kaisei Method · 制作工程
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Four Disciplines of Uncompromised Animation
          </h2>
          <p className="mt-3 text-base text-white/70">
            A theatrical feature film takes 36 to 48 months of concentrated studio labor. Here is how
            our four core departments weave physical draftsmanship into cinematic permanence.
          </p>
        </div>

        {/* 4 Disciplines Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Numbered Navigation & Selection */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {DISCIPLINES.map((item, idx) => {
              const isSelected = activeTab === idx;

              return (
                <button
                  key={item.number}
                  onClick={() => setActiveTab(idx)}
                  className={`text-left p-6 rounded-md border transition-all text-white ${
                    isSelected
                      ? 'bg-[#121520] border-[#ff4655] shadow-lg shadow-[#ff4655]/10'
                      : 'bg-[#0d0f17] border-white/10 hover:border-white/20 hover:bg-[#10121c]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold text-[#ff4655]">
                      {item.number}.
                    </span>
                    <span className="text-xs font-mono text-white/40">
                      {item.kanji}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {item.title}
                  </h3>

                  <p className="text-xs text-white/60 mt-1 line-clamp-2">
                    {item.lead}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Deep-Dive Panel of Active Discipline */}
          <div className="lg:col-span-7 rounded-md border border-white/15 bg-[#121522] p-8 lg:p-10 shadow-xl">
            {(() => {
              const current = DISCIPLINES[activeTab];

              return (
                <div className="flex flex-col justify-between h-full">
                  <div>
                    {/* Header line */}
                    <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6 text-xs font-mono">
                      <span className="text-[#ff4655] font-bold">
                        DISCIPLINE {current.number} / 04
                      </span>
                      <span className="text-white/40">
                        {current.kanji}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
                      {current.title}
                    </h3>

                    <p className="text-sm font-semibold text-[#ff4655] mb-6">
                      {current.lead}
                    </p>

                    <p className="text-sm sm:text-base text-white/70 leading-relaxed font-normal mb-8">
                      {current.description}
                    </p>

                    {/* Artisan Quote Box */}
                    <div className="p-5 rounded-sm bg-black/40 border border-white/10 mb-8">
                      <p className="text-sm italic text-white/90 leading-relaxed">
                        {current.artisanQuote}
                      </p>
                      <div className="mt-2 text-xs font-mono text-[#ff4655]">
                        — {current.artisan}
                      </div>
                    </div>

                    {/* Technical details list */}
                    <div className="space-y-2.5">
                      <div className="text-xs font-mono uppercase tracking-wider text-white/40 mb-3">
                        Key Production Standards:
                      </div>
                      {current.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-baseline gap-3 text-xs text-white/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ff4655] shrink-0 translate-y-[-2px]" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom info strip */}
                  <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/40">
                    <span>Studio Kaisei Production Manual v6</span>
                    <span>Tokyo Atelier Guidelines</span>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}
