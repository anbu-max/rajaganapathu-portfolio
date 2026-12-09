# Phase 1 — ASCII Wireframes (Mobile `390px` & Desktop `1440px`)

**Type Scale:**
- **Display (`Barlow Condensed` 700/800):** `clamp(3.25rem, 11vw, 8.5rem)` (`52px` mobile → `136px` desktop), `line-height: 0.90`, `letter-spacing: -0.02em`
- **Scene Heading (`Barlow Condensed` 700):** `clamp(2.25rem, 5vw, 4.5rem)` (`36px` → `72px`), `line-height: 0.95`
- **Body (`Plus Jakarta Sans` 400/500):** `17px–18px`, `line-height: 1.55`, `max-width: 58ch`
- **Micro / Meta (`Plus Jakarta Sans` 500):** `13px–14px`, `line-height: 1.4`

---

## Scene 1: HERO (Cold Open)

**Mobile (`390px × 844px` `100svh`)**
```text
+--------------------------------------+
| [========= LETTERBOX BAR ==========] |
|  ● REC 00:00:04:12         [Menu ☰]  |
|                                      |
|      +------------------------+      |
|      |   Portrait (3D tilt)   |      |
|      |    image copy 3.png    |      |
|      |     (310 × 456px)      |      |
|      +------------------------+      |
|                                      |
|  "Situation can change a person..."  |
|  RAJAGANAPATHY                       |
|  Tamil Filmmaker                     |
|  [     Watch Soorai on YouTube    ]  |  <- >=48px thumb zone
| [========= LETTERBOX BAR ==========] |
+--------------------------------------+
```

**Desktop (`1440px × 900px` `100svh`)**
```text
+------------------------------------------------------------------------------+
| [=========================== LETTERBOX BAR ================================] |
|  ● REC 00:00:04:12                              Films   Crew   Contact       |
|                                                                              |
|   "Situation can change a person                     +--------------------+  |
|    anytime and in any way."                          |  image copy 3.png  |  |
|                                                      |  3D Tilt Frame     |  |
|   RAJAGANAPATHY                                      |  (460 × 676px)     |  |
|   Tamil Filmmaker · Chennai                          +--------------------+  |
|                                                                              |
|   [ Watch Soorai on YouTube ↗ ]   Scroll to enter ↓                          |
| [=========================== LETTERBOX BAR ================================] |
+------------------------------------------------------------------------------+
```

---

## Scene 2: THE NUMBERS (Proof + Screening + Producer Strip)

**Mobile (`390px`)**
```text
+--------------------------------------+
|  PROOF IN NUMBERS (as of Dec 2026)   |
|  33,237          555K+               |
|  YouTube Views   IG Reel Likes       |
|  24 HRS          TOP 15              |
|  Shoot Duration  SAF Screening       |
|  +--------------------------------+  |
|  | [acheviment screenshot.png]    |  |
|  | VR Chennai · SAF Film Academy  |  |
|  +--------------------------------+  |
|  Open to: Short films · Ad films ·   |
|  Music videos · Brand stories        |
|  [   Send a project brief (WA)   ]   |
+--------------------------------------+
| [ 📞 Call Raja ] [ 💬 WhatsApp ]     | <- Sticky mobile bar
+--------------------------------------+
```

**Desktop (`1440px`)**
```text
+------------------------------------------------------------------------------+
|  PROOF IN NUMBERS (as of Dec 2026)                                           |
|  33,237 Views (YT)   |  555K+ Likes (IG)  |  24 Hours Shoot  |  Top 15 SAF   |
|                                                                              |
|  +---------------------------+   SCREENED AT VR CHENNAI                      |
|  | acheviment screenshot.png |   SAF Film Academy Official Selection         |
|  | (320 × 458px)             |   Open to: Short films, ad films,             |
|  +---------------------------+   music videos, brand stories.                |
|                                  [ Send a project brief on WhatsApp ↗ ]      |
+------------------------------------------------------------------------------+
```

---

## Scene 3: SCROLL SEQUENCE (Signature Scrubbed `<canvas>`)

