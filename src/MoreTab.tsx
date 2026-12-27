// Settings, keyboard shortcuts, credits/licences, changelog, feedback
// and performance budget. Settings persist on this device (localStorage)
// and Drive mode reads the same record.
import { useState } from "react";
import {
  effectiveBatterySaver, effectiveFpsCap, loadSettings, saveSettings, type F1Settings,
} from "./settings";
import type { Lang } from "./lib";
import { voiceQueue } from "./voice";

const M = {
  en: {
    title: "Settings & more",
    settings: "Settings",
    settingsNote: "Saved on this device only. Drive mode uses the same settings.",
    units: "Speed units", kmh: "km/h", mph: "mph",
    sound: "Engine sound", volume: "Sound volume",
    quality: "Graphics quality (Drive 3D)", qAuto: "Auto", qHigh: "High", qMed: "Med", qLow: "Low",
    fpsCap: "FPS cap (Drive 3D)", batterySaver: "Battery saver (Drive 3D)",
    saverAuto: "Auto (on for phones)",
    heatNote: "Battery saver on = 30 fps auto cap, 1.0x resolution, shadows off/low, fewer particles \u2014 much less phone heat. Explicit FPS 30/60 overrides the auto cap. Rendering pauses while the tab is hidden or the pause menu is open, and sustained low fps steps resolution/shadows/density down automatically.",
    language: "Language",
    mirror: "Rear mirror (Drive)", mirrorAuto: "Auto (off on phones)",
    coach: "Driving coach", coachVoice: "Coach voice",
    racingLine: "Racing line assist (Drive)", lineLevel: "Racing line level (Drive)", lineFull: "Full", lineBraking: "Braking only", lineMinimal: "Minimal",
    steerSens: "Steering sensitivity (Drive)", steerMode: "Touch steering (Drive)", steerButtons: "◀ ▶ Buttons", steerWheel: "◎ Steering wheel", throttleCurve: "Throttle curve (Drive)", brakeCurve: "Brake curve (Drive)",
    fovEffect: "Speed FOV effect (Drive 3D)", camHeight: "Camera height (Drive 3D)", camDistance: "Camera distance (Drive 3D)",
    haptics: "Haptics / vibration (Drive)", spatial: "Spatial sound — engine behind, tyres sides, rivals placed (headphones, off by default)",
    helmetView: "Helmet / visor view (cockpit)", cameraShake: "Camera shake (Drive 3D)",
    coachVolume: "Coach voice volume", startSeq: "Start sequence (driver walk-up, skippable)",
    on: "On", off: "Off", expandHint: "Tap to open",
    shortcuts: "Keyboard shortcuts",
    shortcutsNote: "Shortcuts work when you are not typing in a search box or select.",
    credits: "Credits & licences",
    creditsNote: "Everything here is free/open-source or free public data. No account, no API key, no paid service.",
    changelog: "Changelog",
    changelogNote: "Summarised from the GitHub commit history of han090-cs/f1-analysis.",
    feedback: "Feedback",
    feedbackText: "Found a bug or want a feature? Open a GitHub issue — that is the feedback channel for this project.",
    feedbackBtn: "Open a GitHub issue",
    perf: "Performance budget",
    perfNote: "Approximate production sizes (Dec 2026 build). Heavy tabs and 3D models are lazy chunks loaded only when opened, so first load stays the track-map shell.",
    dataFresh: "Data freshness",
    dataFreshText: "Season and race data are fetched live from Jolpica for the current season (the season list follows the calendar year automatically, so a new season appears without an app update). Responses are cached in-session and the last season/race are kept on-device for offline use; the masthead shows when data was last fetched, and stale/offline states are labelled instead of showing a blank page.",
  },
  my: {
    title: "Settings နှင့် အခြား",
    settings: "Settings",
    settingsNote: "ဒီ device တွင်သာ သိမ်းသည်။ Drive mode က settings အတူတူ သုံးသည်။",
    units: "အရှိန် unit", kmh: "km/h", mph: "mph",
    sound: "Engine အသံ", volume: "အသံ volume",
    quality: "Graphics quality (Drive 3D)", qAuto: "Auto", qHigh: "အမြင့်", qMed: "အလတ်", qLow: "အနိမ့်",
    fpsCap: "FPS cap (Drive 3D)", batterySaver: "Battery saver (Drive 3D)",
    saverAuto: "Auto (ဖုန်းတွင် ဖွင့်)",
    heatNote: "Battery saver ဖွင့်ရင် FPS 30 auto cap၊ resolution 1.0x၊ shadow ပိတ်/အနိမ့်၊ particle လျှော့ — ဖုန်း အပူ အများကြီး သက်သာသည်။ FPS 30/60 ကိုယ်တိုင် ရွေးရင် auto cap ကို ကျော်သည်။ Tab ဖျောက်ထားချိန် / pause menu ဖွင့်ထားချိန် rendering ရပ်ထားပြီး FPS ဆက်တိုက် ကျရင် resolution/shadow/density ကို အလိုအလျောက် လျှော့ပေးသည်။",
    language: "ဘာသာစကား",
    mirror: "နောက်ကြည့်မှန် (Drive)", mirrorAuto: "Auto (ဖုန်းတွင် ပိတ်)",
    coach: "Driving coach (နည်းပြ)", coachVoice: "Coach အသံ",
    racingLine: "Racing line assist (Drive)", lineLevel: "Racing line level (Drive)", lineFull: "အပြည့် (Full)", lineBraking: "Braking သာ", lineMinimal: "Minimal",
    steerSens: "Steering sensitivity (Drive)", steerMode: "Touch steering (Drive)", steerButtons: "◀ ▶ ခလုတ်", steerWheel: "◎ Steering wheel", throttleCurve: "Throttle curve (Drive)", brakeCurve: "Brake curve (Drive)",
    fovEffect: "Speed FOV effect (Drive 3D)", camHeight: "Camera အမြင့် (Drive 3D)", camDistance: "Camera အကွာအဝေး (Drive 3D)",
    haptics: "Haptics / တုန်ခါမှု (Drive)", spatial: "Spatial sound — engine နောက်မှာ၊ tyre ဘေးမှာ၊ rival နေရာအတိုင်း (နားကြပ်၊ default ပိတ်)",
    helmetView: "Helmet / visor view (cockpit)", cameraShake: "Camera shake (Drive 3D)",
    coachVolume: "Coach အသံ volume", startSeq: "Start sequence (driver လျှောက်ဝင်၊ ကျော်နိုင်)",
    on: "ဖွင့်", off: "ပိတ်", expandHint: "ဖွင့်ကြည့်ရန် နှိပ်ပါ",
    shortcuts: "Keyboard shortcut များ",
    shortcutsNote: "Search box သို့မဟုတ် select တွင် စာရိုက်နေချိန် မဟုတ်လျှင် shortcut များ အလုပ်လုပ်သည်။",
    credits: "Credits နှင့် licence များ",
    creditsNote: "ဒီမှာ အားလုံး free/open-source သို့မဟုတ် free public data ဖြစ်သည်။ Account/API key/အခပေးဝန်ဆောင်မှု မလိုပါ။",
    changelog: "Changelog (ပြောင်းလဲမှု မှတ်တမ်း)",
    changelogNote: "han090-cs/f1-analysis ၏ GitHub commit history မှ အကျဉ်းချုပ်ထားသည်။",
    feedback: "Feedback",
    feedbackText: "Bug တွေ့လား၊ feature လိုချင်လား? GitHub issue ဖွင့်ပါ — ဒီ project ၏ feedback လမ်းကြောင်း ဖြစ်သည်။",
    feedbackBtn: "GitHub issue ဖွင့်ရန်",
    perf: "Performance budget",
    perfNote: "Production size ခန့်မှန်း (Dec 2026 build)။ လေးသော tab များနှင့် 3D model များက ဖွင့်မှသာ load လုပ်သော lazy chunk များဖြစ်သဖြင့် first load က track-map shell သာ ဖြစ်သည်။",
    dataFresh: "Data freshness",
    dataFreshText: "Season နှင့် race data ကို လက်ရှိ season အတွက် Jolpica မှ live ယူသည် (season စာရင်းက calendar year အတိုင်း အလိုအလျောက် လိုက်သဖြင့် season အသစ် ရောက်လျှင် app update မလိုဘဲ ပေါ်လာမည်)။ Response များကို session အတွင်း cache သိမ်းပြီး နောက်ဆုံး season/race ကို offline အတွက် device တွင် သိမ်းထားသည်။ Masthead တွင် data နောက်ဆုံးယူချိန် ပြပြီး stale/offline အခြေအနေများကို blank page အစား label ဖြင့် ပြသည်။",
  },
} as const;

