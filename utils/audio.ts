/**
 * Procedural Eastern pentatonic audio synthesis (Zero external audio files / Zero 404s)
 * Uses Web Audio API with soft bronze chime & guzheng-like harmonics.
 */
class OrientalAudioEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(on: boolean) {
    this.enabled = on;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    volume: number,
    delay = 0,
    type: OscillatorType = "triangle",
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmonicGain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 2.003, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    harmonicGain.gain.setValueAtTime(0.0001, now);
    harmonicGain.gain.exponentialRampToValueAtTime(volume * 0.25, now + 0.015);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.6);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  /** Deep ceremonial bronze gong/bell when opening the courtyard gates */
  public playGateOpen() {
    this.playTone(130.81, 3.2, 0.14, 0, "sine"); // C3
    this.playTone(196.0, 2.8, 0.07, 0.08, "triangle"); // G3
    this.playTone(261.63, 2.4, 0.05, 0.16, "sine"); // C4
    this.playTone(392.0, 2.0, 0.035, 0.55, "sine"); // G4
    this.playTone(523.25, 1.8, 0.03, 0.72, "sine"); // C5
  }

  /** Gentle ascending pentatonic sweep when moving camera between stages */
  public playCameraSweep() {
    const notes = [293.66, 329.63, 392.0, 440.0]; // D4 E4 G4 A4
    notes.forEach((n, idx) => {
      this.playTone(n, 0.9, 0.035, idx * 0.09, "sine");
    });
  }

  /** Soft rising charge + bloom when initiating a card draw burst */
  public playDrawBurst() {
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 659.25];
    scale.forEach((n, i) => {
      this.playTone(n, 0.85, 0.04, i * 0.065, "triangle");
    });
    this.playTone(196.0, 2.2, 0.09, 0.42, "sine");
    this.playTone(523.25, 2.0, 0.06, 0.45, "sine");
  }

  /** Delicate jade/chime tick as each hero plaque locks into formation */
  public playCardLock(index: number) {
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const freq = pentatonic[index % pentatonic.length];
    this.playTone(freq, 0.42, 0.025, 0, "sine");
  }

  /** Warm full pentatonic chord on draw settle / grand finale */
  public playFinaleChord() {
    const chord = [196.0, 261.63, 329.63, 392.0, 523.25, 659.25, 783.99];
    chord.forEach((n, idx) => {
      this.playTone(n, 3.4, idx < 2 ? 0.07 : 0.038, idx * 0.11, "sine");
    });
  }
}

export const audioEngine = new OrientalAudioEngine();
