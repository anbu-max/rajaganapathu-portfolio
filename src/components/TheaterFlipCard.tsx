'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';

export default function TheaterFlipCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`theater-flip-wrap gsap-text ${flipped ? 'is-flipped' : ''}`}
      onClick={() => setFlipped((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setFlipped((prev) => !prev);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label="VR Chennai Theater Screening details — hover or tap to flip"
    >
      <div className="theater-flip-inner">
        <figure className="theater-flip-face theater-flip-front" style={{ margin: 0 }}>
          <img
            src="./images/theater-screening.webp"
            alt="Audience watching Soorai projected on a cinema screen at VR Chennai"
            loading="lazy"
          />
          <figcaption className="theater-caption">
            VR Chennai Theater Screening · SAF Film Academy
          </figcaption>
          <span className="theater-flip-hint">
            <Icon icon="mdi:rotate-3d-variant" width={15} height={15} />
            <span>Flip</span>
          </span>
        </figure>

        <div className="theater-flip-face theater-flip-back">
          <span className="theater-back-kicker">OFFICIAL TOP 15 SCREENING</span>
          <h4>SCREENED AT VR CHENNAI</h4>
          <p>
            <em>Soorai</em> was selected into SAF Film Academy’s Top 15 Short Films and screened
            theatrically at VR Chennai, earning strong audience response and post-screening applause
            from filmmakers and viewers in the room.
          </p>
        </div>
      </div>
    </div>
  );
}