const SHORTCUTS: [string, string, string][] = [
  ["Ctrl/Cmd + K", "Focus search", "Search သို့ သွား"],
  ["[ / ]", "Previous / next tab", "အရင် / နောက် tab"],
  ["?", "Open Settings & more (shortcuts list)", "Settings & more ဖွင့် (shortcut စာရင်း)"],
  ["W A S D / Arrow keys", "Drive: throttle, steer, brake", "Drive: throttle၊ steer၊ brake"],
  ["P or Esc", "Drive: pause / resume", "Drive: pause / resume"],
  ["C", "Drive: cycle camera (chase / cockpit)", "Drive: camera ပြောင်း (chase / cockpit)"],
  ["F", "Drive: fullscreen", "Drive: fullscreen"],
  ["M", "Drive: rear mirror on/off", "Drive: နောက်ကြည့်မှန် ဖွင့်/ပိတ်"],
  ["O", "Drive: photo mode (orbit camera, save PNG)", "Drive: photo mode (orbit camera၊ PNG သိမ်း)"],
];

const CREDITS: [string, string, string][] = [
  ["Mint — Formula Race Car (3D Drive car GLB, mint.gg/free-3d-models/formula-race-car; wheels split + textures resized)", "CC0 1.0 (public domain)", "CC0 1.0 (public domain)"],
  ["Kenney — Racing Kit 2.0, Nature Kit 2.1 (3D trackside GLB models, kenney.nl)", "CC0 1.0 (public domain)", "CC0 1.0 (public domain)"],
  ["bacinger/f1-circuits — circuit outlines/GeoJSON", "MIT", "MIT"],
  ["Jolpica / Ergast F1 API — race, standings, profiles data", "CC BY-NC-SA 4.0 (data)", "CC BY-NC-SA 4.0 (data)"],
  ["OpenF1 — telemetry & session data (unofficial, not affiliated with F1)", "Free public API", "Free public API"],
  ["Open-Meteo — circuit weather", "CC BY 4.0", "CC BY 4.0"],
  ["RainViewer — rain radar tiles", "Free public tiles, link/attribution in app", "Free public tiles"],
  ["BBC Sport F1 / Autosport F1 RSS — news headlines, link-out only", "Free public RSS feeds", "Free public RSS feeds"],
  ["Three.js, React, TanStack Query, Tailwind CSS, Bun", "MIT / open-source", "MIT / open-source"],
  ["This app (han090-cs/f1-analysis)", "MIT — unofficial fan project, not affiliated with Formula 1, the FIA or any team", "MIT — unofficial fan project"],
];

