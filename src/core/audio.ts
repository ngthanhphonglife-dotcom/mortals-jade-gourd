import { store } from './state';

/**
 * Pure Web Audio API pentatonic ambiance + SFX synthesizer.
 * Zero external copyrighted audio assets.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private bgmTimer: number | null = null;
  private step = 0;

  private ensureCtx(): AudioContext | null {
    if (store.state.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock(): void {
    this.ensureCtx();
  }

  startBgm(): void {
    if (this.bgmTimer !== null) return;
    // D-minor Vietnamese / East-Asian pentatonic frequencies
    const scale = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const pattern = [0, 3, 2, 4, 3, 1, 2, 0, 5, 4, 3, 2, 1, 3, 0, -1];
    this.bgmTimer = window.setInterval(() => {
      if (store.state.muted || !this.ctx || this.ctx.state !== 'running') return;
      const idx = pattern[this.step % pattern.length];
      this.step++;
      if (idx < 0) return;
      const freq = scale[idx] * (this.step % 32 >= 16 ? 0.5 : 1);
      this.pluck(freq, 0.032, 0.9);
    }, 680);
  }

  stopBgm(): void {
    if (this.bgmTimer !== null) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private pluck(freq: number, vol: number, dur: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  private tone(freqStart: number, freqEnd: number, dur: number, type: OscillatorType, vol = 0.08): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }

  click(): void {
    this.tone(520, 740, 0.07, 'sine', 0.06);
  }

  slash(): void {
    this.tone(420, 140, 0.11, 'sawtooth', 0.06);
  }

  dash(): void {
    this.tone(240, 780, 0.16, 'triangle', 0.09);
  }

  skill(): void {
    this.tone(360, 880, 0.24, 'triangle', 0.1);
    setTimeout(() => this.tone(587, 1174, 0.2, 'sine', 0.07), 50);
  }

  talisman(): void {
    this.tone(820, 260, 0.26, 'sawtooth', 0.09);
    setTimeout(() => this.tone(1100, 320, 0.18, 'square', 0.04), 40);
  }

  hit(): void {
    this.tone(160, 62, 0.11, 'square', 0.08);
  }

  shieldBlock(): void {
    this.tone(920, 660, 0.14, 'sine', 0.07);
  }

  shieldBreak(): void {
    this.tone(1100, 180, 0.35, 'sawtooth', 0.12);
    setTimeout(() => this.tone(660, 120, 0.25, 'triangle', 0.09), 60);
  }

  pickup(): void {
    this.tone(587, 880, 0.14, 'sine', 0.08);
  }

  dew(): void {
    this.tone(784, 1318, 0.28, 'sine', 0.09);
    setTimeout(() => this.tone(1046, 1568, 0.25, 'sine', 0.06), 110);
  }

  alchemy(): void {
    this.tone(440, 660, 0.22, 'triangle', 0.09);
    setTimeout(() => this.tone(660, 880, 0.25, 'triangle', 0.09), 110);
    setTimeout(() => this.tone(880, 1320, 0.38, 'sine', 0.08), 220);
  }

  hurt(): void {
    this.tone(190, 75, 0.18, 'sawtooth', 0.1);
  }

  bossRoar(): void {
    this.tone(140, 52, 0.55, 'sawtooth', 0.13);
  }

  victory(): void {
    const notes = [392, 493.88, 587.33, 783.99, 987.77];
    notes.forEach((f, i) => {
      setTimeout(() => this.tone(f, f * 1.01, 0.55, 'triangle', 0.08), i * 110);
    });
  }
}

export const sfx = new SoundEngine();
