'use client';

import { useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { MAIN_FILM } from '@/data/portfolio';

export default function SooraiHoverCard() {
  const [playingPreview, setPlayingPreview] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setPlayingPreview(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setPlayingPreview(false);
    videoRef.current?.pause();
  };

  return (
    <article
      className={`stacked-card ${playingPreview ? 'is-playing' : ''}`}
      style={{ ['--stack-idx' as string]: 0 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src="./posters/soorai-bw-poster.webp"
        alt="Soorai poster"
        className="stacked-bg-media stacked-poster"
      />
      <video
        ref={videoRef}
        src="./videos/soorai-hover-edit.mp4"
        muted
        loop
        playsInline
        preload="metadata"
        className="stacked-bg-media stacked-hover-video"
      />
      <div className="stacked-shade" aria-hidden="true" />

      <div className="stacked-content">
        <div>
          <p className="stacked-kicker">01 · DIRECTED BY RAJAGANAPATHY · 33,237+ VIEWS · 6.8M+ IG VIEWS</p>
          <h3 className="display-lg">
            {MAIN_FILM.title}{' '}
            <span className="tamil-title" style={{ fontSize: '0.78em' }}>
              ({MAIN_FILM.tamilTitle})
            </span>
          </h3>
          <p className="copy-narrow stacked-desc">
            Shot in reverse order starting from the final scene, with every night scene filmed in
            morning light—completed in 24 hours.
          </p>
        </div>

        <a
          className="btn-primary-light"
          href={MAIN_FILM.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon icon="mdi:play" width={20} height={20} />
          <span>Play</span>
        </a>
      </div>
    </article>
  );
}