const CHANGELOG: [string, string, string][] = [
  ["2026-12-25", "Phone heat fix (Drive 3D): FPS cap 30/60 (auto = 30 on phones), battery saver default on for phones (1.0x resolution, shadows off/low, fewer particles, mirror half-rate), rendering pauses when the tab is hidden or the pause menu is open, AI/audio/HUD updates throttled on phones, and sustained low fps steps resolution/shadows/scenery density down automatically (never steps back up on a phone). Settings in Drive and Settings & more, EN/MM.", "ဖုန်း အပူတက် ပြင်ဆင်မှု (Drive 3D): FPS cap 30/60 (auto = ဖုန်းတွင် 30)၊ battery saver ဖုန်း default ဖွင့် (resolution 1.0x၊ shadow ပိတ်/အနိမ့်၊ particle လျှော့၊ mirror half-rate)၊ tab ဖျောက်/pause menu တွင် rendering ရပ်၊ AI/audio/HUD update ဖုန်းတွင် throttle လုပ်၊ FPS ဆက်တိုက် ကျရင် resolution/shadow/density အလိုအလျောက် လျှော့ (ဖုန်းတွင် ပြန်မတင်)။ Drive နှင့် Settings တွင် EN/MM ရွေးနိုင်သည်။"],
  ["2026-12-25", "Immersion pack: real cockpit (steering wheel lower-centre with live dash + shift lights, gloves/arms follow the wheel, mirrors), customisable driver (helmet/suit/gloves), helmet/visor view with rain drops, haptic patterns (kerb/engine/lock-up/collision), spatial sound off by default (engine behind, tyres at sides, wind wide, rivals placed by position), adjustable natural camera shake, coach+engineer voice queue with engine ducking (Myanmar voice if the device has one, else English voice + Myanmar toast), pit-stop tap-timing mini-game, weather forecast tyre call, formation-lap tyre warming, slipstream + DRS trains, damage visuals (drooping wing, smoke, sparks), night floodlight glow/cones + reflections, rain rooster-tail spray, podium celebration, grid walk, and a skippable driver start sequence.", "Immersion pack: cockpit အစစ် (စီယာတိုင် အောက်အလယ်မှာ dash + shift light၊ လက်များ လိုက်လှည့်၊ မှန်များ)၊ driver customise (ဦးထုပ်/suit/လက်အိတ်)၊ helmet/visor + မိုးစက်များ၊ haptic pattern များ၊ spatial sound (default ပိတ်)၊ camera shake ညှိနိုင်၊ coach+engineer voice queue (engine duck)၊ pit mini-game၊ ရာသီဥတု tyre call၊ formation tyre warming၊ slipstream + DRS train၊ damage visual၊ night floodlight + reflection၊ rain spray၊ podium အောင်ပွဲ၊ grid walk၊ start sequence (ကျော်နိုင်)။"],
  ["2026-12-25", "Driving-feel polish (all areas): centre-precision steering curve + speed-sensitive lock, brake bite with dynamic lock-up (buzz + screech + steering dies), throttle traction/wheelspin, kerb/off-track vibration cues; clearcoat paint reflections (image-based lighting), soft shadows, denser clouds, phone AA/perf auto-scale in 0.25 steps; corner-look chase camera, wider speed FOV, cockpit shake; wind rush, spatial rival engines panned by side, lift-off exhaust crackle. New feel defaults: steering 1.05x, throttle curve 0.92, brake curve 0.90, camera 0.96/0.94 (untouched old defaults adopt them).", "Driving-feel polish: steering curve + speed lock, brake bite + lock-up, traction/wheelspin, vibration cue; paint reflection, soft shadow, cloud များ၊ phone AA/perf; corner-look camera, speed FOV, cockpit shake; wind အသံ၊ rival engine spatial အသံ၊ exhaust crackle။ Feel default အသစ်: steering 1.05x, throttle 0.92, brake 0.90, camera 0.96/0.94။"],
  ["2026-12-25", "Drive phone fixes (compact HUD, small toggleable mirror, closer chase camera, minimap clear of pedals), Mint CC0 formula car + Kenney CC0 trackside models with generic liveries, Explore tab (driver comparison, circuit guide, auto recap EN/MM, news headlines, beginner guide), global search, driving coach with optional voice, Settings/credits/changelog/shortcuts/feedback, skeletons + clearer error states.", "Drive ဖုန်း ပြင်ဆင်မှုများ၊ Mint CC0 ကား + Kenney CC0 model များ၊ Explore tab၊ global search၊ driving coach၊ Settings/credits/changelog/shortcut/feedback၊ skeleton + error state ရှင်းလင်းမှု။"],
  ["2026-12-24", "Drive overhaul: Race Weekend vs 19 AI, 3D chase/cockpit, fullscreen, P2P rooms, save codes, 2027 calendar from OpenF1, Vercel track-map fix (service-worker cache root cause).", "Drive အကြီးစား upgrade: Race Weekend၊ 3D၊ fullscreen၊ P2P room၊ save code၊ 2027 calendar၊ Vercel track-map ပြင်ဆင်မှု။"],
  ["2026-12-24", "Code-split build + CI, telemetry compare, championship what-if, sprint, circuit weather/radar, ML prediction with honest backtests, Elo ratings.", "Code-split build + CI၊ telemetry compare၊ what-if၊ sprint၊ weather/radar၊ ML prediction၊ Elo rating။"],
  ["2026-12-24", "Game rooms/leaderboard/career, Monte Carlo simulator, fantasy picker, era comparison, PWA + Android shell, profiles, iconic moments.", "Game room/leaderboard/career၊ Monte Carlo simulator၊ fantasy၊ era comparison၊ PWA + Android၊ profile၊ iconic moment။"],
  ["2026-12-24", "First public version: track-map replay, race analysis, Drive mode, English/Myanmar, GitHub Pages + Vercel deploy.", "ပထမဆုံး public version: track-map replay၊ race analysis၊ Drive mode၊ English/မြန်မာ၊ GitHub Pages + Vercel။"],
];

