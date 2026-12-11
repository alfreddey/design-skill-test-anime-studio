'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Layers, Sliders, Eye, Sun, Sparkles, CheckCircle2 } from 'lucide-react';

export function GengaLightbox() {
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'slider' | 'side-by-side'>('slider');
  const [lightboxGlow, setLightboxGlow] = useState<boolean>(false);
  const [selectedLayer, setSelectedLayer] = useState<'all' | 'pencil' | 'timing' | 'final'>('all');

  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const clamped = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(clamped);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleTouchStart = () => setIsDragging(true);

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        handleMove(e.clientX);
      }
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging && e.touches[0]) {
        handleMove(e.touches[0].clientX);
      }
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMove]);

  return (
    <section id="genga" className="py-20 lg:py-28 border-b border-white/8 bg-[#07090e] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#ff4655] mb-2">
              The Lightbox Experience · 原画から撮影へ
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Pencil on Paper to Final Composited Frame
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/70 max-w-2xl">
              Explore the anatomy of a single cut. Drag the interactive scrubber to reveal the conversion
              from raw 2B graphite keyframe (原画 Genga) with animation timing curves to the fully composited
              theatrical frame (撮影 Satsuei).
            </p>
          </div>

          {/* Interactive controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setLightboxGlow(!lightboxGlow)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                lightboxGlow
                  ? 'bg-amber-400/20 text-amber-300 border-amber-400/40'
                  : 'bg-white/5 text-white/70 border-white/10 hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>{lightboxGlow ? 'Lightbox Light: ON' : 'Drafting Lightbox: OFF'}</span>
            </button>

            <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-sm">
              <button
                onClick={() => setViewMode('slider')}
                className={`px-3 py-1 text-xs font-mono rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'slider' ? 'bg-[#ff4655] text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                Split Scrubber
              </button>
              <button
                onClick={() => setViewMode('side-by-side')}
                className={`px-3 py-1 text-xs font-mono rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'side-by-side' ? 'bg-[#ff4655] text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                Side by Side
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Comparison Viewport */}
        {viewMode === 'slider' ? (
          <div
            ref={containerRef}
            className={`relative aspect-video w-full max-w-5xl mx-auto rounded-md overflow-hidden select-none border border-white/15 cursor-ew-resize transition-shadow duration-300 ${
              lightboxGlow ? 'shadow-[0_0_50px_rgba(255,200,100,0.25)] ring-2 ring-amber-300/30' : 'shadow-2xl'
            }`}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            onClick={(e) => handleMove(e.clientX)}
          >
            {/* Background Layer: Final Composited Frame (Satsuei) */}
            <div className="absolute inset-0 w-full h-full bg-[#0a0d14]">
              <Image
                src="/images/film_rain_architect_1797015861573.jpg"
                alt="Composited animation frame (Satsuei)"
                fill
                className="object-cover"
                sizes="(max-width: 1280px) 100vw, 1200px"
                priority
                referrerPolicy="no-referrer"
              />
              {/* Satsuei metadata label */}
              <div className="absolute bottom-4 right-4 z-10 font-mono text-xs bg-black/80 backdrop-blur-md px-3 py-1.5 text-white/90 border border-white/15 rounded-sm flex items-center gap-2 pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-[#ff4655]" />
                <span>SATSUEI: 4K Composited Film Frame</span>
              </div>
            </div>

            {/* Foreground Layer (Clipped): Raw Genga Pencil Layout */}
            <div
              className="absolute inset-0 h-full overflow-hidden will-change-[clip-path]"
              style={{
                clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
              }}
            >
              <div
                className={`absolute inset-0 w-full h-full transition-colors ${
                  lightboxGlow ? 'genga-paper-bg brightness-105' : 'bg-[#e8e4dc]'
                }`}
              >
                <Image
                  src="/images/anime_genga_sketch_1797015862692.jpg"
                  alt="Raw anime key animation sketch (Genga)"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  priority
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Genga metadata label */}
              <div className="absolute bottom-4 left-4 z-10 font-mono text-xs bg-black/80 backdrop-blur-md px-3 py-1.5 text-white/90 border border-white/15 rounded-sm flex items-center gap-2 pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <span>GENGA: Keyframe A14 (Graphite & Pegs)</span>
              </div>
            </div>

            {/* Divider Handle Line */}
            <div
              className="absolute top-0 bottom-0 z-20 w-0.5 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-slate-900 shadow-xl flex items-center justify-center font-bold text-[10px] uppercase tracking-tighter">
                <Sliders className="w-3.5 h-3.5 text-[#ff4655]" />
              </div>
            </div>

            {/* Center prompt if not interacting */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 font-mono text-[11px] bg-black/75 backdrop-blur-md px-3 py-1 text-white/80 border border-white/15 rounded-sm pointer-events-none">
              Drag scrubber or click to compare ({Math.round(sliderPos)}% Genga)
            </div>
          </div>
        ) : (
          /* Side by Side Mode */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Genga Card */}
            <div className="rounded-md border border-white/15 overflow-hidden bg-[#12151e] shadow-xl">
              <div className="relative aspect-video w-full bg-[#e8e4dc]">
                <Image
                  src="/images/anime_genga_sketch_1797015862692.jpg"
                  alt="Raw anime key animation sketch (Genga)"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 font-mono text-[11px] bg-black/80 px-2.5 py-1 text-blue-300 rounded-sm">
                  Layer 01 · Genga Layout
                </div>
              </div>
              <div className="p-4 text-xs font-mono text-white/70">
                <div className="text-white font-semibold">Key Animator: Toru Ishikawa</div>
                <div className="text-white/40 mt-1">Pencil: 2B Mitsubishi Hi-Uni · 3s / 24fps hold</div>
              </div>
            </div>

            {/* Satsuei Card */}
            <div className="rounded-md border border-white/15 overflow-hidden bg-[#12151e] shadow-xl">
              <div className="relative aspect-video w-full bg-[#0a0d14]">
                <Image
                  src="/images/film_rain_architect_1797015861573.jpg"
                  alt="Composited animation frame (Satsuei)"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 font-mono text-[11px] bg-black/80 px-2.5 py-1 text-[#ff4655] rounded-sm">
                  Layer 04 · Final Compositing
                </div>
              </div>
              <div className="p-4 text-xs font-mono text-white/70">
                <div className="text-white font-semibold">Director of Photography: Renjiro Sato</div>
                <div className="text-white/40 mt-1">Multi-pass Volumetric Mist & 35mm Grain Emulsion</div>
              </div>
            </div>
          </div>
        )}

        {/* Exposure Sheet (タイムシート) Technical Breakdown Box */}
        <div className="mt-12 max-w-5xl mx-auto rounded-md border border-white/10 bg-[#0d1017] p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
            <div>
              <span className="text-xs font-mono text-[#ff4655] uppercase tracking-wider">
                Production Sheet Inspection · 制作タイムシート
              </span>
              <h3 className="text-lg font-bold text-white tracking-tight mt-0.5">
                Cut #14 Breakdown: Dynamic Slash & Rain Dispersion
              </h3>
            </div>
            <div className="text-xs font-mono text-white/50">
              Timing: <span className="text-white font-bold">72 Frames @ 24fps</span> (3.0s total)
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-4 rounded-sm bg-white/[0.02] border border-white/5">
              <div className="text-blue-400 font-semibold mb-1">A-Cell: Key Movement</div>
              <div className="text-white/80">Keyframe A14 on 2s (every 2 frames)</div>
              <div className="text-white/40 mt-2 text-[11px]">Primary character silhouette and sword trajectory</div>
            </div>

            <div className="p-4 rounded-sm bg-white/[0.02] border border-white/5">
              <div className="text-red-400 font-semibold mb-1">Red Lines: Motion Smear</div>
              <div className="text-white/80">Arc trace 14-2 to 14-3</div>
              <div className="text-white/40 mt-2 text-[11px]">Directional velocity streaks indicating speed</div>
            </div>

            <div className="p-4 rounded-sm bg-white/[0.02] border border-white/5">
              <div className="text-amber-300 font-semibold mb-1">BG Art: Wet Pavement</div>
              <div className="text-white/80">Layer BG-03 (Poster color)</div>
              <div className="text-white/40 mt-2 text-[11px]">Hand-painted acrylic gouache with water puddles</div>
            </div>

            <div className="p-4 rounded-sm bg-white/[0.02] border border-white/5">
              <div className="text-[#ff4655] font-semibold mb-1">Satsuei: Volumetric FX</div>
              <div className="text-white/80">Multi-pass rain streaks</div>
              <div className="text-white/40 mt-2 text-[11px]">Raytraced lighting with authentic anamorphic flare</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
