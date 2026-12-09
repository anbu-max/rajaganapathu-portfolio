'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { soundEngine } from '@/engine/soundEngine';

type IntroPhase = 'spin' | 'countdown' | 'done';

interface Props {
  reducedMotion: boolean;
  onHeroReveal: () => void;
}

const CLAPPER_FRAMES = 67;

export default function CinemaIntro({ reducedMotion, onHeroReveal }: Props) {
  const [phase, setPhase] = useState<IntroPhase>(reducedMotion ? 'done' : 'spin');
  const [soundOn, setSoundOn] = useState(true);
  const [clapperActive, setClapperActive] = useState(false);
  const [hideCountdown, setHideCountdown] = useState(false);
  const [pixelDissolving, setPixelDissolving] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dissolveCanvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const clapperStartedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      onHeroReveal();
      return;
    }

    const imgs: (HTMLImageElement | null)[] = new Array(CLAPPER_FRAMES).fill(null);
    framesRef.current = imgs;

    for (let i = 1; i <= CLAPPER_FRAMES; i++) {
      const img = new Image();
      img.src = `./intro/clapper/f_${String(i).padStart(4, '0')}.webp`;
      img.onload = () => {
        imgs[i - 1] = img;
      };
    }
  }, [reducedMotion, onHeroReveal]);

  // Stage 1: 1.4s spinning cinema camera lens -> Stage 2: 5..1 countdown
  useEffect(() => {
    if (phase !== 'spin') return;
    const t = window.setTimeout(() => setPhase('countdown'), 1400);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !soundOn;
    }
  }, [soundOn]);

  // Stage 2: Start countdown from "5" (1.0s into countdown-6to0.mp4) -> clapper enters at "2" (~4.0s)
  useEffect(() => {
    if (phase !== 'countdown') return;
    const video = videoRef.current;
    if (video) {
      video.currentTime = 1.0; // Start directly at 5 (5, 4, 3, 2, 1)
      video.muted = !soundOn;
      void video.play().catch(() => {
        video.muted = true;
        void video.play().catch(() => {
          onHeroReveal();
          setPhase('done');
        });
      });
    }

    let lastWholeSec = -1;

    const onTimeUpdate = () => {
      if (!video) return;
      const wholeSec = Math.floor(video.currentTime);
      if (wholeSec !== lastWholeSec && wholeSec >= 1 && wholeSec <= 5) {
        lastWholeSec = wholeSec;
        soundEngine.playCountdownTick();
      }
      // Near "2" (~3.9s), bring clapperboard in
      if (video.currentTime >= 3.9 && !clapperStartedRef.current) {
        clapperStartedRef.current = true;
        setClapperActive(true);
      }
      // Hold on "1" (~5.25s) until clapper snaps
      if (video.currentTime >= 5.25) {
        video.pause();
      }
    };
    video?.addEventListener('timeupdate', onTimeUpdate);

    return () => {
      video?.removeEventListener('timeupdate', onTimeUpdate);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, onHeroReveal]);

  // Stage 3: Clapperboard snaps at frame 47 -> "1" fades out -> Pixel-by-Pixel Dissolve reveals Hero
  useEffect(() => {
    if (!clapperActive) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) {
      onHeroReveal();
      setPhase('done');
      return;
    }

    canvas.width = 1280;
    canvas.height = 720;

    let frameIdx = 0;
    let lastTime = performance.now();
    const frameDuration = 1000 / 26;
    let rafId = 0;
    let clackPlayed = false;

    const tick = (now: number) => {
      if (now - lastTime >= frameDuration) {
        lastTime = now;
        const img = framesRef.current[frameIdx];
        if (img) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        }

        // Exact CLACK moment: fade out the "1" countdown behind the clapperboard
        if (frameIdx === 47 && !clackPlayed) {
          clackPlayed = true;
          soundEngine.playClapperClack();
          setHideCountdown(true);
        }

        frameIdx += 1;
        if (frameIdx >= CLAPPER_FRAMES) {
          setPixelDissolving(true);
          onHeroReveal();
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [clapperActive, onHeroReveal]);

  // Stochastic Pixel-by-Pixel Dissolve Transition (erodes dark overlay in shuffled 12x12 pixel blocks)
  useEffect(() => {
    if (!pixelDissolving) return;
    const dCanvas = dissolveCanvasRef.current;
    const ctx = dCanvas?.getContext('2d');
    if (!dCanvas || !ctx) {
      setPhase('done');
      return;
    }

    const w = window.innerWidth;
    const h = window.innerHeight;
    dCanvas.width = w;
    dCanvas.height = h;
    ctx.fillStyle = '#0A0A0C';
    ctx.fillRect(0, 0, w, h);

    const cell = 14;
    const cols = Math.ceil(w / cell);
    const rows = Math.ceil(h / cell);
    const indices = Array.from({ length: cols * rows }, (_, i) => i);

    // Fisher-Yates shuffle for organic pixel-by-pixel erosion
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = indices[i];
      indices[i] = indices[j];
      indices[j] = tmp;
    }

    let cursor = 0;
    const total = indices.length;
    const batchSize = Math.max(1, Math.ceil(total / 42)); // ~700ms pixel dissolve at 60fps
    let rafId = 0;

    const erode = () => {
      const end = Math.min(total, cursor + batchSize);
      for (let i = cursor; i < end; i++) {
        const idx = indices[i];
        const x = (idx % cols) * cell;
        const y = Math.floor(idx / cols) * cell;
        ctx.clearRect(x, y, cell, cell);
      }
      cursor = end;
      if (cursor >= total) {
        setPhase('done');
        return;
      }
      rafId = requestAnimationFrame(erode);
    };

    rafId = requestAnimationFrame(erode);
    return () => cancelAnimationFrame(rafId);
  }, [pixelDissolving]);

  if (phase === 'done') return null;

  return (
    <div
      className={`cinema-intro ${pixelDissolving ? 'is-transparent-bg' : ''}`}
      role="dialog"
      aria-label="Director Intro Sequence"
    >
      {/* Icon-Only Sound Mute / Unmute Button */}
      <div className="intro-topbar">
        <button
          type="button"
          className="intro-icon-btn"
          onClick={() => {
            const next = !soundOn;
            setSoundOn(next);
            soundEngine.setEnabled(next);
          }}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Mute sound' : 'Unmute sound'}
        >
          <Icon icon={soundOn ? 'mdi:volume-high' : 'mdi:volume-off'} width={22} height={22} />
        </button>
      </div>

      {/* Stage 1: Spinning Cinematography Camera Iris (No text) */}
      {phase === 'spin' && (
        <div className="intro-fullscreen-stage">
          <div className="intro-camera-spin" aria-hidden="true">
            <Icon icon="mdi:camera-iris" width={88} height={88} />
          </div>
        </div>
      )}

      {/* Stage 2 & 3: 5..1 Countdown -> Clapperboard -> "1" Fades Out -> Pixel Dissolve */}
      {phase === 'countdown' && (
        <div className="intro-fullscreen-stage">
          {!pixelDissolving && (
            <>
              <video
                ref={videoRef}
                src="./intro/countdown-6to0.mp4"
                muted
                playsInline
                preload="auto"
                className={`intro-fullscreen-video ${hideCountdown ? 'is-faded' : ''}`}
              />
              <div className={`intro-scrim ${hideCountdown ? 'is-faded' : ''}`} aria-hidden="true" />
              {clapperActive && (
                <canvas ref={canvasRef} className="intro-clapper-canvas" aria-hidden="true" />
              )}
            </>
          )}
          {pixelDissolving && (
            <canvas ref={dissolveCanvasRef} className="intro-dissolve-canvas" aria-hidden="true" />
          )}
        </div>
      )}
    </div>
  );
}
