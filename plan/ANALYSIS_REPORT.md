# Phase 1 — Asset & Footage Analysis Report

**Project:** Rajaganapathy — Tamil Filmmaker Portfolio  
**Analyzed:** Dec 2026  
**Sources:** `Images/` (7 PNG files), `Videos/` (3 MP4 files)

---

## 1. Complete Asset Inventory

### 1.1 Images (`Images/`)

| File | Size | Resolution | Orientation | Format / PixFmt | Content Summary |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Images/acheviment screenshot.png` | 369.7 KB | `440 × 630` | Portrait | PNG (`rgb24`) | Instagram Story screenshot (`Soorai 39w`, audio `G. V. Prakash · Kaali's Intro`): *"Yesterday screening @vr.chennai @safilmacademyofficial ❤️🎬 / In the list of top 15 short films"* over a photo of a theater screen projecting Suruli's close-up with audience silhouettes below. |
| `Images/Director img/Director.png` | 159.7 KB | `462 × 595` | Portrait | PNG (`rgb24`) | High-key B&W portrait of Rajaganapathy against a pure-white cutout background; sunglasses, floral shirt, looking down-left. |
| `Images/Director img/image.png` | 458.2 KB | `447 × 587` | Portrait | PNG (`rgb24`) | Warm outdoor portrait; mustard sweatshirt (*"it's new york, baby / always jacked up"*), sunglasses, holding an air-rifle/prop gun, foliage bokeh behind. |
| `Images/Director img/image copy.png` | 363.7 KB | `370 × 671` | Portrait (**rotated 90° CCW**) | PNG (`rgb24`) | Sideways indoor shot; white shirt, aviators, arm on wooden beam, weathered wall with framed deity calendar behind. |
| `Images/Director img/image copy 3.png` | 378.6 KB | `466 × 686` | Portrait | PNG (`rgb24`) | **Standout portrait:** warm amber bokeh lights against deep navy/slate indoor shadows, dark-rimmed clear glasses, charcoal denim/work shirt, looking thoughtfully off-camera right. |
| `Images/Director img/image copy 4.png` | 462.3 KB | `460 × 705` | Portrait | PNG (`rgb24`) | Outdoor green foliage bokeh, black shirt, sunglasses (photographer reflection visible in lenses), adjusting mustache. |
| `Images/flim thumb/image copy.png` | 250.1 KB | `607 × 276` | Landscape | PNG (`rgba`) | Official *Soorai* YouTube thumbnail/poster: yellow Tamil title **"சூரை"**, stormy grey-amber sky, 4 gang members on terrace wall (left), Suruli close-up smoking (right). |

### 1.2 Videos (`Videos/`)

| File | Size | Resolution | Orientation | Duration | FPS | Audio | Content Summary |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `Videos/Review.mp4` | 5.68 MB | `720 × 1280` | Portrait | `75.25s` | `30 fps` | `aac`, 44.1 kHz, stereo | **Split-screen review reel:** top half (`y=0..703`) shows *Soorai* night & dawn clips; bottom half (`y=704..1279`) shows a reviewer with a mic and `Shruti.tv` watermark. |
| `Videos/Soorai acheviments.mp4` | 5.03 MB | `720 × 1280` | Portrait | `37.43s` | `30 fps` | `aac`, 44.1 kHz, stereo | Single-camera talking-head video of Rajaganapathy (blue shirt, glasses, warm yellow room) speaking about *Soorai*'s reception/achievements. |
| `Videos/shortflims/Soorai _ Tamil Drama Short Film 2025 _ @CinemaCalendar_1080p.mp4` | 96.17 MB | `1920 × 1080` | Landscape (2.35:1 inside 16:9) | `496.56s` (8m 16s) | `24 fps` | `aac`, 44.1 kHz, stereo | Full *Soorai* short film master with 132px top/bottom letterbox bars, clean picture (no watermarks). |

---

## 2. Video Analysis (ffmpeg / ffprobe + Frame Inspection)

