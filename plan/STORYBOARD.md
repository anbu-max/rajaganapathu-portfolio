# Phase 1 — Scroll Storyboard & Choreography

**Total Page Scroll Length:** **`1060svh`** (Desktop) / **`920svh`** (Mobile)  
**Signature Scroll-Sequence Section Length:** **`420svh`** (Desktop) / **`300svh`** (Mobile) — pinned sticky `<canvas>` (`100svh` viewport).

---

## 1. Full-Page Scene Progression (0% → 100% Page Scroll)

| Scene | Page Scroll | Length (`svh` D / M) | Emotion & Trust Rung | Key Motion & Transition |
| :--- | :--- | :--- | :--- | :--- |
| **1. HERO (Cold Open)** | `0% – 10%` | `100 / 100` | **Curiosity** | Letterbox bars open (`1.2s`); `image copy 3.png` with 3D pointer/scroll tilt (`±4deg`); focus-pull name reveal (`blur(14px) → 0`); live `REC ●` dot + running timecode. |
| **2. THE NUMBERS** | `10% – 20%` | `100 / 90` | **Proof** | Slides over Hero (Hero scales `1 → 0.95` & dims); animated count-ups (`33,237`, `555K+`, `24h`, `Top 15`) with source/date + VR Chennai screening photo + Producer Line-up Strip. |
| **3. SCROLL SEQUENCE** | `20% – 60%` | **`420 / 300`** | **Immersion** | **Signature Engine:** 168 damped WebP frames on `<canvas>` (`current += (target - current) * 0.15`), 3D `perspective(1100px)` tilt, letterbox bars & dynamic color script. |
| **4. MAIN FILM: SOORAI** | `60% – 70%` | `100 / 95` | **Evidence** | Crisp `1920×816` poster (`c1_festival_title`) + primary **"Watch Soorai on YouTube ↗"** link (no direct movie file hosted/embedded on site per user request). |
| **5. SECOND FILM: SALAIYORA SIRUVAN** | `70% – 79%` | `95 / 85` | **Range (Contrast)** | Shifts palette to warm golden-hour earth (`#1A120B` / `#E8B26A`); Nikon Z50 metadata + Instagram reel link. |
| **6. THE COMPANY HE KEEPS** | `79% – 87%` | `85 / 80` | **Association** | End-credit roll + horizontal marquee of collaborators (**Associate Director: *Jannalkaran***; Barath V & Abimanyu repeat crew across both films; Cinema Calendar 343K; S. Ramakrishnan). |
| **7. THE PERSON** | `87% – 94%` | `80 / 80` | **Humanity** | `image copy 4.png` portrait, short bio (*"Storyteller. Filmmaker. Live, let live."*), director's line, Instagram `@rajaganapathy_01`. |
| **8. END CARD** | `94% – 100%` | `80 / 90` | **Action** | Huge `+91 733 951 1446`, **Call Raja** + **Message on WhatsApp** (pre-filled project brief), **"Watch Soorai on YouTube ↗"**. Sticky mobile bar active from Scene 2 onward. |

---

## 2. Detailed Scroll-Sequence Beat Table (Scene 3: `0% → 100%` Local Sequence Progress)

| Local Progress | Frame Range | On-Screen Caption (Zeigarnik / J-cut lead) | 3D Camera Move (`<canvas>` wrapper) | Color Grade (`--scene-bg` / `--scene-accent`) | Sound / Haptic Cue |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`0% – 15%`** | `0001 – 0024` | *"A temple festival. A town away."* | `rotateX(3deg) rotateY(-2deg) scale(1.02)` | Warm Daylight (`#18150F` / `#D49A4A`) | Subtle `12fps` grain; mobile haptic tick (`10ms`) on entry. |
| **`15% – 35%`** | `0025 – 0060` | *"Four men. Twenty-four hours to shoot."* | Slow push-in `scale(1.02 → 1.07)`, `rotateY(-2deg → 0deg)` | Warm Ochre (`#1E1911` / `#D49A4A`) | Letterbox bars narrow (`8% → 11%`). |
| **`35% – 55%`** | `0061 – 0090` | *"Midnight. An unlocked door."* | Hard cut feel: `rotateX(0deg → -3deg) rotateY(2deg)` | **Cobalt Night** (`#040B1A` / `#4FB3C4`) | `10ms` haptic pulse at color-script flip (35%). |
| **`55% – 75%`** | `0091 – 0120` | *"They came to steal. They found someone waiting."* | Slow drift `translateZ(0 → 18px)`, `rotateY(2deg → 0deg)` | Deep Cobalt (`#020917` / `#4FB3C4`) | Caption dwell (`~2.2s` read time); background dims `10%`. |
| **`75% – 92%`** | `0121 – 0156` | *"Situation changes a person—anytime, any way."* | `rotateX(-2deg → 0deg) scale(1.05 → 1.00)` | **Golden Dawn** (`#1A130C` / `#E8B26A`) | Letterbox bars open (`11% → 4%`). |
| **`92% – 100%`** | `0157 – 0168` (**Hold Frame `0168`**) | *"SOORAI — Watch the full film."* | Locks flat (`0deg, scale(1.0)`) on wheelchair dawn silhouette | Warm Amber (`#120E0A` / `#D49A4A`) | `10ms` haptic lock; fades smoothly into Scene 4 CTA. |
