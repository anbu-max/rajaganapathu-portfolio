'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import Magnet from '@/components/reactbits/Magnet';
import HeroThreeAtmosphere from '@/components/HeroThreeAtmosphere';
import { PERSON, WHATSAPP_DIRECT_URL } from '@/data/portfolio';

const TOTAL_FRAMES = 240;

interface HeroScrollSequenceProps {
  threeEnabled: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
}

function getFrameUrl(index: number, isMobile: boolean): string {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, index + 1))).padStart(4, '0');
  const folder = isMobile ? 'hero-mobile' : 'hero-desktop';
  return `./frames/${folder}/frame_${num}.webp`;
}

function beatOpacity(p: number, start: number, end: number, holdEnd = false): number {
  if (p < start || (p > end && !holdEnd)) return 0;
  const fade = 0.055;
  if (p < start + fade) return Math.min(1, Math.max(0, (p - start) / fade));
  if (!holdEnd && p > end - fade) return Math.min(1, Math.max(0, (end - p) / fade));
  return 1;
}

export default function HeroScrollSequence({
  threeEnabled,
  isMobile
}: HeroScrollSequenceProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const runway = runwayRef.current;
    const canvas = canvasRef.current;
    if (!runway || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const frames: Array<ImageBitmap | HTMLImageElement | null> = new Array(TOTAL_FRAMES).fill(null);
    const loading = new Set<number>();
    let targetProgress = 0;
    let currentProgress = 0;
    let lastDrawnIndex = -1;
    let isVisible = true;
    let disposed = false;
    let rafId = 0;

    const sizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      lastDrawnIndex = -1;
    };

    const drawCover = (img: ImageBitmap | HTMLImageElement) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = 'naturalWidth' in img ? img.naturalWidth : img.width;
      const ih = 'naturalHeight' in img ? img.naturalHeight : img.height;
      if (!iw || !ih || !cw || !ch) return;

      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (cw - dw) * 0.5;
      const dy = (ch - dh) * 0.5;
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const loadFrame = async (idx: number) => {
      if (disposed || idx < 0 || idx >= TOTAL_FRAMES || frames[idx] || loading.has(idx)) return;
      loading.add(idx);
      const url = getFrameUrl(idx, isMobile);
      try {
        if (typeof createImageBitmap === 'function') {
          const res = await fetch(url);
          if (!res.ok) return;
          const blob = await res.blob();
          const bmp = await createImageBitmap(blob);
          if (disposed) {
            bmp.close();
            return;
          }
          frames[idx] = bmp;
        } else {
          await new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => {
              if (!disposed) frames[idx] = img;
              resolve();
            };
            img.onerror = () => resolve();
            img.src = url;
          });
        }
        if (idx === 0 && lastDrawnIndex === -1 && frames[0]) {
          drawCover(frames[0]);
          lastDrawnIndex = 0;
        }
      } catch {
        // Ignore transient decode errors
      } finally {
        loading.delete(idx);
      }
    };

    // Immediately preload key stride frames + first 16 frames, then stream all 168 frames in fast parallel batches
    for (let i = 0; i < 16; i++) void loadFrame(i);
    for (let i = 16; i < TOTAL_FRAMES; i += 8) void loadFrame(i);
    void loadFrame(TOTAL_FRAMES - 1);

    let nextIdx = 16;
    const pumpQueue = async () => {
      while (!disposed && nextIdx < TOTAL_FRAMES) {
        const batch: Promise<void>[] = [];
        for (let b = 0; b < 12 && nextIdx < TOTAL_FRAMES; b++, nextIdx++) {
          batch.push(loadFrame(nextIdx));
        }
        await Promise.all(batch);
      }
    };
    void pumpQueue();

    sizeCanvas();
    window.addEventListener('resize', sizeCanvas, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(runway);

    const renderLoop = () => {
      rafId = requestAnimationFrame(renderLoop);
      if (!isVisible || disposed) return;

      // Poll rect every frame so Lenis, trackpad, wheel, and touch scroll stay 100% synced
      const rect = runway.getBoundingClientRect();
      const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      targetProgress = Math.min(1, Math.max(0, raw));

      currentProgress += (targetProgress - currentProgress) * 0.16;
      const idx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentProgress * (TOTAL_FRAMES - 1)))
      );

      if (idx !== lastDrawnIndex || Math.abs(targetProgress - currentProgress) > 0.002) {
        let source = frames[idx];
        if (!source) {
          void loadFrame(idx);
          for (let offset = 1; offset < 24; offset++) {
            source = frames[idx - offset] || frames[idx + offset] || null;
            if (source) break;
          }
        }
        if (source && idx !== lastDrawnIndex) {
          drawCover(source);
          lastDrawnIndex = idx;
        }
        setProgress(currentProgress);
      }
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', sizeCanvas);
      io.disconnect();
      for (const f of frames) {
        if (f && 'close' in f && typeof f.close === 'function') {
          f.close();
        }
      }
    };
  }, [isMobile]);

  const beat0Opacity = beatOpacity(progress, 0, 0.18);
  const beat1Opacity = beatOpacity(progress, 0.2, 0.42);
  const beat2Opacity = beatOpacity(progress, 0.44, 0.66);
  const beat3Opacity = beatOpacity(progress, 0.68, 0.84);
  const beat4Opacity = beatOpacity(progress, 0.85, 1, true);

  return (
    <div className="hero-scroll-runway" ref={runwayRef}>
      <div className="hero-scroll-sticky">
        <div className="hero-canvas-stage">
          <canvas
            ref={canvasRef}
            className="hero-sequence-canvas"
            aria-label="Cinematic scroll sequence of aspiring director Rajaganapathy"
          />
          <div className="hero-cinema-vignette" aria-hidden="true" />
          <HeroThreeAtmosphere enabled={threeEnabled} />
        </div>

        {/* BEAT 0 (0% - 22%): Opening Door Void */}
        <div
          className="hero-beat hero-beat-center"
          style={{
            opacity: beat0Opacity,
            transform: `translate3d(0, ${(1 - beat0Opacity) * 16}px, 0)`,
            pointerEvents: beat0Opacity > 0.2 ? 'auto' : 'none'
          }}
        >
          <span className="hero-beat-kicker">DIRECTOR · WRITER · CHENNAI</span>
          <h1 className="hero-beat-title">{PERSON.name}</h1>
          <p className="hero-beat-sub">Stories that hold a theater in silence.</p>
          <div className="hero-scroll-cue">
            <Icon icon="mdi:arrow-down" width={18} height={18} />
            <span>Scroll to enter</span>
          </div>
        </div>

        {/* BEAT 1 (24% - 48%): Stepping Through the Light */}
        <div
          className="hero-beat hero-beat-left"
          style={{
            opacity: beat1Opacity,
            transform: `translate3d(0, ${(1 - beat1Opacity) * 18}px, 0)`,
            pointerEvents: 'none'
          }}
        >
          <span className="hero-beat-kicker">01 · THE CALL</span>
          <h2 className="hero-beat-display">I CHOSE THIS PATH</h2>
          <p className="hero-beat-copy">
            Before a single camera rolls, a story has to make you feel something.
          </p>
        </div>

        {/* BEAT 2 (50% - 76%): The Coin & Fist */}
        <div
          className="hero-beat hero-beat-right"
          style={{
            opacity: beat2Opacity,
            transform: `translate3d(0, ${(1 - beat2Opacity) * 18}px, 0)`,
            pointerEvents: 'none'
          }}
        >
          <span className="hero-beat-kicker">02 · ON THE FLOOR</span>
          <h2 className="hero-beat-display">24 HOURS. ONE CREW.</h2>
          <p className="hero-beat-copy">
            When the budget is tight and the clock is ticking, story discipline wins.
          </p>
        </div>

        {/* BEAT 3 (68% - 84%): Backlit "R" Profile */}
        <div
          className="hero-beat hero-beat-left"
          style={{
            opacity: beat3Opacity,
            transform: `translate3d(0, ${(1 - beat3Opacity) * 16}px, 0)`,
            pointerEvents: 'none'
          }}
        >
          <span className="hero-beat-kicker">03 · CRAFTED FOR CINEMA</span>
          <h2 className="hero-beat-display">WRITER &amp; DIRECTOR</h2>
          <p className="hero-beat-copy">
            Built for audiences who still clap in the dark and producers who back conviction.
          </p>
        </div>

        {/* BEAT 4 (85% - 100%): Final Wide-Angle "DIRECTOR" Hold */}
        <div
          className="hero-beat hero-beat-bottom-left"
          style={{
            opacity: beat4Opacity,
            transform: `translate3d(0, ${(1 - beat4Opacity) * 16}px, 0)`,
            pointerEvents: beat4Opacity > 0.25 ? 'auto' : 'none'
          }}
        >
          <span className="hero-beat-kicker">TAMIL CINEMA · FEATURE ASPIRANT</span>
          <h2 className="hero-beat-display">{PERSON.name}</h2>
          <p className="hero-beat-copy">
            Open to direct a film, write stories that make people talk, and build with your team.
          </p>
          <div className="hero-actions" style={{ marginTop: 18 }}>
            <Magnet padding={40} magnetStrength={4}>
              <a className="btn-primary-light" href="#films">
                Watch His Films ↓
              </a>
            </Magnet>
            <a
              className="btn-outline-light"
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Shoot ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
