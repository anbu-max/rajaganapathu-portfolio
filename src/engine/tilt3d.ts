export function initPointerTilt(el: HTMLElement | null, enabled: boolean): void {
  if (!el || !enabled) return;

  let raf = 0;
  let targetX = 0;
  let targetY = 0;

  const update = () => {
    raf = 0;
    el.style.transform = `perspective(1000px) rotateX(${targetX.toFixed(2)}deg) rotateY(${targetY.toFixed(2)}deg) scale3d(1.015, 1.015, 1)`;
  };

  el.addEventListener('pointermove', (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetX = -ny * 7;
    targetY = nx * 7;
    if (!raf) raf = requestAnimationFrame(update);
  });

  el.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
}
