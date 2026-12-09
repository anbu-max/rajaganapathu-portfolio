# Phase 1 — Design Tokens

Derived directly from `Soorai_1080p.mp4` color-script sampling and `image copy 3.png`.

---

## 1. Color Palette (6 Named Hex Tokens)

| Token Name | Hex | Role & Usage | Contrast / Rule |
| :--- | :--- | :--- | :--- |
| `--bg-obsidian` | `#0A0D12` | Primary lifted-black canvas (never pure `#000000`) | Base 60% surface |
| `--surface-slate` | `#121C2C` | Elevated card & proof-panel surface (from `image copy 3.png`) | Secondary 30% surface |
| `--text-ivory` | `#EDE9E1` | Primary warm off-white text (never pure `#FFFFFF`) | `> 15:1` on `#0A0D12` |
| `--text-muted` | `#9CA3AE` | Captions, timestamps, credit labels, source dates | `> 7.2:1` on `#0A0D12` |
| `--accent-amber` | `#D49A4A` | **Constant Primary CTA** & warm daylight/dawn highlight (Von Restorff) | `> 7.5:1` with `#0A0D12` text |
| `--grade-cobalt` | `#0C4A87` | Night-heist scene background shift & soft-light teal/blue grade | Scene 3 Act 2 & overlays |

*(Secondary Film Scene 5 contrast surface: `--film2-umber: #1A120B` with `--film2-gold: #E8B26A`.)*

---

## 2. Typography (2 Distinct Families)

1. **Display (Film Title-Card Feel):** `'Barlow Condensed', sans-serif` (weights `700`, `800`)
   - Tight leading (`0.90–0.95`), uppercase for hero/scene titles, subtle halation glow (`text-shadow: 0 0 28px rgba(212, 154, 74, 0.18)`).
2. **Body & UI:** `'Plus Jakarta Sans', sans-serif` (weights `400`, `500`, `600`)
   - Body size: `17px` mobile / `18px` desktop (`1.0625rem`–`1.125rem`), `line-height: 1.55`, `max-width: 58ch`.
3. **Film Credits & Tamil Title Tokens (Reverse-Engineered from *Soorai*):**
   - **End-Credit Serif (`a Film by / Rajaganapathy`):** `'Noto Serif', 'Times New Roman', Georgia, serif` (weight `400`, `#E6CF3A` warm credit gold, `line-height: 1.25`) — metric-matched to the Times New Roman end-credit cards in *Soorai* so it renders identically on Android, iOS, macOS, and Windows.
   - **Tamil Modulated Serif (`ஒளிபதிவு - படத்தொகுப்பு`):** `'Noto Serif Tamil', serif` (weights `600`, `700`, `800`, `#F3D33B` fill with `text-shadow: 0 2px 4px rgba(10, 13, 18, 0.85)`).
   - **Tamil Title Mark (`சூரை`):** Custom heavy cinema display lettering (`#FFEA00`); in Scene 3/4 we will render a crisp traced **SVG title mark** of `சூரை` paired with `Noto Serif Tamil` (`800`) for any dynamic Tamil text.

---

## 3. Spacing, Layout & Motion Tokens

- **Container Max Width:** `1280px` (with `20px` mobile / `48px` desktop horizontal gutters)
- **Touch Target Minimum:** `48px × 48px` with `8px` minimum gap, `24px` breathing room around primary CTAs
- **Safe Area Support:** `padding-bottom: max(16px, env(safe-area-inset-bottom))`
- **Single Easing Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` (used across all reveals, tilts, and letterbox transitions; `linear` only for marquee & progress bar)
- **Durations:**
  - Micro-feedback / `:active` press: `150ms`
  - UI & CTA transitions: `400ms`
  - Focus-pull text reveal (`blur(14px) → 0`): `750ms`
  - Hero letterbox opening: `1200ms`
- **Film Grain Overlay:** `12fps` CSS stepped keyframe noise (`opacity: 0.045`), paused on `prefers-reduced-motion` and low-power tiers.
