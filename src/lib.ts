import { ApiError, type ApiResponse } from "./api";
import type { api } from "./api";

export type SeasonData = ApiResponse<typeof api, "getSeason">;
export type RaceData = ApiResponse<typeof api, "getRace">;
export type DriverRef = RaceData["results"][number]["driver"];

export type Lang = "my" | "en";

export const STR = {
  my: {
    eyebrow: "Formula 1 · ဒေတာ ခွဲခြမ်းစိတ်ဖြာမှု",
    title: "F1 Analysis",
    season: "Season",
    race: "ပြိုင်ပွဲ",
    refresh: "အသစ်ပြန်ယူ",
    refreshing: "ယူနေသည်…",
    loading: "ဒေတာ ယူနေသည်…",
    loadError: "ဒေတာ မရပါ။ အင်တာနက် စစ်ပြီး ပြန်ကြိုးစားပါ။",
    rateLimited: "Jolpica free API က request များလွန်းလို့ ခဏ ပိတ်ထားသည် (429)။",
    loadTimeout: "ဒေတာ ယူတာ ကြာလွန်းလို့ ရပ်လိုက်သည်။ အင်တာနက် စစ်ပြီး ပြန်ကြိုးစားပါ။",
    waitSeconds: "စက္ကန့် {n} ခန့် စောင့်ပြီး ပြန်ကြိုးစားပါ။",
    scrollHint: "ဇယားကို ဘေးတိုက် ပွတ်ကြည့်ပါ →",
    retry: "ပြန်ကြိုးစား",
    winner: "အနိုင်ရသူ",
    fastestLap: "အမြန်ဆုံး lap",
    laps: "Lap အရေအတွက်",
    pitStops: "Pit stop",
    drivers: "Driver",
    tabRace: "ပြိုင်ပွဲ",
    tabTrack: "ပြိုင်ကွင်းမြေပုံ",
    tabCompare: "Driver နှိုင်းယှဉ်",
    tabAnalysis: "ခွဲခြမ်းစိတ်ဖြာမှု",
    tabSeason: "ရာသီ",
    lapTimes: "Lap အချိန်များ",
    lapTimesNote: "အစစ်ဒေတာ (Jolpica/Ergast)။ Clean mode တွင် pit ဝင်သည့် lap နှင့် အလွန်နှေးသော lap များ ဖယ်ထားသည်။",
    gapChart: "Leader နှင့် ကွာဟချက်",
    gapNote: "တွက်ချက်ထားသည် — lap အချိန်များ စုပေါင်းခြင်းမှ။ အနှုတ်တန်ဖိုး မရှိပါ၊ leader က 0 ဖြစ်သည်။",
    positionChart: "အဆင့် အပြောင်းအလဲ",
    positionNote: "Lap တိုင်းအဆုံး အဆင့် (အစစ်ဒေတာ)။",
    clean: "Clean",
    raw: "Raw",
    selectDrivers: "Driver ရွေးပါ (အများဆုံး ၈ ယောက်)",
    noLapData: "ဒီပြိုင်ပွဲအတွက် lap timing ဒေတာ မရှိပါ (ရှေးဟောင်း season များတွင် မရနိုင်ပါ)။",
    stints: "Stint များ",
    stintsNote: "Jolpica data မှ pit stop lap များဖြင့် ခွဲထားသည်။ Jolpica တွင် tyre compound မပါသဖြင့် ဒီမှာ မသိ ဟု ပြထားသည် — မခန့်မှန်းပါ။ 2023+ ပြိုင်ပွဲများအတွက် Telemetry tab တွင် OpenF1 မှ compound အစစ်များ ပြထားသည်။",
    unknown: "မသိ",
    pitAnalysis: "Pit stop ခွဲခြမ်းစိတ်ဖြာမှု",
    pitNote: "Duration က အစစ်ဒေတာ။ Time loss က ခန့်မှန်းချက် — in-lap နှင့် out-lap အချိန်ပေါင်းမှ driver ၏ median clean lap နှစ်ဆ နှုတ်ထားသည်။",
    stop: "အကြိမ်",
    lap: "Lap",
    duration: "ကြာချိန် (s)",
    timeLoss: "Time loss ခန့်မှန်း (s)",
    totalStops: "စုစုပေါင်း stop",
    noPitData: "ဒီပြိုင်ပွဲအတွက် pit stop ဒေတာ မရှိပါ (2011 မတိုင်မီ မရနိုင်ပါ)။",
    degradation: "Tyre degradation (ခန့်မှန်းချက်)",
    degradationNote: "Stint တစ်ခုချင်းစီအတွင်း lap အချိန်နှင့် lap နံပါတ် linear regression။ Slope က lap တစ်ပတ်လျှင် နှေးလာသော စက္ကန့်။ Fuel လျော့လာခြင်းလည်း ပါဝင်သဖြင့် ခန့်မှန်းချက်သာ ဖြစ်သည်။",
    slope: "Slope (s/lap)",
    r2: "R²",
    stintLaps: "Stint lap များ",
    compareTitle: "အသင်းတူ driver နှိုင်းယှဉ်မှု",
    compareNote: "Qualifying အမြန်ဆုံးအချိန်နှင့် race pace (clean lap များ median)။ အစစ်ဒေတာမှ တွက်ထားသည်။",
    qualifying: "Qualifying",
    racePace: "Race pace (median)",
    gap: "ကွာဟချက်",
    noQuali: "Qualifying ဒေတာ မရှိပါ။",
    standings: "Driver အဆင့်ဇယား",
    constructorStandings: "အသင်း အဆင့်ဇယား",
    points: "အမှတ်",
    wins: "နိုင်ပွဲ",
    pointsChart: "အမှတ် စုဆောင်းမှု",
    pointsNote: "Race ရလဒ်များမှ တွက်ထားသည် — sprint အမှတ်များ မပါဝင်ပါ။ အပေါ်က ဇယားကတော့ တရားဝင် အမှတ်ဖြစ်သည်။",
    calendar: "ပြိုင်ပွဲ ပြက္ခဒိန်",
    round: "အကျော့",
    date: "ရက်စွဲ",
    circuit: "ပြိုင်ကွင်း",
    notYet: "မပြိုင်ရသေး",
    results: "ရလဒ်",
    grid: "Grid",
    status: "အခြေအနေ",
    source: "ဒေတာ: Jolpica/Ergast + OpenF1 free API (account/API key မလို) · Circuit outline: bacinger/f1-circuits (MIT)",
    asOf: "နောက်ဆုံးယူချိန်",
    trackNote:
      "အမှတ်များ၏ အဆင့်နှင့် ကွာဟချက်က lap timing အစစ်မှ တွက်ထားသည်။ Lap တစ်ခုအတွင်း track ပေါ် တိကျသော နေရာကတော့ ခန့်မှန်းချက်ဖြစ်သည် — GPS telemetry အစစ် မဟုတ်ပါ (free ဒေတာတွင် မရနိုင်ပါ)။ ကွေ့များတွင် နှေးပြီး straight တွင် မြန်အောင် track ပုံစံမှ ခန့်မှန်းထားသည်။",
    outlineCredit: "Track ပုံစံ: bacinger/f1-circuits (MIT licence)",
    ovalFallback: "ဒီ circuit ၏ ပုံစံ မရှိသဖြင့် ယေဘုယျ oval ပုံစံ သုံးထားသည် (ခန့်မှန်းချက်)။",
    play: "မောင်းပြ",
    pause: "ရပ်",
    restart: "အစက ပြန်စ",
    speed: "အရှိန်",
    speedNote: "1x = ပြိုင်ပွဲတစ်ခုလုံး ~1 မိနစ်",
    sound: "အသံ",
    soundOn: "ဖွင့်ထား",
    soundOff: "ပိတ်ထား",
    soundNote:
      "Engine အသံက browser အတွင်း synthesize လုပ်ထားခြင်းဖြစ်သည်၊ အစစ်အသံ မဟုတ်ပါ။ အသံအနိမ့်အမြင့်က lap ဒေတာမှ ခန့်မှန်းထားသော ကားအရှိန်၊ gear နှင့် throttle အလိုက် ပြောင်းသည် — gear တက်လျှင် အသံကျ၊ gear ချလျှင် blip ထွက်သည်။ Driver အမှတ်ကို နှိပ်လျှင် ထို driver ၏ အသံကို နားထောင်နိုင်သည်။",
    following: "နားထောင်နေသော driver",
    leader: "Leader",
    finished: "ပြီးဆုံး",
    out: "OUT",
    pit: "PIT",
    interval: "Interval",
    gapToLeader: "Gap",
    noTrackData: "Lap timing မရှိသဖြင့် replay ပြမရပါ။",
    tapDriverHint: "အမှတ် သို့မဟုတ် အမည်ကို နှိပ်ပြီး driver ရွေးပါ",
    slowMo: "Slow motion",
    slowMoNote: "0.25x / 0.5x မှာ အသံ pitch လည်း လိုက်ကျပြီး အသံတိုးသွားသည် (slow-mo အသံ ခန့်မှန်းချက်)။",
    cameraFull: "ကွင်းတစ်ခုလုံး",
    cameraFollow: "Driver လိုက်ကြည့်",
    camera: "Camera",
    startFinish: "Start/Finish",
    sectorNote: "S1/S2/S3 က track ကို သုံးပိုင်းခွဲထားသော ခန့်မှန်း sector များဖြစ်သည် — တရားဝင် sector နယ်နိမိတ်က free ဒေတာတွင် မပါပါ။ DRS zone လည်း free ဒေတာတွင် မပါသဖြင့် မပြပါ — မခန့်မှန်းပါ။ Pit lane က ခန့်မှန်း မျဉ်းဖြစ်သည်။",
    estSpeed: "အရှိန် ခန့်မှန်း",
    gear: "Gear ခန့်မှန်း",
    rpm: "RPM ခန့်မှန်း",
    throttle: "Throttle ခန့်မှန်း",
    brake: "Brake / lift-off",
    tabMoments: "နာမည်ကြီး moment",
    tabTelemetry: "ကားဒေတာ",
    tabWeekend: "ပြိုင်ပွဲနေ့ရက်",
    tabProfiles: "ကိုယ်ရေးအကျဉ်း",
    tabPrediction: "ခန့်မှန်းချက်",
    tabDrive: "မောင်းရန်",
    momentsTitle: "နာမည်ကြီး moment များ",
    momentsNote: "Video/photo မပါပါ — အချက်အလက်နှင့် story သာဖြစ်သည်။ ဂဏန်းများကို Jolpica/Ergast ဒေတာနှင့် စစ်ထားသည်။ Replay နှိပ်လျှင် ထိုပြိုင်ပွဲကို ဒီ app ထဲမှာပဲ track map ဖြင့် ပြန်ကြည့်နိုင်သည် (lap timing ရှိသော ပြိုင်ပွဲများသာ)။",
    replayThis: "Replay ကြည့်ရန်",
    raceDataBtn: "ပြိုင်ပွဲ ဒေတာ",
    noReplayOld: "Lap timing မရှိသော ရှေးဟောင်းပြိုင်ပွဲ — replay မရပါ၊ ဒေတာသာ ကြည့်နိုင်သည်။",
    whyIconic: "ဘာကြောင့် နာမည်ကြီးလဲ",
    keyNumbers: "အဓိက ဂဏန်းများ",
    fastestLapsTable: "Driver တစ်ဦးချင်း အမြန်ဆုံး lap များ",
    fastestLapsNote: "အစစ်ဒေတာ (Jolpica/Ergast)။ အမြန်ဆုံးနှင့် ကွာဟချက်ကို တွက်ထားသည်။",
    gainLoss: "Grid မှ ရလဒ်သို့ အဆင့်အတက်အကျ",
    gainLossNote: "Grid အဆင့်နှင့် ပြီးဆုံးအဆင့် နှိုင်းယှဉ်ထားသည် (အစစ်ဒေတာ)။ PL = pit lane မှ စတင်။",
    gained: "တက်",
    lost: "ကျ",
    pitRanking: "အမြန်ဆုံး pit stop များ",
    pitRankingNote: "Pit stop တစ်ခုချင်း ကြာချိန် (အစစ်ဒေတာ)၊ အမြန်ဆုံး အစဉ်လိုက်။",
    headToHead: "Driver နှစ်ဦး head-to-head",
    headToHeadNote: "Driver နှစ်ဦး ရွေးပြီး lap အချိန်များ ထပ်ကြည့်ပါ။ Median က clean lap များမှ တွက်ထားသည်။",
    favourite: "အကြိုက်ဆုံး driver",
    favouriteNone: "မရွေးထားပါ",
    favouriteNote: "ရွေးထားလျှင် chart များတွင် အမြဲပါပြီး track map တွင် default လိုက်ကြည့်မည်။ ဒီ device မှာပဲ သိမ်းထားသည်။",
    exportPng: "PNG ထုတ်ရန်",
    vsMedian: "Median ကွာဟချက်",
    favMark: "အကြိုက်",
  },
  en: {
    eyebrow: "Formula 1 · Data analysis",
    title: "F1 Analysis",
    season: "Season",
    race: "Race",
    refresh: "Refresh",
    refreshing: "Refreshing…",
    loading: "Loading data…",
    loadError: "Could not load data. Check the connection and retry.",
    rateLimited: "The free Jolpica API is rate-limiting requests right now (429).",
    loadTimeout: "Loading took too long and was stopped. Check the connection and retry.",
    waitSeconds: "Wait about {n}s, then retry.",
    scrollHint: "Swipe the table sideways →",
    retry: "Retry",
    winner: "Winner",
    fastestLap: "Fastest lap",
    laps: "Laps",
    pitStops: "Pit stops",
    drivers: "Drivers",
    tabRace: "Race",
    tabTrack: "Track map",
    tabCompare: "Compare",
    tabAnalysis: "Analysis",
    tabSeason: "Season",
    lapTimes: "Lap times",
    lapTimesNote: "Real data (Jolpica/Ergast). Clean mode removes pit laps and very slow laps.",
    gapChart: "Gap to leader",
    gapNote: "Computed from cumulative lap times. The leader sits at 0.",
    positionChart: "Position through the race",
    positionNote: "Position at the end of each lap (real data).",
    clean: "Clean",
    raw: "Raw",
    selectDrivers: "Select drivers (up to 8)",
    noLapData: "No lap timing data for this race (unavailable for older seasons).",
    stints: "Stints",
    stintsNote: "Split at pit-stop laps from Jolpica data, which has no tyre compound, so compound is unknown here — never guessed. For 2023+ races the Telemetry tab shows the real compounds from OpenF1.",
    unknown: "unknown",
    pitAnalysis: "Pit stop analysis",
    pitNote: "Duration is real data. Time loss is an estimate: in-lap plus out-lap time minus twice the driver's median clean lap.",
    stop: "Stop",
    lap: "Lap",
    duration: "Duration (s)",
    timeLoss: "Est. time loss (s)",
    totalStops: "Total stops",
    noPitData: "No pit stop data for this race (unavailable before 2011).",
    degradation: "Tyre degradation (estimate)",
    degradationNote: "Linear regression of lap time on lap number within each stint. Slope is seconds lost per lap. Fuel burn is included, so this is an estimate only.",
    slope: "Slope (s/lap)",
    r2: "R²",
    stintLaps: "Stint laps",
    compareTitle: "Teammate comparison",
    compareNote: "Best qualifying time and race pace (median clean lap), computed from real data.",
    qualifying: "Qualifying",
    racePace: "Race pace (median)",
    gap: "Gap",
    noQuali: "No qualifying data.",
    standings: "Driver standings",
    constructorStandings: "Constructor standings",
    points: "Points",
    wins: "Wins",
    pointsChart: "Points progression",
    pointsNote: "Computed from race results — sprint points are not included. The table above is the official points.",
    calendar: "Calendar",
    round: "Round",
    date: "Date",
    circuit: "Circuit",
    notYet: "Not yet run",
    results: "Result",
    grid: "Grid",
    status: "Status",
    source: "Data: Jolpica/Ergast + OpenF1 free APIs (no account / API key) · Circuit outlines: bacinger/f1-circuits (MIT)",
    asOf: "Fetched",
    trackNote:
      "Dot order and gaps are computed from real lap timing. The exact position within a lap is an estimate — not real GPS telemetry (not available in free data). Dots slow for corners and speed up on straights, estimated from the circuit shape.",
    outlineCredit: "Circuit outlines: bacinger/f1-circuits (MIT licence)",
    ovalFallback: "No outline for this circuit, so a generic oval is used (approximation).",
    play: "Play",
    pause: "Pause",
    restart: "Restart",
    speed: "Speed",
    speedNote: "1x = full race in ~1 minute",
    sound: "Sound",
    soundOn: "On",
    soundOff: "Off",
    soundNote:
      "The engine sound is synthesized in the browser, not a real recording. Pitch follows estimated speed, gear and throttle from lap data — it drops on upshifts and blips on downshifts. Tap a driver dot to hear that car.",
    following: "Listening to",
    leader: "Leader",
    finished: "Finished",
    out: "OUT",
    pit: "PIT",
    interval: "Interval",
    gapToLeader: "Gap",
    noTrackData: "No lap timing, so the replay cannot be shown.",
    tapDriverHint: "Tap a dot or a name to select a driver",
    slowMo: "Slow motion",
    slowMoNote: "At 0.25x / 0.5x the engine pitch drops and quietens too (slow-motion sound estimate).",
    cameraFull: "Full track",
    cameraFollow: "Follow driver",
    camera: "Camera",
    startFinish: "Start/Finish",
    sectorNote: "S1/S2/S3 are estimated thirds of the lap — official sector boundaries are not in the free data. DRS zones are also not in the free data, so they are not shown rather than guessed. The pit lane line is approximate.",
    estSpeed: "Est. speed",
    gear: "Est. gear",
    rpm: "Est. RPM",
    throttle: "Est. throttle",
    brake: "Brake / lift-off",
    tabMoments: "Iconic moments",
    tabTelemetry: "Telemetry",
    tabWeekend: "Weekend",
    tabProfiles: "Profiles",
    tabPrediction: "Prediction",
    tabDrive: "Drive",
    momentsTitle: "Iconic moments",
    momentsNote: "No video or photos — facts and story only. Numbers are checked against Jolpica/Ergast data. Replay opens that race in this app's track map (races with lap timing only).",
    replayThis: "Watch replay",
    raceDataBtn: "Race data",
    noReplayOld: "Older race without lap timing — no replay, data only.",
    whyIconic: "Why it is iconic",
    keyNumbers: "Key numbers",
    fastestLapsTable: "Fastest lap by driver",
    fastestLapsNote: "Real data (Jolpica/Ergast). Gap to the fastest is computed.",
    gainLoss: "Grid to finish: places gained / lost",
    gainLossNote: "Grid position compared with finishing position (real data). PL = pit-lane start.",
    gained: "gained",
    lost: "lost",
    pitRanking: "Fastest pit stops",
    pitRankingNote: "Individual stop durations (real data), fastest first.",
    headToHead: "Head-to-head",
    headToHeadNote: "Pick two drivers and overlay their lap times. Medians are computed from clean laps.",
    favourite: "Favourite driver",
    favouriteNone: "None",
    favouriteNote: "When set, they are always in the charts and followed by default on the track map. Saved on this device only.",
    exportPng: "Export PNG",
    vsMedian: "Median gap",
    favMark: "Fav",
  },
} as const;

