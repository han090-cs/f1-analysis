// Coach / engineer voice: one priority queue over speechSynthesis so
// tips never talk over each other or nag. Toast text is the caller's
// job and always shows; speech is best-effort on top of it.
//
// Language honesty (2026-12-25 fix — coach "wasn't English"):
// - English mode speaks the English text with an explicitly selected
//   en-US voice (natural/Google/Microsoft preferred) and lang="en-US".
//   It never leaves the voice to the device default, which on many
//   phones is a non-English voice that garbles English text.
// - Myanmar mode speaks Myanmar text when device has my-* voice.
//   Without one (most Android phones, Ko Han 2026-12-25: coach not
//   heard at all) it speaks the ENGLISH line with en-US voice while
//   Myanmar toast shows — audible coach beats silent coach, and
//   Burmese text is never fed to a non-Myanmar voice.
// - If no voice of the needed language exists at all, the line is
//   toast-only (say() returns false, no cooldown consumed, so a later
//   line can speak once voices finish loading / are installed).
// Voices load asynchronously on Chrome/Android: the list is cached,
// refreshed on voiceschanged, and a line that arrives before the list
// loads waits briefly for voiceschanged instead of guessing.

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

// ---- Voice selection ----
let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenerInstalled = false;

function refreshVoices(): SpeechSynthesisVoice[] {
  const s = synth();
  if (!s) return cachedVoices;
  if (!voicesListenerInstalled) {
    voicesListenerInstalled = true;
    try {
      s.addEventListener?.("voiceschanged", () => {
        try { cachedVoices = s.getVoices(); } catch { /* keep cache */ }
      });
    } catch { /* older engines: getVoices() below still works */ }
  }
  try {
    const fresh = s.getVoices();
    if (fresh.length > 0) cachedVoices = fresh;
  } catch { /* keep cache */ }
  return cachedVoices;
}

const normLang = (lang: string) => lang.toLowerCase().replace(/_/g, "-");

/** Quality bonus from the voice name: natural/neural voices first,
 *  then Google, then Microsoft (per the en-US preference order). */
function nameBonus(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  let bonus = 0;
  if (/natural|neural/.test(name)) bonus += 28;
  if (name.includes("google")) bonus += 20;
  if (name.includes("microsoft")) bonus += 14;
  if (/premium|enhanced/.test(name)) bonus += 8;
  if (name.includes("online")) bonus += 6;
  if (voice.default) bonus += 3;
  // Local (on-device) voices start instantly and work offline;
  // network voices on phones often start late or never
  // (2026-12-27: coach not heard / unclear) — strong bonus.
  if (voice.localService) bonus += 12;
  return bonus;
}

function pickByScore(
  voices: SpeechSynthesisVoice[],
  langScore: (lang: string) => number | null,
): SpeechSynthesisVoice | null {
  let best: SpeechSynthesisVoice | null = null;
  let bestScore = -Infinity;
  for (const voice of voices) {
    const base = langScore(normLang(voice.lang));
    if (base === null) continue;
    const score = base + nameBonus(voice);
    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  }
  return best;
}

/** Best English voice: en-US explicitly first (a plain en-US voice
 *  still beats a fancy en-GB one), then other en-* variants. Null
 *  when the device has no English voice at all. */
export function pickEnglishVoice(): SpeechSynthesisVoice | null {
  return pickByScore(refreshVoices(), (lang) =>
    lang === "en-us" ? 100 : lang.startsWith("en-") ? 55 : lang === "en" ? 50 : null);
}

/** Best Myanmar voice (my-MM first), or null when none is installed. */
export function pickMyanmarVoice(): SpeechSynthesisVoice | null {
  return pickByScore(refreshVoices(), (lang) =>
    lang === "my-mm" ? 100 : lang.startsWith("my-") ? 80 : lang === "my" ? 75 : null);
}

/** True when the device actually has a Myanmar (my-*) voice. Voices
 *  load async on some browsers; callers re-check on voiceschanged. */
export function hasMyanmarVoice(): boolean {
  return pickMyanmarVoice() !== null;
}

/** Voice a line in this mode would use, or null = toast-only. */
function voiceForMode(lang: "en" | "my"): SpeechSynthesisVoice | null {
  return lang === "my" ? (pickMyanmarVoice() ?? pickEnglishVoice()) : pickEnglishVoice();
}
/** Effective spoken language: my only with a real my voice. */
function spokenLang(lang: "en" | "my"): "en" | "my" {
  return lang === "my" && pickMyanmarVoice() ? "my" : "en";
}

class VoiceQueue {
  private queue: QueuedLine[] = [];
  private speaking: QueuedLine | null = null;
  private lastStartedAt = 0;
  private lastKeyAt = new Map<string, number>();
  private duck: ((on: boolean) => void) | null = null;
  private generation = 0;
  private unlocked = false;
  private lastCancelAt = 0;
  private timers = new Set<number>();

  get isUnlocked(): boolean {
    return this.unlocked;
  }