### 2.1 Layout & Crop Findings
1. **`Videos/Review.mp4` (`720 × 1280`):**
   - Row-brightness delta analysis detects a sharp horizontal split boundary at **`y = 704`** (brightness jump `37.97`).
   - Top film pane: **`crop=720:704:0:0`** (clean *Soorai* footage, no watermark).
   - Bottom reviewer pane: `y=704..1279` (`720 × 576`), contains **`Shruti.tv`** watermark on the speaker's chest and a small white logo in the bottom-left.
   - **Decision:** Do **not** extract scroll-sequence frames from `Review.mp4` because we have the clean `1920 × 1080` master (`Soorai_1080p.mp4`). If any clip from `Review.mp4` is ever needed, crop strictly to `crop=720:704:0:0`.
2. **`Videos/Soorai acheviments.mp4` (`720 × 1280`):**
   - `0` scene cuts > `0.3` threshold. Static medium close-up talking head. No watermarks. Best kept as optional external/about reference, not for scroll-scrubbing.
3. **`Soorai _ Tamil Drama Short Film 2025 _ @CinemaCalendar_1080p.mp4` (`1920 × 1080`):**
   - `cropdetect=24:16:0` consistently returns **`crop=1920:816:0:132`** (202/206 samples).
   - Removing `132px` top and `132px` bottom black bars yields pure **2.35:1 CinemaScope (`1920 × 816`)** footage with zero watermarks or UI overlays.

### 2.2 Shot Boundaries, Dead Frames & Motion Intensity (`Soorai_1080p.mp4`)
- **Scene detection (`gt(scene,0.3)`):** `32` hard cuts across `496.56s`.
- **Dead / Black segments (`blackdetect=d=0.3:pix_th=0.10`):**
  - `1.67s – 7.46s` (`5.79s`): Black title card (S. Ramakrishnan novel credit) — **DISCARD** from scroll sequence (credit kept in text).
  - `167.58s – 169.71s` (`2.13s`): Act 1 → Act 2 dip to black — **DISCARD** (replace with CSS/canvas beat cut).
  - `181.29s – 182.58s` (`1.29s`): Night fade — **DISCARD**.
  - `444.38s – 445.75s` (`1.38s`): Act 2 → Act 3 dip to black — **DISCARD**.
  - `467.67s – 496.46s` (`28.79s`): End credits on black — **DISCARD** (recreated natively in Scene 6).
- **Motion Intensity (1 fps Mean Absolute Difference, 0–255 scale):**
  - **Act 1 (`12s – 167s`, Festival & Daylight Setup):** Mean MAD **`33.59`** (high motion). Peak 6s windows: `74s` (`61.48`), `42s` (`61.09`), `20s` (`58.69`).
  - **Act 2 (`170s – 444s`, Night Heist & Moral Tension):** Mean MAD **`7.14`** (deliberate, static/slow-push tension). Peak 6s windows: `340s` (`18.41`), `197s` (`14.96`), `208s` (`14.73`).
  - **Act 3 (`446s – 467s`, Golden Dawn Resolution):** Mean MAD **`29.34`** (high motion). Peak 6s window: `453s–462s` (`53.54` / `47.50`).

### 2.3 Dominant Color Palettes & Site Color Script
Sampled directly from cropped frames:
- **Hero Portrait (`image copy 3.png`):** `#121C2C` (27.9% deep navy-slate), `#37333D` (22.3%), `#635554` (21.4%), `#8A766A` (17.5%), `#D7B393` (10.8% warm amber bokeh/skin).
- **Act 1 — Festival & Daylight (`72s–98s`):** `#2F3425` (olive shadow), `#47472E`, `#7F7852` (warm ochre), `#A69176` (sandstone), `#F3EEE9` (overcast sky).
- **Act 2 — Night Heist (`192s–285s`):** `#000512` (deepest night), `#011029`, `#043074` (cobalt blue), `#0C4A87` (electric moonlit teal-blue).
- **Act 3 — Golden Dawn (`450s–460s`):** `#1F1C17` (warm umber), `#3D2D1F`, `#B6A28D`, `#DDD8C8` (dawn mist).

**Site Grading Strategy:** Lifted deep navy-obsidian base (`#0A0D12`) + warm amber accent (`#D49A4A`) + cobalt-teal secondary (`#1A5B96`) so the UI feels graded from the exact same LUT as *Soorai* and Rajaganapathy's hero portrait.