export type Strings = { [K in keyof (typeof STR)["en"]]: string };

/** User-facing text for a data-load failure: 429 and timeouts get
 *  their own honest message (with the server's wait when known)
 *  instead of one generic error for everything. */
export function loadErrorText(t: Strings, err: unknown): string {
  if (err instanceof ApiError) {
    if (err.code === "rate-limit") {
      const secs = err.retryAfterMs ? Math.max(1, Math.ceil(err.retryAfterMs / 1000)) : null;
      return secs ? `${t.rateLimited} ${t.waitSeconds.replace("{n}", String(secs))}` : t.rateLimited;
    }
    if (err.code === "timeout") return t.loadTimeout;
  }
  return t.loadError;
}

// Team colours (used only as 3px bars / dots / chart lines).
const TEAM_COLORS: Record<string, string> = {
  red_bull: "#3671c6",
  mclaren: "#f47600",
  mercedes: "#27a79c",
  ferrari: "#c8102e",
  aston_martin: "#229971",
  alpine: "#0093cc",
  williams: "#64c4ff",
  rb: "#6692ff",
  alphatauri: "#5e8faa",
  sauber: "#52c46a",
  alfa: "#b12039",
  haas: "#8a8d8f",
  audi: "#a6192e",
  cadillac: "#7a6a3a",
  lotus_f1: "#b79a3a",
  renault: "#d9a400",
  toro_rosso: "#469bff",
  force_india: "#e87ab0",
  racing_point: "#f596c8",
  brawn: "#b7d43c",
  toyota: "#c8102e",
  bmw_sauber: "#2a5faa",
  honda: "#e8e3d8",
  jaguar: "#1e6b52",
  benetton: "#2a7ab8",
  tyrrell: "#2a4a8a",
  brabham: "#3a6ea5",
  cooper: "#1e6b52",
  lotus: "#1e6b52",
  vanwall: "#2e7d4f",
  brm: "#4a6b8a",
  maserati: "#a6192e",
  alfa_romeo: "#a6192e",
};

