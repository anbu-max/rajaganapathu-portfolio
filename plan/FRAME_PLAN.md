# Phase 1 — Video-to-WebP Scroll-Sequence Plan

**Source Master:** `Videos/shortflims/Soorai _ Tamil Drama Short Film 2025 _ @CinemaCalendar_1080p.mp4`  
*(Clean `1920×1080`, `24 fps` master; avoids the `720×1280` split-screen `Review.mp4` watermark.)*

---

## 1. Exact Crop, Scale & Segment Strategy

- **Source Crop Filter:** `crop=1920:816:0:132` (removes `132px` top and `132px` bottom CinemaScope letterbox bars).
- **Target Frame Count:** **168 frames total** (within the 120–240 target; ~70–85% below decoded-memory danger limits when using a 20-frame sliding `ImageBitmap` window).
- **Filename Scheme:**
  - Desktop: `public/frames/desktop/frame_0001.webp` … `frame_0168.webp`
  - Mobile: `public/frames/mobile/frame_0001.webp` … `frame_0168.webp`

### Selected Source Segments (4 Story Beats, 0 Dead Frames)

We sample **24 fps** in high-motion / emotional beats and **12 fps** in slow, static night-tension beats so scroll motion stays silky without wasting frame budget on near-identical night frames:

| Beat | Source Timecode | Duration | Motion (MAD) | Sample FPS | Frames | Why Chosen |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Festival & Suruli** | `00:01:24.0` – `00:01:26.5` (`84.0s–86.5s`) | `2.5s` | High (`~56`) | **24 fps** | `60` (`0001–0060`) | Suruli smoking in warm daylight; smoke curl & head turn scrub smoothly. |
| **2. Night Break-In** | `00:03:41.0` – `00:03:43.5` (`221.0s–223.5s`) | `2.5s` | Low (`~14`) | **12 fps** | `30` (`0061–0090`) | Symmetrical 3-man search in deep cobalt-blue room; stark color-script shift. |
| **3. Moral Conflict** | `00:04:44.0` – `00:04:46.5` (`284.0s–286.5s`) | `2.5s` | Low (`~12`) | **12 fps** | `30` (`0091–0120`) | Discovery of the sick woman on the cot; slow camera tension. |
| **4. Golden Dawn Hold** | `00:07:39.0` – `00:07:41.0` (`459.0s–461.0s`) | `2.0s` | High (`~47`) | **24 fps** | `48` (`0121–0168`) | Pushing wheelchair toward arched bridge in golden sunrise; **Hero Hold Frame** at `460s`. |
| **Total** | **9.5s source** | — | — | **12–24 fps** | **168 frames** | Zero black frames, 3-act color arc preserved. |

---

## 2. Two Output Sets & File-Size Budget

| Set | Target Dimensions | Aspect / Crop | WebP Quality | Target Total Size | Progressive Load Strategy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DESKTOP** | `1280 × 544` | `2.35:1` CinemaScope (`crop=1920:816:0:132,scale=1280:-2`) | `-quality 74` | **< 6.5 MB** (under 8 MB cap; ~38 KB/frame) | First 12 frames (~450 KB) preloaded on init; remaining 156 decoded via `requestIdleCallback` + directional prefetch (±5 frames). |
| **MOBILE** | `720 × 900` (4:5 portrait crop) | Center-weighted crop (`crop=652:816:634:132,scale=720:900`) | `-quality 62` | **< 2.6 MB** (under 3 MB cap; ~15 KB/frame) | Selected when `matchMedia('(max-width: 767px)')` or `deviceMemory < 4`; `saveData` loads 1 static hero frame only. |

---

## 3. Exact `ffmpeg` Commands

### Step A — Extract & Concatenate Desktop Set (`1280 × 544`, 168 WebP frames)
```powershell
$SRC = "Videos\shortflims\Soorai _ Tamil Drama Short Film 2025 _ @CinemaCalendar_1080p.mp4"
New-Item -ItemType Directory -Force -Path "public\frames\desktop", "public\frames\mobile" | Out-Null

# Beat 1 (0001-0060)
ffmpeg -y -ss 84.0 -t 2.5 -i $SRC -vf "crop=1920:816:0:132,fps=24,scale=1280:-2" -c:v libwebp -quality 74 -start_number 1 "public\frames\desktop\frame_%04d.webp"
# Beat 2 (0061-0090)
ffmpeg -y -ss 221.0 -t 2.5 -i $SRC -vf "crop=1920:816:0:132,fps=12,scale=1280:-2" -c:v libwebp -quality 74 -start_number 61 "public\frames\desktop\frame_%04d.webp"
# Beat 3 (0091-0120)
ffmpeg -y -ss 284.0 -t 2.5 -i $SRC -vf "crop=1920:816:0:132,fps=12,scale=1280:-2" -c:v libwebp -quality 74 -start_number 91 "public\frames\desktop\frame_%04d.webp"
# Beat 4 (0121-0168)
ffmpeg -y -ss 459.0 -t 2.0 -i $SRC -vf "crop=1920:816:0:132,fps=24,scale=1280:-2" -c:v libwebp -quality 74 -start_number 121 "public\frames\desktop\frame_%04d.webp"
```

### Step B — Extract & Concatenate Mobile Set (`720 × 900` portrait, 168 WebP frames)
```powershell
# Beat 1 (0001-0060) — centered on Suruli (x=540)
ffmpeg -y -ss 84.0 -t 2.5 -i $SRC -vf "crop=652:816:540:132,fps=24,scale=720:900" -c:v libwebp -quality 62 -start_number 1 "public\frames\mobile\frame_%04d.webp"
# Beat 2 (0061-0090) — center of 3-man room (x=634)
ffmpeg -y -ss 221.0 -t 2.5 -i $SRC -vf "crop=652:816:634:132,fps=12,scale=720:900" -c:v libwebp -quality 62 -start_number 61 "public\frames\mobile\frame_%04d.webp"
# Beat 3 (0091-0120) — centered on cot (x=634)
ffmpeg -y -ss 284.0 -t 2.5 -i $SRC -vf "crop=652:816:634:132,fps=12,scale=720:900" -c:v libwebp -quality 62 -start_number 91 "public\frames\mobile\frame_%04d.webp"
# Beat 4 (0121-0168) — centered on wheelchair silhouette (x=420)
ffmpeg -y -ss 459.0 -t 2.0 -i $SRC -vf "crop=652:816:420:132,fps=24,scale=720:900" -c:v libwebp -quality 62 -start_number 121 "public\frames\mobile\frame_%04d.webp"
```

*(A single `scripts/build-frames.ps1` script will wrap both sets and verify total byte size < 8 MB desktop / < 3 MB mobile.)*
