'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X, Play, Film, Calendar, Clock, Award, CheckCircle, ArrowRight } from 'lucide-react';
import { FilmWork } from './FilmSlate';

interface FilmDetailModalProps {
  film: FilmWork | null;
  onClose: () => void;
  onOpenReel: () => void;
  onOpenInquiry: (filmTitle: string) => void;
}

export function FilmDetailModal({ film, onClose, onOpenReel, onOpenInquiry }: FilmDetailModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (film) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [film, onClose]);

  if (!film) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-md border border-white/20 bg-[#0d1017] text-white shadow-2xl flex flex-col">
        {/* Modal Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0a0c13]/95 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-mono text-white/50">
            <span className="text-[#ff4655] font-bold">KAISEI ARCHIVE</span>
            <span>·</span>
            <span>PROD ID: {film.id.toUpperCase()}</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded-sm transition-colors"
            aria-label="Close Production Archive"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Visual Area */}
        <div className="relative aspect-video w-full bg-black overflow-hidden shrink-0">
          <Image
            src={film.image}
            alt={film.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 896px"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1017] via-black/30 to-transparent" />

          {/* Quick Play Trigger */}
          <button
            onClick={() => {
              onClose();
              onOpenReel();
            }}
            className="absolute bottom-6 right-6 z-10 flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#ff4655] hover:bg-[#e03a48] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xl"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Launch Film Reel Clip</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Title & Metadata Block */}
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-2">
              <span>{film.year}</span>
              <span aria-hidden="true">·</span>
              <span>{film.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{film.duration}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#ff4655]">{film.status}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {film.title}
            </h2>
            <div className="text-sm font-medium text-white/40 mt-1">
              {film.japaneseTitle}
            </div>

            {film.laurel && (
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-amber-400/10 border border-amber-400/30 text-amber-300 rounded-sm text-xs font-mono">
                <Award className="w-3.5 h-3.5 shrink-0" />
                <span>{film.laurel}</span>
              </div>
            )}
          </div>

          {/* Synopsis */}
          <div className="border-t border-white/10 pt-6">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-2">
              Official Logline & Synopsis
            </h3>
            <p className="text-base text-white/80 leading-relaxed font-normal">
              {film.synopsis}
            </p>
          </div>

          {/* Key Staff & Production Credits Grid */}
          <div className="border-t border-white/10 pt-6">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-4">
              Core Creative Direction & Staff
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3.5 rounded-sm bg-white/[0.02] border border-white/8">
                <div className="text-white/40 uppercase">Supervising Director</div>
                <div className="text-white font-semibold mt-1 text-sm">{film.director}</div>
              </div>
              <div className="p-3.5 rounded-sm bg-white/[0.02] border border-white/8">
                <div className="text-white/40 uppercase">Key Animation Directors</div>
                <div className="text-white font-semibold mt-1 text-sm">{film.keyAnimators}</div>
              </div>
              <div className="p-3.5 rounded-sm bg-white/[0.02] border border-white/8">
                <div className="text-white/40 uppercase">Background Art Director</div>
                <div className="text-white font-semibold mt-1 text-sm">{film.artDirector}</div>
              </div>
              <div className="p-3.5 rounded-sm bg-white/[0.02] border border-white/8">
                <div className="text-white/40 uppercase">Original Music Score</div>
                <div className="text-white font-semibold mt-1 text-sm">{film.soundtrack}</div>
              </div>
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="border-t border-white/10 pt-6">
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-4">
              Theatrical Projection Standards
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 rounded-sm bg-black/40 border border-white/8">
                <div className="text-white/40 text-[11px]">Aspect Ratio</div>
                <div className="text-white font-bold mt-0.5">{film.aspectRatio}</div>
              </div>
              <div className="p-3 rounded-sm bg-black/40 border border-white/8">
                <div className="text-white/40 text-[11px]">Audio Mix</div>
                <div className="text-white font-bold mt-0.5">{film.format}</div>
              </div>
              <div className="p-3 rounded-sm bg-black/40 border border-white/8">
                <div className="text-white/40 text-[11px]">Frame Rate</div>
                <div className="text-white font-bold mt-0.5">24.00 fps Uncompressed</div>
              </div>
              <div className="p-3 rounded-sm bg-black/40 border border-white/8">
                <div className="text-white/40 text-[11px]">Delivery Master</div>
                <div className="text-white font-bold mt-0.5">SMPTE DCP / ProRes 4444</div>
              </div>
            </div>
          </div>

          {/* Footer Action Strip */}
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-white/50 font-mono">
              Theatrical booking & festival distribution liaison active.
            </span>
            <button
              onClick={() => {
                onClose();
                onOpenInquiry(film.title);
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#ff4655] hover:bg-[#e03a48] rounded-sm transition-colors whitespace-nowrap shrink-0 shadow-lg"
            >
              <Film className="w-3.5 h-3.5" />
              <span>Request Festival Screener for this Film</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
