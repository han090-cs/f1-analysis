// Coach / engineer voice: one priority queue over speechSynthesis so
// tips never talk over each other or nag. Toast text is the caller's
// job and always shows; speech is best-effort on top of it.
//
// Myanmar honesty: many phones have NO my-MM voice installed. Reading
// Burmese text with an English voice is garbled, so when no Myanmar
// voice exists we speak the English version instead and the UI labels
// that fallback (Myanmar text toast + English voice). If speech is
// unavailable entirely, everything degrades to toast-only.

export type VoicePriority = 0 | 1 | 2 | 3; // low, normal, high, critical

interface QueuedLine {
  en: string;
  my: string;
  lang: "en" | "my";
  priority: VoicePriority;
  volume: number;
  key: string;
}

const synth = (): SpeechSynthesis | null => {
  try {
    return typeof window !== "undefined" && "speechSynthesis" in window
      ? window.speechSynthesis
      : null;
  } catch {
    return null;
  }
};

export function speechAvailable(): boolean {
  return synth() !== null;
}

/** True when the device actually has a Myanmar (my-*) voice. Voices
 *  load async on some browsers; callers re-check on voiceschanged. */
export function hasMyanmarVoice(): boolean {
  const s = synth();
  if (!s) return false;
  try {
    return s.getVoices().some((v) => /^my([-_]|$)/i.test(v.lang));
  } catch {
    return false;
  }
}

function pickVoice(lang: "en" | "my"): SpeechSynthesisVoice | null {
  const s = synth();
  if (!s) return null;
  const voices = s.getVoices();
  if (lang === "my") {
    return voices.find((v) => /^my([-_]|$)/i.test(v.lang)) ?? null;
  }
  return (
    voices.find((v) => /^en[-_]GB/i.test(v.lang)) ??
    voices.find((v) => /^en([-_]|$)/i.test(v.lang)) ??
    null
  );
}

class VoiceQueue {
  private queue: QueuedLine[] = [];
  private speaking: QueuedLine | null = null;
  private lastStartedAt = 0;
  private lastKeyAt = new Map<string, number>();
  private duck: ((on: boolean) => void) | null = null;
  private generation = 0;
  private unlocked = false;

  get isUnlocked(): boolean {
    return this.unlocked;
  }

  /**
   * Unlock speechSynthesis. MUST be called synchronously inside a
   * tap/click handler: iOS Safari and Android Chrome refuse (or
   * silently drop) the first utterance when it comes from a timer —
   * the coach tips run on a 500 ms interval, so without this unlock
   * the coach never spoke on phones. A volume-0 utterance inside the
   * gesture primes the engine; getVoices() warms the async voice list.
   */
  unlock(): boolean {
    const s = synth();
    if (!s) return false;
    try {
      s.resume(); // Chrome can leave synth stuck in "paused"
      s.getVoices();
      if (!this.unlocked) {
        const u = new SpeechSynthesisUtterance(".");
        u.volume = 0;
        u.rate = 2;
        u.onend = () => { this.unlocked = true; };
        u.onerror = () => { /* stay locked; next tap retries */ };
        s.speak(u);
        // Some engines never fire onend for a silent utterance; the
        // speak() call inside the gesture is what unlocks them.
        this.unlocked = true;
      }
      return true;
    } catch {
      return false;
    }
  }

  /** Engine-sound ducking hook (called on speech start/end). */
  setDuckHook(fn: ((on: boolean) => void) | null): void {
    this.duck = fn;
  }

  get isSpeaking(): boolean {
    return this.speaking !== null;
  }

  /** Stop everything (toggle off / unmount / pause). */
  cancelAll(): void {
    this.generation += 1;
    this.queue = [];
    this.speaking = null;
    try { synth()?.cancel(); } catch { /* noop */ }
    this.duck?.(false);
  }

  /**
   * Enqueue a line. Rules (not-too-frequent by design):
   * - same key repeats are dropped inside `cooldownMs`;
   * - low/normal lines need a 5.5 s gap since the last line started,
   *   otherwise they are dropped (stale advice is worse than silence);
   * - high lines queue behind the current line (max 2 waiting);
   * - critical lines interrupt whatever is speaking.
   * Returns true when the line was accepted (speaking or queued).
   */
  say(line: QueuedLine & { cooldownMs?: number }): boolean {
    const s = synth();
    if (!s) return false;
    const now = Date.now();
    const cooldown = line.cooldownMs ?? 15000;
    if (now - (this.lastKeyAt.get(line.key) ?? 0) < cooldown) return false;
    if (
      this.speaking &&
      line.priority <= 1 &&
      now - this.lastStartedAt < 5500
    ) {
      return false;
    }
    if (!this.speaking && line.priority === 0 && now - this.lastStartedAt < 5500) {
      return false;
    }
    this.lastKeyAt.set(line.key, now);
    const item: QueuedLine = { ...line };
    if (line.priority === 3 && this.speaking) {
      // Interrupt: cancel current, drop queued low/normal lines.
      this.generation += 1;
      this.queue = this.queue.filter((q) => q.priority >= 2);
      this.speaking = null;
      try { s.cancel(); } catch { /* noop */ }
      this.duck?.(false);
    }
    if (this.speaking) {
      if (this.queue.length >= 2) {
        // Keep the two most important waiting lines.
        const worst = Math.min(...this.queue.map((q) => q.priority));
        if (line.priority <= worst) return false;
        const idx = this.queue.findIndex((q) => q.priority === worst);
        this.queue.splice(idx, 1);
      }
      this.queue.push(item);
      this.queue.sort((a, b) => b.priority - a.priority);
      return true;
    }
    this.speak(item);
    return true;
  }

  private speak(item: QueuedLine): void {
    const s = synth();
    if (!s) return;
    const gen = this.generation;
    // Myanmar text needs a Myanmar voice; without one, speak English
    // (the Myanmar toast still shows the exact words).
    const useMy = item.lang === "my" && hasMyanmarVoice();
    const text = useMy ? item.my : item.en;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = useMy ? "my-MM" : "en-GB";
    const voice = pickVoice(useMy ? "my" : "en");
    if (voice) u.voice = voice;
    u.rate = item.priority >= 2 ? 1.12 : 1.04;
    u.pitch = 0.95;
    // Audible floor: a low coach-volume slider must not bury the
    // coach under the engine on a phone speaker (0 stays silent).
    u.volume = item.volume <= 0 ? 0 : Math.max(0.65, Math.min(1, item.volume));
    this.speaking = item;
    this.lastStartedAt = Date.now();
    this.duck?.(true);
    const done = () => {
      if (gen !== this.generation) return;
      this.speaking = null;
      this.duck?.(false);
      const next = this.queue.shift();
      if (next) this.speak(next);
    };
    u.onend = done;
    u.onerror = (e) => {
      // Blocked by autoplay policy: forget the unlock so the next
      // tap on SOUND re-primes speech inside a gesture.
      if ((e as SpeechSynthesisErrorEvent).error === "not-allowed") this.unlocked = false;
      done();
    };
    try {
      s.resume(); // unstick Chrome's paused synth before speaking
      s.speak(u);
    } catch {
      done();
      return;
    }
    // Safety: some browsers never fire onend for a cancelled/empty
    // utterance — unblock the queue after a generous estimate.
    const estMs = Math.min(14000, 1800 + text.length * 85);
    window.setTimeout(() => {
      if (gen === this.generation && this.speaking === item && !s.speaking) done();
    }, estMs);
  }
}

/** Shared singleton: coach tips + engineer radio share one mouth. */
export const voiceQueue = new VoiceQueue();
