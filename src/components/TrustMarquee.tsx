'use client';

import { useEffect, useRef } from 'react';

const LOGOS = [
  { src: './images/trust/vr-chennai.webp', alt: 'VR Chennai Anna Nagar', screenBlend: true },
  { src: './images/trust/cinema-calendar.webp', alt: 'Cinema Calendar', screenBlend: true },
  { src: './images/trust/safa.webp', alt: 'SAFA — SA Film Academy', screenBlend: true },
  { src: './images/trust/pure-cinema.webp', alt: 'Pure Cinema', screenBlend: false }
];

export default function TrustMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const firstGroup = groupRef.current;
    if (!track || !firstGroup) return;

    let rafId = 0;
    let lastTime = performance.now();
    let groupWidth = firstGroup.getBoundingClientRect().width || 800;
    // Start shifted left by one group so moving right (+x) seamlessly reveals logos from the left
    let offset = -groupWidth;
    const speedPxPerSec = 95;

    const ro = new ResizeObserver(() => {
      const nextWidth = firstGroup.getBoundingClientRect().width;
      if (nextWidth > 0) {
        groupWidth = nextWidth;
        if (offset < -groupWidth || offset > 0) {
          offset = -groupWidth;
        }
      }
    });
    ro.observe(firstGroup);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      offset += speedPxPerSec * dt;
      if (offset >= 0) {
        offset -= groupWidth;
      }
      track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="trust-logos-wrap" aria-label="Screening and Release Partners">
      <p className="trust-logos-label">SCREENED · RELEASED · RECOGNIZED BY</p>
      <div className="trust-marquee">
        <div className="trust-marquee-track" ref={trackRef}>
          {[0, 1, 2, 3].map((copy) => (
            <div
              className="trust-marquee-group"
              key={copy}
              ref={copy === 0 ? groupRef : undefined}
              aria-hidden={copy > 0}
            >
              {LOGOS.map((logo) => (
                <div className="trust-marquee-row" key={`${copy}-${logo.alt}`}>
                  <div className="trust-marquee-item">
                    <img
                      src={logo.src}
                      alt={copy === 0 ? logo.alt : ''}
                      className={logo.screenBlend ? 'trust-logo-screen' : undefined}
                    />
                  </div>
                  <span className="trust-marquee-sep" aria-hidden="true">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