  private later(fn: () => void, ms: number): void {
    const id = window.setTimeout(() => {
      this.timers.delete(id);
      fn();
    }, ms);
    this.timers.add(id);
  }

  private clearTimers(): void {
    for (const id of this.timers) window.clearTimeout(id);
    this.timers.clear();
  }

  /**
   * Unlock speechSynthesis. MUST be called synchronously inside a
   * tap/click handler: iOS Safari and Android Chrome refuse (or
   * silently drop) the first utterance when it comes from a timer —
   * the coach tips run on a 500 ms interval, so without this unlock
   * the coach never spoke on phones. A volume-0 utterance inside the
   * gesture primes the engine; getVoices() warms the async voice list.
   * Safe to call on every tap: once unlocked it only resumes/warms
   * and never cancels a line that is speaking.
   */
  unlock(): boolean {
    const s = synth();
    if (!s) return false;
    try {
      s.resume(); // Chrome can leave synth stuck in "paused"
      refreshVoices(); // warms the async list + installs voiceschanged
      if (!this.unlocked) {
        const u = new SpeechSynthesisUtterance(".");
        u.lang = "en-US";
        const voice = pickEnglishVoice();
        if (voice) u.voice = voice;
        u.volume = 0;
        u.rate = 1;
        u.pitch = 1;
        // Unlocked only when the engine actually starts/ends the
        // utterance (2026-12-27): assuming success here left the
        // coach believing speech worked while phones stayed silent.
        u.onstart = () => { this.unlocked = true; };
        u.onend = () => { this.unlocked = true; };
        u.onerror = () => { this.unlocked = false; };
        s.speak(u);
      }
      return true;
    } catch {
      return false;
    }
  }

  /** Audible test phrase, called from a tap handler (coach toggle
   *  / Test coach voice button). Android Chrome drops timer
   *  utterances and silent unlocks can leave the engine paused;
   *  speaking real words proves it. Cancel first, then wait a
   *  70 ms settle (Chrome swallows speak() in the cancel tick),
   *  and confirm via onstart: `onResult(false)` fires on error or
   *  when nothing starts, so the caller can toast "no sound".
   *  Returns false only when speechSynthesis itself is unavailable. */
  speakTest(volume = 1, onResult?: (ok: boolean) => void): boolean {
    const s = synth();
    if (!s) { onResult?.(false); return false; }
    try {
      this.generation += 1;
      const gen = this.generation;
      this.queue = [];
      this.speaking = null;
      this.clearTimers();
      s.cancel();
      s.resume();
      this.lastCancelAt = Date.now();
      refreshVoices();
      this.duck?.(true);
      let settled = false;
      const done = (ok: boolean) => {
        if (settled) return;
        settled = true;
        if (gen === this.generation) this.duck?.(false);
        onResult?.(ok);
      };
      this.later(() => {
        if (gen !== this.generation) { done(false); return; }
        const u = new SpeechSynthesisUtterance("Coach on.");
        u.lang = "en-US";
        const voice = pickEnglishVoice();
        if (voice) u.voice = voice;
        u.volume = Math.max(0.85, Math.min(1, volume));
        u.rate = 0.92; u.pitch = 1;
        u.onstart = () => { this.unlocked = true; done(true); this.duck?.(true); };
        u.onend = () => { this.unlocked = true; this.duck?.(false); done(true); };
        u.onerror = () => { this.unlocked = false; done(false); };
        try { s.resume(); s.speak(u); } catch { done(false); return; }
        // Watchdog: nothing started -> resume once, then give up
        // loudly (toast) instead of pretending the coach works.
        this.later(() => {
          if (settled || gen !== this.generation) return;
          try { s.resume(); } catch { /* noop */ }
          this.later(() => {
            if (settled || gen !== this.generation) return;
            this.unlocked = false;
            try { s.cancel(); } catch { /* noop */ }
            done(false);
          }, 1600);
        }, 1600);
      }, 70);
      return true;
    } catch { onResult?.(false); return false; }
  }

  /** Engine-sound ducking hook (called on speech start/end). */
  setDuckHook(fn: ((on: boolean) => void) | null): void {
    this.duck = fn;
  }

  get isSpeaking(): boolean {
    return this.speaking !== null;
  }

  /** Stop everything (toggle off / unmount / pause). Bumping the
   *  generation makes every pending timer/utterance callback from
   *  before the cancel a no-op, so nothing resurrects afterwards. */
  cancelAll(): void {
    this.generation += 1;
    this.queue = [];
    this.speaking = null;
    // Reset cooldowns + duck (2026-12-27): toggling the coach back
    // on must not inherit a silent cooldown window from before.
    this.lastKeyAt.clear();
    this.lastStartedAt = 0;
    this.clearTimers();
    this.lastCancelAt = Date.now();
    try { synth()?.cancel(); } catch { /* noop */ }
    this.duck?.(false);
  }