const FALLBACK = ["#4f6358", "#b4552d", "#7a6a3a", "#5e7a8a", "#8a5a7a", "#6b7a4a", "#a05a4a", "#4a6b8a"];

export function teamColor(constructorId: string): string {
  const known = TEAM_COLORS[constructorId];
  if (known) return known;
  let h = 0;
  for (let i = 0; i < constructorId.length; i++) h = (h * 31 + constructorId.charCodeAt(i)) >>> 0;
  return FALLBACK[h % FALLBACK.length] ?? "#4f6358";
}

// Ergast circuitId -> bacinger/f1-circuits outline id.
export const CIRCUIT_OUTLINE: Record<string, string> = {
  albert_park: "au-1953",
  bahrain: "bh-2002",
  shanghai: "cn-2004",
  catalunya: "es-1991",
  monaco: "mc-1929",
  villeneuve: "ca-1978",
  ricard: "fr-1969",
  red_bull_ring: "at-1969",
  silverstone: "gb-1948",
  hockenheimring: "de-1932",
  hungaroring: "hu-1986",
  spa: "be-1925",
  monza: "it-1922",
  marina_bay: "sg-2008",
  sochi: "ru-2014",
  suzuka: "jp-1962",
  americas: "us-2012",
  rodriguez: "mx-1962",
  interlagos: "br-1940",
  yas_marina: "ae-2009",
  imola: "it-1953",
  nurburgring: "de-1927",
  portimao: "pt-2008",
  mugello: "it-1914",
  sepang: "my-1999",
  istanbul: "tr-2005",
  zandvoort: "nl-1948",
  magny_cours: "fr-1960",
  estoril: "pt-1972",
  jacarepagua: "br-1977",
  jeddah: "sa-2021",
  miami: "us-2022",
  losail: "qa-2004",
  madring: "es-2026",
  baku: "az-2016",
  vegas: "us-2023",
  indianapolis: "us-1909",
  galvez: "ar-1952",
  kyalami: "za-1961",
  watkins_glen: "us-1956",
};

