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
  const [irisOpening, setIrisOpening] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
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

  // Stage 1: Spin camera iris while preloading countdown video & hero frames (min 1.1s, max 2.4s)
  useEffect(() => {
    if (phase !== 'spin') return;
    const minTimer = window.setTimeout(() => {
      if (videoReady) setPhase('countdown');
    }, 1100);
    const maxTimer = window.setTimeout(() => setPhase('countdown'), 2200);
    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, [phase, videoReady]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = !soundOn;
    }
  }, [soundOn]);

  // Stage 2: Start countdown from "3" (3.0s into countdown-6to0.mp4) -> clapper enters at "2" (~4.15s)
  useEffect(() => {
    if (phase !== 'countdown') return;
    const video = videoRef.current;
    if (video) {
      video.currentTime = 3.0; // Start directly at 3 (3, 2, 1)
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
      if (wholeSec !== lastWholeSec && wholeSec >= 3 && wholeSec <= 5) {
        lastWholeSec = wholeSec;
        soundEngine.playCountdownTick();
      }
      // Near "2" (~4.15s), bring full-screen clapperboard in
      if (video.currentTime >= 4.15 && !clapperStartedRef.current) {
        clapperStartedRef.current = true;
        setClapperActive(true);
      }
      // Hold on "1" (~5.25s) as clapper snaps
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

  // Stage 3: Full-screen Clapperboard -> CLACK at frame 47 -> Cinematic Iris Wipe Reveal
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
          // Scale slightly (1.08x) and center so the clapperboard fills the screen cleanly
          const sw = canvas.width * 1.08;
          const sh = canvas.height * 1.08;
          ctx.drawImage(img, (canvas.width - sw) / 2, (canvas.height - sh) / 2, sw, sh);
        }

        if (frameIdx === 47 && !clackPlayed) {
          clackPlayed = true;
          soundEngine.playClapperClack();
          setHideCountdown(true);
        }

        frameIdx += 1;
        if (frameIdx >= CLAPPER_FRAMES) {
          // Cinematic Iris Wipe Reveal into Hero
          setIrisOpening(true);
          onHeroReveal();
          window.setTimeout(() => setPhase('done'), 1000);
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [clapperActive, onHeroReveal]);

  if (phase === 'done') return null;

  return (
    <div
      className={`cinema-intro ${irisOpening ? 'is-iris-opening' : ''}`}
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

      {/* Stage 1: Spinning Cinematography Camera Iris + Audio Permission Cue */}
      {phase === 'spin' && (
        <div className="intro-fullscreen-stage">
          <div className="intro-preload-stack">
            <div className="intro-camera-spin" aria-hidden="true">
              <Icon icon="mdi:camera-iris" width={88} height={88} />
            </div>
            <button
              type="button"
              className="intro-audio-prompt"
              onClick={() => {
                setSoundOn(true);
                soundEngine.setEnabled(true);
                soundEngine.playCountdownTick();
              }}
            >
              <Icon icon={soundOn ? 'mdi:volume-high' : 'mdi:volume-off'} width={18} height={18} />
              <span>{soundOn ? 'Audio Ready · Loading Reel' : 'Tap to Enable Audio'}</span>
            </button>
          </div>
          <video
            src="./intro/countdown-6to0.mp4"
            preload="auto"
            muted
            playsInline
            onCanPlayThrough={() => setVideoReady(true)}
            style={{ display: 'none' }}
          />
        </div>
      )}

      {/* Stage 2 & 3: 3..2..1 Countdown + Edge-to-Edge Full-Screen Clapperboard */}
      {phase === 'countdown' && (
        <div className="intro-fullscreen-stage">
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
        </div>
      )}
    </div>
  );
}
