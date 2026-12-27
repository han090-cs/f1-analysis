// Synthesized F1 engine sound via Web Audio — no audio files, no external
// assets. Layered oscillators (fundamental + harmonics + sub), a waveshaper
// for exhaust grit, filtered noise for intake/exhaust hiss, stereo spread,
// and a throttle model: on-throttle is loud and bright, lift-off/braking is
// darker and quieter, upshifts cut briefly, downshifts blip. Pitch follows
// an estimated rpm/gear model from lap data (see TrackMap). This is a
// teaching-model sound, not a recording and not real telemetry audio.

export interface DriveState {
  rpm: number;
  gear: number;
  /** 0 = full lift-off / braking, 1 = full throttle (estimated). */
  throttle: number;
  /** Replay speed multiplier; <1 is slow motion (pitch drops, labelled). */
  replaySpeed: number;
  /** Arcade era engine character; omitted = modern baseline. */
  era?: EraSoundProfile;
}

/** Arcade era engine-sound profile (synth character, not a recording):
 *  pitch/brightness/sub/scream/noise are multipliers on the modern
 *  baseline; redline/gears/topKmh drive the gear+rpm model. */
export interface EraSoundProfile {
  pitch: number;
  brightness: number;
  sub: number;
  scream: number;
  noise: number;
  redlineRpm: number;
  gears: number;
  topKmh: number;
}
export const MODERN_ERA_SOUND: EraSoundProfile = {
  pitch: 1, brightness: 1, sub: 1, scream: 1, noise: 1,
  redlineRpm: 13600, gears: 8, topKmh: 338,
};

