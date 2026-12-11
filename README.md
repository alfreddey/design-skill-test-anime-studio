# STUDIO KAISEI (スタジオ回星) — Anime Production & Film Atelier

An atelier landing page and interactive showcase for **Studio Kaisei**, an anime production house based in Kanda-Surugadai, Tokyo. The studio is dedicated to preserving the craft of hand-drawn keyframe animation (原画 Genga) combined with cinematic volumetric compositing (撮影 Satsuei).

---

## Visual Showcase & Screenshots

### 1. Hero Establishing Matte — Celestial City at Dawn
*Theatrical establishing matte shot featuring the celestial floating city, glowing festival lanterns, and twilight aurora borealis.*

![Studio Kaisei Celestial City Establishing Matte](public/images/hero_anime_skyline_1797015860892.jpg)

---

### 2. The Genga Lightbox — Hand-Drawn Keyframe (Pencil on Paper)
*Authentic Japanese animation layout sheet with blue shadow guides, red motion arc lines, and timing annotations.*

![Studio Kaisei Authentic Genga Layout Sheet](public/images/anime_genga_sketch_1797015862692.jpg)

---

### 3. Theatrical Feature: *Aethelgard: The Rain Architect*
*Cinematic frame in Neo-Tokyo with volumetric rain reflections, steam clockwork tower, and anamorphic lighting.*

![The Rain Architect Film Still](public/images/film_rain_architect_1797015861573.jpg)

---

### 4. Theatrical Feature: *Chronicles of the Wind Lantern*
*Ghibli-inspired daytime flight sequence over an emerald archipelago with hand-painted poster gouache cumulus clouds.*

![Chronicles of the Wind Lantern Film Still](public/images/film_wind_lantern_1797015861766.jpg)

---

### 5. Inside the Tokyo Atelier — Master Director Drafting Table
*Documentary photograph of the drafting lightbox desk, storyboard paper sheets, and gouache swatches in Tokyo.*

![Studio Kaisei Tokyo Atelier Workspace](public/images/studio_atelier_tokyo_1797015862615.jpg)

---

## Interactive Features

- **Interactive Genga Lightbox**: An interactive comparison scrubber that allows users to drag between the raw 2B graphite keyframe (`A14`) and the finished 4K composited film frame, complete with drafting lightbox illumination toggle and exposure sheet breakdown.
- **Theatrical Master Reel Cinema Player**: A simulated 24fps cinema viewer with live timecode, cut cycling, director commentary subtitles (English / Japanese toggle), and procedural ambient chord synthesis using the Web Audio API.
- **Production Archive Modals**: Deep-dive credits, camera aspect ratios (2.39:1 CinemaScope / 1.85:1 Flat), audio mix formats, and festival laurel records for every release.
- **Distribution & Career Inquiries**: Split workflow for international festival screeners/licensing inquiries and animator portfolio submissions (Genga, Douga, Bijutsu, Satsuei).

---

## Design System & Philosophy

Built adhering to the **design-skill** and **frontend-design** guidelines:
- **60-30-10 Color Budget**:
  - `60%`: Deep obsidian canvas (`#080a0f` / `#07090e`)
  - `30%`: Structural slate surfaces & hairline framing (`#10131d` / `#121522` / `rgba(255,255,255,0.08)`)
  - `10%`: High-intent anime cinnabar focal accent (`#ff4655`) and warm cel gold (`#f4a261`)
- **Zero-Pill Metadata Discipline**: Clean, unboxed metadata separated by quiet typographic bullets (`·`).
- **Strict 3-Zone Top Bar Contract**: Single-element wordmark, 5 single-line navigation links, and 1 primary screening action.
- **Tabular Figures (`tabular-nums`)**: Tabular alignment for exposure sheet frame counters, timecodes, and production statistics.

---

## Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **UI & Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Motion**: [Motion](https://motion.dev/)
- **Sound**: Web Audio API (real-time procedural anime score chord generator)
- **Language**: TypeScript

---

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.
