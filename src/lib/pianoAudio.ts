"use client";

/**
 * Expressive Acoustic Felt Piano Web Audio Synthesizer with Stereo Hall Reverb.
 * Plays a warm, cinematic romantic piano piece when no custom MP3 is uploaded.
 */
export class PianoMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private running = false;
  private sessionId = 0;

  public start(volume = 0.6): void {
    this.stop();
    if (typeof window === "undefined") return;

    const mySession = ++this.sessionId;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(Math.max(0.04, volume * 0.65), ctx.currentTime + 0.6);

    const dry = ctx.createGain();
    dry.gain.value = 0.68;

    const wet = ctx.createGain();
    wet.gain.value = 0.42;

    const convolver = ctx.createConvolver();
    convolver.buffer = this.createHallImpulse(ctx, 2.7, 2.4);

    dry.connect(master);
    convolver.connect(wet);
    wet.connect(master);
    master.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = master;
    this.dryGain = dry;
    this.wetGain = wet;
    this.convolver = convolver;
    this.running = true;
    this.step = 0;

    // 8-bar romantic progression in D major (Dmaj9 -> A/C# -> Bm7 -> Gmaj9), 16th/8th feel at ~390ms per beat pulse
    const pattern: Array<{ bass?: number; arp?: number; melody?: number; dur: number; vel: number }> = [
      // Bar 1: Dmaj9
      { bass: 146.83, melody: 587.33, dur: 3.4, vel: 0.72 }, // D3 + D5
      { arp: 220.0, dur: 2.2, vel: 0.45 },                    // A3
      { arp: 277.18, dur: 2.2, vel: 0.48 },                   // C#4
      { arp: 329.63, melody: 659.25, dur: 2.8, vel: 0.68 },   // E4 + E5
      { arp: 369.99, dur: 2.2, vel: 0.44 },                   // F#4
      { arp: 329.63, melody: 739.99, dur: 3.0, vel: 0.75 },   // E4 + F#5
      // Bar 2: A/C#
      { bass: 138.59, melody: 659.25, dur: 3.4, vel: 0.7 },  // C#3 + E5
      { arp: 220.0, dur: 2.2, vel: 0.44 },                    // A3
      { arp: 277.18, dur: 2.2, vel: 0.46 },                   // C#4
      { arp: 329.63, melody: 554.37, dur: 2.8, vel: 0.64 },   // E4 + C#5
      { arp: 440.0, dur: 2.2, vel: 0.45 },                    // A4
      { arp: 329.63, melody: 587.33, dur: 3.0, vel: 0.66 },   // E4 + D5
      // Bar 3: Bm7
      { bass: 123.47, melody: 587.33, dur: 3.6, vel: 0.72 },  // B2 + D5
      { arp: 185.0, dur: 2.2, vel: 0.44 },                    // F#3
      { arp: 246.94, dur: 2.2, vel: 0.48 },                   // B3
      { arp: 293.66, melody: 739.99, dur: 2.9, vel: 0.74 },   // D4 + F#5
      { arp: 369.99, dur: 2.2, vel: 0.45 },                   // F#4
      { arp: 329.63, melody: 880.0, dur: 3.2, vel: 0.78 },    // E4 + A5
      // Bar 4: Gmaj9
      { bass: 98.0, melody: 739.99, dur: 3.8, vel: 0.72 },    // G2 + F#5
      { arp: 196.0, dur: 2.4, vel: 0.46 },                    // G3
      { arp: 246.94, dur: 2.4, vel: 0.48 },                   // B3
      { arp: 293.66, melody: 659.25, dur: 3.0, vel: 0.68 },   // D4 + E5
      { arp: 369.99, dur: 2.4, vel: 0.45 },                   // F#4
      { arp: 440.0, melody: 587.33, dur: 3.6, vel: 0.65 },    // A4 + D5
    ];

    const scheduleStep = () => {
      if (!this.running || !this.ctx || mySession !== this.sessionId) return;
      const item = pattern[this.step % pattern.length];
      this.step += 1;

      if (item.bass) this.playPianoNote(item.bass, item.vel * 0.85, item.dur + 0.5);
      if (item.arp) this.playPianoNote(item.arp, item.vel * 0.72, item.dur);
      if (item.melody) this.playPianoNote(item.melody, item.vel * 0.9, item.dur + 0.4);

      const jitter = (Math.random() - 0.5) * 28; // natural human rubato
      this.timerId = window.setTimeout(scheduleStep, 430 + jitter);
    };

    if (ctx.state === "suspended") {
      void ctx.resume().then(() => {
        if (mySession === this.sessionId && this.running) {
          scheduleStep();
        }
      });
    } else {
      scheduleStep();
    }
  }

  public setVolume(volume: number): void {
    if (!this.ctx || !this.masterGain) return;
    this.masterGain.gain.setTargetAtTime(
      Math.max(0.02, volume * 0.65),
      this.ctx.currentTime,
      0.12
    );
  }

  public stop(): void {
    this.running = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx) {
      try {
        void this.ctx.close();
      } catch {
        // ignore
      }
      this.ctx = null;
      this.masterGain = null;
      this.dryGain = null;
      this.wetGain = null;
      this.convolver = null;
    }
  }

  private playPianoNote(freq: number, velocity: number, duration: number): void {
    if (!this.ctx || !this.dryGain || !this.convolver) return;
    const now = this.ctx.currentTime;

    const noteGain = this.ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(velocity * 0.24, now + 0.014);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.09, now + 0.35);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // Felt-piano lowpass filter that gently closes as the string decays
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(Math.min(4200, freq * 5.2), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(320, freq * 1.4), now + duration * 0.85);

    const harmonics: Array<{ ratio: number; amp: number; detune: number }> = [
      { ratio: 1, amp: 1.0, detune: 0 },
      { ratio: 2, amp: 0.36, detune: 1.4 },
      { ratio: 3, amp: 0.13, detune: -1.8 },
      { ratio: 4, amp: 0.045, detune: 2.2 },
    ];

    harmonics.forEach((h) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = h.ratio === 1 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq * h.ratio, now);
      osc.detune.setValueAtTime(h.detune, now);

      const hGain = this.ctx.createGain();
      hGain.gain.value = h.amp;
      osc.connect(hGain);
      hGain.connect(filter);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    });

    filter.connect(noteGain);
    noteGain.connect(this.dryGain);
    noteGain.connect(this.convolver);
  }

  private createHallImpulse(ctx: AudioContext, seconds: number, decay: number): AudioBuffer {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env;
      }
    }
    return impulse;
  }
}
