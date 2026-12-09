---
name: award-scroll-storytelling
description: Creative-director playbook for award-level, mobile-first scroll websites. Use whenever planning or building a hero, portfolio, film, or brand site that uses scroll-scrubbed video (video to image-sequence), 3D depth, stacked scenes, fade in/out choreography, infinite/marquee scroll, or any scroll-linked motion. Also use for CTA/button/copy placement, color scripting, and psychology-driven section design. Consult it at the start of every scene and again before finishing.
---

# Award-style scroll storytelling (mobile-first)

Evidence tags used below: [V] = verified from a source listed at the end, as of Dec 2026. [C] = craft convention used by studios (a sensible default, not a study). [J] = my judgment; test it.

## 0. How to use this skill (the creative-director loop)

For EVERY scene, answer these before writing code:

1. What should the visitor FEEL here? (one emotion)
2. What psychological mechanism produces it? (section 7)
3. What is the ONE motion that proves it? (section 3)
4. What is the thumb doing here? (section 8)
5. What does it cost on a mid-range phone? (section 5)
6. What happens with reduced motion, slow network, low memory?

Then propose three options per scene at three effort levels and pick by budget:

- Level 1: CSS only (scroll-driven CSS, clip-path, transforms)
- Level 2: JS (GSAP ScrollTrigger, canvas, Lenis on desktop)
- Level 3: WebGL/shaders (only for the single signature moment, with a fallback)

Core rules:

- The footage or product is the star. Motion has a job: reveal, focus, connect, or reward. If it does none, cut it.
- ONE signature moment per page (usually the scroll-scrubbed sequence). Everything else stays quiet and disciplined.
- Never hijack or lock scroll. Users must always be able to leave.
- Everything works with native touch scroll first. Enhancements layer on.

## 1. What award jurors reward (context)

