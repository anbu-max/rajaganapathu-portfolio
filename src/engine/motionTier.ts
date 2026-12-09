export type MotionTier = 1 | 2 | 3;

export interface DeviceCapabilities {
  tier: MotionTier;
  reducedMotion: boolean;
  saveData: boolean;
  isMobileViewport: boolean;
  lowMemory: boolean;
  isTouchDevice: boolean;
}

export function detectCapabilities(): DeviceCapabilities {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  const saveData = Boolean(nav.connection?.saveData);
  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory < 4;
  const isMobileViewport = window.matchMedia('(max-width: 767px)').matches;
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  let tier: MotionTier = 1;
  if (reducedMotion || saveData) {
    tier = 3;
  } else if (lowMemory || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2)) {
    tier = 2;
  }

  return {
    tier,
    reducedMotion,
    saveData,
    isMobileViewport,
    lowMemory,
    isTouchDevice
  };
}