**Mobile (`390px`, sticky `100svh` inside `300svh`)**
```text
+--------------------------------------+
| [=== DYNAMIC LETTERBOX (4%–11%) ===] |
|  03 / SOORAI                         |
|                                      |
|  +--------------------------------+  |
|  |     <canvas> 720×900 WebP      |  |
|  |     168-frame damped scrub     |  |
|  |     3D perspective + vignette  |  |
|  +--------------------------------+  |
|                                      |
|  "Midnight. An unlocked door."       |  <- J-cut caption over scrim
|  [━━━━━━━━━━━━━●──────────] 54%      |  <- Film-strip progress bar
| [=== DYNAMIC LETTERBOX (4%–11%) ===] |
+--------------------------------------+
```

**Desktop (`1440px`, sticky `100svh` inside `420svh`)**
```text
+------------------------------------------------------------------------------+
| [====================== DYNAMIC LETTERBOX (4%–11%) ========================] |
|  03 / SOORAI                                                       54% ━━●━  |
|                                                                              |
|        +------------------------------------------------------------+        |
|        |              <canvas> 1280×544 CinemaScope                 |        |
|        |         3D rotateX/rotateY + soft vignette + grain         |        |
|        +------------------------------------------------------------+        |
|                                                                              |
|  "They came to steal. They found someone waiting."                           |
| [====================== DYNAMIC LETTERBOX (4%–11%) ========================] |
+------------------------------------------------------------------------------+
```

---

## Scene 4 & 5: MAIN FILM (*Soorai*) & SECOND FILM (*Salaiyora Siruvan*)

**Mobile (`390px`)**
```text
+--------------------------------------+
|  MAIN FILM                           |
|  SOORAI (2025 · 8m 16s)              |
|  +--------------------------------+  |
|  |  1920×816 Poster Frame         |  |
|  |  (c1_festival_title)           |  |
|  +--------------------------------+  |
|  Four friends plan a robbery during  |
|  a temple festival...                |
|  [  Watch Soorai on YouTube ↗  ]     |  <- External link, no direct file
|                                      |
|  ─ ─ ─ ─ (Warm Golden Contrast) ─ ─  |
|  SECOND FILM · RANGE                 |
|  SALAIYORA SIRUVAN                   |
|  Shot on Nikon Z50 · Child's story   |
|  [  Watch Reel on Instagram ↗  ]     |
+--------------------------------------+
```

**Desktop (`1440px`)**
```text
+------------------------------------------------------------------------------+
|  SOORAI (2025)                           +--------------------------------+  |
|  8 min Tamil Drama · Shot in 24 hrs      |  1920×816 Poster Frame         |  |
|  Released on Cinema Calendar (343K subs) |  (Hover anamorphic flare)      |  |
|  Inspired by S. Ramakrishnan             +--------------------------------+  |
|  [ Watch Soorai on YouTube ↗ ]                                               |
| ---------------------------------------------------------------------------- |
|  SALAIYORA SIRUVAN (Warm Golden Palette)                                     |
|  A child's story · Shot on Nikon Z50 · Crew: Barath V, Abimanyu, @hxri._.hxran|
|  [ View on Instagram ↗ ]                                                     |
+------------------------------------------------------------------------------+
```

---

## Scene 6, 7 & 8: CREDITS, THE PERSON & END CARD

**Mobile (`390px`) & Desktop (`1440px` stacked)**
```text
+--------------------------------------+---------------------------------------+
|  SCENE 6: THE COMPANY HE KEEPS       |  Repeat Crew: Barath V · Abimanyu     |
|  End-credit roll + Marquee strip:    |  Cinema Calendar · S. Ramakrishnan    |
|  Kishore · Saravanan · Arun Dharshan |  SAF Film Academy · VR Chennai        |
+--------------------------------------+---------------------------------------+
|  SCENE 7: THE PERSON                 |  [image copy 4.png]                   |
|  "Storyteller. Filmmaker.            |  Bio + @rajaganapathy_01 (3,465)      |
|   Live, let live."                   |                                       |
+--------------------------------------+---------------------------------------+
|  SCENE 8: END CARD                   |                                       |
|  +91 733 951 1446                    |  (Huge Display Type)                  |
|  [ 📞 Call Raja ] [ 💬 WhatsApp ]    |  [ ↗ Watch Soorai on YouTube ]        |
+--------------------------------------+---------------------------------------+
```
