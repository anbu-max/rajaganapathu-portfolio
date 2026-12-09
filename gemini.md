# Project Constitution — Rajaganapathy Director Portfolio (`gemini.md`)

**Protocol:** B.L.A.S.T. + A.N.T. 3-Layer Architecture  
**Status:** Protocol 0 Initialized — Phase 1 (Blueprint) Awaiting Approval

---

## 1. Architectural Invariants (Law)
1. **Stack:** Next.js 15 (App Router, static export `output: 'export'`), Three.js (WebGL 3D depth/scenes), GSAP + ScrollTrigger (scroll choreography), Tailwind CSS, Web Audio API (opt-in Sound On/Off SFX).
2. **Palette:** Strictly **Monochrome Black (`#08080A`) & White (`#F5F5F2`)** as the two major colors, with **Cinema Yellow (`#F2D024`)** used sparingly for highlights only. Zero orange, brown, green, or blue background washes. Zero noisy grain overlays.
3. **Full-Screen Immersion:** The Intro (`Spin → 6–0 Full-Screen Countdown → ACTION → Chroma-Keyed Clapperboard → Slow Hero Reveal`) MUST occupy `100vw × 100svh` edge-to-edge—never a small centered box.
4. **Action-Gated Clapperboard:** The clapperboard cut-out animation triggers **only when the user clicks `ACTION`** (not auto-skipping before click), snapping shut and opening to slowly reveal the Hero section.
5. **Sound System (SFX):** Sound On / Sound Off toggle visible from frame 1; synthesized/sampled film-leader ticks, hover resonance, and clapperboard *CLACK!* snap on click.
6. **Truth & Trust Rules:** Use ONLY verified facts, numbers, and credits from the Knowledge Base and `CLAIMS_LOG.md`. External links only for films (`Soorai`, `Salaiyora Siruvan`, `Jannalkaaran`)—no full movie hosted inside the site.

---

## 2. Data Schema (Input → Output)

```json
{
  "PortfolioPayload": {
    "director": {
      "name": "Rajaganapathy",
      "role": "Tamil Filmmaker",
      "phone": "+91 733 951 1446",
      "email": "rajaganapathy435@gmail.com",
      "instagram": "@rajaganapathy_01",
      "followers": 3465,
      "posts": 68,
      "snapshotDate": "Dec 2026"
    },
    "stats": [
      { "value": "24 hrs", "label": "Soorai Principal Shoot" },
      { "value": "33,237+", "label": "YouTube Views (Soorai)" },
      { "value": "555K+", "label": "IG Reel Likes" },
      { "value": "Top 15", "label": "SAF Film Academy · VR Chennai" },
      { "value": "8,866+", "label": "Jannalkaaran Views (LIGHTZ ÖN)" }
    ],
    "films": [
      { "id": "soorai", "year": "2025", "role": "Director", "url": "https://youtu.be/o7nskM7Zq3o" },
      { "id": "salaiyora-siruvan", "role": "Director", "url": "https://www.instagram.com/p/C_vPxlfPBGB/" },
      { "id": "jannalkaaran", "year": "2024", "role": "Associate Director & Cast", "url": "https://youtu.be/UvH5DFJLq3o" }
    ],
    "assets": {
      "countdownVideo": "/intro/countdown-6to0.mp4",
      "clapperFrames": "/intro/clapper/f_0001..0067.webp",
      "scrollFramesDesktop": "/frames/desktop/frame_0001..0168.webp",
      "scrollFramesMobile": "/frames/mobile/frame_0001..0168.webp",
      "images": ["hero-portrait.webp", "about-portrait.webp", "theater-screening.webp", "screening-proof.webp"],
      "posters": ["soorai-bw-poster.webp", "soorai-hero.webp", "soorai-dawn.webp"]
    }
  }
}
```
