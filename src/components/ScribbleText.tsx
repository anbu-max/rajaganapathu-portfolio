'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScribbleTextProps {
  children: ReactNode;
  color?: string;
}

export default function ScribbleText({ children, color = '#06B6D4' }: ScribbleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);

    return () => io.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`wavy-scribble ${shown ? 'is-drawn' : ''}`}
      style={{ position: 'relative', display: 'inline-block', fontWeight: 800, paddingBottom: 6 }}
    >
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
      <svg
        viewBox="0 0 220 14"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="wavy-scribble-svg"
      >
        <path
          d="M2 8 Q 22 2, 42 8 T 82 8 T 122 8 T 162 8 T 202 8 L 218 7"
          fill="none"
          stroke={color}
          strokeWidth="2.8"
          strokeLinecap="round"
          className="wavy-scribble-path"
        />
        <path
          d="M5 12 Q 28 7, 50 11 T 95 11 T 145 10 T 195 11 L 215 10"
          fill="none"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.65"
          className="wavy-scribble-path is-second"
        />
      </svg>
    </span>
  );
}
