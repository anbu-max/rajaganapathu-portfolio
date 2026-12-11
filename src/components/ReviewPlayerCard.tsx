'use client';

import { useRef, useState, type ChangeEvent } from 'react';
import { Icon } from '@iconify/react';

export default function ReviewPlayerCard() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.volume = volume;
      v.muted = muted;
      void v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !muted;
    v.muted = nextMuted;
    setMuted(nextMuted);
  };

  const handleVolumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    if (videoRef.current) {
      videoRef.current.volume = nextVol;
      videoRef.current.muted = nextVol === 0;
    }
    setMuted(nextVol === 0);
  };

  return (
    <div className="review-player-card">
      <video
        ref={videoRef}
        src="./Videos/Review.mp4"
        playsInline
        preload="metadata"
        onEnded={() => setPlaying(false)}
        className="review-video"
      />
      <div className="review-controls">
        <button
          type="button"
          className="btn-primary-light"
          onClick={togglePlay}
          aria-label={playing ? 'Pause review' : 'Play review'}
        >
          <Icon icon={playing ? 'mdi:pause' : 'mdi:play'} width={20} height={20} />
          <span>{playing ? 'Pause' : 'Play'}</span>
        </button>

        <div className="review-volume-wrap">
          <button
            type="button"
            className="btn-ghost-dark"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute review' : 'Mute review'}
          >
            <Icon
              icon={muted || volume === 0 ? 'mdi:volume-off' : 'mdi:volume-high'}
              width={20}
              height={20}
            />
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={handleVolumeChange}
            aria-label="Video volume"
            className="review-volume-slider"
          />
        </div>
      </div>
    </div>
  );
}
