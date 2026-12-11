'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { annotate } from 'rough-notation';

interface ScribbleTextProps {
  children: ReactNode;
  color?: string;
  strokeWidth?: number;
}

export default function ScribbleText({
  children,
  color = '#06B6D4',
  strokeWidth = 2.6
}: ScribbleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const annotation = annotate(el, {
      type: 'underline',
      color,
      strokeWidth,
      iterations: 2,
      padding: 2,
      animationDuration: 750
    });

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          annotation.show();
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      annotation.remove();
    };
  }, [color, strokeWidth]);

  return (
    <span ref={ref} style={{ display: 'inline-block', fontWeight: 800, color: 'inherit' }}>
      {children}
    </span>
  );
}