- Awwwards named OFF+BRAND.'s Lando Norris site its Site of the Year for 2025 [V]. Other studios of that tier (Lusion, Resn, Immersive Garden, Monogrid, Zajno) share a pattern: a clear concept, cinematic pacing, craft in the details, and fast performance. [J]
- Case studies from that tier (OFF+BRAND.'s Aether 1) show GSAP-driven animation, infinite scroll, particles, and audio-reactive WebGL [V]. Aether 1 also won a Webflow award for best animated experience [V].
- Lesson from the same case study: predicting scroll velocity to trigger transitions proved unreliable and caused broken scroll states and confusing browser history [V]. Prefer scrubbing (progress-linked) over velocity-triggered jumps.
- Jurors judge design, usability, creativity, and content. Usability on a phone counts as much as the wow. (Check the current criteria and weights at awwwards.com; I did not verify the weights.)

## 2. SIGNATURE TECHNIQUE: video to image sequence to scroll-scrubbed canvas

### 2.1 Why frames, not a <video> seek

Scrubbing a video element by changing currentTime is jumpy because browsers seek to keyframes. Studios such as Zajno moved from HTML5 video to frame sequences drawn on canvas for exact control and smoother scrubbing, with background loading and caching [V]. GSAP also ships a helper that scrubs an array of images to a canvas with ScrollTrigger [V].

### 2.2 Prepare the footage (do this before extracting)

1. Inspect: ffprobe for resolution, fps, duration. Look at real frames.
2. Isolate the film: if the source is a reel with split screens, watermarks, subtitles or UI, crop to only the picture you want. Find the crop by checking where row brightness changes sharply, then verify visually.
3. Cut to the segment that scrolls well (see 2.3). Detect shots:
   `ffmpeg -i in.mp4 -vf "select='gt(scene,0.3)',showinfo" -f null -`
4. Drop dead frames (pure black, fades, title cards) unless used on purpose.
5. Keep the grade consistent; if footage mixes cold night shots and warm day shots, plan the page palette around the transition (see section 9).

### 2.3 Choose footage that scrubs well [J]

- Slow, continuous motion (push-ins, slow pans, a face turning) reads beautifully when scrubbed. Fast whip-pans and strobing look broken.
- Hard cuts are fine at beat changes; avoid many per second.
- Centered or thirds-aligned subject, so the canvas crop works on both portrait and landscape.
- Reserve 25% of the scroll for hold frames at key beats (the face, the title, the reveal) so the viewer gets a pause.
- 3 to 8 seconds of source is plenty per sequence. Prefer several short sequences over one long one.

### 2.4 Extract and encode

- Frame count: 60 to 150 frames per sequence is the practical sweet spot [V: Framer's Sequencer guidance]. Do not exceed about 150 per sequence on mobile. Interpolation (section 2.5) smooths the gaps.
- Format: WebP (or AVIF if supported). Quality 60 to 75.
- Two sets: desktop (about 1280px on the long side) and mobile (about 540 to 720px wide, portrait or square crop). Choose with matchMedia plus `navigator.connection.saveData`.
- Budget [J]: mobile set under 3 MB, desktop under 8 MB. The first 12 to 20 frames (about 600 KB) must be enough to start.
- Example:
  `ffmpeg -ss 0 -t 6 -i in.mp4 -vf "crop=720:734:0:0,fps=24,scale=1280:-2" -c:v libwebp -quality 70 frames/f_%04d.webp`
  then repeat with `scale=640:-2`, lower fps (for example 18), and lower quality for the mobile set.
- Memory warning [C]: a decoded frame costs width x height x 4 bytes. 720x1280 is about 3.5 MB each, so 150 frames could need about 530 MB. Keep decoded bitmaps in a sliding window (about 20 around the playhead) and release the rest, or use smaller mobile frames.

### 2.5 Engine rules

- Draw to a <canvas> (not by swapping <img>), handle devicePixelRatio, draw with cover-fit.
- Map scroll progress to frame with a damped value, not the raw one:
  `current += (target - current) * 0.12 to 0.18` inside requestAnimationFrame, so scrubbing feels like video.
- Redraw only when the rounded frame index changes. Stop the loop when the section is off screen.
- Load: first 12 frames immediately, the rest in idle time, in a parallel queue [V: Zajno loaded in background]. Preload in the scroll direction (Zajno preloaded about 5 frames ahead going down and behind going up) [V]. Use createImageBitmap where available.
- Show a poster frame until ready. No loader longer than about 1 second.
- Pin the canvas with `position: sticky` inside a tall wrapper (about 300 to 500svh) or with ScrollTrigger pin.
- Captions: fade in/out by scroll ranges from the storyboard; each caption needs about 2 seconds of dwell (about 4 words per second to read).
- Fallbacks: prefers-reduced-motion and Save-Data show one hero frame plus a normal play button. Low-memory devices (`navigator.deviceMemory < 4`) use the mobile set and fewer frames.
- Variants worth using:
  1. Loop-to-scrub handoff: the hero loops on load, then the scroll takes over (as Zajno did) [V].
  2. Section-scoped mini sequences (one per scene) instead of one giant sequence.
  3. Reverse scrubbing as a reward on scroll-up.
  4. Sequence plus text-behind-subject: big name behind the canvas for depth.

## 3. SCROLL EFFECT CATALOG (what, when, mobile version)

For each effect: use it when it fits the scene's emotion.

| #   | Effect                                                                                        | Use when                                          | Mobile treatment                                                                                              |
| --- | --------------------------------------------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| a   | Stacked sticky scenes (each slides over the previous, which scales to about 0.95 and darkens) | Narrative sites; gives depth and a "cut" feel     | Works natively with `position: sticky`; keep each scene within one viewport height                            |
| b   | Pinned scrub sections                                                                         | Any progress-driven reveal                        | Pin lengths shorter on mobile (about 70% of desktop)                                                          |
| c   | Scroll-scrubbed text reveal (words go dim to bright)                                          | The one-line promise or manifesto                 | Large type, 3 to 6 words per line                                                                             |
| d   | Clip-path / mask reveals (curtain, iris, letterbox bars)                                      | Reveal an image or film, echo cinema              | Cheap and GPU friendly; use freely                                                                            |
| e   | Layered parallax (back slow, front fast)                                                      | Depth in hero and about                           | 2 layers max; subtle (under 8% difference)                                                                    |
| f   | 3D camera feel: CSS perspective + small rotateX/rotateY/translateZ driven by scroll           | Signature section, portrait hero                  | Scroll-driven only (no hover); gyroscope tilt is possible but iOS needs a permission tap, so keep it optional |
| g   | Pointer tilt, magnetic buttons, custom cursor                                                 | Desktop polish                                    | Hide on touch; replace with :active press-in and haptic `navigator.vibrate(10)`                               |
| h   | Scroll-velocity effects (skew, blur, stretch)                                                 | Marquees, galleries, to make scroll feel physical | Lower intensity; cap values                                                                                   |
| i   | Marquee / infinite strip (see 3.1)                                                            | Credits, laurels, client names, film stills       | Pause when off screen; respect reduced motion                                                                 |
| j   | Horizontal gallery inside vertical scroll                                                     | Stills, storyboards, process                      | Prefer native swipe with scroll-snap on mobile, not pinned translateX                                         |
| k   | Scroll-linked color shifts (background hue/temperature per scene)                             | Color script (section 9)                          | Cheap; animate CSS variables                                                                                  |
| l   | Count-up numbers, film-strip progress bar                                                     | Proof scene, progress principle                   | Run once on entry                                                                                             |
| m   | Light and texture: grain, halation, light leaks, lens flare                                   | Cinematic mood                                    | Grain static on low-power devices; pause while video plays                                                    |
| n   | Kinetic type (weight/width shift on scroll with variable fonts, outline to fill)              | Titles                                            | One or two uses only                                                                                          |
| o   | Shared-element and View Transitions                                                           | Opening a project, scene to detail                | Native View Transitions where supported; fall back to a crossfade                                             |
| p   | WebGL distortion / shaders                                                                    | One signature moment at most                      | Provide a static or CSS fallback; test on a mid-range phone                                                   |
| q   | Sound                                                                                         | Optional ambience                                 | Opt-in only, default off                                                                                      |

### 3.1 Infinite scroll and marquees (the "never-ending" feel)

- Infinite marquee: duplicate the track once, animate translateX from 0 to -50%, linear, no easing. Add velocity-linked speed and skew for a premium feel.
- Infinite carousel or loop gallery: wrap indexes, never reset position visibly.
- True infinite page scroll (Lenis `infinite`) exists, but touch devices require `syncTouch: true` for it [V]. That setting can be unstable on older iOS (before 16) [V]. Use infinite page scroll only for a decorative gallery, never for the main page, because the contact section must stay reachable.
- Safer alternative: an infinite horizontal film strip of stills inside one section.

### 3.2 Smooth scroll library notes (Lenis)

- Lenis runs on native scroll, so sticky, anchors and accessibility keep working [V]. Smooth scroll stops working over iframes, so any YouTube embed section needs `pointer-events: none` on iframes while scrolling (Lenis's CSS suggests this) [V].
- Developers report mobile frame drops when combining Lenis, GSAP and WebGL, and fixing it with syncTouch costs the smooth feel [V]. Default: Lenis on desktop only; native scroll on touch. [J]

### 3.3 CSS scroll-driven animations (use these first for simple effects)

- `animation-timeline: scroll()` and `view()` are Baseline newly available since Firefox 159 shipped on 27 Oct 2026, with Chrome/Edge 115 and Safari 26 [V]. They run on the compositor thread, so they stay smooth under main-thread pressure [V].
- Gotchas [V]: declare `animation-timeline` AFTER the `animation` shorthand; give a non-zero duration (1ms by convention) so Firefox applies it; `overflow: hidden` can create an unintended scroller. Gate with `@supports (animation-timeline: scroll())` and keep a JS fallback for older browsers.
- Use CSS timelines for reveals, progress bars, parallax, and color shifts. Use JS/canvas only for frame sequences and anything needing logic.

## 4. FADE IN / FADE OUT CHOREOGRAPHY

Rules [C]:

- Enter: opacity 0 to 1 plus 16 to 32px translate or a slight blur-to-sharp (focus pull), 0.6 to 0.9 s.
- Exit: faster than enter (about 60% of the enter time). People notice slow exits as lag.
- Overlap, do not sequence: the next element starts fading in while the previous is still leaving (crossfade or "dissolve"), as in film editing.
- Text leads image slightly (like a J-cut): captions appear 100 to 200 ms before the visual shift.
- Stagger groups by 60 to 90 ms; never stagger more than 6 items.
- Dip to black between acts (0.3 s) to signal a chapter change.
- Tie fades to scroll position (scrubbed) for narrative sections and to time for UI feedback.
- One easing curve across the site: `cubic-bezier(.22, 1, .36, 1)`. Linear only for marquees and progress bars.
- Do not fade essential content in at low contrast; keep the final state AA-contrast.
- Do not animate every element on every section. Repeated fade-and-slide-up on each block is the default look of generated pages. Spend motion where the story needs it. [J]

Duration tokens [C]: micro-feedback 120 to 200 ms, UI transitions 300 to 500 ms, scene reveals 600 to 900 ms, hero intro 1.2 to 1.8 s. Scroll length per story beat: 60 to 100svh; total sequence: 300 to 500svh.

## 5. MOBILE RESPONSIVENESS AND PERFORMANCE (non-negotiable)

- Design at 390px first. Use `svh` for full-height scenes (not `vh`) and `viewport-fit=cover` with safe-area insets. Prefer a sticky scene content height of at most 100svh.
- Native touch scroll by default. If using ScrollTrigger on mobile, ignore address-bar resize events so pinned sections do not jump. [C]
- Animate only `transform` and `opacity`. Use `will-change` sparingly and remove it after animation.
- Budgets [J]: first paint under 1.5 s on 4G; page weight before any video plays under 1.5 MB (the sequence loads progressively after); CLS near 0; INP good. Check with Lighthouse and a throttled real device.
- Performance tiers: measure frame time for the first 2 seconds; if the average exceeds about 24 ms, drop to tier 2 (no blur, static grain, fewer parallax layers), then tier 3 (static hero frame, simple fades).
- Heavy effects (bloom, blur filters, WebGL) off by default on low-power devices (`deviceMemory`, `hardwareConcurrency`, Save-Data).
- Video: facade pattern for YouTube (poster plus button; iframe created on click; youtube-nocookie; autoplay + playsinline), preconnect when near, one video at a time, unload when far away, stop heavy effects while it plays.
- Honor `prefers-reduced-motion` and `prefers-reduced-data`. Keep touch targets at least 48px with 8px spacing.
- Test at 390, 768, 1440 widths, on a mid-range Android, and in iOS Safari.

## 6. LAYOUT AND STORY STRUCTURE

- Sequence scenes like a film: hook, tension, climax, proof, release, call to action. Do not keep energy flat.
- Stacked scenes: each scene has one job, one emotion, one accent color, one CTA at most.
- Open with the most characteristic thing in the subject's world (a face, a frame of the film), not a logo, not a stat tile.
- Name arrives after the hook (focus pull), not before.
- Hierarchy: one dominant element per viewport. Quiet everything else.
- Text over footage: place on quiet areas of the frame; add a scrim; never put paragraph text over moving frames.

## 7. PSYCHOLOGY SYSTEM

| Principle                | What it does                                                       | Where to apply                                                          |
| ------------------------ | ------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| Curiosity gap            | Opening line raises a question                                     | Hero caption                                                            |
| Primacy / peak-end       | First seconds and the last scene are remembered most               | Best footage first and last; strong end card                            |
| Von Restorff (isolation) | The one element that differs is remembered [V]; overuse dilutes it | Reserve the accent color for actions; one hero element per scene        |
| Zeigarnik                | Unfinished stories pull people forward                             | Captions that stop mid-thought before the play button                   |
| Social proof + authority | Numbers, screenings, known names reduce risk                       | Numbers scene right after the hero, each with source and date           |
| Association              | Familiar names transfer trust (channel, writer, crew, venue)       | Credits strip with real links; never imply endorsement not in the facts |
| Effort heuristic         | Visible effort raises perceived value                              | "Shot in 24 hours", process stills                                      |
| Contrast principle       | Second work feels different, so range is clear                     | Different palette for film two                                          |
| Commitment ladder        | Small yeses lead to big ones                                       | Watch 10 s, then full film, then message                                |
| Hick / Fitts             | Fewer choices, bigger closer buttons                               | 3 nav items; one CTA per scene                                          |
| Progress principle       | People finish what shows progress                                  | Film-strip progress bar                                                 |
| Honest scarcity          | Real limits motivate                                               | "Booking [month]" only if true                                          |
| Reciprocity              | Give value first                                                   | Free process material, a short cut-down                                 |

Evidence note: Von Restorff is well established in memory research (the odd one out is better remembered) [V], but the specific claim "color X converts best" is not reliable. What works is contrast against the surrounding context, not a particular hue. Test your own CTA. [J]

Trust rules: only real numbers with a source and date; only real quotes; no fake logos, testimonials or implied sponsorship. A wrong claim damages a director more than a missing one.

## 8. BUTTON AND WORD PLACEMENT

Thumb reality [V]: in Steven Hoober's observation of 1,333 people, about 75% used a thumb, 49% held the phone one-handed, 36% cradled it, and 15% used two hands. The thumb zone is a guide, not a law; grips change often.

Rules:

- Primary actions in the lower-middle of the screen on mobile. The top corners and far edges are the hardest to reach [V]; use them for rare actions, not the main CTA.
- A sticky bottom action bar (Call / WhatsApp) after the first scene; hide it while a film plays and respect the safe area. One retailer's A/B test saw a sticky mobile CTA lift clicks by 55% [V]; treat as one data point, then test on your own audience.
- One primary CTA per viewport. Repeat the same CTA at 4 moments: after the hook, after the proof, after the main film, at the end.
- Put proof next to the ask (a number or name beside the button).
- Buttons: at least 48px high, 8px+ spacing, full-width on mobile when it is the main action; leave 20 to 30px of empty space around the primary CTA [C].
- Labels: verb + outcome, sentence case: "Call Raja", "Watch Soorai (11 min)", "Message on WhatsApp". Not "Submit" or "Learn more". The same action keeps the same name everywhere.
- Microcopy under a button lowers friction ("Opens WhatsApp"), only if true.
- Reading: headline top-left or centered at a thumb-friendly height; line length under 60 characters; short lines in captions; body 17 to 18px.
- Never put the only contact route inside an infinite or animated area.

## 9. COLOR SYSTEM

- Derive the palette from the footage (extract the dominant colors per shot), so the UI looks graded by the same film.
- Color script like a film: assign each act a mood. Cold blue = night, tension. Warm amber = human, resolution. Move between them by scroll-linked CSS variables.
- 60-30-10: 60% deep neutral, 30% secondary tone, 10% accent. Accent only on actions and key numbers.
- Keep one constant CTA color across all scenes, even if scene accents change, so the action is recognizable (Von Restorff).
- Lifted, tinted blacks (for example `#0A0C0F`), warm off-white text (`#EDE9E1`); never pure `#000` or `#FFF` text.
- Contrast: body text at least 4.5:1, large text at least 3:1, measured AFTER grain, vignette and overlays. Re-check on a phone in daylight.
- Do not rely on color alone for meaning.
- Cinematic starter looks [C]:
  - Teal and amber: shadows `#0E3A47`, highlights `#D49A4A`, accent `#4FB3C4`
  - Neo-noir: `#0B0B10`, `#6B1E3A`, neon `#FF2E88`
  - Golden hour: `#1A120B`, `#E8B26A`, `#F4E3C3`
  - Bleach bypass: `#101214`, `#9AA0A6`, accent `#D8D2C4`
- Color psychology claims (red = urgency, blue = trust) are weak in research; use them as hypotheses, not facts. Match the culture and genre of the audience. [J]

## 10. TYPOGRAPHY

- Two families, clearly distinct: a heavy condensed display for titles (film title-card feel) and a clean sans for body.
- Big display type is an active design element: tight leading, huge scale, sits behind or beside the subject.
- Avoid the common templated tells: tracked-out all-caps eyebrow above every heading, accenting one word in a headline, mono labels everywhere, arrows on every button. [J]

## 11. ANTI-PATTERNS (cut these)

- Splash screens, loaders longer than about 1 s
- Scroll hijacking, scroll locks, velocity-predicted transitions (unreliable) [V]
- Autoplay with sound
- Hover-only information
- Parallax everywhere, motion on every block
- WebGL with no fallback
- Frame sequences over about 150 frames per set or a decoded-memory blowup
- Text over busy moving frames
- Fake testimonials, invented numbers, implied endorsements
- Infinite page scroll on the main page (contact becomes unreachable)

## 12. CREATIVE-DIRECTOR PROMPTS TO RUN BEFORE FINISHING

1. "Where is the single signature moment, and is everything else quieter?"
2. "Which scene is flat? Add contrast in pace, color, or scale."
3. "Can a first-time visitor on a phone with one thumb understand who this is, see proof, and contact within 30 seconds?"
4. "What would I cut if I had to remove one accessory?"
5. "Does every number and name have a source and a date?"
6. "What does the page do on slow 4G, reduced motion, and a low-memory phone?"

## 13. QUICK MAP FOR A DIRECTOR PORTFOLIO (example)

Hero portrait with 3D tilt and focus-pull name, then numbers, then the scroll-scrubbed film sequence (the signature), then the main film with facade playback, then the second film in a contrasting palette, then credits as an end-credit roll with a marquee of collaborators, then the person, then the end card with Call / WhatsApp and a sticky mobile bar.

## Sources used (checked Dec 2026)

- Awwwards listings for OFF+BRAND. (Site of the Year 2025, Lando Norris): awwwards.com/offbrand
- Codrops, "Building Aether 1": tympanus.net/codrops/2025/08/06/building-aether-1-sound-without-boundaries
- Webflow Awards, Aether1 (Best Animated Experience): webflow.com/webflowconf/webflow-awards-recipient/aether1
- Codrops, Zajno/OPTIKKA, frame sequences: tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences
- GSAP helper, canvas image sequence scrub: gsap.com/docs/v3/HelperFunctions/helpers/imageSequenceScrub
- Framer Sequencer, frame count and format tips: framer.com/marketplace/components/sequencer
- web.dev, scroll-driven animations Baseline (Oct 2026): web.dev/blog/web-platform-10-2026
- WebKit, scroll-driven animations guide: webkit.org/blog/17101
- Lenis README, infinite, syncTouch and caveats: github.com/darkroomengineering/lenis
- Lenis discussion #431, mobile performance with GSAP and R3F
- Smashing Magazine, The Thumb Zone (Hoober research)
- AB Tasty, sticky CTA on mobile (one retailer's A/B test)
- Von Restorff (isolation) effect: en.wikipedia.org/wiki/Von_Restorff_effect
