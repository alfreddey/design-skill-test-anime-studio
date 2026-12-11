'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, Play, Pause, Volume2, VolumeX, Maximize2, SkipForward, SkipBack, Subtitles } from 'lucide-react';

interface ReelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ReelCut {
  id: number;
  title: string;
  film: string;
  image: string;
  durationSeconds: number;
  subtitlesEn: string;
  subtitlesJp: string;
}

const REEL_CUTS: ReelCut[] = [
  {
    id: 1,
    title: 'Cut #204: Aurora Over The Floating City',
    film: 'Starlight Sovereign: Nocturne (2025)',
    image: '/images/hero_anime_skyline_1797015860892.jpg',
    durationSeconds: 6,
    subtitlesEn: '“The sky is not empty space; it is a reservoir of light that remembers every lantern lit beneath it.”',
    subtitlesJp: '「空はただの虚空ではない。下で灯されたすべての灯火を記憶する光の器なのだ。」',
  },
  {
    id: 2,
    title: 'Cut #42: Rain Resonances in Neo-Tokyo',
    film: 'Aethelgard: The Rain Architect (2026)',
    image: '/images/film_rain_architect_1797015861573.jpg',
    durationSeconds: 7,
    subtitlesEn: '“When the umbrella turns, we wanted the viewer to feel the chill of water soaking into wool.”',
    subtitlesJp: '「傘を回した瞬間、観客はウールに染み込む冷たい雨の感触を肌で感じるはずだ。」',
  },
  {
    id: 3,
    title: 'Cut #89: High Glider Above Emerald Archipelago',
    film: 'Chronicles of the Wind Lantern (2024)',
    image: '/images/film_wind_lantern_1797015861766.jpg',
    durationSeconds: 6,
    subtitlesEn: '“Hand-painted cumulus clouds in poster gouache create an altitude that CGI mathematics simply cannot capture.”',
    subtitlesJp: '「ポスターカラーで描かれた積乱雲には、CG数理では決して表現できない高度の空気がある。」',
  },
  {
    id: 4,
    title: 'Cut #12: The Drafting Lightbox at Dusk',
    film: 'Studio Kaisei Atelier Archive (Tokyo)',
    image: '/images/studio_atelier_tokyo_1797015862615.jpg',
    durationSeconds: 5,
    subtitlesEn: '“Twenty-four physical drawings for every second of human emotion. That is our unbreakable promise.”',
    subtitlesJp: '「一秒の人間の感情に、二十四枚の生きた原画。それが私たちの約束です。」',
  },
];

