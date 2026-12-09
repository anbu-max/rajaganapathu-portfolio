/**
 * Hybrid MP3 + Web Audio API Cinema SFX Engine
 * Uses studio-mastered ./audio/leader-beep.mp3 and ./audio/clapper-clack.mp3
 * with Web Audio API fallback and automatic first-gesture unlock.
 */
class CinemaSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private beepAudio: HTMLAudioElement | null = null;
  private clackAudio: HTMLAudioElement | null = null;
  private listenerAttached = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.preload();
      this.attachUnlockListener();
    }
  }

  private preload(): void {
    try {
      this.beepAudio = new Audio('./audio/leader-beep.mp3');
      this.beepAudio.preload = 'auto';
      this.beepAudio.volume = 0.55;

      this.clackAudio = new Audio('./audio/clapper-clack.mp3');
      this.clackAudio.preload = 'auto';
      this.clackAudio.volume = 0.9;
    } catch {
      // Ignore
    }
  }

  private attachUnlockListener(): void {
    if (this.listenerAttached) return;
    this.listenerAttached = true;
    const onGesture = () => {
      this.unlock();
      window.removeEventListener('pointerdown', onGesture);
      window.removeEventListener('keydown', onGesture);
    };
    window.addEventListener('pointerdown', onGesture, { passive: true });
    window.addEventListener('keydown', onGesture, { passive: true });
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(val: boolean): void {
    this.enabled = val;
    if (val) this.unlock();
  }

  public unlock(): void {
    if (typeof window === 'undefined') return;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
    } catch {
      // Ignore
    }
  }

  public playCountdownTick(): void {
    if (!this.enabled) return;
    if (this.beepAudio) {
      try {
        this.beepAudio.currentTime = 0;
        void this.beepAudio.play().catch(() => this.synthTick());
        return;
      } catch {
        // Fallback below
      }
    }
    this.synthTick();
  }

  private synthTick(): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1000, now);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch {
      // Ignore
    }
  }

  public playClapperClack(): void {
    if (!this.enabled) return;
    this.unlock();
    if (this.clackAudio) {
      try {
        this.clackAudio.currentTime = 0;
        void this.clackAudio.play().catch(() => this.synthClack());
        return;
      } catch {
        // Fallback below
      }
    }
    this.synthClack();
  }

  private synthClack(): void {
    if (!this.ctx || this.ctx.state !== 'running') return;
    try {
      const now = this.ctx.currentTime;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.16);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.015));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.85, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    } catch {
      // Ignore
    }
  }
}

export const soundEngine = new CinemaSoundEngine();