export function fmtLap(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return `${m}:${s.toFixed(3).padStart(6, "0")}`;
}

export function fmtClock(sec: number): string {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
  return `${h > 0 ? `${h}:` : ""}${mm}:${String(s).padStart(2, "0")}`;
}

export function median(xs: number[]): number | null {
  if (xs.length === 0) return null;
  const sorted = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? (sorted[mid] ?? null) : ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
}

/** Per-driver lap series derived from a race bundle. */
export interface DriverSeries {
  ref: DriverRef;
  lapTimes: Map<number, number>;
  positions: Map<number, number>;
  /** cumulative[i] = race time at end of lap i+1 */
  cumulative: number[];
  pitLaps: number[];
  cleanLaps: { lap: number; timeSec: number }[];
  medianClean: number | null;
}

export function buildSeries(race: RaceData): Map<string, DriverSeries> {
  const map = new Map<string, DriverSeries>();
  for (const r of race.results) {
    map.set(r.driver.driverId, {
      ref: r.driver,
      lapTimes: new Map(),
      positions: new Map(),
      cumulative: [],
      pitLaps: [],
      cleanLaps: [],
      medianClean: null,
    });
  }
  for (const lap of race.laps) {
    for (const t of lap.timings) {
      let s = map.get(t.driverId);
      if (!s) {
        s = {
          ref: {
            driverId: t.driverId,
            code: t.driverId.slice(0, 3).toUpperCase(),
            name: t.driverId,
            constructorId: "",
            constructorName: "",
          },
          lapTimes: new Map(),
          positions: new Map(),
          cumulative: [],
          pitLaps: [],
          cleanLaps: [],
          medianClean: null,
        };
        map.set(t.driverId, s);
      }
      s.lapTimes.set(lap.lap, t.timeSec);
      s.positions.set(lap.lap, t.position);
    }
  }
  for (const p of race.pitStops) {
    map.get(p.driverId)?.pitLaps.push(p.lap);
  }
  for (const s of map.values()) {
    const maxLap = Math.max(0, ...s.lapTimes.keys());
    let cum = 0;
    for (let lap = 1; lap <= maxLap; lap++) {
      const t = s.lapTimes.get(lap);
      if (t === undefined) break;
      cum += t;
      s.cumulative.push(cum);
    }
    const pitSet = new Set(s.pitLaps);
    const all = [...s.lapTimes.entries()]
      .filter(([lap]) => lap > 1 && !pitSet.has(lap) && !pitSet.has(lap - 1))
      .map(([lap, timeSec]) => ({ lap, timeSec }));
    const med = median(all.map((a) => a.timeSec));
    s.cleanLaps = med === null ? all : all.filter((a) => a.timeSec <= med * 1.07);
    s.medianClean = median(s.cleanLaps.map((a) => a.timeSec));
  }
  return map;
}

/** OLS slope + R² for degradation. */
export function regress(xs: number[], ys: number[]): { slope: number; r2: number } | null {
  const n = xs.length;
  if (n < 4) return null;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  for (let i = 0; i < n; i++) {
    const dx = (xs[i] ?? 0) - mx;
    const dy = (ys[i] ?? 0) - my;
    sxy += dx * dy;
    sxx += dx * dx;
    syy += dy * dy;
  }
  if (sxx === 0) return null;
  const slope = sxy / sxx;
  const r2 = syy === 0 ? 0 : (sxy * sxy) / (sxx * syy);
  return { slope, r2 };
}
