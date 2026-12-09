# Rajaganapathy — Tamil Filmmaker Portfolio

Single-page, mobile-first director portfolio built with **Next.js 15 (App Router, static export) + Three.js + GSAP ScrollTrigger + Tailwind CSS** and a 168-frame WebP scroll-scrubbed `<canvas>` engine.

## Quick Start

```powershell
npm install
npm run dev
```

## 1. Replace the Video & Regenerate Scroll Frames (One Command)

To swap in a new 10–15s Hero clip or a different film master and regenerate all **168 desktop (`1280×544`)** and **168 mobile (`720×900`)** WebP frames + posters:

```powershell
# Default (uses Soorai 1080p master)
npm run frames

# Or pass a custom video path
powershell -ExecutionPolicy Bypass -File scripts/build-frames.ps1 -SourceVideo "Videos\your-new-clip.mp4"
```

*Requires `ffmpeg` on `PATH`. Keeps mobile frames under 3 MB and desktop frames under 8 MB.*

## 2. Change the Palette

Edit the monochrome tokens in `src/styles/tokens.css` (`--bg-obsidian`, `--surface-slate`, `--text-ivory`, `--highlight-yellow`) and `STORY_BEATS` in `src/engine/scrollSequence.ts`.

## 3. Build & Deploy (Vercel / Netlify / Cloudflare Pages)

```powershell
npm run build
```

Deploy the generated **`out/`** static export folder:
- **Vercel:** `npx vercel --prod` (Framework preset: `Next.js`)
- **Netlify:** Build: `npm run build`, Publish directory: `out`
- **Cloudflare Pages:** Build command `npm run build`, Build output directory: `out`