  /**
   * Enqueue a line. Rules (not-too-frequent by design):
   * - toast-only modes (Myanmar without a my voice, English without
   *   an en voice) return false immediately, consuming no cooldown;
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
    // Language gate first: if the voice list has loaded and has no
    // voice for this mode, the toast stands alone. (Empty list =
    // still loading; speak() waits briefly for voiceschanged.)
    if (refreshVoices().length > 0 && !voiceForMode(line.lang)) return false;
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
    const item: QueuedLine = { ...line };
    if (line.priority === 3 && this.speaking) {
      // Interrupt: cancel current, drop queued low/normal lines.
      // Chrome can swallow an utterance spoken in the same tick as
      // cancel(), so the interrupting line starts after a short
      // settle delay (speak() enforces it via lastCancelAt).
      this.generation += 1;
      this.queue = this.queue.filter((q) => q.priority >= 2);
      this.speaking = null;
      this.lastCancelAt = Date.now();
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
      // Cooldown consumed only on acceptance (2026-12-27): a line
      // rejected by a full queue must be retryable, not silenced
      // for its whole cooldown.
      this.lastKeyAt.set(line.key, now);
      return true;
    }
    this.lastKeyAt.set(line.key, now);
    this.speak(item);
    return true;
  }

  private speak(item: QueuedLine, waitedForVoices = false): void {
    const s = synth();
    if (!s) return;
    const gen = this.generation;
    this.speaking = item;
    this.lastStartedAt = Date.now();
    const finish = () => {
      if (gen !== this.generation || this.speaking !== item) return;
      this.speaking = null;
      this.duck?.(false);
      const next = this.queue.shift();
      if (next) this.speak(next);
    };
    // Chrome quirk: speak() in the same tick as cancel() can be
    // dropped. Wait out the settle window after any cancel.
    const sinceCancel = Date.now() - this.lastCancelAt;
    if (sinceCancel < 70) {
      this.later(() => {
        if (gen === this.generation && this.speaking === item) {
          this.speak(item, waitedForVoices);
        }
      }, 70 - sinceCancel);
      return;
    }
    const voices = refreshVoices();
    const voice = voiceForMode(item.lang);
    if (!voice && voices.length === 0 && !waitedForVoices) {
      // Voice list has not loaded yet (common on Android Chrome):
      // wait for voiceschanged, with a timeout, then decide with the
      // real list instead of letting the engine pick a default voice
      // in some other language.
      let settled = false;
      const retry = () => {
        if (settled) return;
        settled = true;
        try { s.removeEventListener?.("voiceschanged", retry); } catch { /* noop */ }
        if (gen === this.generation && this.speaking === item) {
          this.speak(item, true);
        }
      };
      try { s.addEventListener?.("voiceschanged", retry); } catch { /* timeout covers it */ }
      this.later(retry, 900);
      return;
    }
    if (!voice) {
      // No voice for this language: toast-only, never garbled speech.
      finish();
      return;
    }
    const useMy = spokenLang(item.lang) === "my";
    const text = useMy ? item.my : item.en;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = useMy ? "my-MM" : "en-US";
    u.voice = voice;
    // Slower + louder floor (2026-12-27, Ko Han: laptop unclear,
    // phone not heard): 0.92 rate, volume floor 0.85 (0 = silent).
    u.rate = 0.92;
    u.pitch = 1.0;
    u.volume = item.volume <= 0 ? 0 : Math.max(0.85, Math.min(1, item.volume));
    this.duck?.(true);
    let started = false;
    u.onstart = () => { started = true; this.unlocked = true; };
    u.onend = finish;
    u.onerror = (e) => {
      // Blocked by autoplay policy: forget the unlock so the next
      // tap on SOUND re-primes speech inside a gesture.
      if ((e as SpeechSynthesisErrorEvent).error === "not-allowed") this.unlocked = false;
      finish();
    };
    try {
      s.resume(); // unstick Chrome's paused synth before speaking
      s.speak(u);
    } catch {
      finish();
      return;
    }
    // Watchdog (2026-12-27): Chrome/Android can leave an utterance
    // pending forever (paused synth, network voice). If nothing
    // started, resume once; if still stuck, cancel it and advance
    // the queue instead of the coach dying silently for the session.
    this.later(() => {
      if (gen !== this.generation || this.speaking !== item || started) return;
      try { s.resume(); } catch { /* noop */ }
      this.later(() => {
        if (gen !== this.generation || this.speaking !== item || started) return;
        this.unlocked = false;
        this.lastCancelAt = Date.now();
        try { s.cancel(); } catch { /* noop */ }
        finish();
      }, 1800);
    }, 1800);
    // Safety: some browsers never fire onend for a cancelled/empty
    // utterance — unblock the queue after a generous estimate, and
    // cancel a line that runs far past its estimate (stuck synth).
    const estMs = Math.min(16000, 2000 + text.length * 95);
    this.later(() => {
      if (gen !== this.generation || this.speaking !== item) return;
      if (!s.speaking) finish();
      else {
        this.lastCancelAt = Date.now();
        try { s.cancel(); } catch { /* noop */ }
        finish();
      }
    }, estMs + 4000);
  }
}

/** Shared singleton: coach tips + engineer radio share one mouth. */
export const voiceQueue = new VoiceQueue();
