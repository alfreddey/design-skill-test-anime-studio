'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Film, Sparkles } from 'lucide-react';

interface TopBarProps {
  onOpenReel: () => void;
  onOpenInquiry: (defaultTab?: 'screening' | 'recruitment') => void;
}

export function TopBar({ onOpenReel, onOpenInquiry }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#080a0f]/90 backdrop-blur-md border-b border-white/8 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 lg:px-8 h-18">
        {/* Zone 1: Single text element wordmark */}
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          <span className="text-[#ff4655] font-black tracking-wider">KAISEI</span>
          <span className="text-white/90 text-sm font-medium tracking-widest hidden sm:inline">STUDIO</span>
          <span className="text-white/40 text-xs font-normal tracking-normal hidden md:inline">スタジオ回星</span>
        </Link>

        {/* Zone 2: 4-5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-widest font-semibold text-white/70">
          <a
            href="#works"
            className="hover:text-white transition-colors hover:underline underline-offset-8 decoration-[#ff4655] whitespace-nowrap shrink-0"
          >
            Works & Slate
          </a>
          <a
            href="#pipeline"
            className="hover:text-white transition-colors hover:underline underline-offset-8 decoration-[#ff4655] whitespace-nowrap shrink-0"
          >
            The Craft
          </a>
          <a
            href="#genga"
            className="hover:text-white transition-colors hover:underline underline-offset-8 decoration-[#ff4655] whitespace-nowrap shrink-0"
          >
            Genga Lightbox
          </a>
          <a
            href="#atelier"
            className="hover:text-white transition-colors hover:underline underline-offset-8 decoration-[#ff4655] whitespace-nowrap shrink-0"
          >
            Atelier
          </a>
          <a
            href="#recruitment"
            className="hover:text-white transition-colors hover:underline underline-offset-8 decoration-[#ff4655] whitespace-nowrap shrink-0"
          >
            Careers
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onOpenInquiry('screening')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#ff4655] hover:bg-[#e03a48] active:scale-[0.98] transition-all rounded-sm shadow-sm whitespace-nowrap shrink-0"
          >
            <Film className="w-3.5 h-3.5" />
            <span>Screening Inquiry</span>
          </button>

          {/* Mobile hamburger toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white/80 hover:text-white hover:bg-white/5 rounded-sm"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#080a0f] px-6 py-6 flex flex-col gap-4 text-sm font-medium text-white/80 animate-in fade-in slide-in-from-top-2 duration-200">
          <a
            href="#works"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-[#ff4655] transition-colors"
          >
            Works & Slate
          </a>
          <a
            href="#pipeline"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-[#ff4655] transition-colors"
          >
            The Craft & Pipeline
          </a>
          <a
            href="#genga"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-[#ff4655] transition-colors"
          >
            Genga Lightbox
          </a>
          <a
            href="#atelier"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-[#ff4655] transition-colors"
          >
            Atelier Tokyo
          </a>
          <a
            href="#recruitment"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 hover:text-[#ff4655] transition-colors"
          >
            Careers & Recruitment
          </a>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReel();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-white/15 rounded-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#ff4655]" />
              <span>Watch 2026 Studio Reel</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry('screening');
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-white bg-[#ff4655] hover:bg-[#e03a48] rounded-sm"
            >
              <Film className="w-3.5 h-3.5" />
              <span>Screening Inquiry</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
