---
name: animated-scroll-scrollytelling
description: Guidelines for Next.js + Three.js + GSAP ScrollTrigger scroll-scrubbed canvas sequences, preloader curtains, and 60fps mobile-first choreography. Use when building scrollytelling landing pages.
---

# Animated Scroll & Scrollytelling

1. **Canvas Sequence:** Preload first 12 frames immediately; stream remaining frames in idle time with a 20-bitmap sliding window and `0.15` damping.
2. **3D Depth:** Use Three.js for lightweight atmospheric particles/lighting in the hero, with automatic WebGL fallback.
3. **Timing:** Preloader curtain `<= 1s`; single easing `cubic-bezier(0.22, 1, 0.36, 1)`; animate only `transform` and `opacity`.
