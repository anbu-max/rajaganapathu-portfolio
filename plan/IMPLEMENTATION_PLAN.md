# Phase 1 — Implementation Plan

## 1. Tech Stack
- **Build Tool:** Vite (`vite` + TypeScript) — minimal bundle (`< 55 KB` gzipped JS+CSS), zero framework hydration overhead.
- **Scroll & Motion:**
  - `gsap` (`ScrollTrigger`) for pinned scroll-sequence progress, scene stacking/dimming, and count-ups.
  - `lenis` initialized **on desktop pointer devices only** (`matchMedia('(pointer: fine)')`), native touch scroll on mobile.
  - Native CSS `@supports (animation-timeline: scroll())` for lightweight progress bars and color-script CSS variable shifts.
- **Fonts:** Self-hosted or `font-display: swap` Google Fonts (`Barlow Condensed` + `Plus Jakarta Sans`).
- **Media Pipeline:** `scripts/build-frames.ps1` (runs `ffmpeg` to generate 168 desktop WebP + 168 mobile WebP frames + 3 crisp poster WebPs from `Soorai_1080p.mp4`).

> [!IMPORTANT]
> **No Direct Movie Hosting / Embed:** Per your instruction (*"don't give the movie directly insite tho give link"*), Scene 4 (*Soorai*) and Scene 5 (*Salaiyora Siruvan*) will display curated high-res poster stills and link directly out to **YouTube** (`https://youtu.be/o7nskM7Zq3o`) and **Instagram** (`https://www.instagram.com/p/C_vPxlfPBGB/`) rather than hosting or playing the full film inside the site.

---

## 2. File Structure

```text
/
├── index.html                    # Semantic HTML5, SEO meta, JSON-LD (Person + VideoObject)
├── package.json
├── vite.config.ts
├── scripts/
│   └── build-frames.ps1          # One-command ffmpeg frame & poster generator
├── public/
│   ├── og-soorai.webp            # 1280×544 Hero Hold Frame (460s wheelchair dawn)
│   ├── posters/
│   │   ├── soorai-hero.webp      # 86s Suruli smoke (Scene 4 poster)
│   │   ├── soorai-night.webp     # 222s 3-man symmetrical room
│   │   └── soorai-dawn.webp      # 460s Wheelchair dawn
│   └── frames/
│       ├── desktop/frame_0001..0168.webp
│       └── mobile/frame_0001..0168.webp
├── src/
│   ├── styles/
│   │   ├── tokens.css            # 6 hex tokens, type scale, easing, safe-area vars
│   │   └── main.css              # Mobile-first 390px layout, sticky scenes, grain, letterbox
│   ├── engine/
│   │   ├── scrollSequence.ts     # <canvas> DPR, 12-frame preload, sliding 20-bitmap cache, 0.15 damping
│   │   ├── motionTier.ts         # FPS monitor (2s), reduced-motion, saveData, deviceMemory
│   │   └── tilt3d.ts             # Pointer tilt (desktop) + scroll 3D perspective (mobile)
│   ├── data/
│   │   └── portfolio.ts          # Verified Knowledge Base facts, sources, dates, WhatsApp brief URL
│   └── main.ts                   # Scene orchestration, count-ups, sticky mobile CTA bar
├── plan/                         # Phase 1 deliverables
├── CLAIMS_LOG.md                 # Every public claim mapped to source & verification date
└── README.md                     # Video swap, 1-command frame regen, grade & deploy guide
```

---

## 3. Performance Budget & Memory Guardrails
- **First Contentful Paint (Fast 4G):** `< 1.5s`
- **Initial Page Weight (before scroll sequence):** `< 1.2 MB` (strictly under `1.5 MB`)
- **First 12 Scroll Frames:** `~180 KB` mobile / `~450 KB` desktop — loaded immediately; rest via `requestIdleCallback` + directional prefetch (`±5` frames).
- **Decoded Bitmap Memory:** Sliding window of `20` `ImageBitmap` objects around the playhead (`bitmap.close()` on evicted frames) to prevent mobile Safari/Android OOM.
- **CLS:** `0` (explicit `aspect-ratio` on all images, `<canvas>`, and proof cards).
- **Lighthouse Mobile Target:** `85+` Performance, `95+` Accessibility & SEO.

---

## 4. Risks & Mitigations

| Risk | Mitigation |
| :--- | :--- |
| **Low-res portraits (`466×686` max)** | Frame portraits inside `460px–480px` 3D cards on desktop + `12fps` grain overlay; never stretch `image copy 3.png` full-bleed on `1440px`. |
| **Mobile Safari `100vh` jump** | Use `100svh` everywhere + `ScrollTrigger.config({ ignoreMobileResize: true })`. |
| **Low-end phone frame drops** | 2-second FPS check in `motionTier.ts`: if avg frame > `24ms`, disable CSS grain/blur; `saveData` or `prefers-reduced-motion` shows static Hero Hold Frame. |
| **Unverified claims** | `CLAIMS_LOG.md` tracks every number (`33,237`, `555K+`, `343K`, `3,465`, `Top 15`) with source & `"as of Dec 2026"`. |

---

## 5. Verification & Test Checklist
- [ ] **Frame budget check:** Verify `public/frames/mobile` `< 3 MB` and `public/frames/desktop` `< 8 MB`.
- [ ] **Real browser responsive test:** Verify `390px`, `768px`, `1440px` — zero horizontal scroll, all touch targets `>= 48px`, sticky Call/WhatsApp bar respects safe-area inset.
- [ ] **Throttled Fast 4G + Lighthouse:** Run Lighthouse mobile audit (`>= 85` Performance, `0` CLS).
- [ ] **Accessibility & Fallbacks:** Test keyboard `Tab` order, visible focus rings, `prefers-reduced-motion: reduce`, and `navigator.connection.saveData`.
- [ ] **Link & CTA check:** Verify `tel:+917339511446`, pre-filled WhatsApp brief URL, YouTube link (`o7nskM7Zq3o`), and Instagram links.
