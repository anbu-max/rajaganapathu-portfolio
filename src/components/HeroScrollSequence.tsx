'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import Magnet from '@/components/reactbits/Magnet';
import HeroThreeAtmosphere from '@/components/HeroThreeAtmosphere';
import { PERSON, WHATSAPP_DIRECT_URL } from '@/data/portfolio';

const TOTAL_FRAMES = 168;
const INITIAL_PRELOAD = 12;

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
  const fadeInEnd = start + 0.06;
  const fadeOutStart = end - 0.06;
  if (p < fadeInEnd) return Math.min(1, Math.max(0, (p - start) / 0.06));
  if (!holdEnd && p > fadeOutStart) return Math.min(1, Math.max(0, (end - p) / 0.06));
  return 1;
}

export default function HeroScrollSequence({
  threeEnabled,
  isMobile,
  reducedMotion
}: HeroScrollSequenceProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [frameNum, setFrameNum] = useState(1);

  useEffect(() => {
    const runway = runwayRef.current;
    const canvas = canvasRef.current;
    if (!runway || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const frames: Array<ImageBitmap | HTMLImageElement | null> = new Array(TOTAL_FRAMES).fill(null);
    const loading = new Set<number>();
    let targetProgress = 0;
    let currentProgress = targetProgress;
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

    // Preload initial 12 frames + final hold frame immediately
    for (let i = 0; i < INITIAL_PRELOAD; i++) void loadFrame(i);
    void loadFrame(TOTAL_FRAMES - 1);

    // Stream remaining frames in idle batches
    let nextStreamIdx = INITIAL_PRELOAD;
    let idleTimer = 0;
    const streamNextBatch = () => {
      if (disposed || nextStreamIdx >= TOTAL_FRAMES) return;
      const batchEnd = Math.min(TOTAL_FRAMES, nextStreamIdx + 6);
      for (let i = nextStreamIdx; i < batchEnd; i++) {
        void loadFrame(i);
      }
      nextStreamIdx = batchEnd;
      if (nextStreamIdx < TOTAL_FRAMES) {
        idleTimer = window.setTimeout(streamNextBatch, 75);
      }
    };
    idleTimer = window.setTimeout(streamNextBatch, 180);

    const onScroll = () => {
      const rect = runway.getBoundingClientRect();
      const scrollable = Math.max(1, runway.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      targetProgress = Math.min(1, Math.max(0, raw));
    };

    sizeCanvas();
    onScroll();
    window.addEventListener('resize', sizeCanvas, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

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

      currentProgress += (targetProgress - currentProgress) * 0.15;
      const idx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentProgress * (TOTAL_FRAMES - 1))));

      if (idx !== lastDrawnIndex) {
        let source = frames[idx];
        if (!source) {
          void loadFrame(idx);
          for (let offset = 1; offset < 12; offset++) {
            source = frames[idx - offset] || frames[idx + offset] || null;
            if (source) break;
          }
        }
        if (source) {
          drawCover(source);
          lastDrawnIndex = idx;
          setFrameNum(idx + 1);
          setProgress(currentProgress);
        }
      }
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(idleTimer);
      window.removeEventListener('resize', sizeCanvas);
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
      for (const f of frames) {
        if (f && 'close' in f && typeof f.close === 'function') {
          f.close();
        }
      }
    };
  }, [isMobile, reducedMotion]);

  const beat0Opacity = beatOpacity(progress, 0, 0.24);
  const beat1Opacity = beatOpacity(progress, 0.25, 0.52);
  const beat2Opacity = beatOpacity(progress, 0.53, 0.78);
  const beat3Opacity = beatOpacity(progress, 0.79, 1, true);

  const tiltX = (0.5 - progress) * 2.2;
  const tiltY = Math.sin(progress * Math.PI) * 2.4;

  return (
    <div className="hero-scroll-runway" ref={runwayRef}>
      <div className="hero-scroll-sticky">
        <div
          className="hero-canvas-stage"
          style={{
            transform: `perspective(1200px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`
          }}
        >
          <canvas
            ref={canvasRef}
            className="hero-sequence-canvas"
            aria-label="Cinematic scroll sequence of director Rajaganapathy"
          />
          <div className="hero-cinema-vignette" aria-hidden="true" />
          <HeroThreeAtmosphere enabled={threeEnabled} />
        </div>

        {/* Subtle Cinema Viewfinder HUD */}
        <div className="hero-hud-bar" aria-hidden="true">
          <span className="hero-hud-tag">35MM · REEL 01</span>
          <div className="hero-hud-track">
            <div className="hero-hud-fill" style={{ width: `${Math.round(progress * 100)}%` }} />
          </div>
          <span className="hero-hud-frame">
            {String(frameNum).padStart(3, '0')} / {TOTAL_FRAMES}
          </span>
        </div>

        {/* BEAT 0 (0% - 24%): Void & Door Split */}
        <div
          className="hero-beat hero-beat-center"
          style={{
            opacity: beat0Opacity,
            transform: `translate3d(0, ${(1 - beat0Opacity) * 18}px, 0)`,
            pointerEvents: beat0Opacity > 0.2 ? 'auto' : 'none'
          }}
        >
          <span className="hero-beat-kicker">{PERSON.role} · CHENNAI</span>
          <h1 className="hero-beat-title">{PERSON.name}</h1>
          <p className="hero-beat-sub">
            Stories forged in 24 hours. Crafted for the big screen.
          </p>
          <div className="hero-scroll-cue">
            <Icon icon="mdi:arrow-down" width={18} height={18} />
            <span>Scroll to enter the frame</span>
          </div>
        </div>

        {/* BEAT 1 (25% - 52%): Silhouette Entrance */}
        <div
          className="hero-beat hero-beat-left"
          style={{
            opacity: beat1Opacity,
            transform: `translate3d(0, ${(1 - beat1Opacity) * 20}px, 0)`,
            pointerEvents: 'none'
          }}
        >
          <span className="hero-beat-kicker">01 · DISCIPLINE</span>
          <h2 className="hero-beat-display">24-HOUR SHOOTS</h2>
          <p className="hero-beat-copy">
            Directing from the climax backward—capturing night thrillers in morning light.
          </p>
        </div>

        {/* BEAT 2 (53% - 78%): Coin Toss & Fist */}
        <div
          className="hero-beat hero-beat-right"
          style={{
            opacity: beat2Opacity,
            transform: `translate3d(0, ${(1 - beat2Opacity) * 20}px, 0)`,
            pointerEvents: 'none'
          }}
        >
          <span className="hero-beat-kicker">02 · AUDIENCE PROOF</span>
          <h2 className="hero-beat-display">6.8M+ VIEWS</h2>
          <p className="hero-beat-copy">
            Soorai · Salaiyora Siruvan · Jannalkaaran
          </p>
        </div>

        {/* BEAT 3 (79% - 100%): Backlit "R" Profile Hold & CTAs */}
        <div
          className="hero-beat hero-beat-bottom-left"
          style={{
            opacity: beat3Opacity,
            transform: `translate3d(0, ${(1 - beat3Opacity) * 18}px, 0)`,
            pointerEvents: beat3Opacity > 0.25 ? 'auto' : 'none'
          }}
        >
          <span className="hero-beat-kicker">DIRECTOR · WRITER · TAMIL CINEMA</span>
          <h2 className="hero-beat-display">{PERSON.name}</h2>
          <p className="hero-beat-copy">
            PVR Top 10 Qualifier · Pure Cinema 8th Place · SAF Top 15
          </p>
          <div className="hero-actions" style={{ marginTop: 18 }}>
            <Magnet padding={40} magnetStrength={4}>
              <a className="btn-primary-light" href="#films">
                Explore His Films ↓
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
