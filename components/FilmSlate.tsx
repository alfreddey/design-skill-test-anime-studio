'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Film, Play, ArrowRight, Calendar, Clock, Award } from 'lucide-react';

export interface FilmWork {
  id: string;
  title: string;
  japaneseTitle: string;
  category: 'feature' | 'series' | 'short';
  categoryLabel: string;
  year: string;
  duration: string;
  director: string;
  status: string;
  image: string;
  synopsis: string;
  laurel?: string;
  keyAnimators: string;
  artDirector: string;
  soundtrack: string;
  aspectRatio: string;
  format: string;
}

export const STUDIO_FILMS: FilmWork[] = [
  {
    id: 'rain-architect',
    title: 'Aethelgard: The Rain Architect',
    japaneseTitle: '雨の建築士 (Ame no Kenchikushi)',
    category: 'feature',
    categoryLabel: 'Theatrical Feature',
    year: '2026',
    duration: '118 min',
    director: 'Renjiro Sato',
    status: 'In Theaters Autumn 2026',
    image: '/images/film_rain_architect_1797015861573.jpg',
    synopsis:
      'In a submerging Neo-Tokyo where rain never ceases, a solitary clockwork architect reconstructs forgotten memories from acoustic resonances trapped inside ancient municipal water towers.',
    laurel: 'Official Premiere Selection · Tokyo International Film Festival 2026',
    keyAnimators: 'Chieko Tanaka, Kenjiro Mori, Yusuke Abe',
    artDirector: 'Hayakawa Mitsuru',
    soundtrack: 'Tokyo Philharmonic Orchestra & KAISEI Sound Lab',
    aspectRatio: '2.39:1 CinemaScope',
    format: 'DCI 4K / Dolby Atmos',
  },
  {
    id: 'wind-lantern',
    title: 'Chronicles of the Wind Lantern',
    japaneseTitle: '風灯の諸島 (Kazetou no Shotou)',
    category: 'feature',
    categoryLabel: 'Theatrical Feature',
    year: '2024',
    duration: '104 min',
    director: 'Mayumi Shindo',
    status: 'International Release',
    image: '/images/film_wind_lantern_1797015861766.jpg',
    synopsis:
      'A young courier takes flight aboard a hand-built bamboo-and-canvas glider to reconnect isolated island lighthouses before the great monsoon tides swallow the eastern trade winds.',
    laurel: 'Jury Distinction Winner · Annecy International Animation Festival',
    keyAnimators: 'Mayumi Shindo, Toru Ishikawa',
    artDirector: 'Hiroshi Minami (Background Poster Gouache)',
    soundtrack: 'Acoustic Strings & Hand-Carved Woodwinds',
    aspectRatio: '1.85:1 Flat',
    format: 'DCI 4K / 5.1 Surround',
  },
  {
    id: 'starlight-sovereign',
    title: 'Starlight Sovereign: Nocturne',
    japaneseTitle: '回星の王権 (Kaisei no Ouken: Yasoukyoku)',
    category: 'series',
    categoryLabel: '4-Part Limited OVA',
    year: '2025',
    duration: '180 min (4x45m)',
    director: 'Kenzo Murata',
    status: 'Streaming Globally',
    image: '/images/hero_anime_skyline_1797015860892.jpg',
    synopsis:
      'High above the toxic cloud layer, an ancient clockwork acropolis prepares for the thousand-year aurora alignment as dormant mechanical custodians begin to whisper in archaic code.',
    laurel: 'Best Visual Direction · Japan Media Arts Festival',
    keyAnimators: 'Studio Kaisei Core Unit, Shinichi Kudo',
    artDirector: 'Tatsuo Nomura',
    soundtrack: 'Modular Synthesizers & Traditional Shakuhachi',
    aspectRatio: '16:9 Broadcast',
    format: '4K HDR10 / Dolby Digital Plus',
  },
];

interface FilmSlateProps {
  onSelectFilm: (film: FilmWork) => void;
  onOpenReel: () => void;
}