export function ReelModal({ isOpen, onClose }: ReelModalProps) {
  const [currentCutIndex, setCurrentCutIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [subtitleLang, setSubtitleLang] = useState<'en' | 'jp'>('en');
  const [frameCounter, setFrameCounter] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Play delicate synth piano note chords using Web Audio API when unmuted
  const playAmbientAnimeChord = React.useCallback((noteIdx: number) => {
    if (isMuted) return;
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Pentatonic dream chords (D minor / Ghibli feel)
      const freqs = [
        [293.66, 349.23, 440.0, 523.25], // D minor add 9
        [261.63, 329.63, 392.0, 493.88], // C major 7
        [220.0, 261.63, 329.63, 392.0],  // A minor 7
        [349.23, 440.0, 523.25, 659.25], // F major 7
      ];
      const chord = freqs[noteIdx % freqs.length];

      chord.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        const startTime = ctx.currentTime + i * 0.08;
        gain.gain.setValueAtTime(0.001, startTime);
        gain.gain.linearRampToValueAtTime(0.04, startTime + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 2.6);
      });
    } catch {
      // Audio not permitted or supported
    }
  }, [isMuted]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Frame counter & cut cycler
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    timerRef.current = setInterval(() => {
      setFrameCounter((prev) => {
        const next = prev + 1;
        // 24 frames per second, cycle every 144 frames (6s)
        if (next >= 144) {
          setCurrentCutIndex((cutIdx) => {
            const nextIdx = (cutIdx + 1) % REEL_CUTS.length;
            playAmbientAnimeChord(nextIdx);
            return nextIdx;
          });
          return 0;
        }
        return next;
      });
    }, 1000 / 24);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isOpen, isPlaying, playAmbientAnimeChord]);

  if (!isOpen) return null;

  const currentCut = REEL_CUTS[currentCutIndex];
  const timeSeconds = Math.floor(frameCounter / 24);
  const timeFrames = frameCounter % 24;
  const timecode = `00:0${currentCutIndex + 1}:0${timeSeconds}:${timeFrames < 10 ? '0' : ''}${timeFrames}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl rounded-md border border-white/20 bg-[#080a0f] overflow-hidden shadow-2xl flex flex-col">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/10 bg-[#0e111a] text-xs font-mono">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff4655] animate-pulse" />
            <span className="text-white font-bold">STUDIO KAISEI · 2026 THEATRICAL MASTER REEL</span>
            <span className="text-white/40 hidden sm:inline">DCI 4K CinemaScope · 24fps</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[#ff4655] font-bold tabular-nums">{timecode}</span>
            <button
              onClick={onClose}
              className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 rounded-sm transition-colors"
              aria-label="Close Cinema Viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cinematic Visual Stage (16:9) */}
        <div className="relative aspect-video w-full bg-black overflow-hidden flex items-center justify-center">
          <Image
            src={currentCut.image}
            alt={currentCut.title}
            fill
            priority
            className="object-cover transition-opacity duration-500"
            sizes="(max-width: 1280px) 100vw, 1200px"
            referrerPolicy="no-referrer"
          />

          {/* Letterbox CinemaScope bars */}
          <div className="absolute top-0 inset-x-0 h-6 sm:h-8 bg-black/95 z-10 pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 h-6 sm:h-8 bg-black/95 z-10 pointer-events-none" />

          {/* Cut Title Tag in Top Left */}
          <div className="absolute top-10 left-6 z-20 font-mono text-xs bg-black/75 backdrop-blur-md px-3 py-1 text-white border border-white/15 rounded-sm">
            <span className="text-[#ff4655] font-semibold">{currentCut.film}</span> · {currentCut.title}
          </div>

          {/* Director Subtitle Box in Bottom Center */}
          {showSubtitles && (
            <div className="absolute bottom-12 inset-x-8 sm:inset-x-16 z-20 text-center pointer-events-none">
              <div className="inline-block px-4 py-2 bg-black/80 backdrop-blur-md rounded-sm border border-white/15 text-xs sm:text-sm font-medium text-white max-w-2xl leading-relaxed shadow-lg">
                {subtitleLang === 'en' ? currentCut.subtitlesEn : currentCut.subtitlesJp}
              </div>
            </div>
          )}

          {/* Click to Pause/Play overlay */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 hover:bg-black/10 transition-colors group"
            aria-label={isPlaying ? 'Pause Reel' : 'Play Reel'}
          >
            {!isPlaying && (
              <div className="w-16 h-16 rounded-full bg-[#ff4655]/90 text-white flex items-center justify-center shadow-2xl">
                <Play className="w-7 h-7 fill-current ml-1" />
              </div>
            )}
          </button>
        </div>

        {/* Bottom Playback Controls */}
        <div className="px-6 py-4 bg-[#0e111a] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          {/* Left: Play/Pause and Cut Navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 text-white hover:text-[#ff4655] transition-colors"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            </button>

            <button
              onClick={() => {
                const prevIdx = (currentCutIndex - 1 + REEL_CUTS.length) % REEL_CUTS.length;
                setCurrentCutIndex(prevIdx);
                setFrameCounter(0);
                playAmbientAnimeChord(prevIdx);
              }}
              className="p-1.5 text-white/60 hover:text-white transition-colors"
              aria-label="Previous Cut"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                const nextIdx = (currentCutIndex + 1) % REEL_CUTS.length;
                setCurrentCutIndex(nextIdx);
                setFrameCounter(0);
                playAmbientAnimeChord(nextIdx);
              }}
              className="p-1.5 text-white/60 hover:text-white transition-colors"
              aria-label="Next Cut"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            {/* Cut Indicators */}
            <div className="flex items-center gap-1.5 ml-2">
              {REEL_CUTS.map((cut, idx) => (
                <button
                  key={cut.id}
                  onClick={() => {
                    setCurrentCutIndex(idx);
                    setFrameCounter(0);
                    playAmbientAnimeChord(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    currentCutIndex === idx ? 'w-6 bg-[#ff4655]' : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Jump to cut ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right: Sound, Subtitles & Language */}
          <div className="flex items-center gap-4 text-white/70">
            {/* Subtitles Toggle */}
            <button
              onClick={() => setShowSubtitles(!showSubtitles)}
              className={`flex items-center gap-1 px-2 py-1 rounded-sm border transition-colors ${
                showSubtitles ? 'text-[#ff4655] border-[#ff4655]/40 bg-[#ff4655]/10' : 'text-white/40 border-white/10'
              }`}
            >
              <Subtitles className="w-3.5 h-3.5" />
              <span>Commentary</span>
            </button>

            {showSubtitles && (
              <button
                onClick={() => setSubtitleLang(subtitleLang === 'en' ? 'jp' : 'en')}
                className="px-2 py-1 text-white hover:text-[#ff4655] transition-colors border border-white/10 rounded-sm"
              >
                {subtitleLang === 'en' ? 'EN / 日本語' : '日本語 / EN'}
              </button>
            )}

            {/* Audio Toggle */}
            <button
              onClick={() => {
                const newMute = !isMuted;
                setIsMuted(newMute);
                if (!newMute) {
                  playAmbientAnimeChord(currentCutIndex);
                }
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-sm border transition-colors ${
                !isMuted ? 'text-amber-400 border-amber-400/40 bg-amber-400/10' : 'text-white/40 border-white/10'
              }`}
            >
              {!isMuted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{!isMuted ? 'Film Audio: On' : 'Unmute Audio'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