const PERF: [string, string][] = [
  ["index.html", "~3 KB"],
  ["First-load JS (track map + race shell)", "~434 KB"],
  ["First-load CSS", "~38 KB"],
  ["Largest lazy chunk (Drive 3D / Three.js)", "~749 KB"],
  ["3D models (11 GLB, lazy with Drive 3D)", "~161 KB total"],
  ["All JS chunks (16 files, mostly lazy)", "~2.17 MB"],
  ["Total assets/ (all chunks + models)", "~2.37 MB"],
];

export function MoreTab({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const t = M[lang];
  const [settings, setSettings] = useState<F1Settings>(() => loadSettings());
  const update = (patch: Partial<F1Settings>) => setSettings(saveSettings(patch));
  const toggle = (label: string, value: boolean, onChange: (v: boolean) => void) => (
    <div className="flex flex-wrap items-center gap-2 border-t py-2" style={{ borderColor: "var(--border)" }}>
      <span className="min-w-32 flex-1 basis-36 font-bold sm:min-w-52 sm:flex-none">{label}</span>
      <button type="button" className="driver-toggle" aria-pressed={value} aria-label={`${label} ${t.on}`} onClick={() => onChange(true)}>{t.on}</button>
      <button type="button" className="driver-toggle" aria-pressed={!value} aria-label={`${label} ${t.off}`} onClick={() => onChange(false)}>{t.off}</button>
    </div>
  );
  const slider = (
    id: string, label: string, value: number, display: string,
    min: number, max: number, step: number, onChange: (v: number) => void,
  ) => (
    <div className="settings-slider" key={id}>
      <div className="settings-slider-head">
        <label htmlFor={id}>{label}</label>
        <span className="tnum font-bold">{display}</span>
      </div>
      <input
        id={id} type="range" min={min} max={max} step={step} value={value}
        aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))}
        className="scrub"
      />
    </div>
  );
  const choice = <T extends string>(label: string, value: T, options: [T, string][], onChange: (v: T) => void) => (
    <div className="flex flex-wrap items-center gap-2 border-t py-2" style={{ borderColor: "var(--border)" }}>
      <span className="min-w-32 flex-1 basis-36 font-bold sm:min-w-52 sm:flex-none">{label}</span>
      {options.map(([v, label2]) => (
        <button key={v} type="button" className="driver-toggle" aria-pressed={value === v} aria-label={`${label} ${label2}`} onClick={() => onChange(v)}>
          {label2}
        </button>
      ))}
    </div>
  );

  return (
    <div className="space-y-5">
      <h3 className="serif text-2xl font-bold">{t.title}</h3>

      <section>
        <h4 className="serif text-xl font-bold">{t.settings}</h4>
        <p className="mt-1 text-sm text-[var(--dim)]">{t.settingsNote}</p>
        <div className="mt-2">
          {choice(t.units, settings.units, [["kmh", t.kmh], ["mph", t.mph]], (v) => update({ units: v }))}
          {toggle(t.sound, settings.sound, (v) => update({ sound: v }))}
          <div className="settings-slider-grid">
            {slider("f1-volume", t.volume, Math.round(settings.volume * 100),
              `${Math.round(settings.volume * 100)}%`, 0, 100, 1,
              (v) => update({ volume: v / 100 }))}
            {slider("f1-coachVolume", t.coachVolume, settings.coachVolume,
              `${settings.coachVolume.toFixed(2)}×`, 0, 1, 0.05,
              (v) => update({ coachVolume: v }))}
          </div>
          {choice(t.quality, settings.quality, [["auto", t.qAuto], ["high", t.qHigh], ["medium", t.qMed], ["low", t.qLow]], (v) => update({ quality: v }))}
          <div className="flex flex-wrap items-center gap-2 border-t py-2" style={{ borderColor: "var(--border)" }}>
            <span className="min-w-32 flex-1 basis-36 font-bold sm:min-w-52 sm:flex-none">{t.fpsCap}</span>
            {(["auto", 30, 60] as const).map((f) => (
              <button key={String(f)} type="button" className="driver-toggle tnum" aria-pressed={settings.fpsCap === f}
                aria-label={`${t.fpsCap} ${f === "auto" ? `${t.qAuto} (${effectiveFpsCap(settings)})` : f}`}
                onClick={() => update({ fpsCap: f })}>
                {f === "auto" ? `${t.qAuto} (${effectiveFpsCap(settings)})` : f}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t py-2" style={{ borderColor: "var(--border)" }}>
            <span className="min-w-32 flex-1 basis-36 font-bold sm:min-w-52 sm:flex-none">{t.batterySaver}</span>
            <button type="button" className="driver-toggle" aria-pressed={settings.batterySaver === null} onClick={() => update({ batterySaver: null })}>
              {t.saverAuto} · {effectiveBatterySaver(settings) ? t.on : t.off}
            </button>
            <button type="button" className="driver-toggle" aria-pressed={settings.batterySaver === true} aria-label={`${t.batterySaver} ${t.on}`} onClick={() => update({ batterySaver: true })}>{t.on}</button>
            <button type="button" className="driver-toggle" aria-pressed={settings.batterySaver === false} aria-label={`${t.batterySaver} ${t.off}`} onClick={() => update({ batterySaver: false })}>{t.off}</button>
          </div>
          <p className="border-t py-3 text-sm text-[var(--dim)]" style={{ borderColor: "var(--border)" }}>{t.heatNote}</p>
          {choice(t.language, lang, [["en", "English"], ["my", "မြန်မာ"]], (v) => setLang(v))}
          <div className="flex flex-wrap items-center gap-2 border-t py-2" style={{ borderColor: "var(--border)" }}>
            <span className="min-w-32 flex-1 basis-36 font-bold sm:min-w-52 sm:flex-none">{t.mirror}</span>
            <button type="button" className="driver-toggle" aria-pressed={settings.mirror === null} onClick={() => update({ mirror: null })}>{t.mirrorAuto}</button>
            <button type="button" className="driver-toggle" aria-pressed={settings.mirror === true} aria-label={`${t.mirror} ${t.on}`} onClick={() => update({ mirror: true })}>{t.on}</button>
            <button type="button" className="driver-toggle" aria-pressed={settings.mirror === false} aria-label={`${t.mirror} ${t.off}`} onClick={() => update({ mirror: false })}>{t.off}</button>
          </div>
          {toggle(t.coach, settings.coach, (v) => update({ coach: v }))}
          {toggle(t.coachVoice, settings.coachVoice, (v) => { update({ coachVoice: v }); if (v) voiceQueue.speakTest(settings.coachVolume, (ok) => { if (!ok) window.alert(lang === "my" ? "Coach အသံ မကြားရပါ — media volume တင်ပြီး Test coach voice ထပ်နှိပ်ပါ" : "No coach sound heard — raise media volume, then tap Test coach voice"); }); else voiceQueue.cancelAll(); })}
          <button type="button" className="text-link font-bold" style={{minHeight:44}} onClick={() => { const ok = voiceQueue.speakTest(settings.coachVolume, (heard) => { if (!heard) window.alert(lang === "my" ? "Coach အသံ မကြားရပါ — media volume တင်ပါ" : "No coach sound heard — raise media volume"); }); if (!ok) window.alert(lang === "my" ? "ဒီ browser မှာ coach အသံ (TTS) မရပါ — Chrome မှာ ဖွင့်ကြည့်ပါ" : "Coach voice (TTS) unavailable in this browser — try Chrome"); }}>
            {lang === "my" ? "♪ Coach အသံ စမ်းရန်" : "♪ Test coach voice"}
          </button>
          {choice(t.steerMode, settings.steerMode, [["buttons", t.steerButtons], ["wheel", t.steerWheel]], (v) => update({ steerMode: v }))}
          {toggle(t.racingLine, settings.racingLine, (v) => update({ racingLine: v }))}
          {choice(t.lineLevel, settings.racingLineLevel, [["full", t.lineFull], ["braking", t.lineBraking], ["minimal", t.lineMinimal]], (v) => update({ racingLineLevel: v }))}
          <div className="settings-slider-grid">
            {([
              ["steerSensitivity", t.steerSens, 0.6, 1.6],
              ["throttleCurve", t.throttleCurve, 0.6, 1.8],
              ["brakeCurve", t.brakeCurve, 0.6, 1.8],
              ["cameraHeight", t.camHeight, 0.7, 1.6],
              ["cameraDistance", t.camDistance, 0.7, 1.5],
              ["cameraShake", t.cameraShake, 0, 1.5],
            ] as const).map(([key, label, min, max]) =>
              slider(`f1-${key}`, label, settings[key],
                `${settings[key].toFixed(2)}×`, min, max, 0.05,
                (v) => update({ [key]: v })),
            )}
          </div>
          {toggle(t.fovEffect, settings.fovEffect, (v) => update({ fovEffect: v }))}
          {toggle(t.haptics, settings.haptics, (v) => update({ haptics: v }))}
          {toggle(t.spatial, settings.spatialSound, (v) => update({ spatialSound: v }))}
          {toggle(t.helmetView, settings.helmetView, (v) => update({ helmetView: v }))}
          {toggle(t.startSeq, settings.startSequence, (v) => update({ startSequence: v }))}
        </div>
      </section>

      <details className="collapsible-section">
        <summary>
          <span className="serif text-xl font-bold">{t.shortcuts}</span>
          <span className="collapsible-hint">{t.expandHint}</span>
        </summary>
        <div className="collapsible-body">
        <p className="mt-1 text-sm text-[var(--dim)]">{t.shortcutsNote}</p>
        <dl className="mt-3 space-y-2">
          {SHORTCUTS.map(([keys, en, my]) => (
            <div key={keys} className="flex flex-wrap gap-x-4">
              <dt className="tnum min-w-36 font-bold sm:min-w-44">{keys}</dt>
              <dd className="text-[var(--dim)]">{lang === "my" ? my : en}</dd>
            </div>
          ))}
        </dl>
        </div>
      </details>

      <details className="collapsible-section">
        <summary>
          <span className="serif text-xl font-bold">{t.credits}</span>
          <span className="collapsible-hint">{t.expandHint}</span>
        </summary>
        <div className="collapsible-body">
        <p className="mt-1 text-sm text-[var(--dim)]">{t.creditsNote}</p>
        <ul className="mt-3 space-y-3">
          {CREDITS.map(([name, en, my]) => (
            <li key={name}>
              <div className="font-bold">{name}</div>
              <div className="text-sm text-[var(--dim)]">{lang === "my" ? my : en}</div>
            </li>
          ))}
        </ul>
        </div>
      </details>

      <section className="rule pt-6">
        <h4 className="serif text-xl font-bold">{t.dataFresh}</h4>
        <p className="mt-1 max-w-3xl leading-relaxed text-[var(--dim)]">{t.dataFreshText}</p>
      </section>

      <details className="collapsible-section">
        <summary>
          <span className="serif text-xl font-bold">{t.changelog}</span>
          <span className="collapsible-hint">{t.expandHint}</span>
        </summary>
        <div className="collapsible-body">
        <p className="mt-1 text-sm text-[var(--dim)]">{t.changelogNote}</p>
        <div className="mt-3 space-y-4">
          {CHANGELOG.map(([date, en, my]) => (
            <div key={date + en.slice(0, 12)}>
              <div className="tnum eyebrow">{date}</div>
              <p className="mt-0.5 max-w-3xl leading-relaxed">{lang === "my" ? my : en}</p>
            </div>
          ))}
        </div>
        </div>
      </details>

      <details className="collapsible-section">
        <summary>
          <span className="serif text-xl font-bold">{t.perf}</span>
          <span className="collapsible-hint">{t.expandHint}</span>
        </summary>
        <div className="collapsible-body">
        <p className="mt-1 text-sm text-[var(--dim)]">{t.perfNote}</p>
        <dl className="mt-3 space-y-2">
          {PERF.map(([label, size]) => (
            <div key={label} className="flex flex-wrap gap-x-4">
              <dt className="min-w-0 flex-1 basis-56 text-[var(--dim)]">{label}</dt>
              <dd className="tnum font-bold">{size}</dd>
            </div>
          ))}
        </dl>
        </div>
      </details>

      <section className="rule pt-6">
        <h4 className="serif text-xl font-bold">{t.feedback}</h4>
        <p className="mt-1 max-w-3xl text-[var(--dim)]">{t.feedbackText}</p>
        <a
          href="https://github.com/han090-cs/f1-analysis/issues/new"
          target="_blank" rel="noreferrer"
          className="driver-toggle mt-3 inline-flex font-bold"
          style={{ color: "var(--text)", textDecoration: "none" }}
        >
          {t.feedbackBtn}
        </a>
      </section>
    </div>
  );
}
