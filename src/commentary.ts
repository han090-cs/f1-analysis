// Replay commentary generated from real race data (lap positions, pit
// stops, fastest lap, result). Lines are factual templates in Burmese and
// English — no invented incidents. Voice uses the browser's Web Speech
// TTS with the same language rules as the coach (voice.ts): English
// mode speaks English with an explicitly selected en-US voice; Myanmar
// mode speaks only when the device really has a my-* voice, otherwise
// it stays silent and the text ticker (which always shows) carries the
// line — never Burmese text through a non-Myanmar voice.
import type { DriverSeries, RaceData } from "./lib";
import { hasMyanmarVoice, pickEnglishVoice, pickMyanmarVoice } from "./voice";

export interface CommentaryEvent {
  lap: number;
  my: string;
  en: string;
}

export function buildCommentary(race: RaceData, series: Map<string, DriverSeries>): CommentaryEvent[] {
  const events: CommentaryEvent[] = [];
  const codeOf = (id: string) => series.get(id)?.ref.code ?? id.slice(0, 3).toUpperCase();
  const nameOf = (id: string) => series.get(id)?.ref.name ?? id;
  const totalLaps = Math.max(0, ...race.results.map((r) => r.laps));

  // Leader at the end of each lap from real positions.
  const leaderByLap = new Map<number, string>();
  for (const lap of race.laps) {
    const first = lap.timings.find((x) => x.position === 1);
    if (first) leaderByLap.set(lap.lap, first.driverId);
  }
  const pole = race.qualifying[0];
  if (pole) {
    events.push({
      lap: 1,
      my: `Lap 1 — ${pole.driver.code} က pole position ကနေ စတင်ပါတယ်။ ${race.race.raceName} စတင်ပြီ။`,
      en: `Lap 1 — ${pole.driver.code} starts from pole position. The ${race.race.raceName} is under way.`,
    });
  } else {
    events.push({
      lap: 1,
      my: `Lap 1 — ${race.race.raceName} စတင်ပြီ။`,
      en: `Lap 1 — the ${race.race.raceName} is under way.`,
    });
  }
  let prevLeader: string | null = null;
  for (let lap = 1; lap <= totalLaps; lap++) {
    const leader = leaderByLap.get(lap);
    if (leader && prevLeader && leader !== prevLeader) {
      events.push({
        lap,
        my: `Lap ${lap} — ဦးဆောင်သူ ပြောင်းပြီ။ ${codeOf(leader)} (${nameOf(leader)}) က ${codeOf(prevLeader)} ကို ကျော်ပြီး P1 ရောက်လာပါတယ်။`,
        en: `Lap ${lap} — lead change. ${codeOf(leader)} (${nameOf(leader)}) moves ahead of ${codeOf(prevLeader)} into P1.`,
      });
    }
    if (leader) prevLeader = leader;
  }
  // Pit stops (real data).
  for (const p of race.pitStops) {
    events.push({
      lap: p.lap,
      my: `Lap ${p.lap} — ${codeOf(p.driverId)} pit ဝင်ပါတယ် (stop ${p.stop}${p.durationSec ? `၊ ${p.durationSec.toFixed(1)}s` : ""})။`,
      en: `Lap ${p.lap} — ${codeOf(p.driverId)} pits (stop ${p.stop}${p.durationSec ? `, ${p.durationSec.toFixed(1)}s` : ""}).`,
    });
  }
  // Fastest lap.
  const fl = race.results.find((r) => r.fastestLapRank === 1);
  if (fl?.fastestLapLap && fl.fastestLapTime) {
    events.push({
      lap: fl.fastestLapLap,
      my: `Lap ${fl.fastestLapLap} — ${fl.driver.code} က fastest lap ${fl.fastestLapTime} သတ်မှတ်ပါတယ်။`,
      en: `Lap ${fl.fastestLapLap} — ${fl.driver.code} sets the fastest lap, ${fl.fastestLapTime}.`,
    });
  }
  // Half distance + finish.
  const half = Math.floor(totalLaps / 2);
  const halfLeader = leaderByLap.get(half);
  if (half > 1 && halfLeader) {
    events.push({
      lap: half,
      my: `Lap ${half} — ပြိုင်ပွဲ တစ်ဝက် ရောက်ပြီ။ ${codeOf(halfLeader)} က ဦးဆောင်နေပါတယ်။`,
      en: `Lap ${half} — half distance. ${codeOf(halfLeader)} leads.`,
    });
  }
  const winner = race.results[0];
  const second = race.results[1];
  if (winner) {
    events.push({
      lap: totalLaps,
      my: `Finish — ${winner.driver.code} (${winner.driver.name}) အနိုင်ရပါတယ်${second?.timeText ? `၊ ${second.driver.code} က ${second.timeText} နောက်ကျပါတယ်` : ""}။`,
      en: `Finish — ${winner.driver.code} (${winner.driver.name}) wins${second?.timeText ? `, with ${second.driver.code} ${second.timeText} behind` : ""}.`,
    });
  }
  return events.sort((a, b) => a.lap - b.lap);
}

let commentaryToken = 0;

/**
 * Speak one commentary line. English mode: English text, explicitly
 * selected en-US voice, lang="en-US". Myanmar mode: Myanmar text only
 * with a real my-* voice; without one, return false and let the text
 * ticker carry the line (no garbled/wrong-language speech). A new call
 * cancels the previous line; the short post-cancel delay stops Chrome
 * swallowing the replacement utterance, and the token stops a stale
 * delayed line speaking after a newer one.
 */
export function speakCommentary(textMy: string, textEn: string, preferMyanmar: boolean): boolean {
  try {
    const synth = window.speechSynthesis;
    if (!synth) return false;
    const voice = preferMyanmar ? pickMyanmarVoice() : pickEnglishVoice();
    if (!voice) return false;
    const utterance = new SpeechSynthesisUtterance(preferMyanmar ? textMy : textEn);
    utterance.voice = voice;
    utterance.lang = preferMyanmar ? "my-MM" : "en-US";
    utterance.rate = 0.98;
    utterance.pitch = 1.0;
    const token = ++commentaryToken;
    synth.cancel();
    window.setTimeout(() => {
      if (token !== commentaryToken) return;
      try {
        synth.resume();
        synth.speak(utterance);
      } catch { /* ticker already shows the line */ }
    }, 70);
    return true;
  } catch {
    return false;
  }
}

export { hasMyanmarVoice };