### 2.4 Hero Hold Frame & Top 3 Poster Frames
1. **HERO HOLD FRAME (for Scroll Sequence peak & OG image):** **`460s` (`c8_dawn_wheelchair.jpg`)** — Silhoutted figure pushing a wheelchair across gravel toward an arched bridge in golden-hour backlight. Strongest composition, unmistakable emotional storytelling, zero text overlays, crisp 1920×816 detail.
2. **Poster Frame 1 (Act 1 — Character / Hook):** **`86s` (`c1_festival_title.jpg` / `86.0s`)** — Close-up of Suruli exhaling cigarette smoke against soft tree bokeh in warm daylight; razor-sharp eyes and immediate tension.
3. **Poster Frame 2 (Act 2 — Tension / Symmetry):** **`222s` (`c5_night_flashlight.jpg`)** — Symmetrical wide shot of the three thieves in lungis searching the cobalt-blue moonlit room; iconic framing that reads clearly even on mobile.
4. **Poster Frame 3 (Act 1 — Gang / Grit):** **`72s` (`c2_suruli_closeup.jpg`)** — Suruli walking forward with cigarette, orange vest under checked shirt, accomplice behind; strong foreground/background depth.

---

## 3. Photo Analysis & Resolution Warnings

> [!WARNING]
> **Low-Resolution Alert:** Every image in `Images/` is between **370px and 607px wide** (`440×630` to `466×686` for portraits). Enlarging a `466px` image full-bleed on a `1440px` desktop monitor (3× upscale) will look noticeably soft/pixelated unless mitigated.

| Image | Native Size | Sharpness & Lighting | Best Role | Mitigation for Low Resolution |
| :--- | :--- | :--- | :--- | :--- |
| **`image copy 3.png`** | `466 × 686` | **Best overall:** crisp eyes, warm amber bokeh, deep `#121C2C` shadows matching *Soorai*. | **HERO Portrait** (Scene 1) & **About** | On desktop (`1440px`), constrain portrait to a `max-width: 480px–520px` framed 3D card (not 1440px full-bleed) + subtle `12fps` film grain & soft vignette. On mobile (`390px`), `466px` is >1× native width and looks sharp! |
| **`image copy 4.png`** | `460 × 705` | Sharp face, bright green foliage bokeh, visible photographer reflection in sunglasses. | **THE PERSON** (Scene 7) | Constrain to `360–440px` card width; apply subtle teal/amber grade so green foliage harmonizes with site palette. |
| **`acheviment screenshot.png`** | `440 × 630` | Instagram UI bars at top (`39w`, mute/pause icons); authentic theater screening proof. | **THE NUMBERS** (Scene 2 proof card) | Display as a `280–340px` framed proof card (within native resolution) or crop `y=45..630` to trim top Instagram status icons. |
| **`Director.png`** | `462 × 595` | B&W cutout on pure white background. | **Discard / Backup** | White cutout clashes with dark cinema grade; do not use in primary flow. |
| **`image.png`** | `447 × 587` | Good warm light, prop gun & "new york" sweatshirt text distracts. | **Discard / Optional BTS** | Off-brand text on shirt; omit from main trust flow. |
| **`image copy.png`** | `370 × 671` | **Rotated 90° CCW**, lowest width (`370px`). | **Discard** | Requires rotation + too low-res for hero/about. |
| **`flim thumb/image copy.png`** | `607 × 276` | Official *Soorai* thumbnail with Tamil title "சூரை". | **Reference only / Small badge** | Only `607×276` — use crisp `1920×816` frames extracted directly from `Soorai_1080p.mp4` for Scene 4 poster instead! |

**Best HERO Portrait Choice:** **`Images/Director img/image copy 3.png`** (`466 × 686`).  
**Why:** It is the only portrait without sunglasses blocking the eyes (direct emotional connection), has genuine warm amber bokeh + deep `#121C2C` shadows that match *Soorai*'s color grade, and looks unmistakably like a working film director rather than a casual outdoor snapshot.
