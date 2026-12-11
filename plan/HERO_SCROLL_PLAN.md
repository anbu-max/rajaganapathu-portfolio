# Hero Scroll Animation & Red-Hat Visual Audit Plan

**Branch:** `feat/animated-hero-section`  
**Source Frames:** `public/Hero scrool animation/ezgif-frame-001.png` .. `ezgif-frame-250.png` (250 × `1280×720`)

## 1. Frame Optimization & Watermark-Safe Crop
- Sample **168 evenly spaced frames** across the 250 source PNGs (`frame_0001.webp` .. `frame_0168.webp`).
- Apply `crop=1180:664:40:14` to cleanly remove the bottom-right corner mark while preserving 16:9 composition.
- Encode two progressive sets:
  - **Desktop:** `1200px` wide WebP (`q=78`) → `public/frames/hero-desktop/` (`< 6 MB`)
  - **Mobile:** `680px` wide WebP (`q=72`) → `public/frames/hero-mobile/` (`< 2.5 MB`)

## 2. Scroll-Scrubbed Canvas Engine (`HeroScrollSequence.tsx`)
- `360svh` scroll runway with sticky `100vw × 100svh` `<canvas>` (`devicePixelRatio` aware, `cover` fit).
- Preload first 12 frames immediately; stream remaining 156 frames in `requestIdleCallback` using `createImageBitmap`.
- Lerp damping (`current += (target - current) * 0.15`), redrawing only when rounded frame index changes, paused off-screen.

## 3. 3D Cinematography & React Bits Overlays
- **Three.js (`HeroThreeAtmosphere.tsx`):** Dual-axis anamorphic lens rings, 35mm reticle ticks, and cinema-gold dust motes synced to scroll & pointer.
- **React Bits (`MaskedHeading`, `BlurText`, `Magnet`):** 4 scroll-choreographed editorial beats:
  1. `0%–22%`: **RAJAGANAPATHY** (`MaskedHeading`) · *Tamil Filmmaker · Chennai*
  2. `24%–52%`: *24-Hour Shoots · Reverse-Order Directing*
  3. `54%–78%`: *6.8M+ Views · Soorai · Salaiyora Siruvan · Jannalkaaran*
  4. `80%–100%`: **DIRECTOR** hold lockup + `Explore His Films ↓` & `Book a Shoot ↗`

## 4. Red-Hat Visual Audit (`ui-ux-pro-max` `design-review`)
- Inspect live renders in Playwright across `375×812`, `768×1024`, and `1440×900`.
- Verify nav contrast over dark/bright frames, text legibility, zero horizontal overflow, and zero console errors.
