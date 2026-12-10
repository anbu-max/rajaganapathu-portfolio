'use client';

import { useRef, useState } from 'react';
import { Icon } from '@iconify/react';

export interface FilmHoverCardProps {
  stackIndex: number;
  posterSrc: string;
  posterAlt: string;
  videoSrc: string;
  kicker: string;
  title: string;
  tamilTitle?: string;
  description: string;
  href: string;
}

export default function FilmHoverCard({
  stackIndex,
  posterSrc,
  posterAlt,
  videoSrc,
  kicker,
  title,
  tamilTitle,
  description,
  href
}: FilmHoverCardProps) {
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
      style={{ ['--stack-idx' as string]: stackIndex }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img
        src={posterSrc}
        alt={posterAlt}
        className="stacked-bg-media stacked-poster"
        loading={stackIndex === 0 ? 'eager' : 'lazy'}
      />
      <video
        ref={videoRef}
        src={videoSrc}
        muted
        loop
        playsInline
        preload="metadata"
        className="stacked-bg-media stacked-hover-video"
      />
      <div className="stacked-shade" aria-hidden="true" />

      <div className="stacked-content">
        <div>
          <p className="stacked-kicker">{kicker}</p>
          <h3 className="display-lg">
            {title}{' '}
            {tamilTitle ? (
              <span className="tamil-title" style={{ fontSize: '0.76em' }}>
                ({tamilTitle})
              </span>
            ) : null}
          </h3>
          <p className="copy-narrow stacked-desc">{description}</p>
        </div>

        <a
          className="btn-primary-light"
          href={href}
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
