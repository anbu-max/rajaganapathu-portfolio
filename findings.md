# Findings & Research (`findings.md`)

## 1. Screenshot Diagnosis (`media_1796802270126_2d2edb4b.png`)
- **Problem 1:** The countdown leader was constrained to a `560px` centered box, leaving ~75% of the 1440px viewport as empty black margin. **Fix:** Full-bleed `100vw × 100svh` (`object-fit: cover`) with subtle dark scrim and film-gate corner markers.
- **Problem 2:** No Sound On/Off toggle and no SFX. **Fix:** Persistent Sound toggle in top-left/top-right; Web Audio API synthesized cinema SFX (projector hum/tick on countdown, subtle metallic resonance on `ACTION` hover, crisp percussive *CLACK!* on clapperboard snap).
- **Problem 3:** Intro auto-advanced on countdown end instead of waiting for the user's `ACTION` click. **Fix:** Loop/hold at `1` or `0` after `3` until user clicks `ACTION` (with `Skip` always available for accessibility).

## 2. Awwwards & Skill Insights (`.agent/skills/`)
- **Monet 100 (`100yearsmonet.com`):** Full-screen welcome screen with Sound On/Off toggle, 2-color restraint, museum-grade timeline markers (`2024`, `2025`, `24 HRS`), and bidirectional scroll reveals.
- **Casa Momo (`casamomo.at`):** Generous architectural spacing, hairline dividers, tactile button micro-interactions.
- **Button Choreography (`ui-ux-pro-max` + `animated-scroll-scrollytelling`):**
  - *Enter:* Fade-in + `blur(10px) → 0` at countdown `3`.
  - *Hover:* Magnetic cursor pull + split-curtain/border-beam sweep + subtle audio tick.
  - *Click:* Scale-in compression + shockwave ring + clapperboard *CLACK!* + slow iris/curtain reveal into Hero.
- **Three.js + GSAP:** Use Three.js for real 3D camera/projector light-beam & floating silver dust depth in the Hero (not a flat card), and GSAP ScrollTrigger for pinned 168-frame `<canvas>` scrubbing and left-to-right numbers rail.