export class EngineSound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private oscBus: GainNode | null = null;
  private shaper: WaveShaperNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private presence: BiquadFilterNode | null = null;
  private oscA: OscillatorNode | null = null;
  private oscB: OscillatorNode | null = null;
  private harm2: OscillatorNode | null = null;
  private harm3: OscillatorNode | null = null;
  private sub: OscillatorNode | null = null;
  private harm2Gain: GainNode | null = null;
  private harm3Gain: GainNode | null = null;
  private subGain: GainNode | null = null;
  private noiseGain: GainNode | null = null;
  private noiseFilter: BiquadFilterNode | null = null;
  private rumbleGain: GainNode | null = null;
  private screechGain: GainNode | null = null;
  private screechFilter: BiquadFilterNode | null = null;
  private crowdGain: GainNode | null = null;
  private crowdFilter: BiquadFilterNode | null = null;
  private windGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private rivals: { osc: OscillatorNode; gain: GainNode; pan: StereoPannerNode | null; panner: PannerNode | null }[] = [];
  // Spatial mode (off by default): engine behind the listener, tyres
  // at the sides, wind wide, rivals placed by ahead/side metres.
  private spatial = false;
  private enginePanner: PannerNode | null = null;
  private engineFxBus: GainNode | null = null;
  private screechGainR: GainNode | null = null;
  private screechFilterR: BiquadFilterNode | null = null;
  private windPans: StereoPannerNode[] = [];
  private duckFactor = 1;
  private prevThrottle = 0;
  private running = false;
  private lastGear = 0;
  private level = 0; // current master target, for smooth envelopes
  // Drive envelope (idle..full throttle) BEFORE the user volume is
  // applied. The old code set the master straight from setDrive()
  // (~0.05-0.12) and ignored the volume slider entirely, which was
  // near-inaudible on a phone speaker (Ko Han, 2026-12-25).
  private envelope = 0.2;
  private silentEl: HTMLAudioElement | null = null;
  private lastResumeTry = 0;
  /** UI hook: context state changed (running/suspended/interrupted). */
  onStateChange: ((state: string) => void) | null = null;

  get isRunning(): boolean {
    return this.running;
  }
  /** Actual AudioContext state, or "none" before first unlock. */
  get contextState(): string {
    return this.ctx?.state ?? "none";
  }
  /** True only when sound can really be heard right now. */
  get isAudible(): boolean {
    return this.running && this.ctx?.state === "running";
  }

  private volume = 0.8;
  private volumeGain(): number {
    // 0 stays 0; any non-zero setting keeps a phone-audible floor.
    return this.volume <= 0 ? 0 : 0.35 + 0.65 * this.volume;
  }
  private applyLevel(tau = 0.08): void {
    this.level = this.envelope * this.volumeGain();
    if (this.running && this.ctx && this.master) {
      this.master.gain.setTargetAtTime(this.level * this.duckFactor, this.ctx.currentTime, tau);
    }
  }
  /** Master volume 0..1 (Settings page / Drive sound toggle). */
  setVolume(v: number): void {
    this.volume = Math.max(0, Math.min(1, v));
    this.applyLevel();
  }

  /** Duck the engine under coach/engineer speech. Factor 0.1
   *  (-20 dB): engine presence sits in the speech band, 0.2 was
   *  not enough to understand the coach (2026-12-27). Fast attack,
   *  slow release so it does not swell between words. */
  setDuck(on: boolean): void {
    this.duckFactor = on ? 0.1 : 1;
    if (this.ctx && this.master && this.running) {
      this.master.gain.setTargetAtTime(this.level * this.duckFactor, this.ctx.currentTime, on ? 0.03 : 0.25);
    }
  }

  /** Spatial sound on/off. Off = original stereo mix exactly. */
  setSpatial(on: boolean): void {
    this.spatial = on;
    if (this.ctx) this.routeSpatial();
  }
  get isSpatial(): boolean { return this.spatial; }

  private routeSpatial(): void {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.presence) return;
    const t = ctx.currentTime;
    void t;
    // Engine tone: presence -> [engine panner behind] -> master.
    try { this.presence.disconnect(); } catch { /* not connected */ }
    if (this.spatial && this.enginePanner) this.presence.connect(this.enginePanner);
    else this.presence.connect(this.master);
    // Engine hiss/rumble bus follows the same placement.
    if (this.engineFxBus) {
      try { this.engineFxBus.disconnect(); } catch { /* noop */ }
      if (this.spatial && this.enginePanner) this.engineFxBus.connect(this.enginePanner);
      else this.engineFxBus.connect(this.master);
    }
    // Wind: wide in spatial mode, gentle spread otherwise.
    this.windPans.forEach((pan, i) => {
      pan.pan.setTargetAtTime((i === 0 ? -1 : 1) * (this.spatial ? 0.82 : 0.28), ctx.currentTime, 0.1);
    });
    // Rivals: HRTF panner in spatial mode, plain stereo pan otherwise.
    for (const v of this.rivals) {
      try { v.gain.disconnect(); } catch { /* noop */ }
      if (this.spatial && v.panner) v.gain.connect(v.panner);
      else if (v.pan) v.gain.connect(v.pan);
      else v.gain.connect(this.master);
    }
  }

  private ensureGraph(): AudioContext {
    if (this.ctx) return this.ctx;
    // Older iOS Safari only exposes the webkit-prefixed constructor.
    const AC = window.AudioContext
      ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC({ latencyHint: "interactive" });
    this.ctx = ctx;
    ctx.onstatechange = () => this.onStateChange?.(ctx.state);

    // Master -> gentle compressor (limiter-ish) -> destination.
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 8;
    comp.attack.value = 0.003;
    comp.release.value = 0.18;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    // Tone shaping: lowpass tracking rpm/throttle + presence peak.
    this.filter = ctx.createBiquadFilter();
    this.filter.type = "lowpass";
    this.filter.frequency.value = 1100;
    this.filter.Q.value = 1.1;
    this.presence = ctx.createBiquadFilter();
    this.presence.type = "peaking";
    this.presence.frequency.value = 2600;
    this.presence.Q.value = 0.9;
    this.presence.gain.value = 4;
    this.filter.connect(this.presence);
    this.presence.connect(this.master);
    // Spatial placement: listener faces -z, so the engine (behind the
    // driver) sits at +z. HRTF when available.
    if (typeof ctx.createPanner === "function") {
      this.enginePanner = ctx.createPanner();
      this.enginePanner.panningModel = "HRTF";
      this.enginePanner.distanceModel = "inverse";
      this.enginePanner.refDistance = 1.6;
      this.enginePanner.maxDistance = 60;
      this.enginePanner.rolloffFactor = 0.55;
      this.enginePanner.positionX.value = 0;
      this.enginePanner.positionY.value = -0.15;
      this.enginePanner.positionZ.value = 1.9;
      this.enginePanner.connect(this.master);
    }
    this.engineFxBus = ctx.createGain();
    this.engineFxBus.gain.value = 1;
    this.engineFxBus.connect(this.master);

    // Waveshaper: soft saturation so the stack growls instead of beeping.
    this.shaper = ctx.createWaveShaper();
    const curve = new Float32Array(512);
    for (let i = 0; i < 512; i++) {
      const x = (i / 511) * 2 - 1;
      curve[i] = Math.tanh(2.4 * x) * 0.82;
    }
    this.shaper.curve = curve;
    this.shaper.oversample = "2x";
    this.shaper.connect(this.filter);

    this.oscBus = ctx.createGain();
    this.oscBus.gain.value = 0.9;
    this.oscBus.connect(this.shaper);

    const mk = (
      type: OscillatorType,
      gain: number,
      pan: number,
    ): { osc: OscillatorNode; g: GainNode } => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = 220;
      const g = ctx.createGain();
      g.gain.value = gain;
      osc.connect(g);
      if (typeof ctx.createStereoPanner === "function" && pan !== 0) {
        const p = ctx.createStereoPanner();
        p.pan.value = pan;
        g.connect(p);
        p.connect(this.oscBus as GainNode);
      } else {
        g.connect(this.oscBus as GainNode);
      }
      osc.start();
      return { osc, g };
    };

    // Two detuned saws = firing tone, spread slightly in stereo.
    const a = mk("sawtooth", 0.42, -0.16);
    const b = mk("sawtooth", 0.3, 0.16);
    b.osc.detune.value = 11;
    this.oscA = a.osc;
    this.oscB = b.osc;
    // Harmonics: 2x adds scream at high rpm, 3x adds edge under load.
    const h2 = mk("sawtooth", 0.1, 0.08);
    const h3 = mk("square", 0.035, -0.08);
    this.harm2 = h2.osc;
    this.harm2Gain = h2.g;
    this.harm3 = h3.osc;
    this.harm3Gain = h3.g;
    // Sub-octave square for body on small speakers.
    const s = mk("square", 0.16, 0);
    this.sub = s.osc;
    this.subGain = s.g;

    // Noise: band-passed hiss (exhaust/intake) + low rumble.
    const len = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = last * 0.72 + white * 0.28; // pinkish
      data[i] = last * 1.9;
    }
    const mkNoise = (type: BiquadFilterType, freq: number, q: number, dest?: AudioNode, panValue?: number) => {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = q;
      const g = ctx.createGain();
      g.gain.value = 0;
      src.connect(f);
      f.connect(g);
      if (panValue !== undefined && typeof ctx.createStereoPanner === "function") {
        const pan = ctx.createStereoPanner();
        pan.pan.value = panValue;
        g.connect(pan);
        pan.connect(dest ?? (this.master as GainNode));
      } else {
        g.connect(dest ?? (this.master as GainNode));
      }
      src.start();
      return { f, g };
    };
    // Exhaust hiss + rumble ride with the engine placement.
    const hiss = mkNoise("bandpass", 3200, 0.55, this.engineFxBus);
    this.noiseFilter = hiss.f;
    this.noiseGain = hiss.g;
    const rumble = mkNoise("lowpass", 240, 0.4, this.engineFxBus);
    this.rumbleGain = rumble.g;
    // Tyre screech: one voice per side (loaded outer tyre louder).
    const screechL = mkNoise("bandpass", 950, 7, undefined, -0.68);
    this.screechFilter = screechL.f;
    this.screechGain = screechL.g;
    const screechR = mkNoise("bandpass", 1010, 7, undefined, 0.68);
    this.screechFilterR = screechR.f;
    this.screechGainR = screechR.g;
    // Crowd: broad low-passed noise swell (grandstands / finish).
    const crowd = mkNoise("lowpass", 720, 0.3);
    this.crowdFilter = crowd.f;
    this.crowdGain = crowd.g;
    // Wind rush: split wide left/right (width follows spatial mode).
    const wind = mkNoise("bandpass", 640, 0.45);
    this.windFilter = wind.f;
    this.windGain = wind.g;
    try { wind.g.disconnect(); } catch { /* noop */ }
    this.windPans = [];
    if (typeof ctx.createStereoPanner === "function") {
      for (const side of [-1, 1]) {
        const pan = ctx.createStereoPanner();
        pan.pan.value = side * 0.28;
        const half = ctx.createGain();
        half.gain.value = 0.72;
        wind.g.connect(half);
        half.connect(pan);
        pan.connect(this.master);
        this.windPans.push(pan);
      }
    } else {
      wind.g.connect(this.master);
    }
    if (this.spatial) this.routeSpatial();

    return ctx;
  }

  /**
   * iOS: Web Audio alone is muted by the ring/silent switch and stays
   * suspended until a gesture creates/resumes it; a playing media
   * element switches the audio session to playback. Loop a generated
   * silent WAV (no file, no network) alongside the synth.
   */
  private playSilentElement(): void {
    try {
      if (!this.silentEl) {
        const rate = 8000;
        const frames = rate / 4;
        const buf = new ArrayBuffer(44 + frames * 2);
        const v = new DataView(buf);
        const tag = (off: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(off + i, s.charCodeAt(i)); };
        tag(0, "RIFF"); v.setUint32(4, 36 + frames * 2, true); tag(8, "WAVEfmt ");
        v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
        v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true);
        v.setUint16(32, 2, true); v.setUint16(34, 16, true);
        tag(36, "data"); v.setUint32(40, frames * 2, true);
        const el = document.createElement("audio");
        el.src = URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
        el.loop = true;
        el.volume = 0.01; // samples are silent; non-zero so iOS counts it
        el.setAttribute("playsinline", "");
        this.silentEl = el;
      }
      void this.silentEl.play().catch(() => undefined);
    } catch { /* media element unavailable — Web Audio still tries */ }
  }

  /**
   * Unlock + start. MUST be called synchronously inside a tap/click
   * handler: Android Chrome and iOS Safari only let an AudioContext
   * reach "running" from a user gesture. Creating/resuming it later
   * (mount effect, timer) leaves it "suspended" and silent — that was
   * the phone bug. Resolves true only when really running.
   */
  unlock(): Promise<boolean> {
    const ctx = this.ensureGraph();
    this.running = true;
    this.playSilentElement();
    // Classic iOS unlock: a 1-sample silent buffer through destination,
    // started inside the gesture.
    try {
      const src = ctx.createBufferSource();
      src.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
      src.connect(ctx.destination);
      src.start(0);
    } catch { /* noop */ }
    const resumed = ctx.state === "running"
      ? Promise.resolve()
      : ctx.resume().catch(() => undefined);
    this.applyLevel(0.14);
    return resumed.then(() => {
      const ok = ctx.state === "running";
      if (ok) this.applyLevel(0.1);
      this.onStateChange?.(ctx.state);
      return ok;
    });
  }

  /** Start (or resume) the sound. Call from a user gesture. */
  start(): Promise<boolean> {
    return this.unlock();
  }

  /** Re-resume after an interruption (call, screen lock, tab switch).
   *  Throttled; outside a gesture this may stay suspended, in which
   *  case onStateChange lets the UI ask for another tap. */
  resumeIfNeeded(): void {
    if (!this.ctx || !this.running || this.ctx.state === "running") return;
    const now = Date.now();
    if (now - this.lastResumeTry < 1000) return;
    this.lastResumeTry = now;
    void this.ctx.resume().catch(() => undefined);
    this.playSilentElement();
  }

  /** Fade out and suspend; nodes are kept for a clean restart. */
  stop(): void {
    this.running = false;
    this.lastGear = 0;
    try { this.silentEl?.pause(); } catch { /* noop */ }
    if (!this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    this.master?.gain.cancelScheduledValues(t);
    this.master?.gain.setTargetAtTime(0, t, 0.055);
    window.setTimeout(() => {
      if (!this.running) void ctx.suspend().catch(() => undefined);
    }, 320);
  }

  dispose(): void {
    this.stop();
    const ctx = this.ctx;
    if (ctx) ctx.onstatechange = null;
    this.onStateChange = null;
    this.silentEl = null;
    this.ctx = null;
    this.master = null;
    this.oscBus = null;
    this.shaper = null;
    this.filter = null;
    this.presence = null;
    this.oscA = this.oscB = this.harm2 = this.harm3 = this.sub = null;
    this.harm2Gain = this.harm3Gain = this.subGain = null;
    this.noiseGain = this.rumbleGain = null;
    this.screechGain = this.crowdGain = null;
    this.screechGainR = null; this.screechFilterR = null;
    this.enginePanner = null; this.engineFxBus = null; this.windPans = [];
    this.duckFactor = 1;
    this.windGain = null;
    this.windFilter = null;
    this.rivals = [];
    this.screechFilter = this.crowdFilter = null;
    this.noiseFilter = null;
    if (ctx) window.setTimeout(() => void ctx.close().catch(() => undefined), 380);
  }

  /**
   * Arcade FX layer (synthesized, same master): tyre screech from slip
   * 0..1, crowd swell 0..1 (near grandstands / start-finish), kerb rumble
   * 0..1. All zero = silent. Only audible while the engine sound is on.
   */
  setFx(fx: { slip?: number; slipSide?: number; crowd?: number; kerb?: number; wind?: number }): void {
    if (!this.ctx || !this.running) return;
    const t = this.ctx.currentTime;
    const slip = Math.min(1, Math.max(0, fx.slip ?? 0));
    // slipSide: steer direction -1..1; the loaded OUTER tyre screeches
    // louder (steer left -> right tyres loaded).
    const side = Math.max(-1, Math.min(1, fx.slipSide ?? 0));
    const base = slip * slip * 0.15;
    this.screechGain?.gain.setTargetAtTime(base * (0.72 - side * 0.38), t, 0.05);
    this.screechGainR?.gain.setTargetAtTime(base * (0.72 + side * 0.38), t, 0.05);
    this.screechFilter?.frequency.setTargetAtTime(820 + slip * 520, t, 0.06);
    this.screechFilterR?.frequency.setTargetAtTime(880 + slip * 540, t, 0.06);
    const crowd = Math.min(1, Math.max(0, fx.crowd ?? 0));
    this.crowdGain?.gain.setTargetAtTime(crowd * 0.09, t, 0.35);
    this.crowdFilter?.frequency.setTargetAtTime(560 + crowd * 520, t, 0.4);
    const wind = Math.min(1, Math.max(0, fx.wind ?? 0));
    this.windGain?.gain.setTargetAtTime(wind * wind * 0.11, t, 0.12);
    this.windFilter?.frequency.setTargetAtTime(480 + wind * 900, t, 0.15);
    const kerb = Math.min(1, Math.max(0, fx.kerb ?? 0));
    if (kerb > 0) {
      // Kerb buzz: amplitude-modulated rumble via quick gain steps.
      this.rumbleGain?.gain.setTargetAtTime(0.05 + kerb * 0.12, t, 0.02);
    }
  }

  /**
   * Spatial rival engines (nearest AI cars): one detuned saw voice per
   * rival, panned left/right by relative side, quieter with distance,
   * pitch from the rival's own speed. Empty list = silent.
   */
  setRivals(list: { dist: number; pan: number; ahead?: number; speedKmh: number; pitch?: number }[]): void {
    if (!this.ctx || !this.running || !this.master) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    while (this.rivals.length < 3) {
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = 200;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const filt = ctx.createBiquadFilter();
      filt.type = "lowpass";
      filt.frequency.value = 1800;
      osc.connect(filt);
      filt.connect(gain);
      let pan: StereoPannerNode | null = null;
      if (typeof ctx.createStereoPanner === "function") {
        pan = ctx.createStereoPanner();
        pan.connect(this.master);
      }
      let panner: PannerNode | null = null;
      if (typeof ctx.createPanner === "function") {
        panner = ctx.createPanner();
        panner.panningModel = "HRTF";
        panner.distanceModel = "inverse";
        panner.refDistance = 6;
        panner.maxDistance = 140;
        panner.rolloffFactor = 0.8;
        panner.connect(this.master);
      }
      if (this.spatial && panner) gain.connect(panner);
      else if (pan) gain.connect(pan);
      else gain.connect(this.master);
      osc.start();
      this.rivals.push({ osc, gain, pan, panner });
    }
    this.rivals.forEach((voice, i) => {
      const r = list[i];
      if (!r) {
        voice.gain.gain.setTargetAtTime(0, t, 0.08);
        return;
      }
      const { rpm } = gearAndRpm(r.speedKmh);
      const fundamental = Math.max(48, (rpm / 60) * 3 / 2) * (r.pitch ?? 1);
      voice.osc.frequency.setTargetAtTime(fundamental * 1.01, t, 0.06);
      // Panner distance model does the falloff in spatial mode; the
      // stereo mix keeps its manual 1/dist level.
      const level = this.spatial && voice.panner ? 0.3 : 0.12 / (1 + r.dist * 0.16);
      voice.gain.gain.setTargetAtTime(level, t, 0.07);
      voice.pan?.pan.setTargetAtTime(Math.max(-1, Math.min(1, r.pan)) * 0.85, t, 0.07);
      if (voice.panner) {
        // Listener faces -z: ahead = -z, behind = +z, right = +x.
        // Passing cars sweep side-to-side through the listener.
        const ahead = Math.max(-70, Math.min(70, r.ahead ?? 0));
        const sideM = Math.max(-1, Math.min(1, r.pan)) * Math.min(24, Math.max(2.5, r.dist * 0.55));
        voice.panner.positionX.setTargetAtTime(sideM, t, 0.07);
        voice.panner.positionY.setTargetAtTime(0, t, 0.07);
        voice.panner.positionZ.setTargetAtTime(-ahead, t, 0.07);
      }
    });
  }

  /** Short synthesized thud for a collision (strength 0..1). */
  thud(strength = 0.6): void {
    if (!this.ctx || !this.running || !this.master) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(110, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    const g = ctx.createGain();
    g.gain.setValueAtTime(Math.min(1, strength) * 0.75, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.25);
  }

  /**
   * Drive the sound from estimated rpm + gear + throttle. Smooth ramps only
   * (setTargetAtTime), so no clicks or pops. Upshift = brief ignition-cut
   * dip; downshift = throttle blip (pitch + brightness chirp).
   */
  setDrive({ rpm, gear, throttle, replaySpeed, era }: DriveState): void {
    const ep = era ?? MODERN_ERA_SOUND;
    if (!this.ctx || !this.running) return;
    this.resumeIfNeeded(); // recover from call/lock interruptions
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const thr = Math.min(1, Math.max(0, throttle));
    // Slow motion: pitch drops with replay speed, but not below half, so it
    // stays audible and clearly slow-mo rather than subsonic.
    const pitchScale = replaySpeed < 1 ? Math.max(0.5, Math.sqrt(replaySpeed)) : 1;
    // V6 four-stroke firing frequency = rpm/60 * 3; the fundamental sits an
    // octave below that so phone speakers reproduce the body of the note.
    const firing = (rpm / 60) * 3;
    const fundamental = Math.max(48, (firing / 2) * pitchScale) * ep.pitch;
    const rpmFrac = Math.min(1, Math.max(0, (rpm - ep.redlineRpm * 0.515) / (ep.redlineRpm * 0.485)));
    const tau = 0.04;

    this.oscA?.frequency.setTargetAtTime(fundamental, t, tau);
    this.oscB?.frequency.setTargetAtTime(fundamental * 1.004, t, tau);
    this.harm2?.frequency.setTargetAtTime(fundamental * 2, t, tau);
    this.harm3?.frequency.setTargetAtTime(fundamental * 3.01, t, tau);
    this.sub?.frequency.setTargetAtTime(fundamental / 2, t, tau);

    // Harmonic balance: scream grows with rpm and load; sub dominates at
    // low rpm / lift-off.
    this.harm2Gain?.gain.setTargetAtTime((0.05 + rpmFrac * 0.13 * (0.4 + 0.6 * thr)) * ep.scream, t, 0.07);
    this.harm3Gain?.gain.setTargetAtTime((0.012 + thr * rpmFrac * 0.05) * ep.scream, t, 0.07);
    this.subGain?.gain.setTargetAtTime((0.2 - rpmFrac * 0.07) * ep.sub, t, 0.07);

    // Brightness: wide open under load, muffled on lift-off.
    const cutoff = (650 + rpm * 0.34) * (0.45 + 0.75 * thr) * pitchScale * ep.brightness;
    this.filter?.frequency.setTargetAtTime(Math.min(7200, cutoff), t, 0.06);
    this.presence?.frequency.setTargetAtTime(1800 + rpmFrac * 2200, t, 0.09);
    this.presence?.gain.setTargetAtTime(2 + thr * 5, t, 0.09);

    // Hiss and rumble follow load; lift-off keeps a whisper of overrun.
    this.noiseGain?.gain.setTargetAtTime((0.006 + thr * (0.02 + rpmFrac * 0.07)) * ep.noise, t, 0.08);
    this.noiseFilter?.frequency.setTargetAtTime((2400 + rpmFrac * 2600) * pitchScale * ep.brightness, t, 0.09);
    this.rumbleGain?.gain.setTargetAtTime((0.016 + (1 - rpmFrac) * 0.03 + thr * 0.014) * ep.sub, t, 0.09);

    // Volume envelope: louder on throttle, quieter coasting/braking and in
    // slow motion. Phone-audible range (idle ~0.17, full ~0.35 before
    // the user volume) — the old 0.05-0.12 was lost on phone speakers.
    // The compressor after the master keeps peaks in check.
    const target = (0.17 + thr * 0.13 + rpmFrac * 0.05) * (replaySpeed < 1 ? 0.85 : 1);
    if (Math.abs(target - this.envelope) > 0.004) {
      this.envelope = target;
      this.applyLevel(0.09);
    }

    if (gear !== this.lastGear && this.lastGear !== 0) {
      const down = gear < this.lastGear;
      if (down) {
        // Downshift blip: quick pitch + brightness chirp.
        for (const osc of [this.oscA, this.oscB]) {
          if (!osc) continue;
          const base = osc === this.oscB ? 11 : 0;
          osc.detune.cancelScheduledValues(t);
          osc.detune.setValueAtTime(base, t);
          osc.detune.linearRampToValueAtTime(base + 420, t + 0.045);
          osc.detune.setTargetAtTime(base, t + 0.055, 0.055);
        }
        this.filter?.frequency.cancelScheduledValues(t);
        this.filter?.frequency.setTargetAtTime(Math.min(7600, cutoff * 1.7), t, 0.02);
        this.filter?.frequency.setTargetAtTime(Math.min(7200, cutoff), t + 0.09, 0.07);
      } else {
        // Upshift ignition cut: momentary level dip, pitch falls via rpm.
        this.master?.gain.cancelScheduledValues(t);
        this.master?.gain.setTargetAtTime(this.level * 0.35 * this.duckFactor, t, 0.012);
        this.master?.gain.setTargetAtTime(this.level * this.duckFactor, t + 0.05, 0.045);
      }
    }
    // Lift-off exhaust crackle: a few short noise pops when the
    // throttle snaps shut at high rpm.
    if (this.prevThrottle > 0.75 && thr < 0.25 && rpmFrac > 0.45 && this.noiseGain) {
      for (let i = 0; i < 3; i++) {
        const at = t + 0.03 + i * 0.07 + Math.random() * 0.03;
        this.noiseGain.gain.setValueAtTime(0.13, at);
        this.noiseGain.gain.exponentialRampToValueAtTime(0.01, at + 0.035);
      }
    }
    this.prevThrottle = thr;
    this.lastGear = gear;
  }
}

/**
 * Estimated gear + rpm from estimated speed (km/h). Teaching model: 8 gears,
 * rpm sweeps ~8,600 at the bottom of a gear to ~13,600 at the top, so an
 * upshift drops the pitch audibly and braking downshifts blip back up.
 */
const GEAR_TOPS = [0, 98, 132, 165, 198, 230, 262, 294, 338];
/** Gear + rpm, optionally for an era profile: fewer gears and a lower
 *  redline on classic cars, gear tops scaled to the era top speed.
 *  No profile = the modern 8-gear model exactly as before. */
export function gearAndRpm(speedKmh: number, era?: EraSoundProfile): { gear: number; rpm: number } {
  const ep = era ?? MODERN_ERA_SOUND;
  const gears = Math.max(3, Math.min(8, ep.gears));
  const scale = ep.topKmh / 338;
  // Era gear tops: spread the modern ratios over the era gear count.
  const tops: number[] = [0];
  for (let g = 1; g <= gears; g++) {
    const idx = Math.round((g / gears) * 8);
    tops.push((GEAR_TOPS[idx] ?? 338) * scale);
  }
  const v = Math.max(0, speedKmh);
  let gear = 1;
  for (let g = 1; g < tops.length; g++) {
    if (v > (tops[g] ?? 0)) gear = Math.min(gears, g + 1);
  }
  const lo = tops[gear - 1] ?? 0;
  const hi = tops[gear] ?? ep.topKmh;
  const frac = Math.min(1, Math.max(0, (v - lo) / Math.max(1, hi - lo)));
  // Slight curve so rpm hangs high near the top of the gear.
  const rpm = ep.redlineRpm * (0.632 + Math.pow(frac, 0.85) * 0.368);
  return { gear, rpm };
}
