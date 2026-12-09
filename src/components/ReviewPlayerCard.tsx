'use client';

import { useRef, useState } from 'react';
import { Icon } from '@iconify/react';

export default function ReviewPlayerCard() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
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
    v.muted = !v.muted;
    setMuted(v.muted);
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
        <button
          type="button"
          className="btn-ghost-dark"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute review' : 'Mute review'}
        >
          <Icon icon={muted ? 'mdi:volume-off' : 'mdi:volume-high'} width={20} height={20} />
        </button>
      </div>
    </div>
  );
}
