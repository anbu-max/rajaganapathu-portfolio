# Task Plan — Rajaganapathy Awwwards Redesign (`task_plan.md`)

## Protocol 0: Initialization
- [x] Remove old site code (`src/`, `.next/`, `out/`) while preserving `public/`, `Images/`, `Videos/`, `.agent/skills/`
- [x] Initialize `gemini.md`, `task_plan.md`, `findings.md`, `progress.md`

## Phase 1: B — Blueprint (Current — Awaiting Approval)
- [x] Audit screenshot feedback (`media_1796802270126_2d2edb4b.png`)
- [x] Research Awwwards-level intro, SFX, Three.js, and GSAP patterns from `.agent/skills/`
- [ ] User answers 5 Discovery/Confirmation questions and approves Blueprint

## Phase 2: L — Link
- [ ] Verify all media paths in `public/intro/`, `public/frames/`, `public/images/`, `public/posters/`
- [ ] Verify Web Audio API SFX synthesizer / audio cues (reel spin, countdown tick, button hover/click, clapperboard CLACK)

## Phase 3: A — Architect
- [ ] Full-screen (`100vw × 100svh`) `CinemaIntro`:
  1. 1.5s–2s full-screen spinning aperture / 35mm reel
  2. Full-screen `6, 5, 4, 3, 2, 1` countdown leader (`object-fit: cover`)
  3. At `3`, `ACTION` button fades in with magnetic/cinematic hover effect + distinct click shockwave
  4. On `ACTION` click ONLY: transparent chroma-keyed clapperboard snaps shut + *CLACK!* SFX + opens slowly to reveal the full-bleed Hero
  5. Persistent Sound On / Off pill
- [ ] Three.js 3D Hero stage + GSAP ScrollTrigger choreography (left-to-right numbers, laurel trust badges, theater proof, 168-frame `<canvas>` scrub, B&W film cards, compact retro-modern footer)

## Phase 4: S — Stylize & Verify
- [ ] Visual inspection in Playwright at `390px`, `768px`, `1440px`
- [ ] Confirm zero console errors, zero horizontal overflow, Lighthouse check

## Phase 5: T — Trigger
- [ ] Export static `out/` ready for Vercel / Netlify / Cloudflare Pages