export function FilmSlate({ onSelectFilm, onOpenReel }: FilmSlateProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'feature' | 'series'>('all');

  const filteredFilms =
    activeCategory === 'all'
      ? STUDIO_FILMS
      : STUDIO_FILMS.filter((f) => f.category === activeCategory);

  return (
    <section id="works" className="py-20 lg:py-28 border-b border-white/8 bg-[#090b11]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header & Filter Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#ff4655] mb-2">
              Theatrical Slate & Archive · 作品一覧
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Selected Works & Productions
            </h2>
          </div>

          {/* Interactive filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-sm self-start md:self-auto">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'all'
                  ? 'bg-[#ff4655] text-white shadow-sm'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              All Works
            </button>
            <button
              onClick={() => setActiveCategory('feature')}
              className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'feature'
                  ? 'bg-[#ff4655] text-white shadow-sm'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Feature Films
            </button>
            <button
              onClick={() => setActiveCategory('series')}
              className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'series'
                  ? 'bg-[#ff4655] text-white shadow-sm'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Limited Series
            </button>
          </div>
        </div>

        {/* Dynamic Film Bento Showcase Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {filteredFilms.map((film, index) => {
            const isFeatured = index === 0;

            return (
              <div
                key={film.id}
                className={`${
                  isFeatured ? 'lg:col-span-7' : 'lg:col-span-5'
                } group flex flex-col rounded-md border border-white/10 bg-[#10131d] overflow-hidden hover:border-[#ff4655]/50 transition-all duration-300`}
              >
                {/* Media Container */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#0a0d14]">
                  <Image
                    src={film.image}
                    alt={film.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10131d] via-transparent to-transparent opacity-90" />

                  {/* Corner Status Marker */}
                  <div className="absolute top-4 left-4 z-10 font-mono text-[11px] bg-black/75 backdrop-blur-md px-2.5 py-1 text-white/90 border border-white/10 rounded-sm">
                    {film.status}
                  </div>

                  {/* Laurel text if present */}
                  {film.laurel && (
                    <div className="absolute top-4 right-4 z-10 font-mono text-[10px] bg-[#ff4655]/90 text-white px-2 py-0.5 rounded-sm flex items-center gap-1.5">
                      <Award className="w-3 h-3" />
                      <span className="hidden sm:inline">{film.laurel.split('·')[0]}</span>
                    </div>
                  )}

                  {/* Quick Preview Button */}
                  <button
                    onClick={() => onSelectFilm(film)}
                    className="absolute bottom-4 right-4 z-10 p-2.5 bg-black/80 hover:bg-[#ff4655] text-white rounded-full transition-colors backdrop-blur-sm"
                    aria-label={`Preview ${film.title}`}
                  >
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                </div>

                {/* Details Section */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Unboxed clean metadata with typographic separators */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-2.5">
                      <span>{film.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{film.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{film.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>Dir. {film.director}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-[#ff4655] transition-colors mb-1">
                      {film.title}
                    </h3>

                    <div className="text-xs text-white/40 font-medium mb-3">
                      {film.japaneseTitle}
                    </div>

                    <p className="text-sm text-white/70 leading-relaxed font-normal mb-6">
                      {film.synopsis}
                    </p>
                  </div>

                  {/* Action Link & Format Specs */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="font-mono text-white/40">
                      Format: {film.aspectRatio} · {film.format}
                    </span>

                    <button
                      onClick={() => onSelectFilm(film)}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#ff4655] hover:text-white transition-colors group/btn"
                    >
                      <span>Production Archive</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Reel Callout Ribbon */}
        <div className="mt-12 p-6 rounded-md border border-white/10 bg-gradient-to-r from-white/[0.03] to-transparent flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Film className="w-5 h-5 text-[#ff4655] shrink-0" />
            <p className="text-sm text-white/80">
              International theatrical festival bookers & distributors may request private secure DCP preview links.
            </p>
          </div>
          <button
            onClick={onOpenReel}
            className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/15 border border-white/10 rounded-sm whitespace-nowrap shrink-0 transition-colors"
          >
            Launch Master Reel Player
          </button>
        </div>
      </div>
    </section>
  );
}
