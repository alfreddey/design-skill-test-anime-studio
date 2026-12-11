'use client';

import React from 'react';
import { ArrowUp, Film } from 'lucide-react';

interface FooterProps {
  onOpenReel: () => void;
  onOpenInquiry: (tab: 'screening' | 'recruitment') => void;
}

export function Footer({ onOpenReel, onOpenInquiry }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#06080c] text-white/60 text-xs">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-12 border-b border-white/10">
          {/* Brand & Studio Location */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-baseline gap-2.5 text-lg font-bold tracking-tight text-white">
              <span className="text-[#ff4655] font-black tracking-wider">KAISEI</span>
              <span className="text-white/90 text-sm font-medium tracking-widest">STUDIO</span>
              <span className="text-white/40 text-xs font-normal">株式会社スタジオ回星</span>
            </div>

            <p className="text-white/70 max-w-sm leading-relaxed text-xs">
              Tokyo animation production atelier dedicated to theatrical feature filmmaking, hand-drawn keyframe
              preservation, and cinematic light compositing.
            </p>

            <div className="font-mono text-[11px] text-white/40 space-y-1">
              <div>Atelier 01: 2-14 Kanda-Surugadai, Chiyoda-ku, Tokyo 101-0062, Japan</div>
              <div>Archive Vault: Mitaka Film Center, Tokyo</div>
            </div>
          </div>

          {/* Nav Links Column 1: Filmography */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
              Theatrical Slate
            </div>
            <ul className="space-y-2 font-medium">
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  Aethelgard (2026)
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  Wind Lantern (2024)
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  Nocturne OVA (2025)
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenReel}
                  className="text-[#ff4655] hover:underline transition-all"
                >
                  Master Reel 2026
                </button>
              </li>
            </ul>
          </div>

          {/* Nav Links Column 2: Studio & Pipeline */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
              Craft & Atelier
            </div>
            <ul className="space-y-2 font-medium">
              <li>
                <a href="#genga" className="hover:text-white transition-colors">
                  Genga Lightbox
                </a>
              </li>
              <li>
                <a href="#pipeline" className="hover:text-white transition-colors">
                  Kaisei Method
                </a>
              </li>
              <li>
                <a href="#atelier" className="hover:text-white transition-colors">
                  Tokyo Studio
                </a>
              </li>
              <li>
                <a
                  href="#recruitment"
                  onClick={() => onOpenInquiry('recruitment')}
                  className="hover:text-white transition-colors"
                >
                  Careers & Portfolios
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Theatrical Inquiries */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
              Distribution Desk
            </div>
            <p className="text-[11px] text-white/50 leading-relaxed">
              For theatrical bookings, museum exhibition retrospectives, and DCP master screeners:
            </p>
            <button
              onClick={() => onOpenInquiry('screening')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 rounded-sm transition-colors"
            >
              <Film className="w-3.5 h-3.5 text-[#ff4655]" />
              <span>Contact Distribution Liaison</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-white/40">
          <div>
            © {new Date().getFullYear()} Studio Kaisei Co., Ltd. (株式会社スタジオ回星). All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span>Tokyo · Annecy · Locarno</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-white/60 hover:text-white transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
