// Drive mode: arcade driving on the real circuit outline (bacinger/
// f1-circuits, MIT). Own-drawn top-down F1 car, customizable livery.
// Physics is an arcade model (acceleration, braking, grip, off-track
// slowdown) — not real telemetry or a real car simulation.
import { Suspense, lazy, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { CIRCUITS } from "./circuits-data";
import { orientedOutlinePts } from "./circuit-geom";
import { EngineSound, gearAndRpm, type EraSoundProfile } from "./audio";
import { CIRCUIT_OUTLINE, type Lang, type RaceData } from "./lib";
import type { CarEra, DriverDesign, DriverPattern, Quality, TimeOfDay } from "./Drive3D";
import { hasMyanmarVoice, speechAvailable, voiceQueue, type VoicePriority } from "./voice";
import {
  effectiveBatterySaver, effectiveFpsCap, isPhoneLike, loadSettings, saveSettings,
  type F1Settings, type RacingLineLevel,
} from "./settings";
import {
  AI_BALANCE, analyzeLap, elevationProfile, racingLine, resampleTrace,
  rubberBandFactor, tyreTempGrip,
  type CornerInfo, type LapAnalysis, type LineZone, type TelemetrySample,
} from "./drive-assist";
import { stepCornering } from "./drive-physics";
// Three.js 3D view is a lazy chunk — only loaded when 3D is switched on.
const Drive3D = lazy(() => import("./Drive3D").then((m) => ({ default: m.Drive3D })));

const D = {
  en: {
    title: "Drive",
    note: "Arcade driving simulation on the real circuit shape — not real telemetry or real car physics. Keyboard: WASD / arrow keys, hold S/↓ or R to reverse, T = reset to track. On a phone use the on-screen pedals, REV and RST buttons. Cross the start/finish line to start the lap timer.",
    circuit: "Circuit",
    speed: "Speed",
    gear: "Gear",
    rpm: "RPM",
    lap: "Lap",
    currentLap: "Current lap",
    lastLap: "Last lap",
    bestLap: "Best lap",
    sector: "Sector",
    offTrack: "OFF TRACK",
    onTrack: "On track",
    crossLine: "Cross the line to start timing",
    resetCar: "Reset to track",
    restartLap: "Back to start",
    cameraFollow: "Follow cam",
    cameraFull: "Full track",
    zoom: "Zoom",
    sound: "Engine sound",
    soundOn: "On",
    soundOff: "Off",
    soundBtnOn: "SOUND ON",
    soundBtnOff: "SOUND OFF",
    soundBtnTap: "TAP: SOUND ON",
    soundToastOn: "Sound ON — engine, tyres, coach + engineer voice. Turn the phone media volume up; silent mode can mute it.",
    soundToastOff: "Sound OFF — engine, tyres and voices muted.",
    soundToastBlocked: "Browser blocked audio — tap SOUND ON again, and check media volume / silent mode.",
    soundToastTap: "Sound is saved ON, but the browser needs one tap first — tap SOUND ON (or the GAS pedal) to hear engine + coach.",
    throttle: "Throttle",
    brake: "Brake",
    reverse: "Reverse (hold)",
    steerLeft: "Steer left",
    steerRight: "Steer right",
    customTitle: "Your car",
    customNote: "Design your own car — this is the car you drive. Saved on this device.",
    eraTitle: "Car era",
    eraNote: "Era changes the whole car shape (nose, wings, halo, tyres, engine) and applies arcade performance multipliers (top speed, acceleration, grip, downforce) plus era engine sound to you and the AI (same or mixed eras). Colours and number stay yours. Arcade model, not real simulation.",
    aiMixedEras: "AI mixed eras",
    aiSameEra: "AI same era as you",
    eraPower: "Power (arcade)", eraTopSpeed: "Top speed (arcade)",
    eraGrip: "Grip (arcade)", eraDownforce: "Downforce (arcade)",
    eraSound: "Engine sound (arcade label)",
    bodyColour: "Body colour",
    stripeColour: "Livery stripe",
    wingColour: "Wing colour",
    wingStyle: "Rear wing style",
    pattern: "Livery pattern",
    wingStandard: "Standard",
    wingHigh: "High downforce",
    wingLow: "Low drag",
    number: "Driver number",
    teamName: "Team / car name",
    credit: "Circuit outlines: bacinger/f1-circuits (MIT) · 3D car: detailed procedural build · trackside models: Kenney (CC0 1.0, kenney.nl) — generic liveries, no team logos",
    length: "Length",
    opponents: "AI opponents",
    ghost: "Ghost (best lap)",
    rain: "Rain",
    on: "On",
    off: "Off",
    tyreWear: "Tyre wear",
    fuel: "Fuel",
    pitReset: "Pit: new tyres + fuel",
    drs: "DRS",
    drsNote: "DRS zones are approximated from the longest fast sections of the outline (official zones are not in the free data). Boost applies on throttle in a zone.",
    aiNote: "AI cars follow the centreline at a curvature-based pace — arcade opponents, not real drivers. Ghost replays your best lap of this session.",
    gamepad: "Gamepad supported (left stick steer, RT/LT pedals).",
    view2d: "2D view",
    view3d: "3D view",
    view3dNote: "3D chase camera (Three.js) on the same arcade physics and real circuit outline. Same controls: WASD/arrows, touch pedals, gamepad.",
    rival: "Rival ghost",
    freeDrive: "Free drive",
    raceWeekend: "Race Weekend",
    weekendNote: "Full arcade Race Weekend: qualifying against 19 AI, grid, formation lap, 5-light start, live timing tower, pit stops with compound change, yellow / safety-car / red flags, track-limits penalties, DRS rules, podium and career points. Arcade simulation — not real F1 data or physics.",
    difficulty: "Difficulty",
    easy: "Easy", medium: "Medium", hard: "Hard",
    raceLaps: "Race laps",
    startQualifying: "Start qualifying",
    endQualifying: "End qualifying — set grid",
    qualifying: "Qualifying",
    qualiHint: "Set a flying lap, then end qualifying. No lap = back of the grid.",
    formationLap: "Formation lap",
    startFormation: "Go to grid — formation lap",
    formGrid: "Form grid — start lights",
    lightsOut: "Lights out!",
    jumpStart: "Jump start +5s",
    position: "Pos",
    pitStop: "Pit stop",
    pitQueue: "Pit queued — arcade assist guides you into the pit lane at pit entry",
    pitNow: "In the pits…",
    compound: "Tyre",
    soft: "Soft", hardTyre: "Hard", wet: "Wet", inter: "Inter",
    fullscreen: "Fullscreen",
    exitFullscreen: "Exit fullscreen",
    rotateHint: "Rotate for the best view — portrait is playable",
    timeOfDay: "Time",
    day: "Day", sunset: "Sunset", night: "Night",
    fpsCap: "FPS cap", batterySaver: "Battery saver",
    perfNote: "Battery saver (auto = on for phones): 30 fps cap, adaptive resolution (sharp ~1.25x on phones, steps down only if fps stays low \u2014 never fixed blurry 1.0x), shadows off/low, fewer particles \u2014 less heat. Explicit FPS 30/60 overrides the auto cap. Sustained low fps steps resolution/shadows/density down automatically.",
    quality: "Quality",
    auto: "Auto", high: "High", low: "Low",
    careerPoints: "Career points",
    podium: "Podium",
    classification: "Classification",
    points: "pts",
    penalty: "Penalty",
    warnings: "Track limits",
    radio: "Engineer",
    ghostDelta: "Ghost Δ",
    flagYellow: "YELLOW FLAG",
    flagSafety: "SAFETY CAR",
    flagRed: "RED FLAG",
    flagGreen: "GREEN FLAG",
    raceFinished: "Chequered flag",
    newWeekend: "New Race Weekend",
    gap: "Gap",
    driver: "Driver",
    you: "YOU",
    pause: "Pause", resume: "Resume", restart: "Restart",
    cameraCockpit: "Cockpit cam", mirror: "Rear mirror",
    tilt: "Tilt steering", tiltCalibrate: "Calibrate tilt", tiltDenied: "Tilt permission denied — touch/keyboard steering still works.",
    haptics: "Haptics (vibration)",
    setup: "Car setup (arcade)", wingAngle: "Wing angle", tyrePressure: "Tyre pressure", brakeBalance: "Brake balance (front %)",
    setupNote: "Arcade setup model: more wing = more corner grip, less top speed. Higher tyre pressure = sharper turn-in, less grip. More front brake balance = shorter stops, easier front lock-up. Not real F1 setup data.",
    damage: "Damage", brakePressure: "Brake pressure", gripState: "Grip",
    understeer: "UNDERSTEER", oversteer: "OVERSTEER", gripping: "GRIPPING",
    weatherAuto: "Dynamic weather", weatherDry: "Dry", weatherRain: "Rain",
    pitCrew: "Pit crew", repairing: "Repairing wing + new tyres",
    handlingNote: "Handling model (arcade): steering lock ramps in (a tap is a nudge, hold for full lock; the on-screen wheel is proportional), lock trims with speed, front/rear grip is shared with braking/throttle — light trail-braking helps turn-in, heavy braking or too much lock pushes wide (understeer), full throttle in slow corners / wet / worn tyres steps the rear out (oversteer, counter-steer to catch). Downforce grip grows with speed. Collisions damage the front wing (less grip + top speed) — a pit stop repairs it.",
    immersive: "Immersive (fullscreen fallback)",
    coach: "Driving coach", coachVoice: "Coach voice",
    elevation: "Estimated elevation", elevationNote: "Estimated elevation profile (seeded per circuit — the free outline data has no height data). Hills affect speed: uphill slows you, downhill helps. Relief",
    uphill: "uphill", downhill: "downhill", flat: "flat",
    racingLine: "Racing line", lineFull: "Full", lineBraking: "Braking only", lineMinimal: "Minimal",
    lineNote: "Racing line from corner curvature: green = throttle, yellow = lift, red = brake.",
    lapAnalysis: "Lap analysis", vsBest: "vs best", newBest: "New best lap!",
    sectorLoss: "Sector loss", cornerLoss: "Biggest corner losses",
    apex: "apex", brakePoint: "brake point", earlier: "earlier", later: "later",
    speedTrace: "Speed trace — this lap vs best (throttle/brake below)",
    thisLap: "This lap", bestLapShort: "Best",
    analysisFirst: "First timed lap — set another lap to compare against this one.",
    close: "Close", reopenAnalysis: "Lap analysis",
    tipBrakeEarlier: "You braked later and lost time — brake a touch earlier and carry more apex speed.",
    tipBrakeLater: "You braked earlier than your best — you can brake later here.",
    tipApexSpeed: "Apex speed is down — open the steering earlier and get back on throttle sooner.",
    tipSector: "Most time went in this sector — focus there next lap.",
    tipClean: "Clean lap — small losses only. Push the braking points a little.",
    photoMode: "Photo mode", photoHint: "Drag to orbit · scroll / buttons to zoom · HUD hidden",
    savePng: "Save PNG", exitPhoto: "Exit photo mode", zoomIn: "Zoom in", zoomOut: "Zoom out",
    feel: "Driving feel", steerSens: "Steering sensitivity",
    steerMode: "Touch steering", steerButtons: "◀ ▶ Buttons", steerWheel: "◎ Steering wheel",
    steerWheelHint: "Drag the wheel to steer — it centres when you let go",
    throttleCurve: "Throttle curve", brakeCurve: "Brake curve",
    curveNote: "Curve below 1 = sharper pedal, above 1 = gentler. Applies to analog pedals and pedal ramp-up.",
    fovEffect: "Speed FOV effect (3D)", camHeight: "Camera height (3D)", camDistance: "Camera distance (3D)",
    tyreTemp: "Tyre temp", tyreCold: "cold — low grip", tyreOpt: "in the window", tyreHot: "overheating — grip dropping",
    aiBalanceNote: "AI balance: pace + aggression scale with difficulty. Adaptive AI (arcade, labelled) adjusts AI pace from your recent clean lap times, bounded per difficulty (Easy widest, Hard smallest) — no teleporting, battles/defending stay. Limited rubber-banding is also ON (labelled): AI far ahead ease off, AI far behind push — capped at",
    aiMistakes: "AI mistakes (spins) get rarer on higher difficulty.",
    pitLane: "PIT LANE — arcade assist guiding you in",
    pitLimiter: "Limiter",
    adaptiveAi: "Adaptive AI (arcade)",
    noOvertaking: "NO OVERTAKING",
    spatial: "Spatial sound (headphones)", helmetView: "Helmet / visor view",
    cameraShake: "Camera shake", coachVolume: "Coach voice volume",
    voiceNote: "Coach + engineer speak through one queue (priority + cooldowns, engine ducks). English mode uses an en-US voice. No Myanmar voice on this device = coach speaks the English line (Myanmar toast still shows), never garbled Burmese.",
    voiceNoteMy: "Myanmar voice found on this device — Myanmar mode speaks Myanmar; English mode uses an en-US voice.",
    immersion: "Immersion",
    pitGame: "Pit stop — tap in the green!", pitGameNote: "Tap (or Space) when the needle is in the green zone. Perfect/good = faster stop, miss = fumble +time. Arcade mini-game.",
    pitPerfect: "PERFECT", pitGood: "GOOD", pitMiss: "FUMBLE",
    pitJack: "JACK UP", pitGun: "WHEEL GUN", pitDrop: "DROP + GO",
    weatherCall: "Engineer weather call", weatherStay: "Stay out",
    weatherRainSoon: "Rain in ~12 seconds — box for inters/wets, or stay out?",
    weatherDrySoon: "Track drying in ~12 seconds — box for slicks, or stay out?",
    formationWarm: "Tyre warming — weave + brake to heat the tyres",
    tyreReady: "Tyres in the window — good start grip",
    tyreColdStart: "Tyres cold — careful, low start grip",
    slipstream: "SLIPSTREAM", drsTrain: "DRS TRAIN",
    podiumTitle: "Podium celebration", podiumClose: "Close celebration",
    driverTitle: "Your driver", driverNote: "Helmet, suit and gloves — generic design, no real-driver likeness or logos. Seen in cockpit, garage and on the podium.",
    helmetColour: "Helmet colour", helmetStripe: "Helmet stripe", suitColour: "Suit colour", gloveColour: "Gloves colour",
    driverPattern: "Helmet design", patStripe: "Stripe", patSplit: "Split", patBand: "Band", patPlain: "Plain",
    startSeq: "Start sequence", startSeqSkip: "SKIP",
    seqWalk: "Driver walks to the car, helmet in hand…",
    seqHelmet: "Helmet on. Visor down.",
    seqClimb: "Climbing into the cockpit…",
    seqWheel: "Steering wheel attached — dash alive.",
    seqEngine: "Engine start! Ready to drive.",
    gridWalk: "Grid walk", gridWalkNote: "Swipe to walk the grid — tap a car for driver / team / tyre / grid info.",
    gridWalkClose: "Close grid walk", gridPos: "Grid", teamLabel: "Team (arcade)",
    qualiTime: "Quali time", walkPlay: "Auto-walk", walkPause: "Pause walk",
  },
  my: {
    title: "မောင်းရန် (Drive)",
    note: "Circuit ပုံစံ အစစ်ပေါ်တွင် arcade မောင်းနှင်မှု simulation ဖြစ်သည် — telemetry အစစ် သို့မဟုတ် ကား physics အစစ် မဟုတ်ပါ။ Keyboard: WASD / arrow keys၊ S/↓ သို့မဟုတ် R ဖိထားရင် နောက်ဆုတ်သည်၊ T = track ပေါ် ပြန်ထား။ ဖုန်းတွင် screen ပေါ်က pedal၊ REV နှင့် RST button ကို သုံးပါ။ Lap timer စရန် start/finish မျဉ်းကို ဖြတ်ပါ။",
    circuit: "Circuit",
    speed: "အရှိန်",
    gear: "Gear",
    rpm: "RPM",
    lap: "Lap",
    currentLap: "လက်ရှိ lap",
    lastLap: "နောက်ဆုံး lap",
    bestLap: "အကောင်းဆုံး lap",
    sector: "Sector",
    offTrack: "TRACK ပြင်ပ",
    onTrack: "Track ပေါ်တွင်",
    crossLine: "Timer စရန် မျဉ်းကို ဖြတ်ပါ",
    resetCar: "Track ပေါ် ပြန်ထား",
    restartLap: "အစသို့ ပြန်သွား",
    cameraFollow: "ကားကို လိုက်ကြည့်",
    cameraFull: "ကွင်းတစ်ခုလုံး",
    zoom: "Zoom",
    sound: "Engine အသံ",
    soundOn: "ဖွင့်ထား",
    soundOff: "ပိတ်ထား",
    soundBtnOn: "SOUND ON",
    soundBtnOff: "SOUND OFF",
    soundBtnTap: "TAP: SOUND ON",
    soundToastOn: "အသံ ဖွင့်ပြီ (SOUND ON) — engine၊ tyre၊ coach + engineer အသံ ကြားရမည်။ ဖုန်း media volume တင်ထားပါ၊ silent mode က အသံပိတ်နိုင်သည်။",
    soundToastOff: "အသံ ပိတ်ပြီ (SOUND OFF) — engine၊ tyre နှင့် အသံများ ပိတ်ထားသည်။",
    soundToastBlocked: "Browser က အသံကို ပိတ်ထားသည် — SOUND ON ကို ထပ်နှိပ်ပါ၊ media volume / silent mode ကိုလည်း စစ်ပါ။",
    soundToastTap: "အသံကို ON သိမ်းထားပြီးသား၊ ဒါပေမယ့် browser က tap တစ်ချက် လိုသည် — engine + coach ကြားရန် SOUND ON (သို့ GAS pedal) ကို နှိပ်ပါ။",
    throttle: "Throttle",
    brake: "Brake",
    reverse: "နောက်ဆုတ် (ဖိထား)",
    steerLeft: "ဘယ် ကွေ့",
    steerRight: "ညာ ကွေ့",
    customTitle: "ကိုယ့်ကား",
    customNote: "ကိုယ်ပိုင် ကားပုံစံ ဆင်ပါ — ဒီကားနဲ့ပဲ မောင်းရမည်။ ဒီ device မှာ သိမ်းထားသည်။",
    eraTitle: "ကား ခေတ်ကာလ (Era)",
    eraNote: "Era ပြောင်းလျှင် ကားပုံစံ တစ်ခုလုံး ပြောင်းပြီး arcade performance multiplier များ (top speed, acceleration, grip, downforce) နှင့် era engine အသံကို ကိုယ်နှင့် AI (era တူ/ရောနှော) အပေါ် သက်ရောက်သည်။ အရောင်နှင့် နံပါတ်က ကိုယ့်အတိုင်း ကျန်သည်။ Arcade model သာ ဖြစ်သည်။",
    aiMixedEras: "AI ခေတ်စုံ ရောနှော",
    aiSameEra: "AI က ကိုယ့် era အတိုင်း",
    eraPower: "Power (arcade)", eraTopSpeed: "Top speed (arcade)",
    eraGrip: "Grip (arcade)", eraDownforce: "Downforce (arcade)",
    eraSound: "Engine အသံ (arcade label)",
    bodyColour: "ကားကိုယ်ထည် အရောင်",
    stripeColour: "Livery stripe အရောင်",
    wingColour: "Wing အရောင်",
    wingStyle: "Rear wing ပုံစံ",
    pattern: "Livery ပုံစံ (Pattern)",
    wingStandard: "ပုံမှန်",
    wingHigh: "High downforce",
    wingLow: "Low drag",
    number: "Driver နံပါတ်",
    teamName: "အသင်း / ကား နာမည်",
    credit: "Circuit ပုံစံ: bacinger/f1-circuits (MIT) · 3D ကား: detailed procedural build · ကွင်းဘေး model များ: Kenney (CC0 1.0, kenney.nl) — အသင်း logo မပါ generic livery",
    length: "အရှည်",
    opponents: "AI ပြိုင်ဘက်များ",
    ghost: "Ghost (best lap)",
    rain: "မိုး",
    on: "ဖွင့်",
    off: "ပိတ်",
    tyreWear: "Tyre wear",
    fuel: "ဆီ",
    pitReset: "Pit: tyre အသစ် + ဆီ",
    drs: "DRS",
    drsNote: "DRS zone များကို outline ၏ အရှည်ဆုံး fast section များမှ ခန့်မှန်းထားသည် (တရားဝင် zone က free data တွင် မပါ)။ Zone အတွင်း throttle နင်းလျှင် boost ရမည်။",
    aiNote: "AI ကားများက centreline အတိုင်း curvature အခြေခံ pace ဖြင့် မောင်းသည် — arcade ပြိုင်ဘက်များဖြစ်ပြီး driver အစစ် မဟုတ်ပါ။ Ghost က ဒီ session ၏ best lap ကို ပြန်ပြသည်။",
    gamepad: "Gamepad သုံးနိုင်သည် (left stick steer, RT/LT pedal)။",
    view2d: "2D view",
    view3d: "3D view",
    view3dNote: "3D chase camera (Three.js) — arcade physics နှင့် circuit outline အစစ်ပေါ်မှာပဲ။ Control အတူတူ: WASD/arrows၊ touch pedal၊ gamepad။",
    rival: "ပြိုင်ဘက် ghost",
    freeDrive: "Free drive",
    raceWeekend: "Race Weekend",
    weekendNote: "Arcade Race Weekend အပြည့်: AI 19 စီးနဲ့ qualifying၊ grid၊ formation lap၊ မီး ၅ လုံး start၊ live timing tower၊ compound ပြောင်း pit stop၊ yellow / safety-car / red flag၊ track-limits penalty၊ DRS စည်းမျဉ်း၊ podium နှင့် career points။ Arcade simulation ဖြစ်သည် — F1 data/physics အစစ် မဟုတ်ပါ။",
    difficulty: "အခက်အခဲ",
    easy: "လွယ်", medium: "အလယ်", hard: "ခက်",
    raceLaps: "Race lap အရေအတွက်",
    startQualifying: "Qualifying စရန်",
    endQualifying: "Qualifying ပြီးဆုံး — grid သတ်မှတ်",
    qualifying: "Qualifying",
    qualiHint: "Flying lap တစ်ပတ် မောင်းပြီးမှ qualifying အဆုံးသတ်ပါ။ Lap မရှိရင် grid နောက်ဆုံးက စရမည်။",
    formationLap: "Formation lap",
    startFormation: "Grid သို့ သွား — formation lap",
    formGrid: "Grid ပြန်စီ — start lights",
    lightsOut: "မီးပိတ်ပြီ — စမောင်း!",
    jumpStart: "Jump start +5s",
    position: "အဆင့်",
    pitStop: "Pit stop",
    pitQueue: "Pit တန်းစီထားပြီ — pit entry မှာ arcade assist က pit lane ထဲ လမ်းညွှန်ပေးမည်",
    pitNow: "Pit ထဲမှာ…",
    compound: "Tyre",
    soft: "Soft", hardTyre: "Hard", wet: "Wet", inter: "Inter",
    fullscreen: "Fullscreen",
    exitFullscreen: "Fullscreen ထွက်",
    rotateHint: "အကောင်းဆုံး မြင်ရရန် ဖုန်းကို လှည့်ပါ — portrait နဲ့လည်း မောင်းနိုင်သည်",
    timeOfDay: "အချိန်",
    day: "နေ့", sunset: "နေဝင်", night: "ည",
    fpsCap: "FPS cap", batterySaver: "Battery saver (ဘက်ထရီ ချွေတာ)",
    perfNote: "Battery saver (auto = ဖုန်းတွင် ဖွင့်): FPS 30 cap၊ resolution adaptive (ဖုန်းတွင် ~1.25x ကြည်လင်၊ FPS ဆက်ကျနေမှသာ လျှော့ — 1.0x မှုန်ဝါး ပုံသေ မဟုတ်)၊ shadow ပိတ်/အနိမ့်၊ particle လျှော့ — အပူ သက်သာသည်။ FPS 30/60 ကိုယ်တိုင် ရွေးရင် auto cap ကို ကျော်သည်။ FPS ဆက်တိုက် ကျရင် resolution/shadow/density ကို အလိုအလျောက် လျှော့ပေးသည်။",
    quality: "Quality",
    auto: "Auto", high: "High", low: "Low",
    careerPoints: "Career points",
    podium: "Podium",
    classification: "အဆင့်သတ်မှတ်ချက်",
    points: "pts",
    penalty: "Penalty",
    warnings: "Track limits",
    radio: "Engineer",
    ghostDelta: "Ghost Δ",
    flagYellow: "YELLOW FLAG",
    flagSafety: "SAFETY CAR",
    flagRed: "RED FLAG",
    flagGreen: "GREEN FLAG",
    raceFinished: "Chequered flag — ပြီးပြီ",
    newWeekend: "Race Weekend အသစ်",
    gap: "Gap",
    driver: "Driver",
    you: "YOU",
    pause: "ခဏရပ် (Pause)", resume: "ဆက်မောင်း (Resume)", restart: "အစက ပြန်စ (Restart)",
    cameraCockpit: "Cockpit cam", mirror: "နောက်ကြည့်မှန် (Rear mirror)",
    tilt: "Tilt steering (ဖုန်းစောင်း)", tiltCalibrate: "Tilt calibrate", tiltDenied: "Tilt permission မရပါ — touch/keyboard steering သုံးနိုင်သေးသည်။",
    haptics: "Haptics (တုန်ခါမှု)",
    setup: "ကား setup (arcade)", wingAngle: "Wing angle", tyrePressure: "Tyre pressure", brakeBalance: "Brake balance (ရှေ့ %)",
    setupNote: "Arcade setup model: wing ပိုရင် corner grip ပို၊ top speed လျော့။ Tyre pressure ပိုရင် turn-in ထက်၊ grip လျော့။ Front brake balance ပိုရင် ရပ်တာ တို၊ front lock-up လွယ်။ F1 setup data အစစ် မဟုတ်ပါ။",
    damage: "ပျက်စီးမှု (Damage)", brakePressure: "Brake pressure", gripState: "Grip",
    understeer: "UNDERSTEER", oversteer: "OVERSTEER", gripping: "GRIPPING",
    weatherAuto: "Dynamic weather (ရာသီဥတု ပြောင်း)", weatherDry: "ခြောက် (Dry)", weatherRain: "မိုး (Rain)",
    pitCrew: "Pit crew", repairing: "Wing ပြင် + tyre အသစ်",
    handlingNote: "Handling model (arcade): brake pressure တဖြည်းဖြည်း တက်သည်၊ အရှိန်နဲ့ steering အလွန်လှည့်ရင် front tyre ပြည့်ပြီး understeer ဖြစ်သည်၊ မိုးထဲ / tyre စားနေချိန် throttle နင်းရင် နောက်ပိုင်း လွတ်ပြီး oversteer ဖြစ်သည်။ တိုက်မိရင် front wing ပျက်သည် (grip + top speed လျော့) — pit stop မှာ ပြင်ပေးသည်။",
    immersive: "Immersive (fullscreen fallback)",
    coach: "Driving coach (နည်းပြ)", coachVoice: "Coach အသံ",
    elevation: "ခန့်မှန်း အမြင့် (Estimated elevation)", elevationNote: "ခန့်မှန်း အမြင့် profile (circuit အလိုက် seeded — free outline data တွင် အမြင့် data မပါ)။ တောင်တက်ရင် နှေး၊ တောင်ဆင်းရင် မြန်သည်။ Relief",
    uphill: "တောင်တက်", downhill: "တောင်ဆင်း", flat: "ညီ",
    racingLine: "Racing line", lineFull: "အပြည့် (Full)", lineBraking: "Braking သာ", lineMinimal: "Minimal",
    lineNote: "Corner curvature မှ racing line: အစိမ်း = throttle၊ အဝါ = lift၊ အနီ = brake။",
    lapAnalysis: "Lap analysis (ခွဲခြမ်းစိတ်ဖြာ)", vsBest: "best နဲ့ နှိုင်း", newBest: "Best lap အသစ်!",
    sectorLoss: "Sector loss", cornerLoss: "Corner loss အကြီးဆုံးများ",
    apex: "apex", brakePoint: "brake point", earlier: "စော", later: "နောက်ကျ",
    speedTrace: "Speed trace — ဒီ lap နှင့် best (အောက်တွင် throttle/brake)",
    thisLap: "ဒီ lap", bestLapShort: "Best",
    analysisFirst: "ပထမဆုံး timed lap — နောက် lap နဲ့ နှိုင်းယှဉ်ရန် နောက်တစ်ပတ် မောင်းပါ။",
    close: "ပိတ်", reopenAnalysis: "Lap analysis",
    tipBrakeEarlier: "Brake နောက်ကျပြီး အချိန်ဆုံးရှုံးသည် — brake နည်းနည်း စောနင်းပြီး apex speed ပိုထား။",
    tipBrakeLater: "Best ထက် brake စောနင်းသည် — ဒီနေရာမှာ brake နောက်ကျလို့ ရသည်။",
    tipApexSpeed: "Apex speed လျော့နေသည် — steering စောဖွင့်ပြီး throttle စောပြန်ပေး။",
    tipSector: "အချိန် အများဆုံး ဒီ sector မှာ ဆုံးရှုံးသည် — နောက် lap ဒီနေရာ အာရုံစိုက်။",
    tipClean: "သန့်ရှင်းသော lap — loss နည်းသည်။ Braking point နည်းနည်း ထပ်ဖိ။",
    photoMode: "Photo mode", photoHint: "Drag လုပ် orbit လှည့် · scroll / ခလုတ် zoom · HUD ဖျောက်ထားသည်",
    savePng: "PNG သိမ်း", exitPhoto: "Photo mode ထွက်", zoomIn: "Zoom in", zoomOut: "Zoom out",
    feel: "Driving feel (မောင်းနှင်မှု ခံစားချက်)", steerSens: "Steering sensitivity",
    steerMode: "Touch steering", steerButtons: "◀ ▶ ခလုတ်", steerWheel: "◎ Steering wheel",
    steerWheelHint: "စီယာတိုင်ကို drag လုပ်ပြီး ကွေ့ — လွှတ်ရင် အလယ်ပြန်ရောက်သည်",
    throttleCurve: "Throttle curve", brakeCurve: "Brake curve",
    curveNote: "Curve 1 အောက် = pedal ထက်၊ 1 အထက် = နူးညံ့။ Analog pedal နှင့် pedal ramp-up တွင် သက်ရောက်သည်။",
    fovEffect: "Speed FOV effect (3D)", camHeight: "Camera အမြင့် (3D)", camDistance: "Camera အကွာအဝေး (3D)",
    tyreTemp: "Tyre အပူချိန်", tyreCold: "အေး — grip နည်း", tyreOpt: "window ထဲမှာ", tyreHot: "အပူလွန် — grip လျော့နေ",
    aiBalanceNote: "AI balance: pace + aggression က difficulty အလိုက် ပြောင်းသည်။ Adaptive AI (arcade, label ပြထား) က သင့် clean lap time များအလိုက် AI pace ကို difficulty အလိုက် ကန့်သတ်ချက်အတွင်း ညှိပေးသည် (Easy အကျယ်ဆုံး၊ Hard အနည်းဆုံး) — teleport မလုပ်၊ battle/defend ဆက်ရှိသည်။ Limited rubber-banding လည်း ဖွင့်ထားသည် (label ပြထား): ရှေ့အဝေးက AI နှေးပေး၊ နောက်အဝေးက AI ဖိမောင်း — အများဆုံး",
    aiMistakes: "Difficulty မြင့်လေ AI အမှား (spin) နည်းလေ။",
    pitLane: "PIT LANE — arcade assist က လမ်းညွှန်ပေးနေသည်",
    pitLimiter: "Limiter",
    adaptiveAi: "Adaptive AI (arcade)",
    noOvertaking: "ကျော်မတက်ရ (NO OVERTAKING)",
    spatial: "Spatial sound (နားကြပ်ဖြင့်)", helmetView: "Helmet / visor view (ဦးထုပ် မြင်ကွင်း)",
    cameraShake: "Camera shake (တုန်ခါမှု)", coachVolume: "Coach အသံ volume",
    voiceNote: "Coach + engineer က queue တစ်ခုတည်းဖြင့် ပြောသည် (priority + cooldown၊ engine အသံ လျှော့ပေး)။ English mode တွင် en-US voice သုံးသည်။ ဒီ device မှာ Myanmar voice မရှိရင် coach က English လိုင်း ပြောပြီး မြန်မာ toast ပြသည် (ဗမာစာကို အခြား voice ဖြင့် မဖတ်ပါ)။",
    voiceNoteMy: "ဒီ device မှာ Myanmar voice ရှိသည် — Myanmar mode တွင် မြန်မာလို ပြောပြီး English mode တွင် en-US voice သုံးသည်။",
    immersion: "Immersion (နစ်မြုပ်မှု)",
    pitGame: "Pit stop — အစိမ်းရောင်ထဲ tap လုပ်!", pitGameNote: "Needle အစိမ်းရောင် zone ထဲ ရောက်ရင် tap (သို့ Space) နှိပ်။ Perfect/good = stop မြန်၊ miss = fumble အချိန်ပို။ Arcade mini-game။",
    pitPerfect: "PERFECT", pitGood: "GOOD", pitMiss: "FUMBLE",
    pitJack: "JACK တင်", pitGun: "WHEEL GUN", pitDrop: "ချ + သွား",
    weatherCall: "Engineer ရာသီဥတု အခေါ်", weatherStay: "ဆက်မောင်း (Stay out)",
    weatherRainSoon: "၁၂ စက္ကန့်အတွင်း မိုးလာမည် — inter/wet အတွက် box ဝင်မလား၊ ဆက်မောင်းမလား?",
    weatherDrySoon: "၁၂ စက္ကန့်အတွင်း လမ်းခြောက်လာမည် — slick အတွက် box ဝင်မလား၊ ဆက်မောင်းမလား?",
    formationWarm: "Tyre ပူအောင် — weave လုပ်ပြီး brake နင်းပေး",
    tyreReady: "Tyre window ထဲမှာ — start grip ကောင်း",
    tyreColdStart: "Tyre အေးနေသေး — သတိထား၊ start grip နည်း",
    slipstream: "SLIPSTREAM", drsTrain: "DRS TRAIN",
    podiumTitle: "Podium အောင်ပွဲ", podiumClose: "အောင်ပွဲ ပိတ်",
    driverTitle: "ကိုယ့် driver", driverNote: "ဦးထုပ်၊ suit နှင့် လက်အိတ် — generic design၊ driver အစစ် ပုံတူ/logo မပါ။ Cockpit၊ garage နှင့် podium မှာ မြင်ရမည်။",
    helmetColour: "ဦးထုပ် အရောင်", helmetStripe: "ဦးထုပ် stripe", suitColour: "Suit အရောင်", gloveColour: "လက်အိတ် အရောင်",
    driverPattern: "ဦးထုပ် design", patStripe: "Stripe", patSplit: "Split", patBand: "Band", patPlain: "Plain",
    startSeq: "Start sequence (အစ အစီအစဉ်)", startSeqSkip: "ကျော်မည် (SKIP)",
    seqWalk: "Driver က ဦးထုပ်ကိုင်ပြီး ကားဆီ လျှောက်လာနေပြီ…",
    seqHelmet: "ဦးထုပ် ဆောင်းပြီ။ Visor ချပြီ။",
    seqClimb: "Cockpit ထဲ တက်နေပြီ…",
    seqWheel: "စီယာတိုင် တပ်ပြီ — dash မီးလင်းပြီ။",
    seqEngine: "Engine စပြီ! မောင်းရန် အသင့်ဖြစ်ပြီ။",
    gridWalk: "Grid walk (grid လျှောက်ကြည့်)", gridWalkNote: "Swipe လုပ်ပြီး grid လျှောက်ကြည့် — ကားကို tap ရင် driver / team / tyre / grid info ပြမည်။",
    gridWalkClose: "Grid walk ပိတ်", gridPos: "Grid အဆင့်", teamLabel: "Team (arcade)",
    qualiTime: "Quali အချိန်", walkPlay: "Auto-walk", walkPause: "Walk ရပ်",
  },
} as const;

type WingStyle = "standard" | "high" | "low";
export type LiveryPattern = "classic" | "twin" | "diagonal" | "retro" | "split" | "chevron";
interface CarDesign {
  body: string;
  stripe: string;
  wing: string;
  wingStyle: WingStyle;
  number: string;
  team: string;
  /** selectable car era (default modern 2026) */
  era?: CarEra;
  /** AI field mixes eras instead of matching the player's era */
  aiMixedEras?: boolean;
  pattern?: LiveryPattern;
  driver?: DriverDesign;
}
const DEFAULT_CAR: CarDesign = {
  body: "#e10600",
  stripe: "#f2f0ea",
  wing: "#16161d",
  wingStyle: "standard",
  number: "90",
  team: "HanSis Racing",
  era: "2026",
  aiMixedEras: false,
  pattern: "classic",
  driver: { helmet: "#ffd12e", helmetStripe: "#16161d", suit: "#e10600", gloves: "#f2f0ea", pattern: "stripe" },
};
/** Era selector metadata. Power/top-speed/grip/downforce are arcade
 *  figures; ERA_PERF below derives the actual driving multipliers
 *  from them so the labels and the physics agree. No team liveries. */
const CAR_ERAS: {
  id: CarEra; label: string; years: string; desc: string;
  powerHp: number; topKmh: number; grip: number; downforce: number; sound: string;
}[] = [
  { id: "1950s", label: "1950s Front-Engine", years: "1950–1959", desc: "Long bonnet, engine ahead of the driver, skinny treaded tyres, no wings", powerHp: 290, topKmh: 290, grip: 35, downforce: 0, sound: "2.5L straight-six / V8 roar" },
  { id: "1960s", label: "1960s Cigar", years: "1960–1969", desc: "Slim cigar tube, exposed rear engine with intake trumpets, no wings", powerHp: 400, topKmh: 300, grip: 45, downforce: 5, sound: "3.0L V8 / V12 wail" },
  { id: "1970s", label: "1970s High Wing", years: "1970–1979", desc: "Wedge nose, radiator sidepods, tall airbox, high rear wing, wide rear slicks", powerHp: 510, topKmh: 310, grip: 55, downforce: 45, sound: "3.0L V8 bark" },
  { id: "1980s", label: "1980s Turbo", years: "1980–1989", desc: "Wide sidepods, huge rear wing, turbo exhaust, fat rear tyres", powerHp: 900, topKmh: 330, grip: 60, downforce: 60, sound: "1.5L turbo whistle + wastegate chatter" },
  { id: "1990s", label: "1990s Narrow", years: "1990–1999", desc: "Raised nose, narrow 1.8 m track, airbox, bargeboards", powerHp: 750, topKmh: 325, grip: 70, downforce: 70, sound: "3.0L V10 scream" },
  { id: "2000s", label: "2000s Grooved V10", years: "2000–2008", desc: "Grooved tyres, winglets and chimneys, narrow high rear wing", powerHp: 950, topKmh: 340, grip: 78, downforce: 80, sound: "3.0L V10 at 19,000 rpm" },
  { id: "2014", label: "2014 Hybrid", years: "2014–2021", desc: "Low thumb nose, complex front wing, tall narrow rear wing with DRS, no halo (pre-2018 style)", powerHp: 850, topKmh: 330, grip: 82, downforce: 78, sound: "1.6L V6 hybrid + ERS whine" },
  { id: "2022", label: "2022 Ground-Effect", years: "2022–2025", desc: "Halo, 18-inch low-profile tyres with wheel covers, sculpted sidepods, floor-edge fences", powerHp: 1000, topKmh: 340, grip: 90, downforce: 92, sound: "1.6L V6 hybrid" },
  { id: "2026", label: "2026 Modern", years: "2026–", desc: "Active front/rear aero, halo fairing, narrower car, detailed aero", powerHp: 1000, topKmh: 345, grip: 92, downforce: 88, sound: "V6 hybrid, bigger electric share" },
];
const eraInfoOf = (era: CarEra | undefined) =>
  CAR_ERAS.find((e) => e.id === (era ?? "2026")) ?? (CAR_ERAS[CAR_ERAS.length - 1] as (typeof CAR_ERAS)[number]);

/** Arcade era performance multipliers, derived from the CAR_ERAS
 *  label figures and normalised so 2026 = 1.00 everywhere (fastest).
 *  top = topKmh/345; accel softens power (0.55 + 0.45·hp/1000);
 *  grip/downforce soften the /100 scores so classic cars stay
 *  drivable on a phone; pace = softened grip/downforce blend used
 *  for AI corner pace. DRS only exists on 2014/2022/2026 cars. */
interface EraPerf { top: number; accel: number; grip: number; downforce: number; pace: number; drs: boolean }
const ERA_PERF: Record<CarEra, EraPerf> = Object.fromEntries(
  CAR_ERAS.map((e) => {
    const grip = 0.62 + 0.38 * (e.grip / 92);
    const downforce = Math.min(1.05, e.downforce / 88); // raw aero coefficient: 1950s = 0, modern ~1
    const rawPace = Math.pow(grip, 0.6) * Math.pow(0.7 + 0.3 * downforce, 0.4);
    return [e.id, {
      top: e.topKmh / 345,
      accel: 0.55 + 0.45 * (e.powerHp / 1000),
      grip,
      downforce,
      pace: 0.55 + 0.45 * rawPace,
      drs: e.id === "2014" || e.id === "2022" || e.id === "2026",
    } satisfies EraPerf];
  }),
) as Record<CarEra, EraPerf>;
const eraPerfOf = (era: CarEra | undefined): EraPerf => ERA_PERF[era ?? "2026"] ?? (ERA_PERF["2026"] as EraPerf);
/** AI era assignment — must match Drive3D's rendering choice exactly:
 *  same era as the player, or a deterministic mixed field by code hash. */
const aiEraOf = (code: string, design: CarDesign): CarEra =>
  design.aiMixedEras
    ? (CAR_ERAS[[...code].reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % CAR_ERAS.length]?.id ?? "2026")
    : (design.era ?? "2026");
/** Arcade era engine-sound character (synth profile, see audio.ts):
 *  classic cars pitch lower with more sub/rumble, V10s scream high,
 *  turbo/hybrid eras add whistle/whine noise. 2026 = baseline. */
const ERA_SOUND: Record<CarEra, EraSoundProfile> = {
  "1950s": { pitch: 0.62, brightness: 0.55, sub: 1.5, scream: 0.35, noise: 0.8, redlineRpm: 7500, gears: 4, topKmh: 290 },
  "1960s": { pitch: 0.78, brightness: 0.7, sub: 1.25, scream: 0.7, noise: 0.9, redlineRpm: 10000, gears: 5, topKmh: 300 },
  "1970s": { pitch: 0.85, brightness: 0.8, sub: 1.15, scream: 0.8, noise: 1.0, redlineRpm: 11000, gears: 5, topKmh: 310 },
  "1980s": { pitch: 0.8, brightness: 0.75, sub: 1.1, scream: 0.65, noise: 1.7, redlineRpm: 12000, gears: 6, topKmh: 330 },
  "1990s": { pitch: 1.18, brightness: 1.15, sub: 0.8, scream: 1.5, noise: 0.9, redlineRpm: 16000, gears: 6, topKmh: 325 },
  "2000s": { pitch: 1.32, brightness: 1.25, sub: 0.7, scream: 1.8, noise: 0.85, redlineRpm: 19000, gears: 7, topKmh: 340 },
  "2014": { pitch: 0.92, brightness: 0.9, sub: 1.0, scream: 0.8, noise: 1.25, redlineRpm: 13500, gears: 8, topKmh: 330 },
  "2022": { pitch: 0.95, brightness: 0.92, sub: 1.0, scream: 0.85, noise: 1.1, redlineRpm: 14000, gears: 8, topKmh: 340 },
  "2026": { pitch: 1, brightness: 1, sub: 1, scream: 1, noise: 1, redlineRpm: 13600, gears: 8, topKmh: 338 },
};
const eraSoundOf = (era: CarEra | undefined): EraSoundProfile => ERA_SOUND[era ?? "2026"] ?? (ERA_SOUND["2026"] as EraSoundProfile);
const SWATCHES = ["#e10600", "#3671c6", "#27a79c", "#f47600", "#ffd12e", "#229971", "#f2f0ea", "#16161d", "#7a1fa2", "#e87ab0"];

export type Compound = "soft" | "medium" | "hard" | "inter" | "wet";
const COMPOUND_COLOR: Record<Compound, string> = { soft: "#e10600", medium: "#ffd12e", hard: "#f2f0ea", inter: "#2fbf71", wet: "#3671c6" };
const COMPOUND_LETTER: Record<Compound, string> = { soft: "S", medium: "M", hard: "H", inter: "I", wet: "W" };
const POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
type Phase = "idle" | "qualifying" | "grid" | "formation" | "lights" | "race" | "finished";
type Flag = "green" | "yellow" | "safety" | "red";
interface AiCar {
  arc: number; speed: number; skill: number; lane: number; code: string; color: string;
  dist: number; compound: Compound; pitTimer: number; pitLap: number; pitted: boolean; grid: number;
  spinTimer?: number; battleCooldown?: number; drsOpen?: boolean;
  pitPhase?: PitPhase; pitPendingCompound?: Compound;
}
export interface RemoteCarState {
  name: string; color: string; number?: string; circuitId: string;
  x: number; y: number; h: number; speedKmh: number; lap: number; dist: number; ts: number;
}
interface Setup { wing: number; pressure: number; brakeBalance: number }
// 19 arcade AI opponents (codes/colours are generic labels, pace is simulated)
const AI_ROSTER: [string, string, number][] = [
  ["VER", "#3671c6", 0.998], ["NOR", "#f47600", 0.992], ["LEC", "#c8102e", 0.988],
  ["PIA", "#f47600", 0.984], ["RUS", "#27a79c", 0.980], ["HAM", "#c8102e", 0.976],
  ["ANT", "#27a79c", 0.970], ["ALO", "#229971", 0.964], ["SAI", "#64c4ff", 0.960],
  ["ALB", "#64c4ff", 0.954], ["GAS", "#2293d1", 0.948], ["OCO", "#b6babd", 0.942],
  ["STR", "#229971", 0.938], ["TSU", "#6692ff", 0.934], ["HAD", "#6692ff", 0.930],
  ["HUL", "#52e252", 0.926], ["BOR", "#52e252", 0.920], ["LAW", "#6692ff", 0.914],
  ["BEA", "#b6babd", 0.908],
];
const DIFF_MULT = {
  easy: AI_BALANCE.easy.pace,
  medium: AI_BALANCE.medium.pace,
  hard: AI_BALANCE.hard.pace,
} as const;

// --- Pit lane / safety car / adaptive AI (arcade race logic) ---
// Pit lane geometry matches the rendered lane: offset -13.5 m beside the
// start straight, samples -70..+70 of 900 (arc 0.922..0.078). Entry
// blend 0.922-0.965, limiter line 0.950, pit box 0.995 (just before
// S/F), exit blend 0.035-0.078 back to the racing line.
type PitPhase = "none" | "entry" | "lane" | "box" | "exit";
type ScPhase = "off" | "deploy" | "leading" | "inlap" | "restart";
const PIT_LANE_OFFSET = -13.5;
const PIT_ENTRY_ARC = 0.922;
const PIT_LIMITER_ARC = 0.95;
const PIT_BOX_ARC = 0.995;
const PIT_EXIT_END_ARC = 0.085;
const smooth01 = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
/** Lateral lane target through the pit lane (arcade assist profile). */
function pitLaneTarget(arc: number, mergeLane: number): number {
  if (arc >= PIT_ENTRY_ARC && arc < 0.965) return mergeLane + (PIT_LANE_OFFSET - mergeLane) * smooth01((arc - PIT_ENTRY_ARC) / 0.043);
  if (arc >= 0.965 || arc < 0.035) return PIT_LANE_OFFSET;
  if (arc >= 0.035 && arc < 0.078) return PIT_LANE_OFFSET + (mergeLane - PIT_LANE_OFFSET) * smooth01((arc - 0.035) / 0.043);
  return mergeLane;
}
const pitLimitKmh = (outlineId: string) => (outlineId.startsWith("mc-") ? 60 : 80); // Monaco 60, elsewhere 80
// Adaptive AI bounds per difficulty: Easy helps widest, Hard barely.
const ADAPTIVE_BOUNDS: Record<keyof typeof DIFF_MULT, [number, number]> = {
  easy: [0.88, 1.06], medium: [0.94, 1.04], hard: [0.97, 1.02],
};

/** Own-drawn top-down F1 car. Local coords: x forward, metres, origin centre. */
export function CarShape({ design, steer = 0, braking = false, drsOpen = false, compound }: { design: CarDesign; steer?: number; braking?: boolean; drsOpen?: boolean; compound?: Compound }) {
  const { body, stripe, wing, wingStyle, number } = design;
  const era = design.era ?? "2026";
  const classic = era === "1950s" || era === "1960s";
  const hasHalo = era === "2022" || era === "2026";
  const tyre = "#111114";
  const carbon = "#23232b";
  const rearWingW = classic ? 0 : wingStyle === "high" ? 1.15 : wingStyle === "low" ? 0.8 : 1.0;
  const rearWingDepth = wingStyle === "high" ? 0.55 : wingStyle === "low" ? 0.3 : 0.42;
  const tyreHalf = classic ? 0.62 : era === "1970s" || era === "1980s" ? 0.82 : 0.79;
  const tyreW = classic ? 0.24 : 0.46;
  return (
    <g>
      {/* soft shadow */}
      <ellipse cx={-0.15} cy={0.18} rx={3.0} ry={1.12} fill="#000" opacity={0.32} />
      {/* floor (none on classic eras) */}
      {!classic && <path d="M -2.5 -0.62 L 1.1 -0.62 L 1.9 -0.3 L 1.9 0.3 L 1.1 0.62 L -2.5 0.62 Z" fill={carbon} />}
      {/* rear tyres */}
      <rect x={-2.45} y={-tyreHalf - tyreW / 2} width={0.72} height={tyreW} rx={0.1} fill={tyre} />
      <rect x={-2.45} y={tyreHalf - tyreW / 2} width={0.72} height={tyreW} rx={0.1} fill={tyre} />
      {/* front tyres (steer with input) + compound rings + brake glow */}
      {[-tyreHalf, tyreHalf].map((wy) => (
        <g key={wy} transform={`translate(1.88 ${wy}) rotate(${steer * 24})`}>
          <rect x={-0.33} y={-tyreW / 2} width={0.66} height={tyreW} rx={0.1} fill={tyre} />
          <circle r={0.15} fill="none" stroke={compound ? COMPOUND_COLOR[compound] : "#3a3a44"} strokeWidth={0.06} />
          {braking && <circle r={0.1} fill="#ff4400" opacity={0.85} />}
        </g>
      ))}
      {[-tyreHalf, tyreHalf].map((wy) => (
        <g key={`r${wy}`} transform={`translate(-2.09 ${wy})`}>
          <circle r={0.16} fill="none" stroke={compound ? COMPOUND_COLOR[compound] : "#3a3a44"} strokeWidth={0.06} />
          {braking && <circle r={0.1} fill="#ff4400" opacity={0.85} />}
        </g>
      ))}
      {/* sidepods (classic eras: plain body sides) */}
      {!classic && <path d="M -1.7 -0.78 L 0.55 -0.78 L 1.05 -0.42 L 0.7 -0.3 L -1.5 -0.3 Z" fill={body} />}
      {!classic && <path d="M -1.7 0.78 L 0.55 0.78 L 1.05 0.42 L 0.7 0.3 L -1.5 0.3 Z" fill={body} />}
      {/* engine cover + airbox */}
      <path d="M -2.45 -0.3 L -0.2 -0.34 L 0.75 -0.2 L 0.75 0.2 L -0.2 0.34 L -2.45 0.3 Z" fill={body} />
      <ellipse cx={-0.25} cy={0} rx={0.42} ry={0.17} fill={carbon} />
      {/* shark fin */}
      <path d="M -2.45 -0.05 L -0.55 -0.05 L -0.55 0.05 L -2.45 0.05 Z" fill={stripe} />
      {/* cockpit + halo */}
      <ellipse cx={classic ? 0.1 : 0.55} cy={0} rx={0.62} ry={0.3} fill={carbon} />
      {hasHalo && <path d="M 0.05 -0.3 Q 0.75 -0.42 1.15 0 Q 0.75 0.42 0.05 0.3" fill="none" stroke={carbon} strokeWidth={0.11} />}
      <circle cx={classic ? 0.05 : 0.5} cy={0} r={0.19} fill={stripe} />
      <path d={classic ? "M 0.13 -0.13 Q 0.27 0 0.13 0.13 L 0.05 0.1 Q 0.15 0 0.05 -0.1 Z" : "M 0.58 -0.13 Q 0.72 0 0.58 0.13 L 0.5 0.1 Q 0.6 0 0.5 -0.1 Z"} fill="#10141c" />
      {/* nose */}
      <path d="M 0.9 -0.22 L 2.55 -0.09 L 2.75 0 L 2.55 0.09 L 0.9 0.22 Z" fill={body} />
      <path d="M 0.95 -0.07 L 2.6 -0.035 L 2.6 0.035 L 0.95 0.07 Z" fill={stripe} />
      {/* front wing (none on classic eras) */}
      {!classic && <rect x={2.45} y={-1.0} width={0.38} height={2.0} rx={0.06} fill={wing} />}
      {!classic && <rect x={2.45} y={-1.0} width={0.14} height={2.0} fill={stripe} opacity={0.85} />}
      {/* rear wing + DRS flap */}
      {!classic && <rect x={-2.85} y={-rearWingW} width={rearWingDepth} height={rearWingW * 2} rx={0.05} fill={wing} />}
      {!classic && <rect x={drsOpen ? -3.05 : -2.92} y={-rearWingW * 0.92} width={0.1} height={rearWingW * 1.84} fill={drsOpen ? "#2fbf71" : stripe} opacity={0.9} />}
      {!classic && <rect x={-2.85} y={-rearWingW} width={0.13} height={rearWingW * 2} fill={stripe} opacity={0.85} />}
      {!classic && <rect x={-2.5} y={-0.07} width={0.35} height={0.14} fill={carbon} />}
      {/* livery pattern overlay */}
      {design.pattern === "twin" && <g fill={stripe}><rect x={-2.4} y={-0.17} width={5.0} height={0.1} /><rect x={-2.4} y={0.07} width={5.0} height={0.1} /></g>}
      {design.pattern === "diagonal" && <g fill={stripe} opacity={0.92}><path d="M -1.9 -0.8 L -0.7 -0.8 L 0.5 0.8 L -0.7 0.8 Z" /><path d="M 0.9 -0.3 L 1.5 -0.22 L 2.2 0.1 L 1.6 0.18 Z" /></g>}
      {design.pattern === "retro" && <g fill={stripe}><rect x={-2.3} y={-0.62} width={0.22} height={1.24} /><rect x={-1.85} y={-0.66} width={0.14} height={1.32} opacity={0.75} /><rect x={1.15} y={-0.2} width={0.18} height={0.4} /><rect x={1.5} y={-0.16} width={0.12} height={0.32} opacity={0.75} /></g>}
      {design.pattern === "split" && <path d="M -2.45 0 L 0.9 0 L 2.7 0 L 2.55 0.09 L 0.9 0.22 L 0.7 0.3 L -1.5 0.3 L -2.45 0.3 Z" fill={stripe} opacity={0.9} />}
      {design.pattern === "chevron" && <g fill="none" stroke={stripe} strokeWidth={0.13}><path d="M 1.2 -0.24 L 1.75 0 L 1.2 0.24" /><path d="M 0.55 -0.3 L 1.1 0 L 0.55 0.3" opacity={0.8} /><path d="M -0.4 -0.34 L 0.15 0 L -0.4 0.34" opacity={0.6} /></g>}
      {/* number */}
      <text
        x={-1.45}
        y={0.16}
        textAnchor="middle"
        fontSize={0.52}
        fontWeight={700}
        fill={stripe}
        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
      >
        {number}
      </text>
    </g>
  );
}

/** Generic driver character (front view): customisable helmet design,
 *  suit and gloves. No real-driver likeness or logos. Used in the
 *  garage preview, grid walk, podium and start sequence. */
export function DriverFigure({ driver, helmetOn = true, wave = false }: {
  driver: DriverDesign; helmetOn?: boolean; wave?: boolean;
}) {
  const d = driver;
  return (
    <svg viewBox="0 0 100 124" className="block h-full w-full" role="img" aria-label="Driver">
      {/* legs */}
      <path d="M38 78 L34 118 L46 118 L49 88 L51 88 L54 118 L66 118 L62 78 Z" fill={d.suit} />
      <rect x="32" y="116" width="15" height="6" rx="2" fill="#16161d" />
      <rect x="53" y="116" width="15" height="6" rx="2" fill="#16161d" />
      {/* torso suit + chest stripe + harness */}
      <path d="M32 42 Q50 34 68 42 L64 80 L36 80 Z" fill={d.suit} />
      <path d="M32 52 L68 52 L66 62 L34 62 Z" fill={d.helmetStripe} opacity={0.9} />
      <path d="M40 40 L48 78 M60 40 L52 78" stroke="#16161d" strokeWidth="4" fill="none" opacity={0.75} />
      {/* arms + gloves */}
      {wave ? (
        <>
          <path d="M34 46 Q18 40 14 20" stroke={d.suit} strokeWidth="11" fill="none" strokeLinecap="round" />
          <circle cx="13" cy="16" r="7" fill={d.gloves} />
          <path d="M66 46 Q78 58 76 74" stroke={d.suit} strokeWidth="11" fill="none" strokeLinecap="round" />
          <circle cx="76" cy="78" r="7" fill={d.gloves} />
        </>
      ) : (
        <>
          <path d="M34 46 Q22 58 24 74" stroke={d.suit} strokeWidth="11" fill="none" strokeLinecap="round" />
          <circle cx="25" cy="78" r="7" fill={d.gloves} />
          <path d="M66 46 Q78 58 76 74" stroke={d.suit} strokeWidth="11" fill="none" strokeLinecap="round" />
          <circle cx="75" cy="78" r="7" fill={d.gloves} />
        </>
      )}
      {helmetOn ? (
        <g>
          <circle cx="50" cy="24" r="19" fill={d.helmet} />
          {d.pattern === "stripe" && <path d="M44 6 Q50 3 56 6 L54 24 L46 24 Z" fill={d.helmetStripe} />}
          {d.pattern === "band" && <path d="M31 18 Q50 10 69 18 L69 27 Q50 20 31 27 Z" fill={d.helmetStripe} />}
          {d.pattern === "split" && <path d="M50 5 A19 19 0 0 1 50 43 Z" fill={d.helmetStripe} />}
          {/* visor */}
          <path d="M33 22 Q50 16 67 22 L65 30 Q50 25 35 30 Z" fill="#10141c" />
          <path d="M36 23 Q50 18 64 23" stroke="#7aa7c7" strokeWidth="1.6" fill="none" opacity={0.8} />
          <path d="M40 38 Q50 42 60 38 L58 44 L42 44 Z" fill={d.helmet} />
        </g>
      ) : (
        <g>
          <circle cx="50" cy="24" r="15" fill="#c89878" />
          <path d="M35 22 Q38 8 50 8 Q62 8 65 22 Q58 14 50 15 Q42 14 35 22Z" fill="#241a12" />
          {/* helmet held in hand */}
          <circle cx="76" cy="86" r="13" fill={d.helmet} />
          {d.pattern !== "plain" && <path d="M72 74 Q76 72 80 74 L79 86 L73 86 Z" fill={d.helmetStripe} />}
          <path d="M65 84 Q76 80 87 84 L86 89 Q76 86 66 89 Z" fill="#10141c" />
        </g>
      )}
    </svg>
  );
}

interface Geom {
  pts: [number, number][]; // metres
  cum: number[]; // cumulative metres at each sample
  total: number;
  aiSpeed: number[]; // m/s target pace per sample (curvature based)
  cornerSpeed: number[]; // m/s raw corner pace per sample (no look-ahead)
  drsZone: boolean[]; // approximated DRS sections per sample
  lengthM: number;
  bounds: { minX: number; minY: number; w: number; h: number };
  path: string;
  name: string;
  // Estimated elevation (seeded, labelled in UI) + racing-line assist
  elevation: number[]; // metres above lap low point, per sample
  grade: number[]; // rise/run per sample
  relief: number; // total estimated relief, metres
  lineOffset: number[]; // racing-line lateral offset, metres
  lineZone: LineZone[]; // 0 green / 1 yellow / 2 red per sample
  linePts: [number, number][]; // racing-line points, metres
  corners: CornerInfo[];
}
const SAMPLES = 900;
const ROAD_HALF = 7.5; // metres

function buildGeom(outlineId: string): Geom | null {
  const outline = CIRCUITS[outlineId];
  if (!outline) return null;
  const raw = orientedOutlinePts(outlineId) ?? outline.pts;
  const segLen: number[] = [];
  let totalRaw = 0;
  for (let i = 0; i < raw.length; i++) {
    const a = raw[i] as [number, number];
    const b = raw[(i + 1) % raw.length] as [number, number];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    segLen.push(d);
    totalRaw += d;
  }
  const lengthM = outline.lengthM ?? 5000;
  const scale = lengthM / totalRaw; // metres per outline unit
  const pts: [number, number][] = [];
  let seg = 0;
  let segStart = 0;
  for (let i = 0; i < SAMPLES; i++) {
    const target = (i / SAMPLES) * totalRaw;
    while (seg < raw.length - 1 && segStart + (segLen[seg] ?? 0) < target) {
      segStart += segLen[seg] ?? 0;
      seg++;
    }
    const a = raw[seg] as [number, number];
    const b = raw[(seg + 1) % raw.length] as [number, number];
    const d = segLen[seg] ?? 1;
    const f = d === 0 ? 0 : (target - segStart) / d;
    pts.push([(a[0] + (b[0] - a[0]) * f) * scale, (a[1] + (b[1] - a[1]) * f) * scale]);
  }
  const cum: number[] = [0];
  for (let i = 1; i <= SAMPLES; i++) {
    const a = pts[i - 1] as [number, number];
    const b = pts[i % SAMPLES] as [number, number];
    cum.push((cum[i - 1] ?? 0) + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  // Curvature-based pace profile + approximated DRS (fast, straight) sections.
  const rawSpeed: number[] = [];
  for (let i = 0; i < SAMPLES; i++) {
    const a = pts[(i - 6 + SAMPLES) % SAMPLES] as [number, number];
    const b = pts[i] as [number, number];
    const c = pts[(i + 6) % SAMPLES] as [number, number];
    const v1 = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const v2 = Math.atan2(c[1] - b[1], c[0] - b[0]);
    let turn = Math.abs(v2 - v1);
    if (turn > Math.PI) turn = 2 * Math.PI - turn;
    rawSpeed.push(Math.max(16, Math.min(88, 88 - turn * 260)));
  }
  const aiSpeed = rawSpeed.map((_, i) => {
    let m = Infinity;
    for (let k = -14; k <= 30; k++) m = Math.min(m, rawSpeed[(i + k + SAMPLES) % SAMPLES] ?? 88);
    return m;
  });
  const drsZone = aiSpeed.map((v, i) => {
    if (v < 72) return false;
    let run = 0;
    for (let k = 0; k < 60; k++) if ((aiSpeed[(i + k) % SAMPLES] ?? 0) >= 72) run++;
    return run >= 45;
  });
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const pad = 60;
  const minX = Math.min(...xs) - pad;
  const minY = Math.min(...ys) - pad;
  const total = cum[SAMPLES] ?? lengthM;
  const elev = elevationProfile(outlineId, SAMPLES, total);
  const line = racingLine(pts, rawSpeed, total);
  const linePts: [number, number][] = pts.map((p, i) => {
    const a = pts[(i - 3 + SAMPLES) % SAMPLES] as [number, number];
    const b = pts[(i + 3) % SAMPLES] as [number, number];
    const heading = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const off = line.offset[i] as number;
    return [p[0] - Math.sin(heading) * off, p[1] + Math.cos(heading) * off];
  });
  return {
    pts,
    cum,
    total,
    aiSpeed,
    cornerSpeed: rawSpeed,
    drsZone,
    lengthM,
    bounds: { minX, minY, w: Math.max(...xs) - Math.min(...xs) + pad * 2, h: Math.max(...ys) - Math.min(...ys) + pad * 2 },
    path: pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ") + " Z",
    name: outline.name,
    elevation: elev.elevation,
    grade: elev.grade,
    relief: elev.relief,
    lineOffset: line.offset,
    lineZone: line.zone,
    linePts,
    corners: line.corners,
  };
}

function pointAtArc(geom: Geom, arc: number): { x: number; y: number; heading: number } {
  const pos = (((arc % 1) + 1) % 1) * SAMPLES;
  const i = Math.floor(pos) % SAMPLES;
  const j = (i + 1) % SAMPLES;
  const f = pos - Math.floor(pos);
  const a = geom.pts[i] as [number, number];
  const b = geom.pts[j] as [number, number];
  return {
    x: a[0] + (b[0] - a[0]) * f,
    y: a[1] + (b[1] - a[1]) * f,
    heading: Math.atan2(b[1] - a[1], b[0] - a[0]),
  };
}

function fmtTime(sec: number | null): string {
  if (sec === null || !Number.isFinite(sec)) return "—";
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return m > 0 ? `${m}:${s.toFixed(3).padStart(6, "0")}` : s.toFixed(3);
}

/** Speed + throttle/brake trace: this lap vs best lap (own samples). */
function LapTrace({ analysis, label, thisLap, bestLabel }: {
  analysis: LapAnalysis; label: string; thisLap: string; bestLabel: string;
}) {
  const W = 320;
  const H = 92;
  const cur = resampleTrace(analysis.current, 140);
  const bst = resampleTrace(analysis.best, 140);
  const maxSpeed = Math.max(120, ...cur.map((p) => p.speed), ...bst.map((p) => p.speed));
  const speedLine = (pts: { speed: number }[]) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"}${((i / (pts.length - 1)) * W).toFixed(1)},${(H - 26 - (p.speed / maxSpeed) * (H - 34)).toFixed(1)}`).join(" ");
  const pedalLine = (pts: { throttle: number; brake: number }[], key: "throttle" | "brake") =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"}${((i / (pts.length - 1)) * W).toFixed(1)},${(H - 2 - p[key] * 20).toFixed(1)}`).join(" ");
  return (
    <figure className="mt-2">
      <figcaption className="eyebrow">{label}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="mt-1 block w-full" role="img" aria-label={label}>
        {[1 / 3, 2 / 3].map((f) => (
          <line key={f} x1={f * W} y1={0} x2={f * W} y2={H} stroke="#2c2c35" strokeDasharray="3 3" />
        ))}
        <path d={speedLine(bst)} fill="none" stroke="#9b978c" strokeWidth={1.4} strokeDasharray="4 2" />
        <path d={speedLine(cur)} fill="none" stroke="#e10600" strokeWidth={1.8} />
        <path d={pedalLine(cur, "throttle")} fill="none" stroke="#2fbf71" strokeWidth={1.3} />
        <path d={pedalLine(cur, "brake")} fill="none" stroke="#ffd12e" strokeWidth={1.3} />
        <text x={2} y={10} fontSize={9} fill="#e10600" fontWeight={700}>{thisLap}</text>
        <text x={2} y={21} fontSize={9} fill="#9b978c" fontWeight={700}>{bestLabel}</text>
        <text x={W - 2} y={H - 14} fontSize={9} fill="#2fbf71" textAnchor="end">THR</text>
        <text x={W - 2} y={H - 3} fontSize={9} fill="#ffd12e" textAnchor="end">BRK</text>
      </svg>
    </figure>
  );
}

interface CarState {
  x: number; y: number; heading: number; vx: number; vy: number;
  steer: number; yawRate: number; arc: number;
  steerAngle?: number; // road-wheel angle from physics (visual)
  longAccel?: number; // previous-step longitudinal accel (load transfer)
  nearest: number; offTrack: boolean;
  lapStart: number | null; sectorStart: number | null; sector: number;
  lastLap: number | null; bestLap: number | null;
  sectors: (number | null)[]; lapCount: number;
  tyreWear: number; fuel: number; drsOpen: boolean; compound: Compound;
  damage: number; slip: number; brakePressure: number; gripState: "grip" | "under" | "over";
  lockup: boolean; wheelspin: number; gripG: number; aeroG: number; // 0..1 traction loss (feel polish)
  tyreTemp: number; // °C, arcade model (grip window ~95–112)
  elevation: number; // estimated metres at the car
  grade: number; // estimated rise/run at the car
}

export interface LapSample { t: number; x: number; y: number; h: number; e?: number }
export interface CompletedLap {
  outlineId: string;
  circuitName: string;
  lapTime: number;
  samples: LapSample[];
}
export interface RivalGhost {
  name: string;
  best: number;
  samples: LapSample[];
}

export function DriveMode({
  race,
  lang,
  forceOutlineId,
  rivalGhost,
  onLapComplete,
  remoteRef,
  onLocalState,
}: {
  race?: RaceData | null;
  lang: Lang;
  forceOutlineId?: string | null;
  rivalGhost?: RivalGhost | null;
  onLapComplete?: (lap: CompletedLap) => void;
  remoteRef?: { current: RemoteCarState | null };
  onLocalState?: (s: RemoteCarState) => void;
}) {
  const t = D[lang];
  const circuitOptions = useMemo(() => {
    const seen = new Map<string, string>();
    for (const [circuitId, outlineId] of Object.entries(CIRCUIT_OUTLINE)) {
      const o = CIRCUITS[outlineId];
      if (o && !seen.has(outlineId)) seen.set(outlineId, `${o.name} (${circuitId.replace(/_/g, " ")})`);
    }
    return [...seen.entries()].map(([id, label]) => ({ id, label })).sort((a, b) => a.label.localeCompare(b.label));
  }, []);
  // Race data is optional: Drive must work before/without the race API
  // (offline first load) — it only picks the default circuit.
  const defaultOutline = (race ? CIRCUIT_OUTLINE[race.race.circuitId] : undefined) ?? "ae-2009";
  const [outlineId, setOutlineId] = useState(forceOutlineId ?? defaultOutline);
  useEffect(() => {
    if (forceOutlineId) setOutlineId(forceOutlineId);
  }, [forceOutlineId]);
  const [view3d, setView3d] = useState(true); // 3D chase is the Drive default (2D toggle remains); phone auto-quality keeps it smooth
  const onLapRef = useRef(onLapComplete);
  onLapRef.current = onLapComplete;
  const lapClockRef = useRef<number | null>(null);
  const geom = useMemo(() => buildGeom(outlineId), [outlineId]);
  // Expected AI lap from the pace profile integral (adaptive AI anchor).
  const aiProfileLap = useMemo(() => {
    if (!geom) return 90;
    const ds = geom.total / SAMPLES;
    return geom.aiSpeed.reduce((acc, v) => acc + ds / Math.max(12, v), 0);
  }, [geom]);
  // 2D trees: clustered + rejection-sampled so none lands on another
  // part of the circuit (parallel legs / hairpins).
  const trees2d = useMemo(() => {
    if (!geom) return [] as { x: number; y: number; r: number }[];
    let seed = 987654;
    const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
    const out: { x: number; y: number; r: number }[] = [];
    for (let attempt = 0; attempt < 900 && out.length < 130; attempt++) {
      const pt = pointAtArc(geom, rand());
      const side = rand() > 0.5 ? 1 : -1;
      const off = side * (27 + rand() * 66);
      const ax = pt.x - Math.sin(pt.heading) * off;
      const ay = pt.y + Math.cos(pt.heading) * off;
      const cluster = 2 + Math.floor(rand() * 3);
      for (let k = 0; k < cluster && out.length < 130; k++) {
        const x = ax + (rand() - 0.5) * 22;
        const y = ay + (rand() - 0.5) * 22;
        let clear = true;
        for (let i = 0; i < geom.pts.length; i += 4) {
          const q = geom.pts[i] as [number, number];
          if (Math.hypot(q[0] - x, q[1] - y) < 19) { clear = false; break; }
        }
        if (clear) out.push({ x, y, r: 4.2 + rand() * 4.6 });
      }
    }
    return out;
  }, [geom]);

  // 2D overlays prebuilt per circuit: racing line split by zone colour,
  // hill shading split uphill/downhill (estimated elevation).
  const overlayPaths = useMemo(() => {
    if (!geom) return { line: ["", "", ""], up: "", down: "", elevProfile: "" };
    const line = ["", "", ""];
    let up = "";
    let down = "";
    for (let i = 0; i < SAMPLES; i++) {
      const a = geom.linePts[i] as [number, number];
      const b = geom.linePts[(i + 1) % SAMPLES] as [number, number];
      const zone = geom.lineZone[i] as number;
      line[zone] += `M${a[0].toFixed(1)},${a[1].toFixed(1)} L${b[0].toFixed(1)},${b[1].toFixed(1)} `;
      if (i % 2 === 0) {
        const p = geom.pts[i] as [number, number];
        const q = geom.pts[(i + 2) % SAMPLES] as [number, number];
        const g = geom.grade[i] as number;
        const seg = `M${p[0].toFixed(1)},${p[1].toFixed(1)} L${q[0].toFixed(1)},${q[1].toFixed(1)} `;
        if (g > 0.012) up += seg;
        else if (g < -0.012) down += seg;
      }
    }
    const maxE = Math.max(1, geom.relief);
    const elevProfile = geom.elevation
      .filter((_, i) => i % 6 === 0)
      .map((e, i, arr) => `${i === 0 ? "M" : "L"}${((i / (arr.length - 1)) * 100).toFixed(1)},${(26 - (e / maxE) * 22).toFixed(1)}`)
      .join(" ");
    return { line, up, down, elevProfile };
  }, [geom]);

  const [design, setDesign] = useState<CarDesign>(() => {
    let initial: CarDesign = DEFAULT_CAR;
    try {
      const saved = window.localStorage.getItem("f1-custom-car");
      if (saved) initial = { ...DEFAULT_CAR, ...(JSON.parse(saved) as Partial<CarDesign>) };
    } catch { /* ignore */ }
    // QA hook: ?era=1970s (any CAR_ERAS id) + ?aiEras=mixed preselect
    // an era for screenshots; not written to storage on load.
    try {
      const params = new URLSearchParams(window.location.search);
      const qaEra = params.get("era");
      if (qaEra && CAR_ERAS.some((e) => e.id === qaEra)) initial = { ...initial, era: qaEra as CarEra };
      if (params.get("aiEras") === "mixed") initial = { ...initial, aiMixedEras: true };
    } catch { /* ignore */ }
    return initial;
  });
  const updateDesign = (patch: Partial<CarDesign>) => {
    setDesign((prev) => {
      const next = { ...prev, ...patch };
      try { window.localStorage.setItem("f1-custom-car", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  const [followCam, setFollowCam] = useState(true);
  const [opponentsOn, setOpponentsOn] = useState(true);
  const [ghostOn, setGhostOn] = useState(true);
  const [rainOn, setRainOn] = useState(false);
  const optsRef = useRef({ opponents: true, ghost: true, rain: false });
  optsRef.current = { opponents: opponentsOn, ghost: ghostOn, rain: rainOn };
  const aiRef = useRef<AiCar[]>([]);
  // Physical safety car, rendered via the AI-car path in 2D/3D with a
  // special livery + roof lights (safetyCar flag). Kept OUT of aiRef so
  // standings/classification/collisions never count it as a racer.
  const safetyCarRef = useRef<{ arc: number; lane: number; code: string; color: string; compound: Compound; safetyCar: boolean } | null>(null);
  // --- Race Weekend + graphics + fullscreen state ---
  const [mode, setMode] = useState<"free" | "weekend">("free");
  const [phase, setPhaseState] = useState<Phase>("idle");
  const [difficulty, setDifficulty] = useState<keyof typeof DIFF_MULT>("medium");
  const [raceLaps, setRaceLaps] = useState(5);
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("day");
  const [quality, setQualityState] = useState<Quality>(() => loadSettings().quality);
  const setQuality = (q: Quality) => { setQualityState(q); saveSettings({ quality: q }); };
  const [lights, setLights] = useState(0);
  const [flag, setFlagState] = useState<Flag>("green");
  const [radio, setRadio] = useState<string>("");
  const [radioVoice, setRadioVoice] = useState<boolean>(() => { try { return window.localStorage.getItem("f1-radio-voice") === "1"; } catch { return false; } });
  const radioVoiceRef = useRef(radioVoice);
  radioVoiceRef.current = radioVoice;
  const [reactionMs, setReactionMs] = useState<number | null>(null);
  const lightsOutAtRef = useRef<number | null>(null);
  const [quali, setQuali] = useState<{ code: string; color: string; time: number | null }[]>([]);
  const [classification, setClassification] = useState<{ code: string; color: string; gap: string; points: number }[]>([]);
  const [careerPoints, setCareerPoints] = useState<number>(() => {
    try { return Number(window.localStorage.getItem("f1-career-points") ?? 0) || 0; } catch { return 0; }
  });
  const [pitQueued, setPitQueued] = useState<Compound | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [portrait, setPortrait] = useState(false);
  const [immersive, setImmersive] = useState(false);
  const [paused, setPausedState] = useState(false);
  const pausedRef = useRef(false);
  const setPaused = (v: boolean) => { pausedRef.current = v; setPausedState(v); };
  const [cameraMode, setCameraMode] = useState<"chase" | "cockpit" | "nose" | "tv" | "pod">("chase");
  const cockpit = cameraMode === "cockpit";
  const setCockpit = (v: boolean | ((c: boolean) => boolean)) =>
    setCameraMode((m) => {
      const next = typeof v === "function" ? (v as (c: boolean) => boolean)(m === "cockpit") : v;
      return next ? "cockpit" : "chase";
    });
  // Refs so the []-deps keyboard handler and the fullscreen CAM button
  // always cycle from the current mode (not the first render's).
  const cameraModeRef = useRef(cameraMode);
  cameraModeRef.current = cameraMode;
  const followCamRef = useRef(followCam);
  followCamRef.current = followCam;
  const cycleCamera = () => {
    const m = cameraModeRef.current;
    // From the 2D full-track view the first tap returns to follow cam.
    if (m === "chase" && !followCamRef.current) { setFollowCam(true); return; }
    const next = m === "chase" ? "cockpit" : m === "cockpit" ? "nose" : m === "nose" ? "pod" : m === "pod" ? "tv" : "chase";
    if (next === "chase") setFollowCam(true);
    setCameraMode(next);
  };
  const [mirrorOn, setMirrorOnState] = useState<boolean>(() => {
    const saved = loadSettings().mirror;
    if (saved !== null) return saved;
    // Phone default OFF: the mirror strip blocked the centre of the
    // screen (Ko Han's real-phone screenshot, 2026-12-25).
    return !(window.matchMedia("(pointer: coarse)").matches || window.innerHeight < 500);
  });
  const mirrorRef = useRef(false);
  const setMirrorOn = (v: boolean) => {
    mirrorRef.current = v;
    setMirrorOnState(v);
    saveSettings({ mirror: v });
  };
  // Driving coach: compact toast advice (braking/corner/tyres/pit),
  // optional Web Speech voice. Toggleable, never blocks the centre view.
  const [coachOn, setCoachOnState] = useState<boolean>(() => loadSettings().coach);
  const [coachVoice, setCoachVoiceState] = useState<boolean>(() => loadSettings().coachVoice);
  const [coachMsg, setCoachMsg] = useState<string>("");
  const coachRef = useRef({ on: true, voice: false, last: {} as Record<string, number>, hideAt: 0 });
  mirrorRef.current = mirrorOn;
  coachRef.current.on = coachOn;
  coachRef.current.voice = coachVoice;
  // Coach toggle speaks an audible test inside the tap (2026-12-27,
  // Ko Han: coach phone doesn't work): a silent unlock proved
  // nothing. Duck hook is set first so the engine dips under the
  // test; if nothing actually starts, toast says so plainly.
  const coachTest = () => {
    voiceQueue.setDuckHook((on) => engineRef.current?.setDuck(on));
    voiceQueue.speakTest(feelRef.current.coachVolume, (ok) => {
      if (!ok) showSoundToast(lang === "my"
        ? "Coach အသံ မကြားရပါ — media volume တင်ပြီး Test coach voice ထပ်နှိပ်ပါ။"
        : "No coach sound heard — raise media volume, then tap Test coach voice.");
    });
  };
  const setCoachOn = (v: boolean) => {
    setCoachOnState(v);
    if (!v) { setCoachMsg(""); voiceQueue.cancelAll(); }
    else if (coachRef.current.voice) coachTest();
    saveSettings({ coach: v });
  };
  const setCoachVoice = (v: boolean) => {
    setCoachVoiceState(v);
    if (v) coachTest();
    else voiceQueue.cancelAll();
    saveSettings({ coachVoice: v });
  };
  // Driving assists + feel (shared settings record with Settings page)
  const [feel, setFeelState] = useState<F1Settings>(() => loadSettings());
  const feelRef = useRef(feel);
  feelRef.current = feel;
  const batterySaverEffRef = useRef(false);
  const fpsCapEffRef = useRef<30 | 60>(60);
  const updateFeel = (patch: Partial<F1Settings>) => setFeelState(saveSettings(patch));
  // Resolved thermal/perf settings (phone defaults: battery saver
  // on, 30 fps cap \u2014 see settings.ts).
  const batterySaverEff = effectiveBatterySaver(feel);
  const fpsCapEff = effectiveFpsCap(feel);
  batterySaverEffRef.current = batterySaverEff;
  fpsCapEffRef.current = fpsCapEff;
  // Photo mode: pause + orbit camera + hidden HUD + PNG save
  const [photoMode, setPhotoModeState] = useState(false);
  const photoModeRef = useRef(false);
  photoModeRef.current = photoMode;
  const photoRef = useRef<{
    capture: (() => string | null) | null;
    orbit: { az: number; el: number; dist: number };
    wasPaused: boolean;
  }>({ capture: null, orbit: { az: 0, el: 0.32, dist: 15 }, wasPaused: false });
  const svgRef = useRef<SVGSVGElement>(null);
  const photoToggleRef = useRef<() => void>(() => {});
  // Own-lap analysis panel (after each timed lap)
  const [analysis, setAnalysis] = useState<LapAnalysis | null>(null);
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const telemetryRef = useRef<TelemetrySample[]>([]);
  const telemetryAtRef = useRef(0);
  const bestTelemetryRef = useRef<{ samples: TelemetrySample[]; time: number } | null>(null);
  const pedalRef = useRef({ throttle: 0 });
  // Lap analysis is per-circuit: clear traces when the circuit changes.
  useEffect(() => {
    telemetryRef.current = [];
    bestTelemetryRef.current = null;
    setAnalysis(null);
    setAnalysisOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outlineId]);
  const [tiltOn, setTiltOn] = useState(false);
  const tiltRef = useRef({ on: false, steer: 0, zero: null as number | null });
  const hapticsOn = feel.haptics;
  const hapticsRef = useRef(true);
  hapticsRef.current = hapticsOn;
  const lastBuzzRef = useRef(0);
  // Haptic patterns: kerb = short double-tap buzz, engine = tiny tick
  // at high rpm, lockup = stutter, collision = long thump (force:
  // bypasses the rate limit so impacts always land).
  const buzz = (pattern: number | number[], force = false) => {
    if (!hapticsRef.current) return;
    const now = performance.now();
    if (!force && now - lastBuzzRef.current < 95) return;
    lastBuzzRef.current = now;
    try { navigator.vibrate?.(pattern); } catch { /* unsupported */ }
  };
  const buzzRef = useRef(buzz);
  buzzRef.current = buzz;
  const [autoWeather, setAutoWeather] = useState(true); // dynamic weather on by default (toggle in controls)
  const autoWeatherRef = useRef(false);
  autoWeatherRef.current = autoWeather;
  const [setup, setSetupState] = useState<Setup>(() => {
    try {
      const raw = window.localStorage.getItem("f1-setup");
      if (raw) return { wing: 5, pressure: 23, brakeBalance: 56, ...(JSON.parse(raw) as Partial<Setup>) };
    } catch { /* ignore */ }
    return { wing: 5, pressure: 23, brakeBalance: 56 };
  });
  const setupRef = useRef(setup);
  setupRef.current = setup;
  const updateSetup = (patch: Partial<Setup>) => {
    setSetupState((prev) => {
      const next = { ...prev, ...patch };
      try { window.localStorage.setItem("f1-setup", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };
  const designRef = useRef(design);
  designRef.current = design;
  const onLocalStateRef = useRef(onLocalState);
  onLocalStateRef.current = onLocalState;
  const lastSendRef = useRef(0);
  const immersiveRef = useRef<HTMLDivElement>(null);
  const brakingRef = useRef(false);
  const throttleRef = useRef(false);
  const skidRef = useRef<{ x1: number; y1: number; x2: number; y2: number }[]>([]);
  const weekendRef = useRef({
    mode: "free" as "free" | "weekend", phase: "idle" as Phase, difficulty: "medium" as keyof typeof DIFF_MULT,
    raceLaps: 5, playerDist: 0, prevArc: 0.992, penalties: 0, warnings: 0, warnCooldown: 0,
    flag: "green" as Flag, flagUntil: 0, nextFlagAt: Infinity, raceStart: 0, jumpStart: false,
    pitTimer: 0, pitQueued: null as Compound | null, pitPending: null as Compound | null, finished: false, gridOrder: [] as string[],
    pitPhase: "none" as PitPhase, playerPitted: false, pitSpeedChecked: false,
    scPhase: "off" as ScPhase, scDist: 0, scArc: 0, scSpeed: 0, scLane: PIT_LANE_OFFSET, scAnnouncedIn: false, restartUntil: 0,
    frozenOrder: [] as string[], yellowAhead: [] as string[], yellowWarned: false,
    giveBack: null as null | { code: string; until: number },
    adaptiveFactor: 1, cleanLaps: [] as number[], lapDirty: false,
    onFormationDone: null as null | (() => void), offTrackPrev: false, qualiBest: null as number | null,
    nextWeatherAt: Infinity, collisionCooldown: 0, kerbBuzzAt: 0, weatherWarned: false,
    slipstream: 0, drsTrain: 0, weaveHeat: 0, lastSteerSign: 0,
  });
  // Immersion overlays: pit mini-game, weather call, podium, grid
  // walk, start sequence.
  const [pitGame, setPitGame] = useState<{ step: number; results: string[]; startedAt: number } | null>(null);
  const pitGameRef = useRef(pitGame);
  pitGameRef.current = pitGame;
  const [weatherPrompt, setWeatherPrompt] = useState<{ toRain: boolean } | null>(null);
  const [podiumShow, setPodiumShow] = useState(false);
  const [gridWalk, setGridWalk] = useState(false);
  const [gridSel, setGridSel] = useState<string | null>(null);
  const [startStage, setStartStage] = useState(0);
  const [startSeq, setStartSeq] = useState<boolean>(() => {
    try {
      if (!loadSettings().startSequence) return false;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
      if (window.sessionStorage.getItem("f1-start-seq-done") === "1") return false;
    } catch { /* show it */ }
    return true;
  });
  const [myVoice, setMyVoice] = useState<boolean>(() => hasMyanmarVoice());
  useEffect(() => {
    const check = () => setMyVoice(hasMyanmarVoice());
    check();
    try { window.speechSynthesis?.addEventListener?.("voiceschanged", check); } catch { /* noop */ }
    return () => { try { window.speechSynthesis?.removeEventListener?.("voiceschanged", check); } catch { /* noop */ } };
  }, []);
  const pitTapRef = useRef<() => void>(() => {});
  const dashRef = useRef({ gear: "N", speedKmh: 0, rpm: 0, redline: 13600, drs: false });
  const hapticFxRef = useRef({ gear: 0, engineAt: 0, lockAt: 0 });
  weekendRef.current.mode = mode;
  weekendRef.current.difficulty = difficulty;
  weekendRef.current.raceLaps = raceLaps;
  const setPhase = (ph: Phase) => { weekendRef.current.phase = ph; setPhaseState(ph); };
  const setFlag = (f: Flag) => { weekendRef.current.flag = f; setFlagState(f); };
  const pushRadio = (en: string, my: string, priority?: VoicePriority) => {
    const msg = lang === "my" ? my : en;
    setRadio(msg);
    if (radioVoiceRef.current) {
      // Priority: flags/penalties/contact interrupt; pit/lap/position
      // queue; the rest is low. One queue with the coach, engine ducks.
      const pri: VoicePriority = priority ?? (
        /red flag|safety car|yellow|penalty|contact|barrier|lights out|jump start/i.test(en) ? 3
        : /box|pit|lap|position|green|rain|drying|formation|grid|podium|chequered/i.test(en) ? 2
        : 1
      );
      const short = (x: string) => {
        const first = x.split(/(?<=[.!?])\s/)[0] ?? x;
        return first.length > 70 ? `${first.slice(0, 67)}...` : first;
      };
      voiceQueue.say({
        en: short(en), my: short(my), lang, priority: pri,
        volume: feelRef.current.coachVolume,
        key: `radio-${en.slice(0, 28)}`,
        cooldownMs: pri >= 3 ? 2500 : 7000,
      });
    }
  };
  useEffect(() => {
    const onFs = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      // Force a layout pass so the 3D ResizeObserver + 2D viewBox settle
      // after the fullscreen/orientation size change (Xiaomi/Android).
      window.setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
    };
    document.addEventListener("fullscreenchange", onFs);
    const mq = window.matchMedia("(orientation: portrait) and (pointer: coarse)");
    const onMq = () => setPortrait(mq.matches);
    onMq();
    mq.addEventListener?.("change", onMq);
    const onOrient = () => {
      onMq();
      window.setTimeout(() => window.dispatchEvent(new Event("resize")), 120);
    };
    window.addEventListener("orientationchange", onOrient);
    // visualViewport tracks the real visible height when the Android
    // browser chrome shows/hides — feed it to CSS as --drive-vh.
    const vv = window.visualViewport;
    const onVv = () => {
      const el = immersiveRef.current;
      if (el && vv) el.style.setProperty("--drive-vh", `${Math.round(vv.height)}px`);
    };
    onVv();
    vv?.addEventListener("resize", onVv);
    vv?.addEventListener("scroll", onVv);
    const onGesture = (e: Event) => { if (document.fullscreenElement || immersiveRef.current?.classList.contains("drive-immersive-on")) e.preventDefault(); };
    document.addEventListener("gesturestart", onGesture);
    return () => {
      document.removeEventListener("fullscreenchange", onFs);
      mq.removeEventListener?.("change", onMq);
      window.removeEventListener("orientationchange", onOrient);
      vv?.removeEventListener("resize", onVv);
      vv?.removeEventListener("scroll", onVv);
      document.removeEventListener("gesturestart", onGesture);
    };
  }, []);
  // Lock page scroll while immersive/fullscreen so pedals never scroll it.
  useEffect(() => {
    if (!immersive && !isFullscreen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [immersive, isFullscreen]);
  const toggleFullscreen = async () => {
    if (immersive) { setImmersive(false); return; }
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        try { (screen.orientation as ScreenOrientation & { unlock?: () => void }).unlock?.(); } catch { /* noop */ }
      } else if (immersiveRef.current && document.fullscreenEnabled) {
        await immersiveRef.current.requestFullscreen({ navigationUI: "hide" } as FullscreenOptions);
        try {
          await (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }).lock?.("landscape");
        } catch { /* landscape lock unsupported — portrait stays playable */ }
      } else {
        // Fullscreen API unavailable (some Android webviews): immersive
        // fixed overlay sized to the visual viewport instead.
        setImmersive(true);
      }
    } catch {
      setImmersive(true); // API rejected (gesture/policy) — fallback overlay
    }
  };
  // Tilt steering (deviceorientation) with permission + calibration.
  useEffect(() => {
    if (!tiltOn) { tiltRef.current.on = false; tiltRef.current.steer = 0; return; }
    tiltRef.current.on = true;
    const onTilt = (e: DeviceOrientationEvent) => {
      const angle = (screen.orientation?.angle ?? 0);
      const raw = angle === 90 ? (e.beta ?? 0) : angle === -90 || angle === 270 ? -(e.beta ?? 0) : (e.gamma ?? 0);
      if (tiltRef.current.zero === null) { tiltRef.current.zero = raw; tiltRef.current.steer = 0; }
      const delta = raw - tiltRef.current.zero;
      // 32deg to full lock (was 24: twitchy) + low-pass so hand
      // tremor / sensor noise does not snake the car (2026-12-27).
      const target = Math.max(-1, Math.min(1, delta / 32));
      tiltRef.current.steer += (target - tiltRef.current.steer) * 0.35;
    };
    window.addEventListener("deviceorientation", onTilt);
    return () => window.removeEventListener("deviceorientation", onTilt);
  }, [tiltOn]);
  const enableTilt = async () => {
    if (tiltOn) { setTiltOn(false); return; }
    try {
      const DOE = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
      if (typeof DOE.requestPermission === "function") {
        const res = await DOE.requestPermission();
        if (res !== "granted") { pushRadio(t.tiltDenied, t.tiltDenied); return; }
      }
    } catch { pushRadio(t.tiltDenied, t.tiltDenied); return; }
    tiltRef.current.zero = null;
    setTiltOn(true);
  };
  // Coach engine: checks the car 2x/second, one tip at a time with
  // per-tip cooldowns so it never nags. Arcade advice from the same
  // curvature pace model the AI uses — labelled as coaching, not telemetry.
  useEffect(() => {
    const timer = window.setInterval(() => {
      const st = coachRef.current;
      if (!st.on) return;
      const car = carRef.current;
      if (!car || !geom || pausedRef.current) return;
      const now = Date.now();
      if (coachMsg && now > st.hideAt) setCoachMsg("");
      const speed = Math.hypot(car.vx, car.vy);
      // Toast keeps the full advice; SPOKEN line is <=5 words, no
      // symbols/numbers (2026-12-27: long lines were unclear on
      // laptop and buried on phone). Cooldown is consumed only
      // when the voice queue accepts the line (or voice is off and
      // the toast stands alone) — a rejected line retries next
      // check instead of going silent for its whole cooldown.
      const say = (key: string, en: string, my: string, cooldownMs: number,
        priority: VoicePriority = 1, spokenEn?: string, spokenMy?: string) => {
        if (now - (st.last[key] ?? 0) < cooldownMs) return false;
        st.hideAt = now + 3200;
        setCoachMsg(lang === "my" ? my : en);
        if (st.voice) {
          const accepted = voiceQueue.say({
            en: spokenEn ?? en, my: spokenMy ?? my, lang, priority,
            volume: feelRef.current.coachVolume,
            key: `coach-${key}`, cooldownMs,
            onError: () => { delete st.last[key]; },
          });
          if (!accepted) return false;
        }
        st.last[key] = now;
        return true;
      };
      if (speed > 8 && !st.last.welcome) {
        if (say("welcome", "Coach on — brake straight, turn, throttle out.", "နည်းပြ ဖွင့်ပြီ — ဖြောင့်ဖြောင့် brake၊ ကွေ့၊ throttle ပေး။", 999999999, 1, "Coach on.", "နည်းပြ ဖွင့်ပြီ။")) return;
      }
      if (car.offTrack && speed > 6) {
        if (say("off", "Off track — lift off, rejoin slowly.", "Track ပြင်ပ — throttle လျှော့၊ ဖြည်းဖြည်း ပြန်ဝင်။", 9000, 2, "Off track. Lift off.", "Track ပြင်ပ။ Throttle လျှော့။")) return;
      }
      if (car.gripState === "under" && speed > 14) {
        if (say("under", "Understeer — ease steering, brake earlier.", "Understeer — steering လျှော့၊ စောစော brake နင်း။", 12000, 2, "Understeer. Less steering.", "Understeer။ Steering လျှော့။")) return;
      }
      if (car.gripState === "over" && speed > 9) {
        if (say("over", "Oversteer — ease throttle, steer into it gently.", "Oversteer — throttle လျှော့၊ steering ဖြည်းဖြည်း ပြန်လှည့်။", 12000, 2, "Oversteer. Less power.", "Oversteer။ Throttle လျှော့။")) return;
      }
      // Braking point: pace target ~2.4s ahead much slower than now.
      if (speed > 34 && !car.offTrack) {
        const aheadM = speed * 2.4;
        const aheadIdx = (car.nearest + Math.round((aheadM / geom.total) * SAMPLES)) % SAMPLES;
        let minAhead = Infinity;
        for (let k = 0; k < 26; k++) {
          minAhead = Math.min(minAhead, geom.aiSpeed[(aheadIdx + k) % SAMPLES] ?? Infinity);
        }
        if (minAhead < speed * 0.58) {
          const targetKmh = Math.round(minAhead * 3.6);
          if (say("brake", `Braking point — aim ~${targetKmh} km/h. Brake straight, then turn.`, `Braking point — ${targetKmh} km/h ခန့်အထိ လျှော့၊ ဖြောင့်ဖြောင့် brake ပြီးမှ ကွေ့။`, 11000, 1, "Brake now.", "အခု brake နင်း။")) return;
        }
      }
      if (car.drsOpen && speed > 40) {
        if (say("drs", "DRS open — use the straight.", "DRS ပွင့်ပြီ — straight ကို အသုံးချ။", 20000, 1, "DRS open.", "DRS ပွင့်ပြီ။")) return;
      }
      if (car.tyreWear > 68) {
        if (say("tyres", `Tyre wear ${Math.round(car.tyreWear)}% — pit window is open, fresh tyres will be much faster.`, `Tyre wear ${Math.round(car.tyreWear)}% — pit ဝင်ရန် အချိန်ကောင်းပြီ၊ tyre အသစ်က ပိုမြန်မည်။`, 30000, 1, "Tyres worn. Box soon.", "Tyre စားပြီ။ Pit ဝင်။")) return;
      }
      if (car.fuel < 18 && car.fuel > 0) {
        if (say("fuel", `Fuel ${Math.round(car.fuel)}% — plan a pit stop soon.`, `ဆီ ${Math.round(car.fuel)}% — မကြာမီ pit ဝင်ရန် စီစဉ်ထား။`, 30000, 1, "Fuel low. Box soon.", "ဆီ နည်းပြီ။ Pit ဝင်။")) return;
      }
      if (car.damage > 32) {
        if (say("damage", `Damage ${Math.round(car.damage)}% — pit to repair the wing and regain grip.`, `ပျက်စီးမှု ${Math.round(car.damage)}% — wing ပြင်ရန် pit ဝင်၊ grip ပြန်ရမည်။`, 30000, 2, "Damage high. Box soon.", "Damage များပြီ။ Pit ဝင်။")) return;
      }
      if (car.lockup && speed > 20) {
        if (say("lockup", "Lock-up — ease brake, then squeeze again.", "Lock-up — brake နည်းနည်း လျှော့ပြီး ပြန်ဖိ။", 14000, 2, "Lock up. Ease brake.", "Lock-up။ Brake လျှော့။")) return;
      }
      if (car.tyreTemp > 118 && speed > 20) {
        if (say("tyreHot", `Tyres overheating at ${Math.round(car.tyreTemp)} degrees — back off for a corner or two.`, `Tyre အပူလွန်နေပြီ ${Math.round(car.tyreTemp)}°C — corner တစ်ခု နှစ်ခု လျှော့မောင်း။`, 26000, 1, "Tyres hot. Back off.", "Tyre ပူပြီ။ လျှော့မောင်း။")) return;
      }
      // Gap call (weekend): nearest car ahead/behind, every ~35 s.
      {
        const wk2 = weekendRef.current;
        if (wk2.mode === "weekend" && wk2.phase === "race" && aiRef.current.length > 0) {
          const ahead = aiRef.current.filter((a) => a.dist > wk2.playerDist).sort((a, b) => a.dist - b.dist)[0];
          const behind = aiRef.current.filter((a) => a.dist < wk2.playerDist).sort((a, b) => b.dist - a.dist)[0];
          const gapS = (m: number) => Math.max(0.1, m / Math.max(18, speed)).toFixed(1);
          if (ahead && ahead.dist - wk2.playerDist < 130) {
            if (say("gapAhead", `Gap ahead: ${ahead.code}, ${gapS(ahead.dist - wk2.playerDist)} seconds. DRS train if you stay close.`, `ရှေ့ gap: ${ahead.code}၊ ${gapS(ahead.dist - wk2.playerDist)} စက္ကန့်။ အနီးကပ်နေရင် DRS train ရမည်။`, 35000, 0, "Car ahead. Close gap.", "ရှေ့မှာ ကားရှိသည်။")) return;
          } else if (behind && wk2.playerDist - behind.dist < 90) {
            if (say("gapBehind", `${behind.code} is ${gapS(wk2.playerDist - behind.dist)} seconds behind — defend the inside.`, `${behind.code} က ${gapS(wk2.playerDist - behind.dist)} စက္ကန့် နောက်မှာ — inside ကို ကာကွယ်။`, 35000, 0, "Car behind. Defend inside.", "နောက်မှာ ကားရှိသည်။")) return;
          }
        }
      }
      // Lap call: last lap vs best.
      if (car.lastLap !== null && car.bestLap !== null && speed > 25) {
        const diff = car.lastLap - car.bestLap;
        if (say("lapCall", diff <= 0.05 ? "That was your best lap — keep this rhythm." : `Last lap ${diff.toFixed(1)} seconds off your best — clean exits gain it back.`,
          diff <= 0.05 ? "အဲဒါ best lap ပဲ — ဒီ rhythm ဆက်ထား။" : `နောက် lap က best ထက် ${diff.toFixed(1)} စက္ကန့် နှေးသည် — corner exit သန့်ရင် ပြန်ရမည်။`, 45000, 0,
          diff <= 0.05 ? "Best lap. Keep rhythm." : "Clean exits gain time.",
          diff <= 0.05 ? "Best lap ပဲ။" : "Exit သန့်အောင် မောင်း။")) return;
      }
    }, 500);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geom, lang, coachMsg]);
  const ghostRef = useRef<{ samples: LapSample[]; best: number } | null>(null);
  const lapSamplesRef = useRef<LapSample[]>([]);
  const [zoomW, setZoomW] = useState(210);
  const [soundOn, setSoundOnState] = useState<boolean>(() => loadSettings().sound);
  // audioReady = AudioContext really "running". Persisted soundOn
  // alone does NOT mean audible: Android/iOS keep a context created
  // outside a tap gesture "suspended" (the 2026-12-25 phone bug —
  // sound was saved ON, the mount effect started it, silence).
  const [audioReady, setAudioReadyState] = useState(false);
  const [soundToast, setSoundToast] = useState("");
  const [towerOpen, setTowerOpen] = useState(false);
  const soundOnRef = useRef(soundOn);
  soundOnRef.current = soundOn;
  const audioReadyRef = useRef(false);
  const setAudioReady = (v: boolean) => { audioReadyRef.current = v; setAudioReadyState(v); };
  const soundToastTimerRef = useRef(0);
  const showSoundToast = (msg: string) => {
    setSoundToast(msg);
    window.clearTimeout(soundToastTimerRef.current);
    soundToastTimerRef.current = window.setTimeout(() => setSoundToast(""), 5200);
  };
  const engineRef = useRef<EngineSound | null>(null);
  const ensureEngine = (): EngineSound => {
    if (!engineRef.current) {
      engineRef.current = new EngineSound();
      engineRef.current.onStateChange = (state) => {
        setAudioReady(state === "running" && soundOnRef.current);
      };
    }
    return engineRef.current;
  };
  // Unlock engine + coach speech. Call ONLY synchronously inside a
  // tap/click/pointer handler (autoplay policy). Toasts the result.
  const unlockAudio = (testPhrase = false) => {
    const engine = ensureEngine();
    const s = loadSettings();
    engine.setVolume(s.volume);
    engine.setSpatial(feelRef.current.spatialSound);
    voiceQueue.setDuckHook((on) => engineRef.current?.setDuck(on));
    // Coach test phrase in same gesture: proves TTS audible on Android.
    const ttsOk = testPhrase
      ? voiceQueue.speakTest(feelRef.current.coachVolume, (ok) => {
          if (!ok) showSoundToast(lang === "my" ? "Coach အသံ မကြားရပါ — media volume တင်ပြီး Test coach voice နှိပ်ပါ။" : "No coach sound heard — raise media volume, then tap Test coach voice.");
        })
      : voiceQueue.unlock();
    if (testPhrase && !ttsOk) showSoundToast(lang === "my" ? "ဒီ browser မှာ coach အသံ (TTS) မရပါ — toast စာပဲ ပြမည်။ Chrome မှာ ဖွင့်ကြည့်ပါ။" : "Coach voice (TTS) unavailable in this browser — text toasts only. Try Chrome.");
    void engine.unlock().then((ok) => {
      setAudioReady(ok && soundOnRef.current);
      showSoundToast(ok ? t.soundToastOn : t.soundToastBlocked);
    });
  };
  // One clear SOUND ON/OFF switch for engine + tyres + coach +
  // engineer voice (three separate buried toggles, all default off,
  // was why nothing was heard). Persisted in settings.
  const toggleSound = () => {
    if (soundOn && audioReadyRef.current) {
      setSoundOnState(false);
      setCoachVoiceState(false);
      setRadioVoice(false);
      try { window.localStorage.setItem("f1-radio-voice", "0"); } catch { /* noop */ }
      setFeelState(saveSettings({ sound: false, coachVoice: false }));
      voiceQueue.cancelAll();
      voiceQueue.setDuckHook(null);
      engineRef.current?.stop();
      setAudioReady(false);
      showSoundToast(t.soundToastOff);
      return;
    }
    // Off -> on, or saved-on-but-blocked -> unlock (never toggle off
    // on the tap that was meant to make it audible).
    const s = loadSettings();
    const volume = s.volume < 0.3 ? 0.8 : s.volume;
    const coachVolume = s.coachVolume < 0.5 ? 0.9 : s.coachVolume;
    setSoundOnState(true);
    soundOnRef.current = true;
    setCoachVoiceState(true);
    setRadioVoice(true);
    try { window.localStorage.setItem("f1-radio-voice", "1"); } catch { /* noop */ }
    setFeelState(saveSettings({ sound: true, coachVoice: true, volume, coachVolume }));
    unlockAudio(true);
  };
  // Saved ON from a previous visit: do not create the context on
  // mount (it would be suspended); tell the driver one tap is needed.
  const soundHintShownRef = useRef(false);
  useEffect(() => {
    if (soundHintShownRef.current) return;
    soundHintShownRef.current = true;
    if (loadSettings().sound) showSoundToast(t.soundToastTap);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // After a call / screen lock / tab switch the context can be
  // interrupted: try to resume, and if the browser still wants a
  // gesture the HUD button flips back to "TAP: SOUND ON".
  useEffect(() => {
    const onVisible = () => {
      if (document.hidden || !soundOnRef.current || !engineRef.current) return;
      engineRef.current.resumeIfNeeded();
      window.setTimeout(() => {
        if (engineRef.current) setAudioReady(engineRef.current.isAudible && soundOnRef.current);
      }, 350);
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", onVisible);
    window.addEventListener("focus", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", onVisible);
      window.removeEventListener("focus", onVisible);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const inputRef = useRef({ throttle: false, brake: false, reverse: false, left: false, right: false, analogSteer: 0, analogThrottle: 0, analogBrake: 0, padLeft: false, padRight: false, wheelSteer: 0, wheelHeld: false });
  const resetRef = useRef<() => void>(() => {});
  // On-screen steering wheel drag state: grab angle + accumulated
  // wheel angle (deg, clamped +-110). The rotating SVG group is
  // transformed directly via wheelSpinRef so the wheel tracks the
  // thumb at pointer rate, not at the 10-20 Hz HUD re-render rate.
  const wheelDragRef = useRef<{ pointerId: number; lastAngle: number | null; angle: number } | null>(null);
  // Multi-touch pads (2026-12-27): pointerIds held per pad, so a
  // second thumb (or slide-transfer) releasing one pointer never
  // drops an input another pointer still holds — that dropped
  // steering mid-corner when GAS + steer thumbs overlapped pads.
  const padPointersRef = useRef<Map<string, Set<number>>>(new Map());
  const wheelSpinRef = useRef<SVGGElement | null>(null);
  const resetCooldownRef = useRef(0);
  const camRef = useRef<{ cx: number; cy: number; w: number; t?: number } | null>(null);
  const [, setFrame] = useState(0);
  const nowRef = useRef(0);

  const carRef = useRef<CarState | null>(null);
  const spawn = (g: Geom, arc: number): CarState => {
    const p = pointAtArc(g, arc);
    return {
      x: p.x, y: p.y, heading: p.heading, vx: 0, vy: 0, steer: 0, yawRate: 0,
      arc, nearest: Math.floor(arc * SAMPLES) % SAMPLES, offTrack: false,
      lapStart: null, sectorStart: null, sector: 0,
      lastLap: null, bestLap: null, sectors: [null, null, null], lapCount: 0,
      tyreWear: 0, fuel: 100, drsOpen: false, compound: rainOn ? "wet" : "medium",
      damage: 0, slip: 0, brakePressure: 0, lockup: false, wheelspin: 0, gripG: 1.2, aeroG: 0, gripState: "grip" as const,
      tyreTemp: 72, elevation: 0, grade: 0,
    };
  };
  if (geom && (!carRef.current || (carRef.current as CarState & { _g?: string })._g !== outlineId)) {
    carRef.current = spawn(geom, 0.992);
    (carRef.current as CarState & { _g?: string })._g = outlineId;
    camRef.current = null;
  }

  // --- Flag deployment: snapshot the order (no overtaking under
  // yellow / safety car / rolling restart), physical safety car. ---
  const freezeOrder = () => {
    const wk = weekendRef.current;
    const entries = [
      { code: "YOU", dist: wk.playerDist },
      ...aiRef.current.map((a) => ({ code: a.code, dist: a.dist })),
    ].sort((a, b) => b.dist - a.dist);
    wk.frozenOrder = entries.map((e) => e.code);
    wk.yellowAhead = entries.filter((e) => e.code !== "YOU" && e.dist > wk.playerDist).map((e) => e.code);
    wk.yellowWarned = false;
    wk.giveBack = null;
    wk.lapDirty = true; // flag laps never feed adaptive AI
  };
  const deployYellow = () => {
    const wk = weekendRef.current;
    freezeOrder();
    setFlag("yellow");
    wk.flagUntil = nowRef.current + 12;
    const sector = (carRef.current?.sector ?? 0) + 1;
    pushRadio(`Yellow flag sector ${sector} — no overtaking, DRS off.`, `Sector ${sector} yellow flag — ကျော်မတက်နဲ့၊ DRS ပိတ်ထား။`);
    buzzRef.current(60);
  };
  const deploySafetyCar = () => {
    const wk = weekendRef.current;
    if (!geom) return;
    freezeOrder();
    const leaderDist = Math.max(wk.playerDist, ...aiRef.current.map((a) => a.dist), 0);
    wk.scPhase = "deploy";
    wk.scDist = leaderDist + 140; // enters ahead of the leader
    wk.scArc = (((wk.scDist / geom.total) % 1) + 1) % 1;
    wk.scSpeed = 26;
    wk.scLane = PIT_LANE_OFFSET; // pulls out from the pit-lane side
    wk.scAnnouncedIn = false;
    setFlag("safety");
    wk.flagUntil = nowRef.current + 26;
    pushRadio("Safety car deployed — no overtaking, bunch up behind it, DRS off.", "Safety car ထွက်လာပြီ — ကျော်မတက်နဲ့၊ နောက်က အနီးကပ်လိုက်၊ DRS ပိတ်။");
    buzzRef.current([60, 40, 60]);
  };
  const clearFlagState = () => {
    const wk = weekendRef.current;
    wk.frozenOrder = [];
    wk.yellowAhead = [];
    wk.giveBack = null;
    wk.yellowWarned = false;
  };
  // Adaptive AI: factor from the player's recent clean laps vs the
  // expected median AI lap, bounded per difficulty, smoothed per lap.
  const updateAdaptive = (lapTime: number) => {
    const wk = weekendRef.current;
    wk.cleanLaps = [...wk.cleanLaps.slice(-2), lapTime];
    const avg = wk.cleanLaps.reduce((a, b) => a + b, 0) / wk.cleanLaps.length;
    const expectedAi = aiProfileLap / (0.96 * DIFF_MULT[wk.difficulty] * eraPerfOf(designRef.current.era).pace);
    const ratio = avg / Math.max(20, expectedAi); // >1 = player slower
    const [lo, hi] = ADAPTIVE_BOUNDS[wk.difficulty];
    const target = Math.max(lo, Math.min(hi, Math.pow(1 / ratio, 0.7)));
    wk.adaptiveFactor += (target - wk.adaptiveFactor) * 0.55;
  };

  // Keyboard controls
  useEffect(() => {
    const set = (code: string, down: boolean): boolean => {
      const inp = inputRef.current;
      if (code === "ArrowUp" || code === "KeyW") inp.throttle = down;
      else if (code === "ArrowDown" || code === "KeyS") inp.brake = down;
      else if (code === "KeyR") inp.reverse = down;
      else if (code === "ArrowLeft" || code === "KeyA") inp.left = down;
      else if (code === "ArrowRight" || code === "KeyD") inp.right = down;
      else return false;
      return true;
    };
    const down = (e: KeyboardEvent) => {
      if (e.code === "KeyP") { setPaused(!pausedRef.current); return; }
      if (e.code === "Escape") {
        // One press, one action: in real fullscreen the browser already
        // exits fullscreen on Escape — don't also toggle pause. In the
        // immersive fallback overlay Escape exits the overlay only.
        if (document.fullscreenElement) return;
        if (immersiveRef.current?.classList.contains("drive-immersive-on")) { setImmersive(false); return; }
        setPaused(!pausedRef.current);
        return;
      }
      if (e.code === "KeyC") { cycleCamera(); return; }
      if (e.code === "KeyF") { document.querySelector<HTMLButtonElement>(".drive-icon-btn")?.click(); return; }
      if (e.code === "KeyM") { setMirrorOn(!mirrorRef.current); return; }
      if (e.code === "KeyO") { photoToggleRef.current(); return; }
      if (e.code === "KeyT") { resetRef.current(); return; }
      if (e.code === "Space" && pitGameRef.current) { e.preventDefault(); pitTapRef.current(); return; }
      if (set(e.code, true)) e.preventDefault();
    };
    const up = (e: KeyboardEvent) => { if (set(e.code, false)) e.preventDefault(); };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      inputRef.current = { throttle: false, brake: false, reverse: false, left: false, right: false, analogSteer: 0, analogThrottle: 0, analogBrake: 0, padLeft: false, padRight: false, wheelSteer: 0, wheelHeld: false };
    };
  }, []);

  // Sound lifecycle: turning OFF stops here; turning ON happens in
  // toggleSound()/unlockAudio() inside the tap gesture. Starting the
  // AudioContext from this effect (mount / re-render, no gesture) is
  // exactly what left it suspended and silent on phones.
  useEffect(() => {
    if (!soundOn) {
      engineRef.current?.stop();
      voiceQueue.setDuckHook(null);
      setAudioReady(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [soundOn]);
  useEffect(() => { engineRef.current?.setSpatial(feel.spatialSound); }, [feel.spatialSound]);
  useEffect(() => { engineRef.current?.setVolume(feel.volume); }, [feel.volume]);
  useEffect(() => () => { engineRef.current?.dispose(); engineRef.current = null; }, []);

  // Physics loop
  useEffect(() => {
    if (!geom) return;
    let raf = 0;
    let last: number | null = null;
    // Fixed-timestep physics (120 Hz accumulator): frame-rate
    // wobble no longer changes handling or makes the car judder,
    // and at top speed a step moves <0.8 m so wall collision
    // below cannot tunnel through the barrier.
    let acc = 0;
    let hudAcc = 0;
    let stepCount = 0;
    let frameId = 0;
    let gamepadPolledFrame = -1;
    let lastFrameAt = 0;
    let aiAcc = 0;
    const STEP = 1 / 120;
    const runPhysics = (dt: number) => {
      stepCount += 1;
      nowRef.current += dt;
      const car = carRef.current;
      if (car && !pausedRef.current) {
        const inp = inputRef.current;
        // Gamepad: left stick steer, RT/LT pedals, d-pad fallback.
        // Polled once per rendered frame, not per 120 Hz physics
        // step (heat + getGamepads() allocation churn).
        if (gamepadPolledFrame !== frameId) {
          gamepadPolledFrame = frameId;
        try {
          const gp = navigator.getGamepads?.().find((g) => g && g.connected);
          if (gp) {
            const ax = gp.axes[0] ?? 0;
            inp.analogSteer = Math.abs(ax) > 0.12 ? ax : 0;
            inp.analogThrottle = gp.buttons[7]?.value ?? 0;
            inp.analogBrake = gp.buttons[6]?.value ?? 0;
            inp.padLeft = gp.buttons[14]?.pressed ?? false;
            inp.padRight = gp.buttons[15]?.pressed ?? false;
          } else {
            inp.analogSteer = 0; inp.analogThrottle = 0; inp.analogBrake = 0; inp.padLeft = false; inp.padRight = false;
          }
        } catch { /* gamepad unavailable */ }
        }
        let throttleIn = inp.throttle || inp.analogThrottle > 0.08;
        let brakeIn = inp.brake || inp.analogBrake > 0.08;
        const reverseIn = inp.reverse;
        const wk = weekendRef.current;
        if (throttleIn && lightsOutAtRef.current !== null && wk.phase === "race") {
          const ms = Math.round(performance.now() - lightsOutAtRef.current);
          lightsOutAtRef.current = null;
          setReactionMs(ms);
          pushRadio(
            `Reaction time ${ms} ms${ms < 200 ? " — lightning start!" : ms < 320 ? " — good start." : " — a bit sleepy, watch the lights."}`,
            `Reaction time ${ms} ms${ms < 200 ? " — လျှပ်စီးလို စထွက်ပြီ!" : ms < 320 ? " — ကောင်းတဲ့ start။" : " — နည်းနည်း နှေးတယ်၊ မီးကို စောင့်ကြည့်။"}`,
          );
        }
        const inWeekend = wk.mode === "weekend";
        // Jump start: throttle before lights out
        if (inWeekend && wk.phase === "lights" && throttleIn && !wk.jumpStart) {
          wk.jumpStart = true;
          wk.penalties += 5;
          pushRadio("Jump start! 5 second penalty.", "Jump start! ၅ စက္ကန့် penalty ရပြီ။");
        }
        const held = inWeekend && (wk.phase === "lights" || wk.phase === "grid" || wk.flag === "red" || wk.pitTimer > 0);
        if (held) { throttleIn = false; brakeIn = Math.hypot(car.vx, car.vy) > 0.6; if (!brakeIn) { car.vx = 0; car.vy = 0; } }
        if (reverseIn && !held) throttleIn = false;
        brakingRef.current = brakeIn || reverseIn;
        throttleRef.current = throttleIn;
        if (wk.pitTimer > 0) {
          wk.pitTimer -= dt;
          if (wk.pitTimer <= 0) {
            // Tyres/repair/fuel land when the stop FINISHES, not at the
            // trigger moment (audit defect 4).
            if (wk.pitPending) {
              car.compound = wk.pitPending;
              wk.pitPending = null;
              car.damage = 0; // pit crew repairs the front wing
              car.tyreWear = 0; car.tyreTemp = 88; // tyre blankets
              car.fuel = Math.min(100, car.fuel + 45);
            }
            setPitGame(null);
            if (wk.pitPhase === "box") {
              wk.pitPhase = "exit";
              wk.playerPitted = true;
              // Unsafe release (simplified, arcade): released straight
              // into a car alongside on the racing line = +5s.
              const alongside = aiRef.current.find((a) => Math.abs(a.dist - wk.playerDist) < 20 && a.lane > -9 && (a.pitPhase ?? "none") === "none");
              if (alongside) {
                wk.penalties += 5;
                pushRadio(`Unsafe release into ${alongside.code} — 5 second penalty (arcade). Pit exit, limiter on.`, `${alongside.code} ရှေ့ unsafe release — ၅ စက္ကန့် penalty (arcade)။ Pit exit၊ limiter ဖွင့်ထား။`);
              } else {
                pushRadio("Pit stop complete — go, go, go! Pit exit, limiter on, merge carefully.", "Pit stop ပြီးပြီ — သွား သွား သွား! Pit exit၊ limiter ဖွင့်၊ သတိထား merge လုပ်။");
              }
            } else {
              pushRadio("Pit stop complete — go, go, go!", "Pit stop ပြီးပြီ — သွား သွား သွား!");
            }
          }
        }
        // Dynamic weather: forecast call ~12 s before the change with
        // a tyre decision prompt (engineer radio), then the change.
        if (autoWeatherRef.current && inWeekend && wk.phase === "race" && !wk.finished) {
          const raceT2 = nowRef.current - wk.raceStart;
          if (wk.nextWeatherAt === Infinity) wk.nextWeatherAt = raceT2 + 35 + Math.random() * 45;
          if (!wk.weatherWarned && wk.nextWeatherAt - raceT2 < 12 && wk.nextWeatherAt - raceT2 > 0) {
            wk.weatherWarned = true;
            const toRainSoon = !optsRef.current.rain;
            setWeatherPrompt({ toRain: toRainSoon });
            pushRadio(
              toRainSoon ? "Weather call: rain in about 12 seconds. Box for inters or wets, or stay out — your call." : "Weather call: track drying in about 12 seconds. Box for slicks, or stay out — your call.",
              toRainSoon ? "ရာသီဥတု အခေါ်: ၁၂ စက္ကန့်အတွင်း မိုးလာမည်။ Inter/wet အတွက် box ဝင်မလား ဆက်မောင်းမလား — ကိုယ့်ဆုံးဖြတ်ချက်။" : "ရာသီဥတု အခေါ်: ၁၂ စက္ကန့်အတွင်း လမ်းခြောက်လာမည်။ Slick အတွက် box ဝင်မလား ဆက်မောင်းမလား — ကိုယ့်ဆုံးဖြတ်ချက်။",
              3,
            );
            buzzRef.current([50, 40, 50], true);
          }
          if (raceT2 > wk.nextWeatherAt) {
            wk.nextWeatherAt = raceT2 + 60 + Math.random() * 70;
            wk.weatherWarned = false;
            setWeatherPrompt(null);
            const toRain = !optsRef.current.rain;
            setRainOn(toRain);
            pushRadio(
              toRain ? "Rain arriving — box for wets if it gets heavy, careful on the brakes." : "Rain easing, track drying — slicks will come back to you.",
              toRain ? "မိုးလာနေပြီ — ပြင်းလာရင် wet tyre အတွက် box ဝင်၊ brake သတိထား။" : "မိုးစဲနေပြီ၊ လမ်း ခြောက်လာပြီ — slick tyre ပြန်ကောင်းလာမည်။",
              3,
            );
            buzzRef.current(60, true);
          }
        }
        // Flag events during the race
        if (inWeekend && wk.phase === "race" && !wk.finished) {
          const raceT = nowRef.current - wk.raceStart;
          if (wk.flag === "safety" && !wk.scAnnouncedIn && nowRef.current > wk.flagUntil - 6) {
            wk.scAnnouncedIn = true;
            wk.scPhase = "inlap";
            pushRadio("Safety car in this lap — get ready for the restart.", "Safety car ဒီ lap မှာ ဝင်မည် — restart အတွက် အဆင်သင့်လုပ်။");
          }
          if (wk.flag !== "green" && nowRef.current > wk.flagUntil) {
            const wasSafety = wk.flag === "safety";
            setFlag("green");
            wk.nextFlagAt = raceT + 50 + Math.random() * 60;
            if (wasSafety) {
              // Rolling restart: SC pulls off, order stays frozen a
              // few seconds (no overtaking), then fully green.
              wk.scPhase = "restart";
              wk.restartUntil = nowRef.current + 4;
              pushRadio("Safety car in — GREEN, rolling restart! No overtaking until the restart settles.", "Safety car ဝင်ပြီ — GREEN၊ rolling restart! Restart တည်ငြိမ်တဲ့အထိ ကျော်မတက်နဲ့။");
              buzzRef.current(80);
            } else {
              clearFlagState();
              pushRadio("Green flag — racing again.", "Green flag — ပြန်ပြိုင်လို့ရပြီ။");
            }
          } else if (wk.flag === "green" && wk.scPhase === "off" && raceT > wk.nextFlagAt) {
            const roll = Math.random();
            if (roll < 0.45) deployYellow();
            else if (roll < 0.85) deploySafetyCar();
            else {
              freezeOrder();
              setFlag("red"); wk.flagUntil = nowRef.current + 9;
              pushRadio("Red flag — session stopped, hold position.", "Red flag — ရပ်ထား၊ နေရာမပြောင်းနဲ့။");
            }
          }
          if (wk.scPhase === "restart" && nowRef.current > wk.restartUntil + 2) {
            wk.scPhase = "off";
            clearFlagState();
          }
          if (wk.flag !== "green" || wk.pitPhase !== "none") wk.lapDirty = true;
        }
        const rain = optsRef.current.rain;
        const speed = Math.hypot(car.vx, car.vy);
        const fx = Math.cos(car.heading);
        const fy = Math.sin(car.heading);
        const fwdSpeed = car.vx * fx + car.vy * fy;
        // Steering + cornering (src/drive-physics.ts, tested by
        // scripts/drive-physics.test.ts): ramped button lock /
        // proportional wheel, speed-sensitive lock, front/rear
        // friction-circle budgets (brake balance + trail-braking,
        // throttle oversteer), yaw inertia, grip-capped lateral
        // alignment. Grip totals (mechanical + downforce) are
        // computed here; the cornering step consumes them.
        const su = setupRef.current;
        const eraPerf = eraPerfOf(designRef.current.era); // arcade era multipliers
        const tiltSteer = tiltRef.current.on ? tiltRef.current.steer : 0;
        const feelNow = feelRef.current;
        const wingGrip = 0.9 + su.wing * 0.028; // setup: wing angle
        const pressureGrip = 1.06 - Math.abs(su.pressure - 22) * 0.018; // setup: tyre pressure
        const damageGrip = 1 - car.damage * 0.004;
        const tempGrip = tyreTempGrip(car.tyreTemp);
        // --- Downforce grip model (Ko Han 2026-12-25: "at that speed
        // the tyres should stick"). Aero load grows with speed
        // SQUARED: modern car ~0.5g extra at 100 km/h, ~2.9g at
        // 250, ~4.2g at 300. Mechanical grip is the low-speed base;
        // 1950s cars (downforce 0) get none of it. DRS sheds aero.
        const vAbs = Math.abs(fwdSpeed);
        const compoundMu = car.compound === "soft" ? 1.08 : car.compound === "hard" ? 0.94 : car.compound === "wet" ? (rain ? 1.12 : 0.8) : car.compound === "inter" ? (rain ? 1.05 : 0.9) : 1;
        const wetMu = rain ? (car.compound === "wet" ? 0.82 : car.compound === "inter" ? 0.72 : 0.5) : 1;
        const mechG = 1.18 * eraPerf.grip * compoundMu * tempGrip * pressureGrip * damageGrip
          * (1 - car.tyreWear * 0.003) * wetMu * (car.offTrack ? 0.45 : 1);
        const aeroG = Math.min(4.3, 3.4 * eraPerf.downforce * (0.82 + su.wing * 0.036)
          * Math.pow(vAbs / 75, 2) * (car.drsOpen ? 0.55 : 1) * damageGrip)
          * (rain ? 0.82 : 1) * (car.offTrack ? 0.4 : 1);
        car.aeroG = aeroG;
        car.gripG = mechG + aeroG;
        // Steering sources, strongest wins: on-screen wheel (when
        // held) and gamepad/tilt are proportional; pads/keys are
        // digital and get the ramped lock inside stepCornering.
        const digitalSteer = (inp.left || inp.padLeft ? -1 : 0) + (inp.right || inp.padRight ? 1 : 0);
        const analogSteer = inp.wheelHeld ? inp.wheelSteer
          : Math.abs(inp.analogSteer) > Math.abs(tiltSteer) ? inp.analogSteer : tiltSteer;
        // Blend sources instead of digital-wins switching (touching
        // a button while holding the wheel used to jump the demand).
        const blendedSteer = Math.max(-1, Math.min(1, digitalSteer + analogSteer));
        const useAnalog = analogSteer !== 0;
        const corner = stepCornering(car, {
          steer: blendedSteer,
          analog: useAnalog,
          steerSource: inp.wheelHeld ? "wheel" : "analog",
          sensitivity: feelNow.steerSensitivity,
          throttle: pedalRef.current.throttle,
          brake: car.brakePressure,
        }, {
          gripG: car.gripG,
          brakeBalance: su.brakeBalance,
          rain,
          tyreWear: car.tyreWear,
          offTrack: car.offTrack,
          lockup: car.lockup,
          wingGrip,
          longAccel: car.longAccel ?? 0,
        }, dt);
        car.gripState = corner.gripState;
        car.steerAngle = corner.steerAngle;
        // Pit-lane arcade assist: steer toward the lane path ahead
        // (labelled in HUD/radio). Player keeps throttle/brake.
        if (inWeekend && (wk.pitPhase === "entry" || wk.pitPhase === "lane" || wk.pitPhase === "exit")) {
          const aheadArc = car.arc + (14 + Math.abs(fwdSpeed) * 0.4) / geom.total;
          const tp = pointAtArc(geom, aheadArc);
          const laneT = pitLaneTarget(((aheadArc % 1) + 1) % 1, 0);
          const tx = tp.x - Math.sin(tp.heading) * laneT;
          const ty = tp.y + Math.cos(tp.heading) * laneT;
          let dh = Math.atan2(ty - car.y, tx - car.x) - car.heading;
          while (dh > Math.PI) dh -= 2 * Math.PI;
          while (dh < -Math.PI) dh += 2 * Math.PI;
          car.heading += dh * Math.min(1, dt * 2.6);
          car.steer += (Math.max(-1, Math.min(1, dh * 1.6)) - car.steer) * Math.min(1, dt * 6);
        }
        const nfx = Math.cos(car.heading);
        const nfy = Math.sin(car.heading);
        // Lateral velocity was aligned inside stepCornering; here we
        // only decompose for the longitudinal forces below.
        let fwd = car.vx * nfx + car.vy * nfy;
        const fwdBeforeLong = fwd;
        const lat = -car.vx * nfy + car.vy * nfx;
        // Longitudinal forces
        const inDrs = geom.drsZone[car.nearest] ?? false;
        // Race Weekend DRS rules: race only, from lap 2, within ~1s of the
        // car ahead, green flag only. Free drive keeps the simple rule.
        let drsAllowed = true;
        if (inWeekend) {
          const ahead = aiRef.current.filter((a) => a.dist > wk.playerDist).sort((a, b) => a.dist - b.dist)[0];
          drsAllowed = wk.phase === "race" && car.lapCount >= 1 && wk.flag === "green" && Boolean(ahead) && (ahead!.dist - wk.playerDist) < 58;
        }
        car.drsOpen = eraPerf.drs && inDrs && throttleIn && !rain && fwd > 40 && drsAllowed;
        // Slipstream + DRS train: tow from the car ahead (strongest
        // 8-45 m, aligned), and a train count when a chain of cars is
        // each within DRS range of the next — everyone gets DRS and
        // nobody can break away (arcade model, labelled in HUD).
        {
          let slip = 0;
          let train = 0;
          if ((optsRef.current.opponents || inWeekend) && fwd > 35 && wk.pitPhase === "none") {
            const sorted = aiRef.current
              .filter((a) => (a.pitPhase ?? "none") === "none")
              .map((a) => a.dist)
              .sort((a, b) => a - b);
            const aheadDist = sorted.find((d) => d > wk.playerDist + 3);
            if (aheadDist !== undefined) {
              const gap = aheadDist - wk.playerDist;
              if (gap < 48) slip = Math.max(0, 1 - gap / 48) * (gap < 7 ? 0.45 : 1);
              // Chain ahead: consecutive gaps under 58 m.
              let prev = wk.playerDist;
              for (const d of sorted) {
                if (d <= prev + 3) continue;
                if (d - prev < 58) { train += 1; prev = d; } else break;
              }
            }
          }
          wk.slipstream = slip;
          wk.drsTrain = car.drsOpen && train >= 2 ? train : 0;
        }
        let topSpeed = car.offTrack ? 30 : ((rain ? 74 : 92) * eraPerf.top) + (car.drsOpen ? 9 : 0) + wk.slipstream * 5.5 - car.tyreWear * 0.05 - (su.wing - 5) * 1.1 - car.damage * 0.16;
        // Flags cap the PLAYER too, not just the AI (audit defect 5):
        // safety-car pace cap 34 m/s (SC itself runs ~31 so the field
        // bunches); yellow = 82% pace, matching the AI yellow factor.
        if (inWeekend && wk.phase === "race" && wk.flag === "safety") topSpeed = Math.min(topSpeed, 34);
        else if (inWeekend && wk.phase === "race" && wk.flag === "yellow") topSpeed *= 0.82;
        // Pit limiter (80 km/h, 60 at Monaco) from the limiter line
        // through the box to the exit line; assist brakes for the box.
        const pitLimitMs = pitLimitKmh(outlineId) / 3.6;
        const inLimiterZone = wk.pitPhase === "box"
          || ((wk.pitPhase === "lane" || wk.pitPhase === "exit") && (car.arc >= PIT_LIMITER_ARC || car.arc < 0.05))
          || (wk.pitPhase === "entry" && car.arc >= PIT_LIMITER_ARC);
        if (inWeekend && inLimiterZone) topSpeed = Math.min(topSpeed, pitLimitMs);
        if (inWeekend && (wk.pitPhase === "entry" || wk.pitPhase === "lane")) {
          const distToBox = (((PIT_BOX_ARC - car.arc) % 1) + 1) % 1 * geom.total;
          if (distToBox < 110) topSpeed = Math.min(topSpeed, Math.max(5.5, distToBox * 0.34));
        }
        // No-overtaking queue: cap to the car ahead in the frozen
        // order (or the safety car for the leader) so the field
        // bunches in order instead of passing under yellow/SC.
        const queueActive = inWeekend && wk.phase === "race" && wk.pitPhase === "none"
          && (wk.flag === "yellow" || wk.flag === "safety" || wk.scPhase === "restart");
        if (queueActive && wk.frozenOrder.length > 0) {
          const myIdx = wk.frozenOrder.indexOf("YOU");
          let aheadDist: number | null = null;
          let aheadSpeed = 0;
          if (myIdx > 0) {
            const aheadAi = aiRef.current.find((a) => a.code === wk.frozenOrder[myIdx - 1]);
            if (aheadAi && (aheadAi.pitPhase ?? "none") === "none" && (aheadAi.spinTimer ?? 0) <= 0) {
              aheadDist = aheadAi.dist; aheadSpeed = aheadAi.speed;
            }
          } else if (myIdx === 0 && wk.scPhase !== "off") {
            aheadDist = wk.scDist; aheadSpeed = wk.scSpeed;
          }
          if (aheadDist !== null) {
            const gap = aheadDist - wk.playerDist;
            if (gap > -2 && gap < 20) {
              topSpeed = Math.min(topSpeed, Math.max(4, aheadSpeed + Math.max(0, (gap - 8) * 0.65)));
            }
          }
        }
        const fuelFactor = car.fuel <= 0 ? 0.25 : 1 + (100 - car.fuel) * 0.0012;
        // Pedal curves: exponent on analog input; digital pedals ramp
        // up at a rate the curve scales (lower curve = sharper pedal).
        const throttleRaw = Math.max(inp.analogThrottle, inp.throttle ? 1 : 0);
        const throttleTarget = throttleIn ? Math.pow(throttleRaw, feelNow.throttleCurve) : 0;
        const pedalRate = throttleTarget > pedalRef.current.throttle
          ? 9.5 / feelNow.throttleCurve
          : 18;
        pedalRef.current.throttle += (throttleTarget - pedalRef.current.throttle) * (1 - Math.exp(-dt * pedalRate));
        // Traction: full throttle at low speed / while sliding spins
        // the rears — acceleration is cut, tyres heat and screech.
        car.wheelspin = Math.min(1, (pedalRef.current.throttle
          * Math.max(0, (20 - Math.abs(fwd)) / 20) * (rain ? 1.35 : 1)
          + Math.max(0, Math.abs(car.slip) - 0.18) * pedalRef.current.throttle * 1.6)
          * (1 + (1 - eraPerf.grip) * 0.9) / (1 + car.aeroG * 0.55)); // classic tyres spin up easier; aero load plants the rears
        if (pedalRef.current.throttle > 0.01) {
          const engineAccel = Math.min(car.gripG * 9.81 * 1.1,
            17.5 * eraPerf.accel * fuelFactor * (1 + wk.slipstream * 0.22) * pedalRef.current.throttle
            * (1 - 0.34 * car.wheelspin)
            * Math.pow(Math.max(0, 1 - fwd / topSpeed), 0.62));
          fwd += engineAccel * dt;
        }
        // Brake pressure ramps (analog pedals set it directly); balance
        // shifts stopping power vs front lock-up (lock = steer dies).
        const brakeRaw = Math.max(inp.analogBrake, inp.brake ? 1 : 0.75);
        const brakeTarget = brakeIn ? Math.pow(brakeRaw, feelNow.brakeCurve) : 0;
        // Brake bite: fast initial ramp to ~55% pressure (the pedal
        // "bites"), then a slower squeeze to full; fast release.
        const brakeRate = brakeTarget > car.brakePressure
          ? (car.brakePressure < 0.55 ? 11.5 : 7.5) / feelNow.brakeCurve
          : 17;
        car.brakePressure += (brakeTarget - car.brakePressure) * (1 - Math.exp(-dt * brakeRate));
        // Estimated elevation: gravity along the grade (uphill slows,
        // downhill helps). Clamped so the arcade car stays drivable.
        car.elevation = geom.elevation[car.nearest] ?? 0;
        car.grade = Math.max(-0.085, Math.min(0.085, geom.grade[car.nearest] ?? 0));
        if (Math.abs(fwd) > 0.5 || throttleIn) fwd -= 9.81 * car.grade * 0.82 * dt;
        if (brakeIn || reverseIn || car.brakePressure > 0.03) {
          const balanceFactor = 0.82 + (su.brakeBalance - 50) * 0.016;
          // Dynamic lock-up threshold: front-biased balance, rain,
          // worn/cold tyres and off-track all lock earlier.
          const lockThreshold = 0.985
            - Math.max(0, su.brakeBalance - 56) * 0.008
            - (rain ? 0.07 : 0) - car.tyreWear * 0.0006
            - (car.tyreTemp < 82 ? 0.04 : 0) - (car.offTrack ? 0.05 : 0) + Math.min(0.07, car.aeroG * 0.02); // downforce makes high-speed lock-up harder
          const lockup = car.brakePressure > lockThreshold && Math.abs(fwd) > 18;
          if (lockup && !car.lockup) buzzRef.current([30, 24, 30, 24, 30], true);
          car.lockup = lockup;
          if (lockup) car.gripState = "under";
          if (fwd > 0.5) fwd -= Math.min(car.gripG * 1.35 * 9.81, (7 + 16.5 * car.brakePressure) * balanceFactor * (lockup ? 0.68 : 1) * (0.72 + 0.28 * eraPerf.grip) * (0.8 + 0.17 * Math.min(3.6, car.gripG))) * dt; // era brakes + aero load shortens high-speed stops
          else if ((brakeIn || reverseIn) && !held) fwd = Math.max(-8.5, fwd - 13 * dt); // reverse gear, cap ~31 km/h; strong enough to pull out of gravel/desert
        }
        // Drag + rolling resistance (+ off-track drag)
        const recovering = (brakeIn || reverseIn) && fwd <= 0.5;
        fwd -= fwd * (car.offTrack ? (recovering ? 0.18 : 0.4) : 0.105) * dt;
        if (!recovering) fwd -= Math.sign(fwd) * Math.min(Math.abs(fwd), (car.offTrack ? 3.2 : 1.25) * dt);
        if (car.offTrack && fwd > topSpeed) fwd = Math.max(topSpeed, fwd - 22 * dt);
        // Bleed speed down to the flag / limiter / queue cap instead
        // of coasting past it.
        if (inWeekend && wk.phase === "race" && (wk.flag === "safety" || wk.flag === "yellow" || inLimiterZone || queueActive || wk.pitPhase === "entry" || wk.pitPhase === "lane") && fwd > topSpeed) {
          fwd = Math.max(topSpeed, fwd - 16 * dt);
        }
        car.longAccel = (fwd - fwdBeforeLong) / dt;
        car.vx = nfx * fwd - nfy * lat;
        car.vy = nfy * fwd + nfx * lat;
        car.x += car.vx * dt;
        car.y += car.vy * dt;
        // Arcade assist lateral pull onto the pit-lane path (entry,
        // lane and exit merge) — gentle, labelled, phone-friendly.
        if (inWeekend && (wk.pitPhase === "entry" || wk.pitPhase === "lane" || wk.pitPhase === "exit")) {
          const cp = pointAtArc(geom, car.arc);
          const nx = -Math.sin(cp.heading);
          const ny = Math.cos(cp.heading);
          const laneNow = (car.x - cp.x) * nx + (car.y - cp.y) * ny;
          const err = pitLaneTarget(car.arc, 0) - laneNow;
          const nudge = Math.max(-dt * 5, Math.min(dt * 5, err * dt * 1.9));
          car.x += nx * nudge;
          car.y += ny * nudge;
        }
        // Tyre wear + fuel burn (arcade model)
        const load = Math.abs(fwd) / 90;
        const wearRate = car.compound === "soft" ? 1.55 : car.compound === "hard" ? 0.55 : car.compound === "wet" ? (rain ? 0.8 : 1.9) : car.compound === "inter" ? (rain ? 0.95 : 1.45) : 1;
        // Wear/fuel scaled for 3-10 lap arcade races (audit 2026-12-25:
        // softs hit 100% wear inside ONE lap and wear rose at a standstill).
        const speedGate = Math.min(1, Math.abs(fwd) / 18);
        car.tyreWear = Math.min(100, car.tyreWear + dt * speedGate * (0.035 + load * 0.10 + Math.abs(car.steer) * load * 0.22 + (car.offTrack ? 0.18 : 0)) * (rain ? 0.6 : 1) * wearRate);
        if (throttleIn) car.fuel = Math.max(0, car.fuel - dt * (0.045 + load * 0.10));
        // Tyre temperature (arcade): cornering/braking/wheelspin heat
        // the tyres, airflow + rain cool them. Grip peaks ~95–112 °C.
        // Formation lap: weaving (steer sign changes at speed) and
        // brake-dragging heat tyres much faster — temp at lights-out
        // is the start grip (tempGrip), so warming up matters.
        {
          const ambient = rain ? 38 : 52;
          const formation = inWeekend && wk.phase === "formation";
          const steerSign = Math.abs(car.steer) > 0.32 ? Math.sign(car.steer) : 0;
          if (formation && steerSign !== 0 && wk.lastSteerSign !== 0 && steerSign !== wk.lastSteerSign && Math.abs(fwd) > 9) {
            wk.weaveHeat = Math.min(1, wk.weaveHeat + 0.5);
          }
          if (steerSign !== 0) wk.lastSteerSign = steerSign;
          wk.weaveHeat = Math.max(0, wk.weaveHeat - dt * 0.22);
          const heat =
            Math.abs(car.steer) * load * 4.2 +
            Math.abs(car.slip) * load * 13 +
            car.brakePressure * load * 3.2 +
            (throttleIn && Math.abs(fwd) < 16 ? 2.4 : 0) +
            (car.offTrack ? 1.6 : 0) +
            (formation ? wk.weaveHeat * 6.5 + Math.abs(car.steer) * Math.min(1, Math.abs(fwd) / 26) * 5.5 + car.brakePressure * 4.2 : 0);
          const cool = (car.tyreTemp - ambient) * (0.016 + load * 0.02) * (rain ? 1.7 : 1);
          car.tyreTemp = Math.max(45, Math.min(128, car.tyreTemp + (heat - cool) * dt));
        }
        // Ghost recording for the current lap
        if (car.lapStart !== null) {
          // Ghost samples at 30 Hz (was every 120 Hz step).
          const ghostT = nowRef.current - car.lapStart;
          const lastGhost = lapSamplesRef.current[lapSamplesRef.current.length - 1];
          if (!lastGhost || ghostT - lastGhost.t >= 1 / 30) {
            lapSamplesRef.current.push({ t: ghostT, x: car.x, y: car.y, h: car.heading, e: car.elevation });
          }
          // Own-lap telemetry for the analysis panel (~12 Hz)
          if (nowRef.current - telemetryAtRef.current > 0.08) {
            telemetryAtRef.current = nowRef.current;
            telemetryRef.current.push({
              t: nowRef.current - car.lapStart,
              arc: car.arc,
              speedKmh: Math.abs(fwd) * 3.6,
              throttle: pedalRef.current.throttle,
              brake: car.brakePressure,
            });
          }
        }
        // AI opponents advance along the centreline pace profile.
        // Thermal/CPU: on phones / battery saver the AI field (19
        // cars: battle, pit, flag logic) updates at 60 Hz with the
        // accumulated dt instead of every 120 Hz physics step;
        // player physics and collisions stay at 120 Hz.
        aiAcc += dt;
        const aiInterval = batterySaverEffRef.current || isPhoneLike() ? 1 / 60 : 0;
        if (aiAcc >= aiInterval - 1e-9) {
        const dt = aiAcc;
        aiAcc = 0;
        if (optsRef.current.opponents || inWeekend) {
          if (aiRef.current.length === 0) {
            aiRef.current = AI_ROSTER.slice(0, 6).map(([code, color, skill], i) => ({
              arc: 0.03 + i * 0.055, speed: 30, skill, lane: (i % 2 === 0 ? -1 : 1) * 2.6, code, color,
              dist: (0.03 + i * 0.055) * geom.total, compound: "medium" as Compound, pitTimer: 0, pitLap: 3, pitted: false, grid: i + 1,
            }));
          }
          const diffMult = DIFF_MULT[wk.difficulty];
          const balance = AI_BALANCE[wk.difficulty];
          for (const ai of aiRef.current) {
            const idx = Math.floor((((ai.arc % 1) + 1) % 1) * SAMPLES) % SAMPLES;
            const aiEraPerf = eraPerfOf(aiEraOf(ai.code, designRef.current));
            let target = (geom.aiSpeed[idx] ?? 60) * ai.skill * (inWeekend ? diffMult : 1) * (rain ? (ai.compound === "wet" ? 0.9 : 0.8) : 1)
              * aiEraPerf.pace; // arcade era corner pace
            // Hills affect AI too (estimated grade at their position).
            target *= Math.max(0.9, Math.min(1.1, 1 - (geom.grade[idx] ?? 0) * 0.55));
            // Limited, labelled rubber-banding (race phase only).
            if (inWeekend && wk.phase === "race" && wk.flag === "green") {
              target *= rubberBandFactor(ai.dist - wk.playerDist, balance.rubberBand);
            }
            // Adaptive AI (arcade, labelled in HUD/settings): one
            // bounded factor for the whole field from the player's
            // recent clean laps. Equal for all AI, so battles and
            // defending are preserved; pace only, never teleporting.
            if (inWeekend && wk.phase === "race") target *= wk.adaptiveFactor;
            target = Math.min(target, 92 * aiEraPerf.top * (rain ? 0.85 : 1)); // era top speed
            // AI mistakes: rare spins in slow corners, rarer on Hard.
            if (
              inWeekend && wk.phase === "race" && (ai.spinTimer ?? 0) <= 0 &&
              ai.battleCooldown !== undefined && ai.battleCooldown <= 0 &&
              (geom.cornerSpeed[idx] ?? 60) < 42 && ai.speed > 18 &&
              Math.random() < dt * balance.mistakeRate * (rain ? 1.8 : 1)
            ) {
              ai.spinTimer = 1.6;
              ai.battleCooldown = 50;
              if (Math.abs(ai.dist - wk.playerDist) < 300) {
                pushRadio(`${ai.code} has made a mistake and spun!`, `${ai.code} အမှားလုပ်ပြီး spin ဖြစ်သွားပြီ!`);
              }
            }
            if (inWeekend && wk.phase === "formation") {
              target = Math.min(target, 30);
              // AI weave to warm tyres on the formation lap.
              ai.lane = Math.sin(nowRef.current * 0.9 + ai.grid * 1.7) * 2.9;
            } else if (wk.phase !== "race") {
              ai.drsOpen = false;
            }
            if (inWeekend && (wk.phase === "lights" || wk.phase === "grid" || wk.flag === "red")) target = 0;
            if (inWeekend && wk.flag === "safety") target = Math.min(target, 34);
            if (inWeekend && wk.flag === "yellow") target *= 0.82;
            // AI pit stop through the real pit lane: entry blend,
            // limiter, box stop, exit merge. Compound changes only
            // when the box stop completes.
            const aiPit = ai.pitPhase ?? "none";
            if (inWeekend && wk.phase === "race" && !ai.pitted && aiPit === "none" && wk.raceLaps >= 3
              && ai.dist > ai.pitLap * geom.total - 0.085 * geom.total && ai.arc > 0.885 && ai.arc < 0.99) {
              ai.pitPhase = "entry";
              ai.pitPendingCompound = rain ? "inter" : ai.compound === "soft" ? "hard" : "soft";
              if (Math.abs(ai.dist - wk.playerDist) < 420) {
                pushRadio(`${ai.code} is pitting this lap.`, `${ai.code} ဒီ lap pit ဝင်နေပြီ။`);
              }
            }
            if (aiPit !== "none" || ai.pitPhase === "entry") {
              const phaseNow = ai.pitPhase ?? "none";
              if (phaseNow === "entry" || phaseNow === "lane" || phaseNow === "exit") {
                ai.lane += (pitLaneTarget(ai.arc, -2.4) - ai.lane) * Math.min(1, dt * 1.7);
                if (ai.arc >= PIT_LIMITER_ARC || ai.arc < 0.05) target = Math.min(target, pitLimitMs);
                else if (phaseNow === "entry") target = Math.min(target, 42); // braking for the limiter line
                if (phaseNow === "entry" || phaseNow === "lane") {
                  const distToBox = (((PIT_BOX_ARC - ai.arc) % 1) + 1) % 1 * geom.total;
                  if (distToBox < 110) target = Math.min(target, Math.max(5.5, distToBox * 0.34));
                  if (ai.arc >= PIT_BOX_ARC && ai.arc < 0.9995) {
                    ai.pitPhase = "box";
                    ai.pitTimer = 2.6 + Math.random() * 1.4;
                    ai.lane = PIT_LANE_OFFSET;
                  } else if (ai.arc >= PIT_LIMITER_ARC) {
                    ai.pitPhase = "lane";
                  }
                }
                if (phaseNow === "exit" && ai.arc > PIT_EXIT_END_ARC && ai.arc < 0.5) ai.pitPhase = "none";
              }
            }
            // No overtaking under yellow / safety car / restart: queue
            // behind the car ahead in the frozen order (leader queues
            // behind the physical safety car). Pitting/spinning cars
            // ahead are exempt, as in real racing.
            if (inWeekend && wk.phase === "race" && (ai.pitPhase ?? "none") === "none"
              && (wk.flag === "yellow" || wk.flag === "safety" || wk.scPhase === "restart")
              && wk.frozenOrder.length > 0) {
              const myIdx = wk.frozenOrder.indexOf(ai.code);
              let aheadDist: number | null = null;
              let aheadSpeed = 0;
              if (myIdx > 0) {
                const aheadCode = wk.frozenOrder[myIdx - 1];
                if (aheadCode === "YOU") {
                  if (wk.pitPhase === "none") { aheadDist = wk.playerDist; aheadSpeed = Math.hypot(car.vx, car.vy); }
                } else {
                  const aheadAi = aiRef.current.find((a) => a.code === aheadCode);
                  if (aheadAi && (aheadAi.pitPhase ?? "none") === "none" && (aheadAi.spinTimer ?? 0) <= 0) {
                    aheadDist = aheadAi.dist; aheadSpeed = aheadAi.speed;
                  }
                }
              } else if (myIdx === 0 && wk.scPhase !== "off") {
                aheadDist = wk.scDist; aheadSpeed = wk.scSpeed;
              }
              if (aheadDist !== null) {
                const gap = aheadDist - ai.dist;
                if (gap > -2 && gap < 22) {
                  target = Math.min(target, Math.max(4, aheadSpeed + Math.max(0, (gap - 8) * 0.65)));
                  if (gap < 6.5) target = Math.min(target, aheadSpeed * 0.94);
                }
              }
            }
            ai.battleCooldown = Math.max(0, (ai.battleCooldown ?? 0) - dt);
            if ((ai.spinTimer ?? 0) > 0) {
              // AI mistake / spin: pace collapses, car slews across the road.
              ai.spinTimer = (ai.spinTimer ?? 0) - dt;
              target = Math.min(target, 9);
              ai.lane += Math.sin(nowRef.current * 7 + ai.grid) * dt * 5.5;
              ai.lane = Math.max(-5.6, Math.min(5.6, ai.lane));
            } else if (ai.pitPhase === "box") {
              ai.pitTimer -= dt;
              target = 0;
              ai.lane = PIT_LANE_OFFSET;
              if (ai.pitTimer <= 0) {
                if (ai.pitPendingCompound) ai.compound = ai.pitPendingCompound;
                ai.pitPendingCompound = undefined;
                ai.pitted = true;
                ai.pitPhase = "exit";
              }
            } else if ((ai.pitPhase ?? "none") !== "none") {
              // In the pit lane: lane/speed already set above, no battles.
            } else if (inWeekend && (wk.phase === "race" || wk.phase === "formation")) {
              // Overtake / defend (AI vs AI and AI vs player): attacker
              // pulls to the free side, defender covers the inside once.
              const rivals = [
                ...aiRef.current.filter((o) => o !== ai).map((o) => ({ dist: o.dist, lane: o.lane })),
                { dist: wk.playerDist, lane: Math.max(-4.6, Math.min(4.6, ((car.x - pointAtArc(geom, car.arc).x) * -Math.sin(car.heading) + (car.y - pointAtArc(geom, car.arc).y) * Math.cos(car.heading)) || 0)) },
              ];
              const ahead = rivals.filter((r) => r.dist > ai.dist && r.dist - ai.dist < 30).sort((a, b) => a.dist - b.dist)[0];
              const behind = rivals.filter((r) => r.dist < ai.dist && ai.dist - r.dist < 16).sort((a, b) => b.dist - a.dist)[0];
              let raceLane = (ai.grid % 2 === 0 ? 1 : -1) * 2.4;
              const noOvertake = wk.flag === "yellow" || wk.flag === "safety" || wk.scPhase === "restart";
              if (noOvertake) raceLane = Math.max(-3.4, Math.min(3.4, ai.lane));
              else if (ahead && wk.phase === "race") {
                // DRS train: in a DRS zone within range, stay in the
                // tow (lane held) with DRS + slipstream boost until
                // close enough to pull out and pass.
                const gapAhead = ahead.dist - ai.dist;
                const inDrsZone = geom.drsZone[idx] ?? false;
                ai.drsOpen = inDrsZone && !rain && wk.flag === "green" && gapAhead < 58 && ai.speed > 40;
                if (ai.drsOpen) target *= 1.045;
                if (gapAhead < 48 && ai.speed > 35) target *= 1 + Math.max(0, 1 - gapAhead / 48) * 0.035;
                if (ai.drsOpen && gapAhead > 13) {
                  raceLane = Math.max(-3.4, Math.min(3.4, ahead.lane));
                } else {
                  // Aggression scales how far they pull out + slipstream.
                  raceLane = (ahead.lane > 0 ? -1 : 1) * (2.6 + balance.aggression * 1.5);
                }
                if (ahead.dist - ai.dist < 13) target *= 1 + 0.035 * balance.aggression;
                // Rare mistake while battling in a corner -> spin (AI vs AI too)
                if (ai.battleCooldown <= 0 && Math.random() < dt * 0.006 * balance.aggression * (balance.mistakeRate / AI_BALANCE.medium.mistakeRate) && (geom.aiSpeed[idx] ?? 60) < 42) {
                  ai.spinTimer = 1.7;
                  ai.battleCooldown = 45;
                  if (Math.abs(ai.dist - wk.playerDist) < 260) {
                    pushRadio(`${ai.code} has spun! Yellow in that sector.`, `${ai.code} spin ဖြစ်သွားပြီ! အဲဒီ sector မှာ yellow။`);
                  }
                }
              } else if (behind && wk.phase === "race") {
                // Defend: cover the attacker's side, harder on Hard.
                raceLane = Math.max(-3.6, Math.min(3.6, behind.lane * (0.45 + balance.aggression * 0.5)));
              }
              ai.lane += (raceLane - ai.lane) * Math.min(1, dt * (0.55 + balance.aggression * 0.5));
            }
            const accel = target > ai.speed ? 11.5 * aiEraPerf.accel : 19 * (0.75 + 0.25 * aiEraPerf.grip);
            ai.speed += Math.max(-accel * dt, Math.min(accel * dt, target - ai.speed));
            if (target === 0 && ai.speed < 0.4) ai.speed = 0;
            ai.dist += ai.speed * dt;
            ai.arc = (((ai.dist / geom.total) % 1) + 1) % 1;
          }
        }
        // Physical safety car: leads the queue at SC pace (slower
        // than the field cap so the field bunches), in-lap speeds up
        // and pulls to the pit-lane side, restart clears off.
        if (inWeekend && wk.scPhase !== "off") {
          const scIdx = Math.floor((((wk.scArc % 1) + 1) % 1) * SAMPLES) % SAMPLES;
          const profile = geom.aiSpeed[scIdx] ?? 50;
          const scTarget = wk.scPhase === "restart" ? 44
            : wk.scPhase === "inlap" ? Math.min(38, Math.max(20, profile * 0.75))
            : Math.min(31, Math.max(17, profile * 0.62));
          wk.scSpeed += Math.max(-11 * dt, Math.min(9 * dt, scTarget - wk.scSpeed));
          wk.scDist += wk.scSpeed * dt;
          wk.scArc = (((wk.scDist / geom.total) % 1) + 1) % 1;
          const laneTarget = wk.scPhase === "deploy" || wk.scPhase === "leading" ? 0 : PIT_LANE_OFFSET;
          wk.scLane += (laneTarget - wk.scLane) * Math.min(1, dt * (wk.scPhase === "deploy" ? 0.45 : 0.55));
          if (wk.scPhase === "deploy" && Math.abs(wk.scLane) < 1.2) wk.scPhase = "leading";
        }
        } // end AI-rate wrapper
        void speed;
        // Nearest centreline sample (windowed search)
        let best = car.nearest;
        let bestD = Infinity;
        for (let k = -60; k <= 60; k++) {
          const idx = ((car.nearest + k) % SAMPLES + SAMPLES) % SAMPLES;
          const p = geom.pts[idx] as [number, number];
          const d = (p[0] - car.x) ** 2 + (p[1] - car.y) ** 2;
          if (d < bestD) { bestD = d; best = idx; }
        }
        const prevArc = car.arc;
        car.nearest = best;
        car.arc = best / SAMPLES;
        car.offTrack = Math.sqrt(bestD) > ROAD_HALF + 1.2 && wk.pitPhase === "none";
        // Barrier collision (CCD by 120 Hz substeps + positional
        // clamp): the Armco wall sits 14.3 m from the centreline;
        // the car centre may reach 13.2 m (half car width). Hit =
        // slide along the wall, small bounce on hard impacts,
        // speed scrub + wing damage. Pit side is open near the
        // start straight so the pit lane (-13.5 m) stays reachable.
        {
          const cp = pointAtArc(geom, car.arc);
          const nx = -Math.sin(cp.heading);
          const ny = Math.cos(cp.heading);
          const latOff = (car.x - cp.x) * nx + (car.y - cp.y) * ny;
          const pitSideOpen = latOff < 0 && (wk.pitPhase !== "none" || car.arc > 0.9 || car.arc < 0.09);
          const maxLat = pitSideOpen ? 16.4 : 13.2;
          if (Math.abs(latOff) > maxLat) {
            const sign = Math.sign(latOff);
            const excess = Math.abs(latOff) - maxLat;
            car.x -= nx * sign * excess;
            car.y -= ny * sign * excess;
            const vn = (car.vx * nx + car.vy * ny) * sign; // outward speed
            if (vn > 0) {
              const restitution = vn > 7 ? 0.16 : 0;
              car.vx -= nx * sign * vn * (1 + restitution);
              car.vy -= ny * sign * vn * (1 + restitution);
              // Tangential scrub while grinding the wall.
              const scrub = Math.min(0.28, 0.04 + vn * 0.01);
              car.vx *= 1 - scrub * 0.35;
              car.vy *= 1 - scrub * 0.35;
              if (vn > 3.5 && wk.collisionCooldown <= 0) {
                wk.collisionCooldown = 1.2;
                car.damage = Math.min(100, car.damage + Math.min(11, 1.5 + vn * 0.45));
                buzzRef.current([80, 40, 120], true);
                engineRef.current?.thud(Math.min(1, 0.35 + vn / 22));
                pushRadio(
                  `Into the barrier! Wing damage ${Math.round(car.damage)}% — pit to repair.`,
                  `Barrier တိုက်မိပြီ! Wing damage ${Math.round(car.damage)}% — ပြင်ဖို့ pit ဝင်။`,
                );
              } else if (vn > 1.2) {
                buzzRef.current(22);
              }
            }
            car.offTrack = wk.pitPhase === "none";
          }
        }
        if (car.offTrack && Math.abs(fwd) > 18) wk.lapDirty = true;
        // Kerb haptics: buzz while riding the kerb edge at speed.
        const centreDist = Math.sqrt(bestD);
        if (centreDist > ROAD_HALF - 0.6 && centreDist < ROAD_HALF + 2.4 && Math.abs(fwd) > 16 && nowRef.current - wk.kerbBuzzAt > 0.24) {
          wk.kerbBuzzAt = nowRef.current;
          const k = Math.round(9 + Math.min(13, Math.abs(fwd) * 0.2));
          buzzRef.current([k, 16, k]);
        }
        // Off-track rumble cue (gravel/grass), distinct from kerb buzz.
        if (car.offTrack && Math.abs(fwd) > 12 && nowRef.current - wk.kerbBuzzAt > 0.3) {
          wk.kerbBuzzAt = nowRef.current;
          buzzRef.current([16, 26, 16]);
        }
        // Collisions with AI / P2P remote: wing damage + speed loss.
        wk.collisionCooldown = Math.max(0, wk.collisionCooldown - dt);
        // Damage is cooldown-capped and needs real closing speed, so a
        // stationary/slow car can never rack up 100% from rubbing contact.
        if (wk.collisionCooldown <= 0 && Math.abs(fwd) > 9) {
          const bodies: { x: number; y: number; code: string; ai?: AiCar }[] = [];
          if (optsRef.current.opponents || inWeekend) {
            for (const ai of aiRef.current) {
              // A car in the pit lane cannot hit a car on the racing
              // line (pit wall between them), and vice versa.
              const aiInPit = ai.lane < -9;
              const playerInPit = wk.pitPhase !== "none";
              if (aiInPit !== playerInPit) continue;
              const p = pointAtArc(geom, ai.arc);
              bodies.push({ x: p.x - Math.sin(p.heading) * ai.lane, y: p.y + Math.cos(p.heading) * ai.lane, code: ai.code, ai });
            }
          }
          const rem = remoteRef?.current;
          if (rem && rem.circuitId === outlineId && Date.now() - rem.ts < 4000) {
            bodies.push({ x: rem.x, y: rem.y, code: rem.name });
          }
          for (const b of bodies) {
            const dx = car.x - b.x;
            const dy = car.y - b.y;
            const d = Math.hypot(dx, dy);
            if (d < 4.2 && d > 0.01) {
              wk.collisionCooldown = 1.6;
              const hit = Math.min(1, Math.abs(fwd) / 55);
              car.damage = Math.min(100, car.damage + Math.min(13, 3 + hit * 10.5));
              car.vx = car.vx * (1 - 0.34 * hit) + (dx / d) * (3.5 + hit * 6);
              car.vy = car.vy * (1 - 0.34 * hit) + (dy / d) * (3.5 + hit * 6);
              car.heading += (Math.random() - 0.5) * 0.16 * hit;
              if (b.ai && hit > 0.55) b.ai.spinTimer = 1.5;
              buzzRef.current([90, 45, 130], true);
              engineRef.current?.thud(0.4 + hit * 0.6);
              pushRadio(
                `Contact with ${b.code}! Front wing damage ${Math.round(car.damage)}% — pit to repair.`,
                `${b.code} နဲ့ တိုက်မိပြီ! Front wing damage ${Math.round(car.damage)}% — ပြင်ဖို့ pit ဝင်။`,
              );
              break;
            }
          }
        }
        // P2P: broadcast local state ~10 Hz when a peer is connected.
        if (onLocalStateRef.current && nowRef.current - lastSendRef.current > 0.1) {
          lastSendRef.current = nowRef.current;
          onLocalStateRef.current({
            name: designRef.current.team || "YOU", color: designRef.current.body, number: designRef.current.number,
            circuitId: outlineId, x: car.x, y: car.y, h: car.heading,
            speedKmh: Math.hypot(car.vx, car.vy) * 3.6,
            lap: car.lapCount + 1, dist: wk.playerDist, ts: Date.now(),
          });
        }
        // Player race distance (continuous metres, grid slots are negative)
        {
          let dArc = car.arc - wk.prevArc;
          if (dArc < -0.5) dArc += 1;
          if (dArc > 0.5) dArc -= 1;
          if (Math.abs(dArc) < 0.05) wk.playerDist += dArc * geom.total;
          wk.prevArc = car.arc;
        }
        // Track limits (Race Weekend): off-track at speed = warning, 3 = +5s
        wk.warnCooldown = Math.max(0, wk.warnCooldown - dt);
        if (inWeekend && (wk.phase === "race" || wk.phase === "qualifying") && car.offTrack && !wk.offTrackPrev && Math.abs(fwd) > 18 && wk.warnCooldown <= 0) {
          wk.warnCooldown = 6;
          if (wk.phase === "qualifying") {
            pushRadio("Lap deleted — track limits.", "Lap ပယ်ဖျက်ခံရပြီ — track limits။");
          } else {
            wk.warnings += 1;
            if (wk.warnings % 3 === 0) {
              wk.penalties += 5;
              pushRadio(`Track limits x${wk.warnings} — 5 second penalty.`, `Track limits ${wk.warnings} ကြိမ် — ၅ စက္ကန့် penalty။`);
            } else {
              pushRadio(`Track limits warning ${wk.warnings} — keep it on the road.`, `Track limits သတိပေးချက် ${wk.warnings} — လမ်းပေါ်မှာပဲ မောင်း။`);
            }
          }
        }
        wk.offTrackPrev = car.offTrack;
        // Player pit lane (arcade assist, labelled): queued stop
        // starts at pit entry, assist guides the car down the lane
        // at the limiter, box stop, then exit merge. Compound /
        // repair / fuel land only when the box stop completes.
        if (inWeekend && wk.phase === "race" && wk.pitQueued && wk.pitPhase === "none"
          && car.arc > 0.885 && car.arc < 0.99) {
          wk.pitPending = wk.pitQueued;
          wk.pitQueued = null;
          setPitQueued(null);
          wk.pitPhase = "entry";
          wk.pitSpeedChecked = false;
          wk.lapDirty = true;
          const lim = pitLimitKmh(outlineId);
          pushRadio(
            `Box box — pit entry, arcade assist guiding you in. Limiter ${lim} km/h at the line, brake for it!`,
            `Box box — pit entry၊ arcade assist က လမ်းညွှန်ပေးမည်။ Limiter ${lim} km/h မျဉ်းမှာ brake နင်းထား!`,
          );
          buzzRef.current(50);
        }
        if (inWeekend && wk.phase === "race" && wk.pitPhase !== "none") {
          // Speeding in the pit lane (simplified, arcade): crossing
          // the limiter line far over the limit = +5s. The limiter
          // itself then caps speed for the rest of the lane.
          if (!wk.pitSpeedChecked && prevArc < PIT_LIMITER_ARC && car.arc >= PIT_LIMITER_ARC && car.arc < 0.99) {
            wk.pitSpeedChecked = true;
            const lim = pitLimitKmh(outlineId);
            const entryKmh = Math.abs(fwd) * 3.6;
            if (entryKmh > lim + 22) {
              wk.penalties += 5;
              pushRadio(
                `Speeding in the pit lane — ${Math.round(entryKmh)} in a ${lim} limit, 5 second penalty (arcade).`,
                `Pit lane မှာ အရှိန်လွန် — limit ${lim} ကို ${Math.round(entryKmh)} နဲ့ ဝင်လာသည်၊ ၅ စက္ကန့် penalty (arcade)။`,
              );
            } else {
              wk.pitPhase = "lane";
              pushRadio(`Limiter on — ${lim} km/h, pit box ahead.`, `Limiter ဖွင့်ပြီ — ${lim} km/h၊ pit box ရှေ့မှာ။`);
            }
            if (wk.pitPhase === "entry") wk.pitPhase = "lane";
          }
          if (wk.pitPhase === "entry" && car.arc >= PIT_LIMITER_ARC && car.arc < PIT_BOX_ARC) wk.pitPhase = "lane";
          // Arrive at the pit box: stop on the marks, crew animation
          // runs off pitTimer (2D overlay + 3D crew).
          if ((wk.pitPhase === "entry" || wk.pitPhase === "lane") && car.arc >= PIT_BOX_ARC && car.arc < 0.9995) {
            const bp = pointAtArc(geom, PIT_BOX_ARC);
            car.x = bp.x - Math.sin(bp.heading) * PIT_LANE_OFFSET;
            car.y = bp.y + Math.cos(bp.heading) * PIT_LANE_OFFSET;
            car.heading = bp.heading;
            car.vx = 0; car.vy = 0;
            wk.pitPhase = "box";
            // Base stop 4.2 s; the tap-timing mini-game (jack, 4 wheel
            // guns, drop) cuts it toward ~2.1 s or fumbles it longer.
            wk.pitTimer = 4.2;
            setPitGame({ step: 0, results: [], startedAt: performance.now() });
            pushRadio("In the box — pit crew working! Tap in the green for a fast stop.", "Box ထဲ ရောက်ပြီ — pit crew လုပ်နေသည်! Stop မြန်ရန် အစိမ်းရောင်ထဲ tap လုပ်။", 2);
            buzzRef.current([40, 30, 40], true);
          }
          if (wk.pitPhase === "exit" && car.arc > PIT_EXIT_END_ARC && car.arc < 0.5) {
            wk.pitPhase = "none";
            pushRadio("Pit exit clear — back to racing speed.", "Pit exit ရှင်းပြီ — racing speed ပြန်တက်လို့ရပြီ။");
          }
        }
        // Overtaking under yellow / safety car / restart (player):
        // first time = warning + give the place back within 8s;
        // keeping it, or doing it again, = +5s (arcade).
        if (inWeekend && wk.phase === "race" && wk.pitPhase === "none"
          && (wk.flag === "yellow" || wk.flag === "safety" || wk.scPhase === "restart")) {
          if (wk.giveBack) {
            const gbAi = aiRef.current.find((a) => a.code === wk.giveBack?.code);
            if (gbAi && wk.playerDist < gbAi.dist - 2) {
              pushRadio(`Position given back to ${gbAi.code} — good, no penalty.`, `${gbAi.code} ကို နေရာ ပြန်ပေးပြီ — ကောင်းသည်၊ penalty မရှိ။`);
              wk.giveBack = null;
            } else if (nowRef.current > wk.giveBack.until) {
              wk.penalties += 5;
              wk.yellowAhead = wk.yellowAhead.filter((c) => c !== wk.giveBack?.code);
              pushRadio("You kept the place under yellow — 5 second penalty (arcade).", "Yellow အောက်မှာ နေရာ ပြန်မပေးဘူး — ၅ စက္ကန့် penalty (arcade)။");
              wk.giveBack = null;
            }
          } else {
            const passed = aiRef.current.find((a) => wk.yellowAhead.includes(a.code)
              && (a.pitPhase ?? "none") === "none" && (a.spinTimer ?? 0) <= 0
              && wk.playerDist > a.dist + 2);
            if (passed) {
              if (!wk.yellowWarned) {
                wk.yellowWarned = true;
                wk.giveBack = { code: passed.code, until: nowRef.current + 8 };
                pushRadio(
                  `Overtaking under yellow! Give the place back to ${passed.code} within 8 seconds.`,
                  `Yellow အောက်မှာ ကျော်တက်မိပြီ! ${passed.code} ကို ၈ စက္ကန့်အတွင်း နေရာ ပြန်ပေး။`,
                );
                buzzRef.current([70, 40, 70]);
              } else {
                wk.penalties += 5;
                wk.yellowAhead = wk.yellowAhead.filter((c) => c !== passed.code);
                pushRadio("Overtaking under yellow again — 5 second penalty (arcade).", "Yellow အောက်မှာ ထပ်ကျော်တက်သည် — ၅ စက္ကန့် penalty (arcade)။");
              }
            }
          }
        }
        // Skid marks for the 2D view
        if (Math.abs(fwd) > 16 && (Math.abs(car.steer) > 0.62 || brakeIn)) {
          skidRef.current.push({ x1: car.x, y1: car.y, x2: car.x - car.vx * 0.06, y2: car.y - car.vy * 0.06 });
          if (skidRef.current.length > 260) skidRef.current.splice(0, skidRef.current.length - 260);
        }
        // Timing: sector + lap crossings (forward only)
        const nowS = nowRef.current;
        const crossed = (mark: number) =>
          fwd > 2 &&
          ((prevArc < mark && car.arc >= mark && car.arc - prevArc < 0.5) ||
            (mark === 0 && prevArc > 0.9 && car.arc < 0.1));
        if (crossed(0)) {
          // Formation lap complete -> form the grid + start lights
          if (inWeekend && wk.phase === "formation" && wk.playerDist > geom.total * 0.8) {
            wk.onFormationDone?.();
          }
          const suppressTiming = inWeekend && (wk.phase === "formation" || wk.phase === "lights" || wk.phase === "grid" || wk.phase === "finished");
          if (!suppressTiming && car.lapStart !== null) {
            const lapTime = nowS - car.lapStart;
            if (lapTime > 20) {
              car.lastLap = lapTime;
              if (car.bestLap === null || lapTime < car.bestLap) {
                car.bestLap = lapTime;
                if (lapSamplesRef.current.length > 50) {
                  ghostRef.current = { samples: [...lapSamplesRef.current], best: lapTime };
                }
              }
              // Own-lap analysis vs session best (speed/throttle/brake)
              {
                const rawTel = telemetryRef.current;
                const clean: TelemetrySample[] = [];
                let maxArc = -1;
                for (const s of rawTel) {
                  if (s.arc >= maxArc - 0.002) {
                    clean.push(s);
                    maxArc = Math.max(maxArc, s.arc);
                  }
                }
                if (clean.length > 40) {
                  const prevBest = bestTelemetryRef.current;
                  const isNewBest = prevBest === null || lapTime < prevBest.time;
                  const compare = prevBest && !isNewBest ? prevBest : prevBest ?? { samples: clean, time: lapTime };
                  setAnalysis(analyzeLap(clean, compare.samples, lapTime, compare.time, geom.corners, geom.total));
                  setAnalysisOpen(true);
                  if (isNewBest) bestTelemetryRef.current = { samples: clean, time: lapTime };
                }
                telemetryRef.current = [];
              }
              if (onLapRef.current && lapSamplesRef.current.length > 20) {
                const raw = lapSamplesRef.current;
                const step = Math.max(1, Math.floor(raw.length / 420));
                const samples = raw
                  .filter((_, i) => i % step === 0)
                  .map((sm) => ({
                    t: Math.round(sm.t * 100) / 100,
                    x: Math.round(sm.x * 10) / 10,
                    y: Math.round(sm.y * 10) / 10,
                    h: Math.round(sm.h * 1000) / 1000,
                  }));
                onLapRef.current({ outlineId, circuitName: geom.name, lapTime, samples });
              }
              lapSamplesRef.current = [];
              if (car.sectorStart !== null) car.sectors[2] = nowS - car.sectorStart;
              car.lapCount += 1;
              // Adaptive AI learns from clean race laps only (no
              // flags, pit lane, or off-track excursions that lap).
              if (inWeekend && wk.phase === "race" && !wk.lapDirty && wk.pitPhase === "none") {
                updateAdaptive(lapTime);
              }
              if (inWeekend && wk.phase === "qualifying" && (wk.qualiBest === null || lapTime < wk.qualiBest)) {
                wk.qualiBest = lapTime;
                pushRadio(`Quali lap ${fmtTime(lapTime)} — end qualifying when ready.`, `Quali lap ${fmtTime(lapTime)} — အဆင်သင့်ဖြစ်ရင် qualifying အဆုံးသတ်။`);
              }
              // Race finish: classification + podium + career points
              if (inWeekend && wk.phase === "race" && !wk.finished && car.lapCount >= wk.raceLaps) {
                wk.finished = true;
                const entries = [
                  { code: "YOU", color: "#e10600", dist: wk.playerDist - wk.penalties * 26 },
                  ...aiRef.current.map((a) => ({ code: a.code, color: a.color, dist: a.dist })),
                ].sort((a, b) => b.dist - a.dist);
                const leaderDist = entries[0]?.dist ?? 0;
                const rows = entries.map((e, i) => ({
                  code: e.code, color: e.color,
                  gap: i === 0 ? "—" : `+${((leaderDist - e.dist) / 42).toFixed(1)}s`,
                  points: POINTS[i] ?? 0,
                }));
                setClassification(rows);
                setPodiumShow(true);
                const myPos = rows.findIndex((r) => r.code === "YOU") + 1;
                const earned = POINTS[myPos - 1] ?? 0;
                setCareerPoints((prev) => {
                  const next = prev + earned;
                  try { window.localStorage.setItem("f1-career-points", String(next)); } catch { /* noop */ }
                  return next;
                });
                setPhase("finished");
                pushRadio(
                  myPos <= 3 ? `Podium! P${myPos} — brilliant drive.` : `Chequered flag — P${myPos}. Points: ${earned}.`,
                  myPos <= 3 ? `Podium! P${myPos} — အရမ်းကောင်းတဲ့ မောင်းနှင်မှု။` : `Chequered flag — P${myPos}။ Points: ${earned}။`,
                );
              } else if (inWeekend && wk.phase === "race") {
                pushRadio(`Lap ${car.lapCount + 1} of ${wk.raceLaps} — keep pushing.`, `Lap ${car.lapCount + 1} / ${wk.raceLaps} — ဆက်ဖိမောင်း။`);
              }
            }
          }
          if (suppressTiming) telemetryRef.current = [];
          wk.lapDirty = wk.flag !== "green" || wk.pitPhase !== "none";
          car.lapStart = suppressTiming ? null : nowS;
          car.sectorStart = suppressTiming ? null : nowS;
          car.sector = 0;
        } else if (car.lapStart !== null && crossed(1 / 3) && car.sector === 0) {
          if (car.sectorStart !== null) car.sectors[0] = nowS - car.sectorStart;
          car.sectorStart = nowS;
          car.sector = 1;
        } else if (car.lapStart !== null && crossed(2 / 3) && car.sector === 1) {
          if (car.sectorStart !== null) car.sectors[1] = nowS - car.sectorStart;
          car.sectorStart = nowS;
          car.sector = 2;
        }
        lapClockRef.current = car.lapStart !== null ? nowS - car.lapStart : null;
        // Dash data for the cockpit wheel display + haptic ticks.
        {
          const kmhDash = Math.abs(fwd) * 3.6;
          const eraDash = eraSoundOf(designRef.current.era);
          const gd = gearAndRpm(kmhDash, eraDash);
          dashRef.current = {
            gear: fwd < -1 ? "R" : kmhDash < 1 ? "N" : String(gd.gear),
            speedKmh: kmhDash, rpm: gd.rpm, redline: eraDash.redlineRpm, drs: car.drsOpen,
          };
          const hf = hapticFxRef.current;
          if (gd.gear !== hf.gear && hf.gear !== 0 && kmhDash > 30 && throttleIn) buzzRef.current(9);
          hf.gear = gd.gear;
          // Engine tick near the redline under throttle (subtle).
          if (throttleIn && gd.rpm > eraDash.redlineRpm * 0.88 && nowRef.current - hf.engineAt > 0.85) {
            hf.engineAt = nowRef.current;
            buzzRef.current(10);
          }
          if (car.lockup && nowRef.current - hf.lockAt > 0.5) {
            hf.lockAt = nowRef.current;
            buzzRef.current([22, 20, 22]);
          }
        }
        // Engine sound from speed (param updates throttled: 30 Hz
        // in battery saver, 60 Hz otherwise)
        if (soundOn && engineRef.current && stepCount % (batterySaverEffRef.current ? 4 : 2) === 0) {
          const kmh = Math.abs(fwd) * 3.6;
          const eraSound = eraSoundOf(designRef.current.era);
          const { gear, rpm } = gearAndRpm(kmh, eraSound);
          engineRef.current.setDrive({
            rpm: throttleIn && kmh < 5 ? eraSound.redlineRpm * 0.7 : rpm,
            gear,
            throttle: Math.max(pedalRef.current.throttle, brakeIn ? 0.05 : 0.18),
            replaySpeed: 1,
            era: eraSound,
          });
          engineRef.current.setFx({
            slip: Math.max(
              Math.min(1, Math.abs(car.slip) * 3.2) * (kmh > 40 ? 1 : 0.3),
              car.lockup ? 0.85 : 0,
              car.wheelspin * 0.55,
            ),
            crowd: Math.max(0, 1 - Math.min(car.arc, 1 - car.arc) / 0.045) * (inWeekend ? 0.9 : 0.45),
            kerb: centreDist > ROAD_HALF - 0.6 && centreDist < ROAD_HALF + 2.4 && kmh > 60 ? 0.8 : car.offTrack && kmh > 45 ? 0.45 : 0,
            wind: Math.min(1, kmh / 320),
            slipSide: car.steer,
          });
          // Spatial rival engines: nearest 3 AI cars, panned by side.
          if (optsRef.current.opponents || inWeekend) {
            const rivals = aiRef.current.map((ai) => {
              const p = pointAtArc(geom, ai.arc);
              const rx = p.x - Math.sin(p.heading) * ai.lane - car.x;
              const ry = p.y + Math.cos(p.heading) * ai.lane - car.y;
              const dist = Math.hypot(rx, ry);
              const side = (rx * -Math.sin(car.heading) + ry * Math.cos(car.heading)) / Math.max(1, dist);
              const aheadM = rx * Math.cos(car.heading) + ry * Math.sin(car.heading);
              return { dist, pan: Math.max(-1, Math.min(1, side)), ahead: aheadM, speedKmh: ai.speed * 3.6, pitch: eraSoundOf(aiEraOf(ai.code, designRef.current)).pitch };
            }).filter((r) => r.dist < 90).sort((a, b) => a.dist - b.dist).slice(0, 3);
            engineRef.current.setRivals(rivals);
          } else {
            engineRef.current.setRivals([]);
          }
        }
      }
    };
    let idleTimer = 0;
    const step = (now: number) => {
      // Tab hidden or pause menu open: freeze physics/HUD (poll
      // slowly for resume) instead of simulating behind the
      // overlay. Photo mode keeps the HUD alive.
      if (document.hidden || (pausedRef.current && !photoModeRef.current)) {
        last = null;
        acc = 0;
        idleTimer = window.setTimeout(
          () => { raf = requestAnimationFrame(step); },
          document.hidden ? 250 : 50,
        );
        return;
      }
      // Physics rAF cap 30/60 (2026-12-27 heat): on a 120 Hz panel
      // the loop woke 120x/s to batch 120 Hz steps; now it wakes
      // at the render cap and batches the same fixed steps, so
      // handling is identical with half/quarter the wakeups.
      if (last !== null && now - lastFrameAt < 1000 / fpsCapEffRef.current - 2) {
        raf = requestAnimationFrame(step);
        return;
      }
      lastFrameAt = now;
      frameId += 1;
      const frameDt = last === null ? 0 : Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      acc += frameDt;
      let n = 0;
      while (acc >= STEP && n < 14) { runPhysics(STEP); acc -= STEP; n++; }
      if (n >= 14) acc = 0; // shed backlog instead of spiral-of-death
      // HUD/React re-render at ~30 Hz (3D canvas reads refs itself
      // every frame) — halves main-thread churn on phones.
      hudAcc += frameDt;
      // 20 Hz HUD on touch phones (whole-panel React re-render is the
      // main-thread cost), 30 Hz elsewhere. Canvas reads refs itself.
      const hudHz = batterySaverEffRef.current ? 10
        : window.matchMedia?.("(pointer: coarse)").matches ? 20 : 30;
      if (hudAcc >= 1 / hudHz) { hudAcc = 0; setFrame((f) => f + 1); }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); window.clearTimeout(idleTimer); };
  }, [geom, soundOn, outlineId, lang]);

  if (!geom || !carRef.current) return <p className="py-8 text-[var(--dim)]">—</p>;
  const car = carRef.current;
  const speedKmh = Math.hypot(car.vx, car.vy) * 3.6;
  const fwdKmh = (car.vx * Math.cos(car.heading) + car.vy * Math.sin(car.heading)) * 3.6;
  const { gear, rpm } = gearAndRpm(speedKmh, eraSoundOf(design.era));
  const currentLap = car.lapStart !== null ? nowRef.current - car.lapStart : null;

  // Camera
  const fullW = Math.max(geom.bounds.w, geom.bounds.h / 0.62);
  const target = photoMode && !view3d
    ? {
        cx: car.x + Math.cos(photoRef.current.orbit.az) * photoRef.current.orbit.dist * 1.5,
        cy: car.y + Math.sin(photoRef.current.orbit.az) * photoRef.current.orbit.dist * 1.5,
        w: photoRef.current.orbit.dist * 10,
      }
    : cockpit
    ? { cx: car.x + Math.cos(car.heading) * 26 + car.vx * 0.3, cy: car.y + Math.sin(car.heading) * 26 + car.vy * 0.3, w: 96 }
    : followCam
    ? { cx: car.x + car.vx * 0.45, cy: car.y + car.vy * 0.45, w: zoomW }
    : { cx: geom.bounds.minX + geom.bounds.w / 2, cy: geom.bounds.minY + geom.bounds.h / 2, w: fullW };
  if (!camRef.current) camRef.current = target;
  else {
    const nowMs = performance.now();
    const camDt = Math.min(0.1, Math.max(0.001, (nowMs - (camRef.current.t ?? nowMs)) / 1000));
    camRef.current.t = nowMs;
    const k = 1 - Math.exp(-camDt * (followCam ? 4.2 : 7));
    camRef.current = {
      cx: camRef.current.cx + (target.cx - camRef.current.cx) * k,
      cy: camRef.current.cy + (target.cy - camRef.current.cy) * k,
      w: camRef.current.w + (target.w - camRef.current.w) * k,
      t: nowMs,
    };
  }
  const cam = camRef.current;
  const camH = cam.w * 0.62;
  const viewBox = `${cam.cx - cam.w / 2} ${cam.cy - camH / 2} ${cam.w} ${camH}`;
  const labelScale = Math.max(6, cam.w / 55);

  const resetToTrack = () => {
    if (nowRef.current < resetCooldownRef.current) return;
    resetCooldownRef.current = nowRef.current + 3;
    const p = pointAtArc(geom, car.arc);
    car.x = p.x; car.y = p.y; car.heading = p.heading;
    car.vx = 0; car.vy = 0; car.yawRate = 0; car.steer = 0; car.offTrack = false; camRef.current = null;
    const wk = weekendRef.current;
    if (wk.mode === "weekend" && (wk.phase === "race" || wk.phase === "qualifying") && wk.flag !== "red") {
      wk.penalties += 5; wk.lapDirty = true;
      pushRadio("Reset to track — 5 second penalty (arcade).", "Track ပေါ် ပြန်ထားပြီ — ၅ စက္ကန့် penalty (arcade)။");
    } else {
      pushRadio("Reset to track.", "Track ပေါ် ပြန်ထားပြီ။");
    }
    buzzRef.current(40);
  };
  resetRef.current = resetToTrack;
  const backToStart = () => {
    weekendRef.current.pitPhase = "none";
    weekendRef.current.pitTimer = 0;
    const fresh = spawn(geom, 0.992);
    (fresh as CarState & { _g?: string })._g = outlineId;
    fresh.bestLap = car.bestLap;
    carRef.current = fresh;
    camRef.current = null;
    telemetryRef.current = [];
  };

  // --- Photo mode ---
  const enterPhoto = () => {
    photoRef.current.wasPaused = pausedRef.current;
    photoRef.current.orbit = { az: car.heading + Math.PI, el: 0.3, dist: 15 };
    setPaused(true);
    setPhotoModeState(true);
  };
  const exitPhoto = () => {
    setPhotoModeState(false);
    setPaused(photoRef.current.wasPaused);
  };
  photoToggleRef.current = () => (photoMode ? exitPhoto() : enterPhoto());
  const savePhoto = async () => {
    let dataUrl: string | null = null;
    if (view3d) {
      dataUrl = photoRef.current.capture?.() ?? null;
    } else if (svgRef.current) {
      // 2D snapshot: serialize the track SVG to a PNG via canvas.
      const svg = svgRef.current;
      const xml = new XMLSerializer().serializeToString(svg);
      const img = new Image();
      const svgUrl = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
      await new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = svgUrl;
      });
      const canvas = document.createElement("canvas");
      canvas.width = 1280;
      canvas.height = Math.round(1280 * (camH / cam.w));
      const ctx = canvas.getContext("2d");
      if (ctx && img.width > 0) {
        ctx.fillStyle = "#2c4426";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        dataUrl = canvas.toDataURL("image/png");
      }
      URL.revokeObjectURL(svgUrl);
    }
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `f1-drive-${outlineId}-photo.png`;
    a.click();
  };
  const photoDragRef = useRef<{ x: number; y: number } | null>(null);
  const onPhotoPointer = (e: ReactPointerEvent) => {
    if (!photoMode) return;
    if (e.type === "pointerdown") {
      photoDragRef.current = { x: e.clientX, y: e.clientY };
    } else if (e.type === "pointermove" && photoDragRef.current) {
      const dx = e.clientX - photoDragRef.current.x;
      const dy = e.clientY - photoDragRef.current.y;
      photoDragRef.current = { x: e.clientX, y: e.clientY };
      const orbit = photoRef.current.orbit;
      orbit.az -= dx * 0.008;
      orbit.el = Math.max(0.04, Math.min(1.25, orbit.el + dy * 0.006));
      setFrame((f) => f + 1); // 2D orbit re-render (3D reads the ref)
    } else {
      photoDragRef.current = null;
    }
  };

  // --- Race Weekend flow ---
  const wk = weekendRef.current;
  const placeOnGrid = (order: string[], tyreTemp = 88) => {
    wk.gridOrder = order;
    order.forEach((code, i) => {
      const row = Math.floor(i / 2);
      const lane = i % 2 === 0 ? -3.2 : 3.2;
      const dist = -(18 + row * 16) - (i % 2) * 0.4;
      const arc = (((dist / geom.total) % 1) + 1) % 1;
      if (code === "YOU") {
        const pt = pointAtArc(geom, arc);
        const nx = -Math.sin(pt.heading);
        const ny = Math.cos(pt.heading);
        car.x = pt.x + nx * lane;
        car.y = pt.y + ny * lane;
        car.heading = pt.heading;
        car.vx = 0; car.vy = 0; car.arc = arc; car.nearest = Math.floor(arc * SAMPLES) % SAMPLES;
        car.lapStart = null; car.sectorStart = null; car.lapCount = 0; car.sectors = [null, null, null];
        car.tyreWear = 0; car.tyreTemp = tyreTemp; car.fuel = 100; car.damage = 0;
        wk.pitPhase = "none"; wk.playerPitted = false; wk.scPhase = "off"; clearFlagState();
        car.compound = rainOn ? "wet" : "soft";
        wk.playerDist = dist;
        wk.prevArc = arc;
      } else {
        const ai = aiRef.current.find((a) => a.code === code);
        if (ai) {
          ai.dist = dist; ai.arc = arc; ai.lane = lane; ai.speed = 0; ai.grid = i + 1;
          ai.pitted = false; ai.pitTimer = 0; ai.pitPhase = "none"; ai.pitPendingCompound = undefined;
          ai.pitLap = Math.max(1, Math.floor(raceLaps * (0.35 + Math.random() * 0.3)));
          ai.compound = rainOn ? "wet" : i % 3 === 0 ? "medium" : "soft";
        }
      }
    });
    camRef.current = null;
  };
  const startQualifying = () => {
    setMode("weekend");
    setOpponentsOn(true);
    setClassification([]);
    setQuali([]);
    wk.penalties = 0; wk.warnings = 0; wk.jumpStart = false; wk.finished = false; wk.qualiBest = null;
    wk.pitTimer = 0; wk.pitQueued = null; wk.pitPending = null; setPitQueued(null);
    wk.pitPhase = "none"; wk.playerPitted = false; wk.scPhase = "off"; wk.restartUntil = 0;
    wk.adaptiveFactor = 1; wk.cleanLaps = []; wk.lapDirty = false; clearFlagState();
    setFlag("green");
    aiRef.current = AI_ROSTER.map(([code, color, skill], i) => ({
      arc: 0.04 + i * 0.045, speed: 34, skill, lane: (i % 2 === 0 ? -1 : 1) * 2.6, code, color,
      dist: (0.04 + i * 0.045) * geom.total, compound: rainOn ? "wet" as Compound : "soft" as Compound,
      pitTimer: 0, pitLap: 3, pitted: false, grid: i + 1,
    }));
    const fresh = spawn(geom, 0.992);
    (fresh as CarState & { _g?: string })._g = outlineId;
    fresh.compound = rainOn ? "wet" : "soft";
    carRef.current = fresh;
    wk.playerDist = -0.008 * geom.total;
    wk.prevArc = 0.992;
    camRef.current = null;
    setPhase("qualifying");
    pushRadio("Qualifying — out lap, then push for a flying lap.", "Qualifying — out lap ပြီးရင် flying lap အတွက် ဖိမောင်း။");
  };
  const endQualifying = () => {
    const avgSpeed = geom.aiSpeed.reduce((a, b) => a + b, 0) / geom.aiSpeed.length;
    const baseLap = geom.total / Math.max(20, avgSpeed * 1.72); // calibrated to a driven arcade lap
    const rows = AI_ROSTER.map(([code, color, skill]) => ({
      code, color,
      time: baseLap / (skill * DIFF_MULT[difficulty] * eraPerfOf(aiEraOf(code, design)).pace) * (0.995 + Math.random() * 0.012),
    }));
    rows.push({ code: "YOU", color: design.body, time: wk.qualiBest ?? baseLap * 1.09 });
    rows.sort((a, b) => a.time - b.time);
    setQuali(rows);
    const order = rows.map((r) => r.code);
    placeOnGrid(order);
    setPhase("grid");
    const myPos = order.indexOf("YOU") + 1;
    pushRadio(`Grid set — you start P${myPos}. Formation lap next.`, `Grid သတ်မှတ်ပြီ — P${myPos} က စရမည်။ Formation lap နောက်တစ်ဆင့်။`);
  };
  const startLights = () => {
    // Formation-lap tyre temp carries to the start (grip at lights-out).
    const warmedTemp = carRef.current?.tyreTemp ?? 88;
    placeOnGrid(wk.gridOrder.length === 20 ? wk.gridOrder : ["YOU", ...AI_ROSTER.map((r) => r[0])], warmedTemp);
    pushRadio(
      warmedTemp >= 92 ? `Tyres at ${Math.round(warmedTemp)} degrees — in the window, good start grip.` : `Tyres only ${Math.round(warmedTemp)} degrees — cold, careful with the throttle at the start.`,
      warmedTemp >= 92 ? `Tyre ${Math.round(warmedTemp)}°C — window ထဲမှာ၊ start grip ကောင်းမည်။` : `Tyre ${Math.round(warmedTemp)}°C သာ — အေးနေသေး၊ start မှာ throttle သတိထား။`,
      2,
    );
    wk.jumpStart = false;
    wk.pitPhase = "none"; wk.scPhase = "off"; wk.lapDirty = false; clearFlagState();
    // Seed Adaptive AI from the qualifying lap if there is one.
    wk.adaptiveFactor = 1; wk.cleanLaps = [];
    if (wk.qualiBest !== null) updateAdaptive(wk.qualiBest);
    setFlag("green");
    setPhase("lights");
    setLights(0);
    pushRadio("Grid formed — watch the lights.", "Grid စီပြီးပြီ — မီးတွေကို စောင့်ကြည့်။");
    for (let i = 1; i <= 5; i++) {
      window.setTimeout(() => { if (wk.phase === "lights") setLights(i); }, i * 750);
    }
    window.setTimeout(() => {
      if (wk.phase !== "lights") return;
      setLights(0);
      wk.raceStart = nowRef.current;
      wk.nextFlagAt = 55 + Math.random() * 70;
      setPhase("race");
      lightsOutAtRef.current = performance.now();
      setReactionMs(null);
      pushRadio("Lights out — go go go!", "မီးပိတ်ပြီ — သွား သွား သွား!");
    }, 5 * 750 + 500 + Math.random() * 1100);
  };
  wk.onFormationDone = () => { if (wk.phase === "formation") startLights(); };
  const startFormation = () => {
    // Blankets off: tyres start cold (62°C); weave + brake to warm.
    placeOnGrid(wk.gridOrder.length === 20 ? wk.gridOrder : ["YOU", ...AI_ROSTER.map((r) => r[0])], rainOn ? 55 : 62);
    wk.weaveHeat = 0;
    setPhase("formation");
    pushRadio("Formation lap — tyres cold. Weave left-right and drag the brakes to warm them; temp at the grid is your start grip.", "Formation lap — tyre အေးနေပြီ။ ဘယ်-ညာ weave လုပ်ပြီး brake ဆွဲထား၍ ပူအောင်လုပ်။ Grid ရောက်ချိန် temp က start grip ဖြစ်သည်။", 2);
  };
  const queuePit = (compound: Compound) => {
    if (phase !== "race") return;
    wk.pitQueued = compound;
    setPitQueued(compound);
    const lim = pitLimitKmh(outlineId);
    pushRadio(
      `Box this lap for ${compound}s — pit entry before S/F, limiter ${lim} km/h, arcade assist will guide you in.`,
      `ဒီ lap မှာ ${compound} tyre အတွက် box ဝင် — S/F မတိုင်ခင် pit entry၊ limiter ${lim} km/h၊ arcade assist က လမ်းညွှန်ပေးမည်။`,
    );
  };
  // Start sequence stages (walk -> helmet -> climb -> wheel -> engine).
  useEffect(() => {
    if (!startSeq) return;
    setStartStage(0);
    const timers = [1, 2, 3, 4].map((stage) =>
      window.setTimeout(() => {
        setStartStage(stage);
        if (stage === 4) buzzRef.current([45, 60, 90], true);
      }, stage * 1350),
    );
    const done = window.setTimeout(() => {
      setStartSeq(false);
      try { window.sessionStorage.setItem("f1-start-seq-done", "1"); } catch { /* noop */ }
    }, 5 * 1350 + 500);
    return () => { timers.forEach((x) => window.clearTimeout(x)); window.clearTimeout(done); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startSeq]);
  const skipStartSeq = () => {
    setStartSeq(false);
    try { window.sessionStorage.setItem("f1-start-seq-done", "1"); } catch { /* noop */ }
  };
  // Pit mini-game tap: needle sweeps 0..1..0 every 1.8 s; green zone
  // centre. Perfect -0.35 s, good -0.15 s, fumble +0.45 s.
  const pitNeedle = (startedAt: number) => {
    const ph = ((performance.now() - startedAt) / 900) % 2;
    return ph < 1 ? ph : 2 - ph;
  };
  const pitTap = () => {
    const game = pitGameRef.current;
    if (!game || weekendRef.current.pitTimer <= 0) return;
    const needle = pitNeedle(game.startedAt);
    const off = Math.abs(needle - 0.5);
    const result = off < 0.07 ? "perfect" : off < 0.17 ? "good" : "miss";
    weekendRef.current.pitTimer = Math.max(0.35,
      weekendRef.current.pitTimer + (result === "perfect" ? -0.35 : result === "good" ? -0.15 : 0.45));
    buzzRef.current(result === "miss" ? [50, 40, 50] : result === "perfect" ? [25, 30, 45] : 30, true);
    const next = { step: game.step + 1, results: [...game.results, result], startedAt: performance.now() };
    if (next.step >= 6) {
      setPitGame(null);
      const perfects = next.results.filter((r) => r === "perfect").length;
      pushRadio(
        perfects >= 4 ? "Lightning stop — crew nailed it!" : "Stop done — crew clear, watch for the release.",
        perfects >= 4 ? "Stop အရမ်းမြန်တယ် — crew တော်တယ်!" : "Stop ပြီးပြီ — crew ရှင်းပြီ၊ release ကို စောင့်ကြည့်။",
        2,
      );
    } else {
      setPitGame(next);
    }
  };
  pitTapRef.current = pitTap;
  const exitWeekend = () => {
    setMode("free");
    setPhase("idle");
    wk.pitPhase = "none"; wk.scPhase = "off"; clearFlagState();
    setFlag("green");
    aiRef.current = [];
    backToStart();
  };
  // Live standings (Race Weekend timing tower)
  const standings = mode === "weekend" && aiRef.current.length > 0
    ? [
        { code: "YOU", color: design.body, dist: wk.playerDist, compound: car.compound, pitted: wk.playerPitted },
        ...aiRef.current.map((a) => ({ code: a.code, color: a.color, dist: a.dist, compound: a.compound, pitted: a.pitted })),
      ].sort((a, b) => b.dist - a.dist)
    : [];
  const myPosition = standings.findIndex((e) => e.code === "YOU") + 1;
  safetyCarRef.current = wk.scPhase !== "off"
    ? { arc: wk.scArc, lane: wk.scLane, code: "SC", color: "#c0c4cc", compound: "hard" as Compound, safetyCar: true }
    : null;
  const ghostDelta = ghostRef.current && currentLap !== null
    ? currentLap - car.arc * ghostRef.current.best
    : null;

  // QA hook (only with ?qa=1): lets automated end-to-end checks drive the
  // state machine and read car state. Inert in normal use.
  if (typeof window !== "undefined" && (window.location.search.includes("qa=1") || window.location.search.includes("qa=pitsc"))) {
    (window as unknown as { __f1Drive?: unknown }).__f1Drive = {
      carRef, aiRef, wk, geom, outlineId,
      actions: {
        startQualifying, endQualifying, startFormation, startLights, queuePit, backToStart,
        deployYellow, deploySafetyCar,
        // ?qa=pitsc: jump straight to pit entry at speed with a stop
        // queued (race phase), or force a flag period on demand.
        qaPitEntry: (compound: Compound = "soft", speedMs = 52) => {
          const pt = pointAtArc(geom, 0.9);
          car.x = pt.x; car.y = pt.y; car.heading = pt.heading; car.arc = 0.9;
          car.nearest = Math.floor(0.9 * SAMPLES);
          car.vx = Math.cos(pt.heading) * speedMs; car.vy = Math.sin(pt.heading) * speedMs;
          wk.prevArc = 0.9;
          wk.playerDist = Math.floor(Math.max(0, wk.playerDist) / geom.total) * geom.total + 0.9 * geom.total;
          wk.pitPhase = "none";
          queuePit(compound);
        },
        qaAdaptive: (lapTime: number) => { wk.lapDirty = false; updateAdaptive(lapTime); return wk.adaptiveFactor; },
        qaEraPerf: () => ({
          playerEra: design.era ?? "2026", player: eraPerfOf(design.era), sound: eraSoundOf(design.era),
          ai: aiRef.current.map((a) => ({ code: a.code, era: aiEraOf(a.code, design), pace: eraPerfOf(aiEraOf(a.code, design)).pace })),
        }),
        resetToTrack, setPaused, setCockpit, setCameraMode, setView3d, toggleFullscreen,
        setRainOn, setTimeOfDay, setGridWalk, setGridSel, setStartSeq, setStartStage,
        setWeatherPrompt, setPodiumShow, pitTap,
        qaPitGame: () => { wk.pitPhase = "box"; wk.pitTimer = 4.2; wk.pitPending = "soft"; setPitGame({ step: 1, results: ["perfect"], startedAt: performance.now() - 450 }); },
        qaPodium: () => {
          setClassification([
            { code: "YOU", color: design.body, gap: "—", points: 25 },
            { code: "VER", color: "#3671c6", gap: "+2.4", points: 18 },
            { code: "NOR", color: "#f47600", gap: "+5.1", points: 15 },
          ]);
          setPodiumShow(true);
        },
        qaWeatherPrompt: () => setWeatherPrompt({ toRain: true }),
        enterPhoto, exitPhoto, savePhoto, updateFeel,
        showSyntheticAnalysis: () => {
          const mk = (slow: number): TelemetrySample[] => {
            const out: TelemetrySample[] = [];
            let time = 0;
            for (let i = 0; i <= 360; i++) {
              const arc = i / 360;
              const idx = Math.floor(arc * SAMPLES) % SAMPLES;
              const corner = geom.corners.some((c) => Math.abs(c.arc - arc) < 0.02);
              const speed = Math.max(45, (geom.cornerSpeed[idx] ?? 60) * 3.6 * (corner ? slow : 1));
              if (i > 0) time += (geom.total / 360) / (speed / 3.6);
              out.push({
                t: time, arc, speedKmh: speed,
                throttle: speed > 200 ? 1 : 0.35,
                brake: corner && arc % 0.05 < 0.012 ? 0.9 : 0,
              });
            }
            return out;
          };
          const best = mk(1);
          const cur = mk(0.92);
          const bestTime = best[best.length - 1]?.t ?? 90;
          const lapTime = cur[cur.length - 1]?.t ?? 92;
          setAnalysis(analyzeLap(cur, best, lapTime, bestTime, geom.corners, geom.total));
          setAnalysisOpen(true);
        },
      },
      teleportArc: (arc: number, speedMs = 30) => {
        const p = pointAtArc(geom, arc);
        car.x = p.x; car.y = p.y; car.heading = p.heading;
        car.vx = Math.cos(p.heading) * speedMs; car.vy = Math.sin(p.heading) * speedMs;
        car.arc = arc; car.nearest = Math.floor(arc * SAMPLES) % SAMPLES;
        wk.prevArc = arc;
      },
    };
  }
  // Touch pads: translucent so the track stays visible under thumbs,
  // clear pressed state (class toggled directly, no React re-render),
  // and slide-transfer — dragging a thumb from ◀ to ▶ (or BRAKE to
  // GAS) moves the input instead of sticking on the first pad. Touch
  // pointers are implicitly captured, so release capture on down or
  // enter/leave never fire for the neighbouring pad.
  const padButton = (
    label: string,
    key: "throttle" | "brake" | "reverse" | "left" | "right",
    symbol: string,
    accent = false,
    small = false,
  ) => {
    const held = () => {
      let set = padPointersRef.current.get(key);
      if (!set) { set = new Set(); padPointersRef.current.set(key, set); }
      return set;
    };
    const press = (el: HTMLButtonElement, pointerId: number) => {
      held().add(pointerId);
      inputRef.current[key] = true;
      el.classList.add("drive-pad-on");
    };
    const release = (el: HTMLButtonElement, pointerId: number) => {
      const set = held();
      set.delete(pointerId);
      if (set.size === 0) {
        inputRef.current[key] = false;
        el.classList.remove("drive-pad-on");
      }
    };
    return (
    <button
      type="button"
      aria-label={label}
      className={`drive-pad${small ? " drive-pad-small" : ""} flex select-none items-center justify-center border font-bold`}
      style={{ touchAction: "none", WebkitUserSelect: "none", userSelect: "none", WebkitTouchCallout: "none",
        background: accent ? "rgba(225,6,0,0.5)" : "rgba(22,22,29,0.38)",
        color: "#fff", borderColor: "rgba(242,240,234,0.28)", borderRadius: 10,
        fontFamily: "'Barlow Condensed', sans-serif", fontSize: small ? 12 : 13, letterSpacing: "0.08em",
      }}
      onPointerDown={(e) => {
        e.preventDefault();
        try { e.currentTarget.releasePointerCapture(e.pointerId); } catch { /* noop */ }
        press(e.currentTarget, e.pointerId);
      }}
      onPointerEnter={(e) => { if (e.buttons > 0) press(e.currentTarget, e.pointerId); }}
      onPointerLeave={(e) => release(e.currentTarget, e.pointerId)}
      onPointerUp={(e) => { e.preventDefault(); release(e.currentTarget, e.pointerId); }}
      onPointerCancel={(e) => release(e.currentTarget, e.pointerId)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {symbol}
    </button>
    );
  };

  // Touch steering mode toggle (persisted in settings): ◀▶ pads or
  // a proportional on-screen steering wheel. Switching clears any
  // held steering input so the car never keeps a stale lock.
  const setSteerMode = (mode: "buttons" | "wheel") => {
    inputRef.current.left = false;
    inputRef.current.right = false;
    padPointersRef.current.delete("left");
    padPointersRef.current.delete("right");
    inputRef.current.wheelSteer = 0;
    inputRef.current.wheelHeld = false;
    wheelDragRef.current = null;
    updateFeel({ steerMode: mode });
  };
  const steerModeGroup = (
    <span className="flex items-center gap-1" role="group" aria-label={t.steerMode}>
      <span className="eyebrow">{t.steerMode}</span>
      <button type="button" className="text-link font-bold" aria-pressed={feel.steerMode === "buttons"}
        aria-label={`${t.steerMode}: ${t.steerButtons}`} onClick={() => setSteerMode("buttons")}>{t.steerButtons}</button>
      <button type="button" className="text-link font-bold" aria-pressed={feel.steerMode === "wheel"}
        aria-label={`${t.steerMode}: ${t.steerWheel}`} onClick={() => setSteerMode("wheel")}>{t.steerWheel}</button>
    </span>
  );
  // On-screen steering wheel: drag/rotate with the thumb, +-110deg
  // of lock, springs back to centre on release. Angle is measured
  // around the wheel centre; grabs near the hub keep the last angle
  // (atan2 is unstable there). Pointer capture keeps the drag alive
  // outside the rim; pedals use other pointers at the same time.
  // 110deg lock (was 135, 2026-12-27): full lock reachable in one
  // thumb sweep without re-gripping mid-corner.
  const WHEEL_LOCK_DEG = 110;
  const wheelAngleOf = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    if (Math.hypot(dx, dy) < r.width * 0.16) return null;
    return Math.atan2(dy, dx) * 180 / Math.PI;
  };
  const setWheelAngle = (deg: number, animate: boolean) => {
    const clamped = Math.max(-WHEEL_LOCK_DEG, Math.min(WHEEL_LOCK_DEG, deg));
    inputRef.current.wheelSteer = clamped / WHEEL_LOCK_DEG;
    const g = wheelSpinRef.current;
    if (g) {
      g.style.transition = animate ? "transform 180ms ease-out" : "none";
      g.style.transform = `rotate(${clamped}deg)`;
      g.style.transformOrigin = "50% 50%";
    }
    return clamped;
  };
  const steeringWheel = (
    <div
      className="drive-wheel"
      role="slider"
      aria-label={`${t.steerWheel} — ${t.steerWheelHint}`}
      aria-valuemin={-100}
      aria-valuemax={100}
      aria-valuenow={Math.round((inputRef.current.wheelHeld ? inputRef.current.wheelSteer : car.steer) * 100)}
      title={t.steerWheelHint}
      style={{ touchAction: "none", WebkitUserSelect: "none", userSelect: "none", WebkitTouchCallout: "none", cursor: "grab" }}
      onPointerDown={(e) => {
        e.preventDefault();
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* noop */ }
        const a = wheelAngleOf(e);
        // Hub grab: lastAngle stays null until the first valid
        // rim angle, which then sets the reference with NO delta
        // (was 0, so leaving the hub jumped the wheel).
        wheelDragRef.current = { pointerId: e.pointerId, lastAngle: a, angle: inputRef.current.wheelSteer * WHEEL_LOCK_DEG };
        inputRef.current.wheelHeld = true;
      }}
      onPointerMove={(e) => {
        const drag = wheelDragRef.current;
        if (!drag || drag.pointerId !== e.pointerId) return;
        const a = wheelAngleOf(e);
        if (a === null) return;
        if (drag.lastAngle === null) { drag.lastAngle = a; return; }
        let d = a - drag.lastAngle;
        while (d > 180) d -= 360;
        while (d < -180) d += 360;
        drag.lastAngle = a;
        drag.angle = setWheelAngle(drag.angle + d, false);
      }}
      onPointerUp={(e) => {
        if (wheelDragRef.current?.pointerId !== e.pointerId) return;
        wheelDragRef.current = null;
        inputRef.current.wheelHeld = false;
        setWheelAngle(0, true); // spring back to centre
      }}
      onPointerCancel={() => {
        wheelDragRef.current = null;
        inputRef.current.wheelHeld = false;
        setWheelAngle(0, true);
      }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <svg viewBox="0 0 100 100" className="block h-full w-full" aria-hidden="true">
        <circle cx="50" cy="50" r="47" fill="rgba(14,14,18,0.42)" stroke="rgba(242,240,234,0.28)" strokeWidth="1" />
        <g ref={wheelSpinRef} style={{ transform: `rotate(${(inputRef.current.wheelHeld ? inputRef.current.wheelSteer : car.steer) * WHEEL_LOCK_DEG}deg)`, transformOrigin: "50% 50%" }}>
          {/* F1-style rim: flattened top/bottom, grips at 9 and 3 */}
          <path d="M22 30 Q50 16 78 30 L82 62 Q82 76 68 80 L32 80 Q18 76 18 62 Z"
            fill="none" stroke="#16161d" strokeWidth="9" strokeLinejoin="round" />
          <path d="M22 30 Q50 16 78 30 L82 62 Q82 76 68 80 L32 80 Q18 76 18 62 Z"
            fill="none" stroke="rgba(242,240,234,0.55)" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="46.5" y="14" width="7" height="9" fill="#ffd12e" />
          <rect x="18" y="46" width="20" height="7" fill="#16161d" />
          <rect x="62" y="46" width="20" height="7" fill="#16161d" />
          <rect x="36" y="38" width="28" height="24" rx="3" fill="#0a0c12" stroke="#3a3a44" strokeWidth="1.4" />
          <circle cx="42" cy="44" r="2.6" fill="#2fbf71" />
          <circle cx="50" cy="44" r="2.6" fill="#ffd12e" />
          <circle cx="58" cy="44" r="2.6" fill="#e10600" />
          <rect x="41" y="50" width="18" height="7" fill={design.body} />
        </g>
        <circle cx="50" cy="50" r="3" fill="rgba(242,240,234,0.7)" />
      </svg>
    </div>
  );

  const swatchRow = (label: string, value: string, apply: (c: string) => void) => (
    <div className="flex flex-wrap items-center gap-2">
      <span className="eyebrow w-36 flex-none">{label}</span>
      {SWATCHES.map((c) => (
        <button
          key={c}
          type="button"
          aria-label={`${label} ${c}`}
          aria-pressed={value === c}
          onClick={() => apply(c)}
          className="flex-none border"
          style={{
            width: 36, height: 36, minHeight: 36, background: c,
            borderColor: value === c ? "var(--text)" : "var(--border)",
            borderWidth: value === c ? 3 : 1,
          }}
        />
      ))}
      <input
        type="color"
        aria-label={`${label} custom`}
        value={value}
        onChange={(e) => apply(e.target.value)}
        className="flex-none border"
        style={{ width: 44, height: 36, minHeight: 36, background: "var(--panel)", borderColor: "var(--border)", padding: 2 }}
      />
    </div>
  );

  return (
    <div className="space-y-8">
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="serif text-2xl font-bold">{t.title} — {geom.name}</h3>
            <p className="tnum text-sm text-[var(--dim)]">
              {t.length} {(geom.lengthM / 1000).toFixed(3)} km · {design.team} #{design.number}
            </p>
          </div>
          <label className="flex min-w-0 max-w-full flex-col">
            <span className="eyebrow">{t.circuit}</span>
            <select
              className="u-select max-w-full font-bold"
              aria-label={t.circuit}
              value={outlineId}
              onChange={(e) => setOutlineId(e.target.value)}
            >
              {circuitOptions.map((o) => (
                <option key={o.id} value={o.id}>{o.label}</option>
              ))}
            </select>
          </label>
        </div>

        {/* Mode + Race Weekend panel */}
        <div className="mt-3 border p-3" style={{ borderColor: "var(--border)", background: "var(--panel)" }}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-center gap-1" role="group" aria-label="Drive mode">
              <button type="button" className="driver-toggle" aria-pressed={mode === "free"} onClick={exitWeekend}>{t.freeDrive}</button>
              <button type="button" className="driver-toggle" aria-pressed={mode === "weekend"} onClick={() => { setMode("weekend"); if (phase === "idle" || phase === "finished") startQualifying(); }}>{t.raceWeekend}</button>
            </span>
            <span className="flex items-center gap-1" role="group" aria-label={t.difficulty}>
              <span className="eyebrow">{t.difficulty}</span>
              {(["easy", "medium", "hard"] as const).map((d) => (
                <button key={d} type="button" className="text-link" aria-pressed={difficulty === d} onClick={() => setDifficulty(d)}>{t[d]}</button>
              ))}
            </span>
            <span className="flex items-center gap-1" role="group" aria-label={t.raceLaps}>
              <span className="eyebrow">{t.raceLaps}</span>
              {[3, 5, 10].map((l) => (
                <button key={l} type="button" className="text-link tnum" aria-pressed={raceLaps === l} onClick={() => setRaceLaps(l)}>{l}</button>
              ))}
            </span>
            <span className="flex items-center gap-1" role="group" aria-label={t.timeOfDay}>
              <span className="eyebrow">{t.timeOfDay}</span>
              {(["day", "sunset", "night"] as const).map((d) => (
                <button key={d} type="button" className="text-link" aria-pressed={timeOfDay === d} onClick={() => setTimeOfDay(d)}>{t[d]}</button>
              ))}
            </span>
            <span className="flex items-center gap-1" role="group" aria-label={t.quality}>
              <span className="eyebrow">{t.quality}</span>
              {(["auto", "high", "medium", "low"] as const).map((q) => (
                <button key={q} type="button" className="text-link" aria-pressed={quality === q} onClick={() => setQuality(q)}>{q === "medium" ? "Med" : t[q]}</button>
              ))}
            </span>
            <span className="flex items-center gap-1" role="group" aria-label={t.fpsCap}>
              <span className="eyebrow">{t.fpsCap}</span>
              {(["auto", 30, 60] as const).map((f) => (
                <button key={String(f)} type="button" className="text-link tnum" aria-pressed={feel.fpsCap === f} aria-label={`${t.fpsCap} ${f === "auto" ? `${t.auto} (${fpsCapEff})` : f}`} onClick={() => updateFeel({ fpsCap: f })}>{f === "auto" ? `${t.auto} ${fpsCapEff}` : f}</button>
              ))}
            </span>
            <span className="flex items-center gap-1" role="group" aria-label={t.batterySaver}>
              <span className="eyebrow">{t.batterySaver}</span>
              {([[null, `${t.auto} ${batterySaverEff ? t.on : t.off}`], [true, t.on], [false, t.off]] as [boolean | null, string][]).map(([v, label]) => (
                <button key={String(v)} type="button" className="text-link" aria-pressed={feel.batterySaver === v} aria-label={`${t.batterySaver} ${label}`} onClick={() => updateFeel({ batterySaver: v })}>{label}</button>
              ))}
            </span>
            <span className="tnum ml-auto"><span className="eyebrow mr-2">{t.careerPoints}</span><span className="font-bold">{careerPoints}</span></span>
          </div>
          {mode === "weekend" && (
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="serif text-lg font-bold">
                {phase === "qualifying" ? t.qualifying : phase === "grid" ? "Grid" : phase === "formation" ? t.formationLap : phase === "lights" ? "…" : phase === "race" ? `${t.lap} ${Math.min(raceLaps, car.lapCount + 1)}/${raceLaps}` : phase === "finished" ? t.raceFinished : t.raceWeekend}
              </span>
              {phase === "qualifying" && (
                <>
                  <span className="text-sm text-[var(--dim)]">{t.qualiHint} {wk.qualiBest !== null ? `${t.bestLap} ${fmtTime(wk.qualiBest)}` : ""}</span>
                  <button type="button" className="driver-toggle" aria-pressed="true" onClick={endQualifying}>{t.endQualifying}</button>
                </>
              )}
              {phase === "grid" && <button type="button" className="driver-toggle" aria-pressed="true" onClick={startFormation}>{t.startFormation}</button>}
              {phase === "formation" && <button type="button" className="driver-toggle" aria-pressed="true" onClick={startLights}>{t.formGrid}</button>}
              {phase === "race" && (
                <span className="flex flex-wrap items-center gap-1" role="group" aria-label={t.pitStop}>
                  <span className="eyebrow">{t.pitStop}</span>
                  {(["soft", "medium", "hard", "inter", "wet"] as const).map((c) => (
                    <button key={c} type="button" className="text-link font-bold" aria-pressed={pitQueued === c} onClick={() => queuePit(c)}>
                      <span className="team-bar mr-1 inline-block" style={{ background: COMPOUND_COLOR[c] }} />{c === "hard" ? t.hardTyre : c === "medium" ? t.medium : t[c]}
                    </button>
                  ))}
                  {pitQueued && <span className="text-sm text-[var(--dim)]">{t.pitQueue}</span>}
                  {wk.pitTimer > 0 && <span className="font-bold" style={{ color: "var(--accent)" }}>{t.pitNow}</span>}
                  {wk.pitPhase !== "none" && (
                    <span className="tnum font-bold" style={{ color: "#ffd12e" }}>
                      {t.pitLane} · {t.pitLimiter} {pitLimitKmh(outlineId)} km/h
                    </span>
                  )}
                </span>
              )}
              {(phase === "finished" || phase === "idle") && (
                <button type="button" className="driver-toggle" aria-pressed="true" onClick={startQualifying}>{phase === "finished" ? t.newWeekend : t.startQualifying}</button>
              )}
              <span className="tnum text-sm text-[var(--dim)]" title={t.aiBalanceNote}>
                {t.adaptiveAi} ×{wk.adaptiveFactor.toFixed(3)}
              </span>
              <span className="text-sm text-[var(--dim)]" title={t.eraNote}>
                {eraInfoOf(design.era).label}{design.aiMixedEras ? ` · ${t.aiMixedEras}` : ""} (arcade)
              </span>
              {wk.penalties > 0 && <span className="tnum font-bold" style={{ color: "var(--accent)" }}>{t.penalty} +{wk.penalties}s</span>}
              {wk.warnings > 0 && <span className="tnum text-sm text-[var(--dim)]">{t.warnings} {wk.warnings}</span>}
            </div>
          )}
          <p className="mt-1 text-sm text-[var(--dim)]">{t.weekendNote}</p>
          <p className="mt-1 text-sm text-[var(--dim)]">{t.perfNote}</p>
          {quali.length > 0 && (phase === "grid" || phase === "formation") && (
            <ol className="tnum mt-2 grid grid-cols-2 gap-x-6 text-sm sm:grid-cols-4">
              {quali.map((q, i) => (
                <li key={q.code} className={q.code === "YOU" ? "font-bold" : "text-[var(--dim)]"}>
                  P{i + 1} <span className="team-bar mx-1 inline-block" style={{ background: q.color }} />{q.code} {q.time !== null ? fmtTime(q.time) : ""}
                </li>
              ))}
            </ol>
          )}
          {phase === "finished" && classification.length > 0 && (
            <div className="mt-3">
              <h4 className="serif text-xl font-bold">{t.podium}</h4>
              <div className="mt-1 flex flex-wrap items-end gap-2">
                {[classification[1], classification[0], classification[2]].map((r, i) => r && (
                  <div key={r.code} className="border px-4 py-2 text-center" style={{ borderColor: "var(--border)", background: "var(--panel-2)", minHeight: i === 1 ? 92 : 68 }}>
                    <div className="serif text-2xl font-bold">P{i === 1 ? 1 : i === 0 ? 2 : 3}</div>
                    <div className="font-bold"><span className="team-bar mr-1 inline-block" style={{ background: r.color }} />{r.code}</div>
                    <div className="tnum text-sm text-[var(--dim)]">{r.points} {t.points}</div>
                  </div>
                ))}
              </div>
              <h4 className="serif mt-3 text-lg font-bold">{t.classification}</h4>
              <ol className="tnum mt-1 grid grid-cols-2 gap-x-6 text-sm sm:grid-cols-4">
                {classification.map((r, i) => (
                  <li key={r.code} className={r.code === "YOU" ? "font-bold" : "text-[var(--dim)]"}>
                    P{i + 1} <span className="team-bar mx-1 inline-block" style={{ background: r.color }} />{r.code} {r.gap} · {r.points}{t.points}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* Immersive fullscreen wrapper: HUD + viewport + controls */}
        <div ref={immersiveRef} className={`drive-immersive${immersive ? " drive-immersive-on" : ""}`}
          onPointerDownCapture={() => {
            // First tap anywhere (GAS pedal included) unlocks audio
            // when sound was saved ON — browsers require that gesture.
            if (soundOnRef.current && !audioReadyRef.current) unlockAudio(true);
            else if (coachRef.current.voice || radioVoiceRef.current) voiceQueue.unlock();
          }}>
        {/* HUD */}
        <div className="drive-hud mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 border-y py-1" style={{ borderColor: "var(--border)", background: "var(--panel)", display: photoMode ? "none" : undefined }}>
          <span className="tnum px-2">
            <span className="text-2xl font-bold leading-none">{Math.round(feel.units === "mph" ? speedKmh * 0.621371 : speedKmh)}</span>
            <span className="ml-1 text-sm text-[var(--dim)]">{feel.units === "mph" ? "mph" : "km/h"}</span>
          </span>
          <span className="tnum"><span className="eyebrow hud-label mr-1.5">{t.gear}</span><span className="text-lg font-bold leading-none" style={fwdKmh < -1 ? { color: "var(--accent)" } : undefined}>{fwdKmh < -1 ? "R" : speedKmh < 1 ? "N" : gear}</span></span>
          <span className="tnum hud-optional hidden sm:inline"><span className="eyebrow mr-2">{t.rpm}</span><span className="font-bold">{Math.round(rpm / 100) * 100}</span></span>
          <span className="tnum hud-lap"><span className="eyebrow hud-label mr-1.5">{t.currentLap}</span><span className="text-lg font-bold leading-none">{currentLap !== null ? fmtTime(currentLap) : t.crossLine}</span></span>
          <span className="tnum hud-optional"><span className="eyebrow mr-2">{t.lastLap}</span><span className="font-bold">{fmtTime(car.lastLap)}</span></span>
          <span className="tnum hud-optional"><span className="eyebrow mr-2">{t.bestLap}</span><span className="font-bold" style={{ color: "var(--good)" }}>{fmtTime(car.bestLap)}</span></span>
          <span className="tnum hud-optional text-sm text-[var(--dim)]">
            S1 {fmtTime(car.sectors[0] ?? null)} · S2 {fmtTime(car.sectors[1] ?? null)} · S3 {fmtTime(car.sectors[2] ?? null)}
          </span>
          {/* DRS + tyre core chip: ALWAYS visible, including phone
              landscape. It deliberately uses none of the hud-minor /
              hud-drs-off classes — the landscape strip CSS hides
              those, which is why DRS (when closed) and every tyre
              figure vanished in landscape. flex 0 0 auto + nowrap +
              early position in the strip = never cropped; the scoped
              style below also drops the shift lights on narrow
              portrait so the chip + SOUND button always fit. */}
          <style>{`@media (orientation: landscape) and (max-height: 500px), (max-width: 560px) { .drive-hud .hud-core { display: inline-flex !important; flex: 0 0 auto !important; } } @media (orientation: portrait) and (max-width: 560px) { .drive-hud .hud-shift { display: none !important; } .drive-hud .hud-core { padding: 2px 6px !important; font-size: 11px !important; gap: 4px !important; } } @media (orientation: landscape) and (max-height: 540px) { .drive-hud { margin-top: 0 !important; padding: 2px 6px !important; gap: 1px 10px !important; font-size: 12px !important; } .drive-hud .hud-optional, .drive-hud .hud-minor, .drive-hud .hud-shift { display: none !important; } .drive-sound-btn { min-height: 30px !important; height: 30px !important; padding: 0 8px !important; font-size: 11px !important; } .drive-icon-btn { width: 36px !important; min-width: 36px !important; height: 36px !important; min-height: 36px !important; } .drive-pad { width: 72px !important; min-width: 72px !important; height: 72px !important; min-height: 72px !important; } .drive-pad-small { width: 56px !important; min-width: 56px !important; height: 56px !important; min-height: 56px !important; } .drive-minimap { width: 96px !important; } }`}</style>
          <span
            className="tnum hud-core"
            role="status"
            aria-label={`${t.drs} ${!eraPerfOf(design.era).drs ? "—" : car.drsOpen ? "OPEN" : "OFF"} · ${t.compound} ${COMPOUND_LETTER[car.compound]} · ${t.tyreWear} ${Math.round(car.tyreWear)}% · ${t.tyreTemp} ${Math.round(car.tyreTemp)}°C`}
            title={`${t.drs}: ${!eraPerfOf(design.era).drs ? "—" : car.drsOpen ? "OPEN" : "OFF"} · ${t.compound}: ${car.compound} · ${t.tyreWear}: ${Math.round(car.tyreWear)}% · ${t.tyreTemp}: ${Math.round(car.tyreTemp)}°C (${car.tyreTemp < 82 ? t.tyreCold : car.tyreTemp > 114 ? t.tyreHot : t.tyreOpt})`}
            style={{
              display: "inline-flex", alignItems: "center", gap: 6, flex: "0 0 auto",
              whiteSpace: "nowrap", border: "1px solid var(--border)", borderRadius: 999,
              padding: "2px 8px", fontSize: 12, lineHeight: 1.25, background: "var(--panel-2)",
            }}
          >
            <span className="font-bold" style={{ color: car.drsOpen ? "var(--good)" : "var(--dim)" }}>
              {t.drs} {!eraPerfOf(design.era).drs ? "—" : car.drsOpen ? "OPEN" : "OFF"}
            </span>
            <span aria-hidden="true" style={{ color: "var(--faint)" }}>|</span>
            <span
              className="font-bold"
              style={{
                color: COMPOUND_COLOR[car.compound], border: `1.5px solid ${COMPOUND_COLOR[car.compound]}`,
                borderRadius: "50%", width: 17, height: 17, lineHeight: "14px", textAlign: "center",
                display: "inline-block", fontSize: 11, flex: "0 0 auto",
              }}
            >
              {COMPOUND_LETTER[car.compound]}
            </span>
            <span className="font-bold" style={{ color: car.tyreWear > 70 ? "var(--accent)" : undefined }}>
              {Math.round(car.tyreWear)}%
            </span>
            <span className="font-bold" style={{ color: car.tyreTemp < 82 ? "#7aa7c7" : car.tyreTemp > 114 ? "var(--accent)" : "var(--good)" }}>
              {Math.round(car.tyreTemp)}°C
            </span>
          </span>
          <span className="tnum hud-minor"><span className="eyebrow hud-label mr-2">{t.fuel}</span><span className="font-bold" style={{ color: car.fuel < 15 ? "var(--accent)" : undefined }}>{Math.round(car.fuel)}%</span></span>
          <span className="hud-shift flex items-center gap-1" aria-label="Shift lights">
            {Array.from({ length: 10 }, (_, i) => {
              const on = rpm > 6500 + i * 620;
              return <span key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: on ? (i < 5 ? "#2fbf71" : i < 8 ? "#ffd12e" : "#e10600") : "#2c2c35", display: "inline-block" }} />;
            })}
          </span>
          <span className="tnum hud-optional text-sm" title={lang === "my" ? "Tyre အပူချိန် FL FR RL RR" : "Tyre temps FL FR RL RR"}>
            {["FL", "FR", "RL", "RR"].map((c, i) => {
              const off = (i < 2 ? car.brakePressure * 7 : pedalRef.current.throttle * 4) + (i % 2 === 0 ? -car.steer : car.steer) * 3.5;
              const temp = Math.round(car.tyreTemp + off);
              return <span key={c} className="ml-2" style={{ color: temp < 82 ? "#7aa7c7" : temp > 114 ? "var(--accent)" : "var(--good)" }}>{c} {temp}°</span>;
            })}
          </span>
          <span className="tnum hud-optional" title={t.elevationNote}>
            <span className="eyebrow mr-2">{t.elevation}</span>
            <span className="font-bold">{Math.round(car.elevation)}m</span>
            <span className="ml-1 text-sm text-[var(--dim)]">
              {car.grade > 0.012 ? `▲ ${t.uphill} ${(car.grade * 100).toFixed(1)}%` : car.grade < -0.012 ? `▼ ${t.downhill} ${Math.abs(car.grade * 100).toFixed(1)}%` : t.flat}
            </span>
          </span>
          {mode === "weekend" && myPosition > 0 && <span className="tnum"><span className="eyebrow mr-2">{t.position}</span><span className="text-xl font-bold">P{myPosition}</span><span className="text-[var(--dim)]">/20</span></span>}
          {ghostDelta !== null && <span className="tnum hud-minor"><span className="eyebrow mr-2">{t.ghostDelta}</span><span className="font-bold" style={{ color: ghostDelta <= 0 ? "var(--good)" : "var(--accent)" }}>{ghostDelta >= 0 ? "+" : ""}{ghostDelta.toFixed(2)}</span></span>}
          <span className="hud-optional flex items-center gap-2" aria-label={t.brakePressure}>
            <span className="eyebrow">{t.brakePressure}</span>
            <span className="inline-block h-2 w-16 border" style={{ borderColor: "var(--border)" }}>
              <span className="block h-full" style={{ width: `${Math.round(car.brakePressure * 100)}%`, background: "var(--accent)" }} />
            </span>
          </span>
          <span className="tnum hud-optional font-bold" style={{ color: car.gripState === "grip" ? "var(--good)" : "#ffd12e" }}>
            {car.gripState === "under" ? t.understeer : car.gripState === "over" ? t.oversteer : t.gripping} {car.gripG.toFixed(1)}g
          </span>
          <span className="tnum hud-minor"><span className="eyebrow hud-label mr-2">{t.damage}</span><span className="font-bold" style={{ color: car.damage > 35 ? "var(--accent)" : car.damage > 0 ? "#ffd12e" : undefined }}>{Math.round(car.damage)}%</span></span>
          <span className="tnum hud-optional font-bold" style={{ color: rainOn ? "#7aa7c7" : "var(--dim)" }}>{rainOn ? t.weatherRain : t.weatherDry}{autoWeather ? " · AUTO" : ""}</span>
          {/* SOUND ON/OFF: always visible in the HUD, phone fullscreen
              included (the old toggle lived in .drive-extra, which
              fullscreen hides — and all three voice/engine toggles
              defaulted off, so phones were silent). Green = really
              audible, amber = saved on but browser wants one tap,
              red = off. */}
          <button
            type="button"
            className="drive-steer-btn ml-auto"
            aria-pressed={feel.steerMode === "wheel"}
            aria-label={`${t.steerMode}: ${feel.steerMode === "wheel" ? t.steerWheel : t.steerButtons}`}
            title={`${t.steerMode}: ${feel.steerMode === "wheel" ? t.steerWheel : t.steerButtons}`}
            onClick={() => setSteerMode(feel.steerMode === "wheel" ? "buttons" : "wheel")}
            style={{
              flex: "0 0 auto", minHeight: 34, height: 34, padding: "0 9px",
              borderRadius: 7, border: "1.5px solid var(--border)",
              background: "var(--panel-2)", color: "#f2f0ea",
              fontSize: 13, fontWeight: 800, whiteSpace: "nowrap", cursor: "pointer",
            }}
          >
            {feel.steerMode === "wheel" ? "◎" : "◀▶"}
          </button>
          <button
            type="button"
            className="drive-sound-btn"
            aria-pressed={soundOn && audioReady}
            aria-label={`${t.sound} ${soundOn ? t.soundOn : t.soundOff}`}
            title={soundOn && !audioReady ? t.soundToastTap : t.sound}
            onClick={toggleSound}
            style={{
              flex: "0 0 auto",
              minHeight: 34,
              height: 34,
              padding: "0 9px",
              borderRadius: 7,
              border: `1.5px solid ${soundOn && audioReady ? "#2fbf71" : soundOn ? "#ffd12e" : "#e10600"}`,
              background: soundOn && audioReady ? "#14532d" : soundOn ? "#5a4a00" : "#7f1d1d",
              color: "#fff",
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
              cursor: "pointer",
            }}
          >
            ♪ {soundOn ? (audioReady ? t.soundBtnOn : t.soundBtnTap) : t.soundBtnOff}
          </button>
          {/* Track status is never hud-optional: it was the right-hand
              item clipped/hidden at 915px (audit defect 7). */}
          <span className={`hud-status px-1 text-xs font-bold${car.offTrack ? "" : " hud-status-ok"}`} style={{ color: car.offTrack ? "var(--accent)" : "var(--dim)" }}>
            {car.offTrack ? t.offTrack : t.onTrack}
          </span>
        </div>

        <div
          className={`drive-viewport relative${feel.steerMode === "wheel" ? " drive-wheel-mode" : ""}`}
          style={{ background: timeOfDay === "night" ? "#0d1a12" : timeOfDay === "sunset" ? "#2a3a2a" : rainOn ? "#3d5a4a" : "#3e7a34", touchAction: "none", overscrollBehavior: "contain", cursor: photoMode ? "grab" : undefined }}
          onTouchMove={(e) => e.preventDefault()}
          onPointerDown={onPhotoPointer}
          onPointerMove={onPhotoPointer}
          onPointerUp={onPhotoPointer}
          onPointerCancel={onPhotoPointer}
          onWheel={(e) => {
            if (!photoMode) return;
            const orbit = photoRef.current.orbit;
            orbit.dist = Math.max(6, Math.min(42, orbit.dist + Math.sign(e.deltaY) * 1.6));
            setFrame((f) => f + 1);
          }}
        >
          {view3d ? (
            <div className="drive-canvas" style={{ height: "min(62vw, 82dvh)", minHeight: 280 }}>
              <Suspense fallback={<p className="p-4 text-[var(--dim)]">Loading 3D…</p>}>
              <Drive3D
                key={`${outlineId}-${design.body}-${design.stripe}-${design.wing}-${design.number}-${design.era ?? "2026"}-${design.aiMixedEras ? "mixed" : "same"}-${design.pattern ?? "classic"}-${design.driver?.helmet ?? ""}-${design.driver?.helmetStripe ?? ""}-${design.driver?.suit ?? ""}-${design.driver?.gloves ?? ""}-${design.driver?.pattern ?? ""}-${quality}-${batterySaverEff ? 'saver' : 'full'}`}
                geom={geom}
                carRef={carRef}
                aiRef={aiRef}
                ghostRef={rivalGhost ? { current: { samples: rivalGhost.samples, best: rivalGhost.best } } : ghostRef}
                lapClockRef={lapClockRef}
                design={design}
                rain={rainOn}
                showAi={opponentsOn || mode === "weekend"}
                showGhost={ghostOn || Boolean(rivalGhost)}
                timeOfDay={timeOfDay}
                quality={quality}
                fpsCap={fpsCapEff}
                batterySaver={batterySaverEff}
                paused={paused}
                brakingRef={brakingRef}
                throttleRef={throttleRef}
                cameraMode={cameraMode}
                showMirror={mirrorOn}
                remoteRef={remoteRef}
                pitTimerRef={{ current: wk.pitTimer }}
                safetyCarRef={safetyCarRef}
                racingLine={feel.racingLine}
                racingLineLevel={feel.racingLineLevel}
                fovEffect={feel.fovEffect}
                cameraHeight={feel.cameraHeight}
                cameraDistance={feel.cameraDistance}
                cameraShake={feel.cameraShake}
                dashRef={dashRef}
                photoMode={photoMode}
                photoRef={photoRef}
              />
              </Suspense>
            </div>
          ) : (
          <svg ref={svgRef} viewBox={viewBox} className="drive-canvas block w-full" style={{ height: "min(62vw, 82dvh)", minHeight: 280 }} preserveAspectRatio="xMidYMid meet" role="img" aria-label={`${geom.name} drive track`}>
            <defs>
              <pattern id="f1-grass" width="8" height="8" patternUnits="userSpaceOnUse">
                <rect width="8" height="8" fill={timeOfDay === "night" ? "#1d3a24" : timeOfDay === "sunset" ? "#3a5a34" : "#3e7a34"} />
                <circle cx="4" cy="4.35" r="2.3" fill="rgba(0,0,0,0.22)" />
                <circle cx="4" cy="4" r="2.3" fill="rgba(255,255,255,0.14)" />
                <circle cx="3.4" cy="3.4" r="1.2" fill="rgba(255,255,255,0.12)" />
                <rect width="8" height="8" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="0.35" />
              </pattern>
              <pattern id="f1-asphalt" width="12" height="12" patternUnits="userSpaceOnUse">
                <rect width="12" height="12" fill="#3b3e46" />
                <rect width="12" height="12" fill="none" stroke="rgba(10,10,14,0.6)" strokeWidth="0.7" />
                <rect x="0.7" y="0.7" width="10.6" height="1.1" fill="rgba(255,255,255,0.10)" />
              </pattern>
            </defs>
            {/* grass */}
            <rect x={cam.cx - cam.w * 1.5} y={cam.cy - camH} width={cam.w * 3} height={camH * 2} fill="url(#f1-grass)" />
            {/* runoff (gravel) */}
            <path d={geom.path} fill="none" stroke="#c9b183" strokeWidth={ROAD_HALF * 2 + 11} strokeLinejoin="round" opacity={0.95} />
            {/* trees (clustered, rejection-sampled off every track section) */}
            {(quality === "low" ? trees2d.slice(0, 55) : trees2d).map((tree, i) => {
              if (Math.abs(tree.x - cam.cx) > cam.w * 0.75 || Math.abs(tree.y - cam.cy) > camH * 0.9) return null;
              const r = tree.r;
              return (
                <g key={`tree${i}`}>
                  <circle cx={tree.x + r * 0.16} cy={tree.y + r * 0.2} r={r} fill="#000" opacity={0.2} />
                  <circle cx={tree.x} cy={tree.y} r={r} fill={timeOfDay === "night" ? "#245c2e" : "#2f7a34"} />
                  <circle cx={tree.x} cy={tree.y} r={r * 0.68} fill={timeOfDay === "night" ? "#2e6e38" : "#3c9440"} />
                  <circle cx={tree.x} cy={tree.y} r={r * 0.3} fill="rgba(255,255,255,0.20)" />
                  <circle cx={tree.x - r * 0.1} cy={tree.y - r * 0.12} r={r * 0.16} fill="rgba(255,255,255,0.25)" />
                </g>
              );
            })}
            {/* grandstands */}
            {[0.0, 0.3, 0.55, 0.8].map((arc) => {
              const pt = pointAtArc(geom, arc);
              const off = arc === 0.55 ? -34 : 34;
              const x = pt.x - Math.sin(pt.heading) * off;
              const y = pt.y + Math.cos(pt.heading) * off;
              return (
                <g key={`stand${arc}`} transform={`translate(${x} ${y}) rotate(${(pt.heading * 180) / Math.PI})`}>
                  <rect x={-34} y={-9} width={68} height={18} fill="#d5cfbf" stroke="#8a8474" />
                  {Array.from({ length: 36 }, (_, i) => (
                    <circle key={i} cx={-31 + (i % 12) * 5.6} cy={-5 + Math.floor(i / 12) * 5} r={1.15} fill={["#e8e4da", "#c8102e", "#3671c6", "#ffd12e"][i % 4]} opacity={0.85} />
                  ))}
                  <rect x={-36} y={-11} width={72} height={3} fill="#c8102e" />
                </g>
              );
            })}
            {/* pit lane + building (offset from start straight) */}
            {(() => {
              const pitPts = Array.from({ length: 71 }, (_, i) => {
                const pt = pointAtArc(geom, (((i * 2 - 70) / SAMPLES) + 1) % 1);
                return `${pt.x + Math.sin(pt.heading) * 13.5},${pt.y - Math.cos(pt.heading) * 13.5}`;
              }).join(" ");
              const boxPt = pointAtArc(geom, PIT_BOX_ARC);
              const boxX = boxPt.x - Math.sin(boxPt.heading) * PIT_LANE_OFFSET;
              const boxY = boxPt.y + Math.cos(boxPt.heading) * PIT_LANE_OFFSET;
              const pt = pointAtArc(geom, 0);
              const bx = pt.x + Math.sin(pt.heading) * 27;
              const by = pt.y - Math.cos(pt.heading) * 27;
              return (
                <g>
                  <polyline points={pitPts} fill="none" stroke="#3a3a44" strokeWidth={7} strokeLinejoin="round" />
                  <polyline points={pitPts} fill="none" stroke="#e8e4da" strokeWidth={0.5} strokeDasharray="5 5" />
                  <g transform={`translate(${boxX} ${boxY}) rotate(${(boxPt.heading * 180) / Math.PI})`}>
                    <rect x={-4.4} y={-2.6} width={8.8} height={5.2} fill="none" stroke="#ffd12e" strokeWidth={0.55} />
                    <text x={0} y={-3.6} fontSize={4.6} fontWeight={700} fill="#ffd12e" textAnchor="middle">BOX</text>
                  </g>
                  <g transform={`translate(${bx} ${by}) rotate(${(pt.heading * 180) / Math.PI})`}>
                    <rect x={-62} y={-8} width={124} height={16} fill="#ddd6c6" stroke="#8a8474" />
                    {Array.from({ length: 10 }, (_, i) => (
                      <rect key={i} x={-56 + i * 12} y={-5} width={8} height={10} fill={["#c8102e", "#3671c6", "#f47600", "#27a79c"][i % 4]} opacity={0.9} />
                    ))}
                    <text x={0} y={-12} fontSize={7} fontWeight={700} fill="#ffd12e" textAnchor="middle">PIT</text>
                  </g>
                </g>
              );
            })()}
            {/* kerbs (red/white) */}
            <path d={geom.path} fill="none" stroke="#e8e4da" strokeWidth={ROAD_HALF * 2 + 3.4} strokeLinejoin="round" />
            <path d={geom.path} fill="none" stroke="#c8102e" strokeWidth={ROAD_HALF * 2 + 3.4} strokeDasharray="14 14" strokeLinejoin="round" />
            {/* asphalt (procedural speckle) + edge lines */}
            <path d={geom.path} fill="none" stroke="url(#f1-asphalt)" strokeWidth={ROAD_HALF * 2} strokeLinejoin="round" />
            <path d={geom.path} fill="none" stroke="#e8e4da" strokeWidth={ROAD_HALF * 2 - 0.7} strokeLinejoin="round" opacity={0.14} />
            <path d={geom.path} fill="none" stroke="#454552" strokeWidth={0.5} strokeDasharray="8 10" />
            {/* hill shading (estimated elevation): warm = uphill, cool = downhill */}
            <path d={overlayPaths.up} fill="none" stroke="#ffb35c" strokeWidth={ROAD_HALF * 2 - 1} strokeLinecap="round" opacity={0.16} />
            <path d={overlayPaths.down} fill="none" stroke="#5c8aff" strokeWidth={ROAD_HALF * 2 - 1} strokeLinecap="round" opacity={0.16} />
            {/* grid slots */}
            {Array.from({ length: 20 }, (_, slot) => {
              const row = Math.floor(slot / 2);
              const lane = slot % 2 === 0 ? -3.2 : 3.2;
              const arc = (((-(18 + row * 16)) / geom.total) % 1 + 1) % 1;
              const pt = pointAtArc(geom, arc);
              const x = pt.x - Math.sin(pt.heading) * lane;
              const y = pt.y + Math.cos(pt.heading) * lane;
              return (
                <rect key={`slot${slot}`} x={-3.1} y={-1.3} width={6.2} height={2.6} fill="none" stroke="#f2f0ea" strokeWidth={0.35} opacity={0.75}
                  transform={`translate(${x} ${y}) rotate(${(pt.heading * 180) / Math.PI})`} />
              );
            })}
            {/* skid marks */}
            {skidRef.current.map((sk, i) => (
              <line key={`skid${i}`} x1={sk.x1} y1={sk.y1} x2={sk.x2} y2={sk.y2} stroke="#0a0a0c" strokeWidth={0.55} opacity={0.5} />
            ))}
            {/* floodlights */}
            {Array.from({ length: 16 }, (_, i) => {
              const pt = pointAtArc(geom, i / 16);
              const off = i % 2 === 0 ? 17 : -17;
              const x = pt.x - Math.sin(pt.heading) * off;
              const y = pt.y + Math.cos(pt.heading) * off;
              if (Math.abs(x - cam.cx) > cam.w * 0.7 || Math.abs(y - cam.cy) > camH * 0.9) return null;
              return (
                <g key={`flood${i}`}>
                  {timeOfDay !== "day" && <circle cx={x} cy={y} r={16} fill="#dfeaff" opacity={timeOfDay === "night" ? 0.16 : 0.08} />}
                  <circle cx={x} cy={y} r={1.1} fill={timeOfDay === "day" ? "#3a3a44" : "#f2f6ff"} />
                </g>
              );
            })}
            {/* braking marker boards 150/100/50 before the slowest corners */}
            {[...geom.corners].sort((a, b) => a.apexKmh - b.apexKmh).slice(0, 6).map((corner) =>
              [150, 100, 50].map((d) => {
                const pt = pointAtArc(geom, (((corner.arc - d / geom.total) % 1) + 1) % 1);
                const side = -corner.sign * 11.5; // outside of the turn
                const x = pt.x - Math.sin(pt.heading) * side;
                const y = pt.y + Math.cos(pt.heading) * side;
                if (Math.abs(x - cam.cx) > cam.w * 0.72 || Math.abs(y - cam.cy) > camH * 0.95) return null;
                return (
                  <g key={`board${corner.index}-${d}`}>
                    <rect x={x - 3.4} y={y - 2.2} width={6.8} height={4.4} fill="#f2f0ea" stroke="#16161d" strokeWidth={0.3} />
                    <text x={x} y={y + 1.5} fontSize={3.6} fontWeight={700} fill="#16161d" textAnchor="middle">{d}</text>
                  </g>
                );
              }),
            )}
            {/* sunset / night tint */}
            {timeOfDay !== "day" && (
              <rect x={cam.cx - cam.w / 2} y={cam.cy - camH / 2} width={cam.w} height={camH}
                fill={timeOfDay === "night" ? "#060a18" : "#ff7a2a"} opacity={timeOfDay === "night" ? 0.34 : 0.12} pointerEvents="none" />
            )}
            {/* sector markers */}
            {[1 / 3, 2 / 3].map((arc, i) => {
              const p = pointAtArc(geom, arc);
              const nx = -Math.sin(p.heading);
              const ny = Math.cos(p.heading);
              return (
                <g key={arc}>
                  <line x1={p.x - nx * ROAD_HALF} y1={p.y - ny * ROAD_HALF} x2={p.x + nx * ROAD_HALF} y2={p.y + ny * ROAD_HALF} stroke="#9b978c" strokeWidth={1.2} />
                  <text x={p.x + nx * (ROAD_HALF + labelScale * 0.7)} y={p.y + ny * (ROAD_HALF + labelScale * 0.7)} fontSize={labelScale} fontWeight={700} fill="#9b978c" textAnchor="middle">
                    S{i + 2}
                  </text>
                </g>
              );
            })}
            {/* start/finish checkered line */}
            {(() => {
              const p = pointAtArc(geom, 0);
              const nx = -Math.sin(p.heading);
              const ny = Math.cos(p.heading);
              const cells = 8;
              return (
                <g>
                  {Array.from({ length: cells }, (_, i) => {
                    const off = -ROAD_HALF + ((i + 0.5) / cells) * ROAD_HALF * 2;
                    return (
                      <rect
                        key={i}
                        x={-1.1}
                        y={-ROAD_HALF / cells}
                        width={2.2}
                        height={(ROAD_HALF * 2) / cells}
                        fill={i % 2 ? "#101014" : "#f2f0ea"}
                        transform={`translate(${p.x + nx * off} ${p.y + ny * off}) rotate(${(p.heading * 180) / Math.PI})`}
                      />
                    );
                  })}
                  <text x={p.x + nx * (ROAD_HALF + labelScale * 0.8)} y={p.y + ny * (ROAD_HALF + labelScale * 0.8)} fontSize={labelScale} fontWeight={700} fill="#f2f0ea" textAnchor="middle">
                    S/F
                  </text>
                </g>
              );
            })()}
            {/* approximated DRS zones */}
            {geom.drsZone.map((z, i) => {
              if (!z || i % 6 !== 0) return null;
              const p = pointAtArc(geom, i / SAMPLES);
              return <circle key={`drs${i}`} cx={p.x} cy={p.y} r={1.6} fill="#2fbf71" opacity={0.55} />;
            })}
            {/* racing line assist: green throttle / yellow lift / red brake */}
            {feel.racingLine && (["#2fbf71", "#ffd12e", "#e10600"] as const).map((color, zone) => {
              if (feel.racingLineLevel === "braking" && zone === 0) return null;
              const minimal = feel.racingLineLevel === "minimal";
              return (
                <path
                  key={`line${zone}`}
                  d={overlayPaths.line[zone]}
                  fill="none"
                  stroke={minimal ? "#f2f0ea" : color}
                  strokeWidth={minimal ? 0.5 : 0.85}
                  strokeLinecap="round"
                  opacity={minimal ? 0.4 : 0.82}
                />
              );
            })}
            {/* ghost of best lap */}
            {ghostOn && ghostRef.current && car.lapStart !== null && (() => {
              const elapsed = nowRef.current - car.lapStart;
              const samples = ghostRef.current.samples;
              let g = samples[samples.length - 1];
              for (const sm of samples) { if (sm.t <= elapsed) g = sm; else break; }
              if (!g) return null;
              return (
                <g opacity={0.45}>
                  <g transform={`translate(${g.x} ${g.y}) rotate(${(g.h * 180) / Math.PI}) scale(2.1)`}>
                    <CarShape design={{ ...design, body: "#9b978c", stripe: "#f2f0ea", wing: "#3a3a44" }} />
                  </g>
                  <text x={g.x} y={g.y - labelScale * 0.9} fontSize={labelScale * 0.8} fontWeight={700} fill="#c9c5ba" textAnchor="middle">GHOST</text>
                </g>
              );
            })()}
            {/* rival ghost (room opponent lap trace) */}
            {rivalGhost && car.lapStart !== null && (() => {
              const elapsed = (nowRef.current - car.lapStart) % rivalGhost.best;
              const samples = rivalGhost.samples;
              let g = samples[samples.length - 1];
              for (const sm of samples) { if (sm.t <= elapsed) g = sm; else break; }
              if (!g) return null;
              return (
                <g opacity={0.75}>
                  <g transform={`translate(${g.x} ${g.y}) rotate(${(g.h * 180) / Math.PI}) scale(2.1)`}>
                    <CarShape design={{ body: "#ffd12e", stripe: "#16161d", wing: "#16161d", wingStyle: "standard", number: "", team: rivalGhost.name }} />
                  </g>
                  <text x={g.x} y={g.y - labelScale * 0.9} fontSize={labelScale * 0.8} fontWeight={700} fill="#ffd12e" textAnchor="middle">{rivalGhost.name}</text>
                </g>
              );
            })()}
            {/* AI opponents */}
            {(opponentsOn || mode === "weekend") && aiRef.current.map((ai) => {
              const p = pointAtArc(geom, ai.arc);
              const nx = -Math.sin(p.heading);
              const ny = Math.cos(p.heading);
              const x = p.x + nx * ai.lane;
              const y = p.y + ny * ai.lane;
              return (
                <g key={ai.code}>
                  <g transform={`translate(${x} ${y}) rotate(${(p.heading * 180) / Math.PI}) scale(2.1)`}>
                    <CarShape design={{ body: ai.color, stripe: "#f2f0ea", wing: "#16161d", wingStyle: "standard", number: "", team: ai.code }} compound={ai.compound} />
                  </g>
                  <text x={x} y={y - labelScale * 0.9} fontSize={labelScale * 0.8} fontWeight={700} fill="#f2f0ea" textAnchor="middle">{ai.code}</text>
                </g>
              );
            })}
            {/* physical safety car: silver/orange livery + flashing roof lights */}
            {safetyCarRef.current && (() => {
              const sc = safetyCarRef.current;
              const p = pointAtArc(geom, sc.arc);
              const x = p.x - Math.sin(p.heading) * sc.lane;
              const y = p.y + Math.cos(p.heading) * sc.lane;
              const flash = Math.sin(nowRef.current * 11) > 0;
              return (
                <g>
                  <g transform={`translate(${x} ${y}) rotate(${(p.heading * 180) / Math.PI}) scale(2.1)`}>
                    <CarShape design={{ body: "#c0c4cc", stripe: "#ff7a00", wing: "#16161d", wingStyle: "standard", number: "SC", team: "Safety Car" }} />
                    <rect x={-0.3} y={-0.62} width={0.6} height={1.24} rx={0.08} fill="#16161d" />
                    <circle cx={0} cy={-0.32} r={0.19} fill="#ff7a00" opacity={flash ? 1 : 0.25} />
                    <circle cx={0} cy={0.32} r={0.19} fill="#ffd12e" opacity={flash ? 0.25 : 1} />
                  </g>
                  <text x={x} y={y - labelScale * 0.9} fontSize={labelScale * 0.8} fontWeight={700} fill="#ff7a00" textAnchor="middle">SC</text>
                </g>
              );
            })()}
            {/* rain streaks */}
            {rainOn && Array.from({ length: 60 }, (_, i) => {
              const rx = cam.cx - cam.w / 2 + ((i * 137.5 + nowRef.current * 260) % cam.w);
              const ry = cam.cy - camH / 2 + ((i * 89.3 + nowRef.current * 420) % camH);
              return <line key={`rain${i}`} x1={rx} y1={ry} x2={rx - cam.w * 0.008} y2={ry + camH * 0.03} stroke="#7aa7c7" strokeWidth={Math.max(0.4, cam.w / 500)} opacity={0.5} />;
            })}
            {/* smoke / spray behind the car */}
            {(rainOn && speedKmh > 60) || (throttleRef.current && speedKmh < 45) || car.offTrack ? (
              <g opacity={0.5}>
                {Array.from({ length: quality === "low" ? 6 : 14 }, (_, i) => {
                  const back = 5 + i * 1.7;
                  const wob = Math.sin(nowRef.current * 9 + i * 1.7) * (1 + i * 0.22);
                  return (
                    <circle key={`puff${i}`}
                      cx={car.x - Math.cos(car.heading) * back - Math.sin(car.heading) * wob}
                      cy={car.y - Math.sin(car.heading) * back + Math.cos(car.heading) * wob}
                      r={1.1 + i * 0.34}
                      fill={rainOn ? "#bcd2e8" : car.offTrack ? "#a3916b" : "#d8d5cc"} />
                  );
                })}
              </g>
            ) : null}
            {/* P2P remote car (live) */}
            {remoteRef?.current && remoteRef.current.circuitId === outlineId && Date.now() - remoteRef.current.ts < 4000 && (
              <g>
                <g transform={`translate(${remoteRef.current.x} ${remoteRef.current.y}) rotate(${(remoteRef.current.h * 180) / Math.PI}) scale(2.1)`}>
                  <CarShape design={{ body: remoteRef.current.color, stripe: "#f2f0ea", wing: "#16161d", wingStyle: "standard", number: remoteRef.current.number ?? "", team: remoteRef.current.name }} />
                </g>
                <text x={remoteRef.current.x} y={remoteRef.current.y - labelScale * 0.9} fontSize={labelScale * 0.8} fontWeight={700} fill="#ffd12e" textAnchor="middle">{remoteRef.current.name}</text>
              </g>
            )}
            {/* the car (hidden body in cockpit — frame overlay instead) */}
            <g transform={`translate(${car.x} ${car.y}) rotate(${(car.heading * 180) / Math.PI}) scale(2.1)`} opacity={cockpit ? 0.25 : 1}>
              <CarShape design={design} steer={car.steer} braking={brakingRef.current} drsOpen={car.drsOpen} compound={car.compound} />
            </g>
          </svg>
          )}
          {/* minimap */}
          <svg
            viewBox={`${geom.bounds.minX} ${geom.bounds.minY} ${geom.bounds.w} ${geom.bounds.h}`}
            className="drive-minimap absolute right-2 top-2"
            style={{ display: photoMode ? "none" : undefined, background: "rgba(14,14,18,0.75)", border: "1px solid var(--border)" }}
            aria-hidden="true"
          >
            <path d={geom.path} fill="none" stroke="#9b978c" strokeWidth={geom.bounds.w / 90} />
            {(opponentsOn || mode === "weekend") && aiRef.current.map((ai) => {
              const p = pointAtArc(geom, ai.arc);
              return <circle key={ai.code} cx={p.x} cy={p.y} r={geom.bounds.w / 80} fill={ai.color} />;
            })}
            {remoteRef?.current && remoteRef.current.circuitId === outlineId && (
              <circle cx={remoteRef.current.x} cy={remoteRef.current.y} r={geom.bounds.w / 60} fill="#ffd12e" stroke="#16161d" strokeWidth={geom.bounds.w / 220} />
            )}
            <circle cx={car.x} cy={car.y} r={geom.bounds.w / 55} fill="var(--accent)" stroke="#fff" strokeWidth={geom.bounds.w / 220} />
          </svg>
          {/* small stacked icon buttons: fullscreen / pause / mirror / camera.
              CAM lives here (not in .drive-extra) so the 5 cameras stay
              reachable in phone fullscreen, where .drive-extra is hidden. */}
          <div className="absolute left-2 top-2 z-10 flex flex-col items-start gap-1" style={{ display: photoMode ? "none" : undefined }}>
            <button
              type="button"
              className="drive-icon-btn border font-bold"
              style={{ background: "rgba(14,14,18,0.82)", color: "#f2f0ea", borderColor: "var(--border)" }}
              aria-label={isFullscreen || immersive ? t.exitFullscreen : t.fullscreen}
              title={isFullscreen || immersive ? t.exitFullscreen : t.fullscreen}
              onClick={() => void toggleFullscreen()}
            >
              {isFullscreen || immersive ? "✕" : "⛶"}
            </button>
            <button
              type="button"
              className="drive-icon-btn border font-bold"
              style={{ background: "rgba(14,14,18,0.82)", color: "#f2f0ea", borderColor: "var(--border)" }}
              aria-label={paused ? t.resume : t.pause}
              title={paused ? t.resume : t.pause}
              onClick={() => setPaused(!paused)}
            >
              {paused ? "▶" : "❚❚"}
            </button>
            <button
              type="button"
              className="drive-icon-btn drive-mir-btn border font-bold"
              style={{ background: "rgba(14,14,18,0.82)", color: mirrorOn ? "#ffd12e" : "#9b978c", borderColor: mirrorOn ? "#ffd12e" : "var(--border)", fontSize: 10, letterSpacing: "0.06em" }}
              aria-label={`${t.mirror} ${mirrorOn ? t.on : t.off}`}
              aria-pressed={mirrorOn}
              title={`${t.mirror} ${mirrorOn ? t.on : t.off}`}
              onClick={() => setMirrorOn(!mirrorOn)}
            >
              MIR
            </button>
            <button
              type="button"
              className="drive-icon-btn border font-bold"
              style={{ background: "rgba(14,14,18,0.82)", color: cameraMode !== "chase" || !followCam ? "#ffd12e" : "#f2f0ea", borderColor: cameraMode !== "chase" ? "#ffd12e" : "var(--border)", fontSize: 10, letterSpacing: "0.06em" }}
              aria-label={lang === "my" ? `Camera ပြောင်းရန် — လက်ရှိ ${cameraMode}` : `Switch camera — current ${cameraMode}`}
              title={lang === "my" ? `Camera ပြောင်းရန် — လက်ရှိ ${cameraMode}` : `Switch camera — current ${cameraMode}`}
              onClick={cycleCamera}
            >
              CAM
            </button>
            <button
              type="button"
              className={`border font-bold${car.offTrack ? " drive-rst-alert" : ""}`}
              style={{ width: 48, minWidth: 48, height: 32, minHeight: 32, background: "rgba(14,14,18,0.82)", color: car.offTrack ? "#ffd12e" : "#f2f0ea", borderColor: car.offTrack ? "#ffd12e" : "var(--border)", fontSize: 10, letterSpacing: "0.06em" }}
              aria-label={`${t.resetCar} (T)`}
              title={`${t.resetCar} (T)`}
              onClick={resetToTrack}
            >
              ⟲ RST
            </button>
          </div>
          {/* Stuck/off-track hint: REV + RST are the two controls a
              phone driver needs exactly then, so name them in place. */}
          {!photoMode && car.offTrack && speedKmh < 10 && (
            <div className="pointer-events-none absolute bottom-24 left-1/2 -translate-x-1/2 whitespace-nowrap border px-3 py-1 text-xs font-bold" style={{ background: "rgba(14,14,18,0.85)", color: "#ffd12e", borderColor: "#ffd12e" }} role="status">
              {lang === "my" ? "REV ဖိထားပြီး နောက်ဆုတ် · ⟲ RST = track ပေါ် ပြန်ထား" : "Hold REV to reverse · ⟲ RST = back on track"}
            </div>
          )}
          {!photoMode && portrait && (
            <div className="absolute left-1/2 top-2 -translate-x-1/2 border px-3 py-1 text-sm font-bold" style={{ background: "rgba(14,14,18,0.82)", color: "#ffd12e", borderColor: "var(--border)" }}>
              ⟳ {t.rotateHint}
            </div>
          )}
          {/* sound on/off/blocked toast (EN/MM, auto-hides) */}
          {!photoMode && soundToast && (
            <div
              className="pointer-events-none absolute left-1/2 top-10 z-20 w-max max-w-[72%] -translate-x-1/2 border px-2 py-1 text-center text-xs font-bold"
              style={{ background: "rgba(10,14,10,0.92)", color: "#d9f2df", borderColor: soundOn && audioReady ? "#2fbf71" : "#ffd12e" }}
              role="status"
              aria-live="polite"
            >
              ♪ {soundToast}
            </div>
          )}
          {/* live timing tower (Race Weekend) */}
          {!photoMode && mode === "weekend" && standings.length > 0 && (phase === "race" || phase === "formation" || phase === "lights" || phase === "grid") && (
            <div className={`drive-timing-tower tnum absolute hidden border px-2 py-1 text-xs min-[480px]:block${towerOpen ? " drive-tower-open" : ""}`} style={{ background: "rgba(14,14,18,0.82)", borderColor: "var(--border)", color: "#f2f0ea" }} aria-label="Live timing tower">
              <button type="button" className="drive-tower-toggle" aria-expanded={towerOpen} onClick={() => setTowerOpen(!towerOpen)}>{towerOpen ? "▴ TWR" : "▾ TWR"}</button>
              {standings.slice(0, 20).map((e, i) => (
                <div key={e.code} className={e.code === "YOU" ? "font-bold" : ""} style={e.code === "YOU" ? { color: "#ffd12e" } : undefined}>
                  {String(i + 1).padStart(2, " ")} <span className="team-bar mx-1 inline-block" style={{ background: e.color, height: 10 }} />{e.code}
                  <span className="ml-1" style={{ color: COMPOUND_COLOR[e.compound] }}>{COMPOUND_LETTER[e.compound]}</span>
                  <span className="ml-1 text-[var(--dim)]">{i === 0 ? t.lap + " " + Math.min(raceLaps, car.lapCount + 1) : `+${(((standings[0]?.dist ?? 0) - e.dist) / 42).toFixed(1)}`}</span>
                  {e.pitted && <span className="ml-1 text-[var(--dim)]">PIT</span>}
                </div>
              ))}
            </div>
          )}
          {/* flag banner */}
          {!photoMode && mode === "weekend" && flag !== "green" && (
            <div className="serif absolute left-1/2 top-14 -translate-x-1/2 px-4 py-1 text-xl font-bold"
              style={{ background: flag === "red" ? "#c8102e" : "#ffd12e", color: flag === "red" ? "#fff" : "#16161d" }}>
              {flag === "yellow" ? t.flagYellow : flag === "safety" ? t.flagSafety : t.flagRed}
              {flag !== "red" && <span className="ml-2 text-sm font-bold">{t.noOvertaking}</span>}
            </div>
          )}
          {/* 5-light start */}
          {!photoMode && phase === "lights" && (
            <div className="absolute left-1/2 top-[16%] flex -translate-x-1/2 gap-2 border px-4 py-3" style={{ background: "rgba(10,10,14,0.92)", borderColor: "var(--border)" }} aria-label="Start lights">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} style={{ width: 34, height: 34, borderRadius: "50%", display: "inline-block", background: lights > i ? "#e10600" : "#2c2c35", boxShadow: lights > i ? "0 0 18px #e10600" : "none" }} />
              ))}
            </div>
          )}
          {/* engineer radio */}
          {!photoMode && radio && mode === "weekend" && (
            <div className="absolute bottom-24 left-1/2 w-max max-w-[92%] -translate-x-1/2 border px-3 py-1 text-sm font-bold" style={{ background: "rgba(14,14,18,0.85)", color: "#f2f0ea", borderColor: "var(--accent)" }}>
              <span className="eyebrow mr-2" style={{ color: "var(--accent)" }}>{t.radio}</span>{radio}
            </div>
          )}
          {/* cockpit frame (2D) + rear mirror strip */}
          {!photoMode && cockpit && !view3d && (
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 62" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0,62 L0,44 Q28,34 38,40 L62,40 Q72,34 100,44 L100,62 Z" fill="rgba(10,10,14,0.92)" />
              <path d="M38,40 Q50,30 62,40" fill="none" stroke="#16161d" strokeWidth="2.6" />
              <rect x="46.5" y="34" width="7" height="9" fill="#16161d" />
              <circle cx="50" cy="52" r="6.5" fill="none" stroke="#2c2c35" strokeWidth="1.6" transform={`rotate(${car.steer * 70} 50 52)`} />
              <rect x="43" y="50.8" width="14" height="2.2" fill={design.body} transform={`rotate(${car.steer * 70} 50 52)`} />
            </svg>
          )}
          {!photoMode && mirrorOn && (cockpit || mode === "weekend" || remoteRef?.current) && (
            <div className="absolute left-1/2 top-2 hidden w-[120px] -translate-x-1/2 border p-1 min-[560px]:block" style={{ background: "transparent", borderColor: "rgba(255,255,255,0.45)", borderRadius: 6 }} aria-label={t.mirror}>
              <div className="relative h-[29px] overflow-hidden" style={{ borderRadius: 3 }}>
                <div className="absolute inset-x-0 top-1/2 h-px" style={{ background: "var(--border)" }} />
                {[
                  ...aiRef.current.map((a) => ({ code: a.code, color: a.color, behind: wk.playerDist - a.dist })),
                  ...(remoteRef?.current ? [{ code: remoteRef.current.name.slice(0, 8), color: "#ffd12e", behind: wk.playerDist - remoteRef.current.dist }] : []),
                ].filter((b) => b.behind > -6 && b.behind < 130).sort((a, b) => a.behind - b.behind).slice(0, 4).map((b) => (
                  <span key={b.code} className="absolute top-1/2 -translate-y-1/2 text-center" style={{ left: `${Math.max(2, Math.min(88, 46 - b.behind * 0.34))}%` }}>
                    <span className="block h-2.5 w-2.5 rounded-full border border-white" style={{ background: b.color }} />
                    <span className="block text-[9px] font-bold leading-none" style={{ color: "#f2f0ea" }}>{b.code}</span>
                  </span>
                ))}
                <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[9px] font-bold" style={{ color: "var(--dim)" }}>YOU</span>
              </div>
            </div>
          )}
          {/* pit crew animation */}
          {!photoMode && wk.pitTimer > 0 && (
            <div className="absolute inset-x-0 bottom-24 flex flex-col items-center" aria-label={t.pitCrew} role="status">
              <div className="border px-4 py-2" style={{ background: "rgba(10,10,14,0.9)", borderColor: "var(--accent)" }}>
                <div className="flex items-end gap-2">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <span key={i} className="pit-crew-member" style={{ animationDelay: `${i * 0.09}s`, background: i % 2 ? design.body : "#23232c" }} />
                  ))}
                  <span className="ml-2 font-bold" style={{ color: COMPOUND_COLOR[wk.pitPending ?? car.compound] }}>{COMPOUND_LETTER[wk.pitPending ?? car.compound]}</span>
                </div>
                <div className="mt-1 text-center text-sm font-bold" style={{ color: "#f2f0ea" }}>
                  {t.pitCrew} — {t.repairing} · {Math.max(0, wk.pitTimer).toFixed(1)}s
                </div>
                <div className="mt-1 h-1.5 w-full" style={{ background: "#2c2c35" }}>
                  <div className="h-full" style={{ width: `${Math.max(0, Math.min(100, (1 - wk.pitTimer / 3) * 100))}%`, background: "var(--accent)" }} />
                </div>
              </div>
            </div>
          )}
          {/* pause overlay */}
          {!photoMode && paused && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3" style={{ background: "rgba(8,8,12,0.72)" }} role="dialog" aria-label={t.pause}>
              <div className="serif text-3xl font-bold" style={{ color: "#f2f0ea" }}>{t.pause}</div>
              <div className="flex flex-wrap justify-center gap-2 px-3">
                <button type="button" className="driver-toggle font-bold" onClick={() => setPaused(false)}>{t.resume}</button>
                <button type="button" className="driver-toggle font-bold" onClick={() => { setPaused(false); backToStart(); }}>{t.restart}</button>
                <button type="button" className="driver-toggle font-bold" aria-pressed={soundOn && audioReady} onClick={toggleSound}>♪ {soundOn ? (audioReady ? t.soundBtnOn : t.soundBtnTap) : t.soundBtnOff}</button>
                <button type="button" className="driver-toggle font-bold" onClick={() => void toggleFullscreen()}>{isFullscreen || immersive ? t.exitFullscreen : t.fullscreen}</button>
                <button type="button" className="driver-toggle font-bold" aria-pressed={feel.steerMode === "wheel"}
                  aria-label={`${t.steerMode}: ${feel.steerMode === "wheel" ? t.steerWheel : t.steerButtons}`}
                  onClick={() => setSteerMode(feel.steerMode === "wheel" ? "buttons" : "wheel")}>
                  {feel.steerMode === "wheel" ? t.steerWheel : t.steerButtons}
                </button>
              </div>
            </div>
          )}
          {/* driving coach toast (compact, never blocks centre view) */}
          {!photoMode && coachOn && coachMsg && (
            <div
              className="drive-coach pointer-events-none absolute bottom-1.5 left-1/2 w-max -translate-x-1/2 border px-2 py-1 text-center text-[11px] font-bold leading-tight"
              style={{ background: "rgba(10,14,10,0.82)", color: "#d9f2df", borderColor: "var(--good)", maxWidth: "min(320px, 36%)" }}
              role="status"
              aria-live="polite"
            >
              <span className="eyebrow mr-2" style={{ color: "var(--good)" }}>{lang === "my" ? "နည်းပြ" : "COACH"}</span>
              {coachMsg}
            </div>
          )}
          {/* photo mode toolbar (HUD hidden, drag to orbit) */}
          {photoMode && (
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-2 p-3" role="toolbar" aria-label={t.photoMode}>
              <span className="border px-3 py-2 text-sm font-bold" style={{ background: "rgba(10,10,14,0.85)", color: "#f2f0ea", borderColor: "var(--border)" }}>
                {t.photoMode} — {t.photoHint}
              </span>
              <button type="button" className="driver-toggle font-bold" aria-label={t.zoomOut}
                onClick={() => { photoRef.current.orbit.dist = Math.min(42, photoRef.current.orbit.dist + 2.5); setFrame((f) => f + 1); }}>−</button>
              <button type="button" className="driver-toggle font-bold" aria-label={t.zoomIn}
                onClick={() => { photoRef.current.orbit.dist = Math.max(6, photoRef.current.orbit.dist - 2.5); setFrame((f) => f + 1); }}>+</button>
              <button type="button" className="driver-toggle font-bold" aria-label={t.savePng} onClick={() => void savePhoto()}>{t.savePng}</button>
              <button type="button" className="driver-toggle font-bold" aria-label={t.exitPhoto} onClick={exitPhoto}>{t.exitPhoto}</button>
            </div>
          )}
          {/* own-lap analysis panel */}
          {!photoMode && analysisOpen && analysis && !podiumShow && (
            <div
              className="absolute bottom-20 right-2 max-h-[78%] w-[min(350px,88vw)] overflow-y-auto border p-3 text-sm"
              style={{ background: "rgba(12,12,17,0.94)", borderColor: "var(--border)", color: "#f2f0ea" }}
              role="dialog" aria-label={t.lapAnalysis}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="serif text-lg font-bold">{t.lapAnalysis}</span>
                <button type="button" className="text-link font-bold" aria-label={t.close} onClick={() => setAnalysisOpen(false)}>✕ {t.close}</button>
              </div>
              <div className="tnum">
                <span className="font-bold">{fmtTime(analysis.lapTime)}</span>
                <span className="text-[var(--dim)]"> {t.vsBest} {fmtTime(analysis.bestTime)} </span>
                <span className="font-bold" style={{ color: analysis.isBest ? "var(--good)" : "var(--accent)" }}>
                  {analysis.isBest ? t.newBest : `+${(analysis.lapTime - analysis.bestTime).toFixed(3)}`}
                </span>
              </div>
              {analysis.current === analysis.best ? (
                <p className="mt-1 text-[var(--dim)]">{t.analysisFirst}</p>
              ) : (
                <>
                  <div className="tnum mt-1">
                    <span className="eyebrow mr-2">{t.sectorLoss}</span>
                    {analysis.sectorLoss.map((loss, i) => (
                      <span key={i} className="mr-2 font-bold" style={{ color: loss <= 0 ? "var(--good)" : "var(--accent)" }}>
                        S{i + 1} {loss >= 0 ? "+" : ""}{loss.toFixed(2)}
                      </span>
                    ))}
                  </div>
                  <LapTrace analysis={analysis} label={t.speedTrace} thisLap={t.thisLap} bestLabel={t.bestLapShort} />
                  <div className="eyebrow mt-2">{t.cornerLoss}</div>
                  <ul className="tnum mt-1 space-y-1">
                    {analysis.corners.slice(0, 5).map((c) => (
                      <li key={c.turn} className="flex flex-wrap gap-x-2">
                        <span className="font-bold">T{c.turn}</span>
                        <span style={{ color: c.loss <= 0 ? "var(--good)" : "var(--accent)" }} className="font-bold">
                          {c.loss >= 0 ? "+" : ""}{c.loss.toFixed(2)}s
                        </span>
                        <span className="text-[var(--dim)]">
                          {t.apex} {c.minSpeedDelta >= 0 ? "+" : ""}{Math.round(c.minSpeedDelta)} km/h
                          {c.brakeDeltaM !== null && Math.abs(c.brakeDeltaM) > 4
                            ? ` · ${t.brakePoint} ${Math.abs(Math.round(c.brakeDeltaM))}m ${c.brakeDeltaM > 0 ? t.later : t.earlier}`
                            : ""}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 border-l-2 pl-2" style={{ borderColor: "var(--good)" }}>
                    <span className="eyebrow mr-2" style={{ color: "var(--good)" }}>{lang === "my" ? "နည်းပြ" : "COACH"}</span>
                    {(() => {
                      const worst = analysis.corners[0];
                      const worstSector = analysis.sectorLoss.indexOf(Math.max(...analysis.sectorLoss));
                      if (!worst || worst.loss < 0.12) return t.tipClean;
                      if (worst.brakeDeltaM !== null && worst.brakeDeltaM > 12) return `T${worst.turn}: ${t.tipBrakeEarlier}`;
                      if (worst.brakeDeltaM !== null && worst.brakeDeltaM < -12) return `T${worst.turn}: ${t.tipBrakeLater}`;
                      if (worst.minSpeedDelta < -6) return `T${worst.turn}: ${t.tipApexSpeed}`;
                      return `S${worstSector + 1}: ${t.tipSector}`;
                    })()}
                  </p>
                </>
              )}
            </div>
          )}
          {/* helmet / visor view: brow, cheeks, chin + rain drops */}
          {!photoMode && cockpit && feel.helmetView && (
            <div className="pointer-events-none absolute inset-0" aria-hidden="true" data-helmet-view>
              <svg className="h-full w-full" viewBox="0 0 100 62" preserveAspectRatio="none">
                <path d="M0,0 L100,0 L100,2 Q50,4.2 0,2 Z" fill="rgba(8,8,12,0.88)" />
                <path d="M0,0 L3.5,0 Q1.8,31 3.5,62 L0,62 Z" fill="rgba(8,8,12,0.85)" />
                <path d="M100,0 L96.5,0 Q98.2,31 96.5,62 L100,62 Z" fill="rgba(8,8,12,0.85)" />
                <path d="M0,62 L0,57.5 Q16,59.5 26,62 Z" fill="rgba(8,8,12,0.88)" />
                <path d="M100,62 L100,57.5 Q84,59.5 74,62 Z" fill="rgba(8,8,12,0.88)" />
                <path d="M3.5,2 Q50,4.2 96.5,2" fill="none" stroke="rgba(190,215,240,0.35)" strokeWidth="0.3" />
              </svg>
              {rainOn && (
                <div className="absolute inset-0 overflow-hidden">
                  {Array.from({ length: 42 }, (_, i) => {
                    const x = ((i * 37.7) % 96) + 2;
                    const y = ((i * 23.3) % 88) + 4;
                    const sz = 3 + ((i * 7) % 5);
                    return (
                      <span key={i} className="visor-drop" style={{
                        left: `${x}%`, top: `${y}%`, width: sz, height: sz * 1.5,
                        animationDelay: `${(i % 9) * 0.37}s`,
                        animationDuration: `${Math.max(0.7, 2.6 - speedKmh / 160)}s`,
                      }} />
                    );
                  })}
                </div>
              )}
            </div>
          )}
          {/* formation tyre-warming meter */}
          {!photoMode && mode === "weekend" && phase === "formation" && (
            <div className="absolute left-1/2 top-12 w-[min(420px,86%)] -translate-x-1/2 border px-3 py-2 text-center" style={{ background: "rgba(10,10,14,0.88)", borderColor: "var(--border)" }} role="status">
              <div className="text-sm font-bold" style={{ color: "#f2f0ea" }}>{t.formationWarm}</div>
              <div className="mt-1 h-3 w-full border" style={{ borderColor: "var(--border)", background: "#1c1c22" }}>
                <div className="h-full" style={{
                  width: `${Math.max(0, Math.min(100, ((car.tyreTemp - 45) / 75) * 100))}%`,
                  background: car.tyreTemp >= 92 && car.tyreTemp <= 114 ? "#2fbf71" : car.tyreTemp > 114 ? "#e10600" : "#3671c6",
                }} />
              </div>
              <div className="tnum mt-1 text-sm font-bold" style={{ color: car.tyreTemp >= 92 ? "#2fbf71" : "#7aa7c7" }}>
                {Math.round(car.tyreTemp)}°C — {car.tyreTemp >= 92 ? t.tyreReady : t.tyreColdStart}
              </div>
            </div>
          )}
          {/* slipstream / DRS train badge */}
          {!photoMode && (wk.drsTrain >= 2 || wk.slipstream > 0.35) && speedKmh > 130 && (
            <div className="absolute left-1/2 top-[22%] -translate-x-1/2 border px-3 py-1 text-sm font-bold" style={{ background: "rgba(10,20,14,0.85)", color: "#2fbf71", borderColor: "#2fbf71" }} role="status">
              {wk.drsTrain >= 2 ? `${t.drsTrain} ×${wk.drsTrain + 1}` : t.slipstream}
            </div>
          )}
          {/* weather decision prompt */}
          {!photoMode && weatherPrompt && (
            <div className="absolute bottom-28 left-1/2 w-[min(460px,94%)] -translate-x-1/2 border p-3 text-center" style={{ background: "rgba(10,14,22,0.94)", borderColor: "#3671c6" }} role="alertdialog" aria-label={t.weatherCall}>
              <div className="eyebrow" style={{ color: "#7aa7c7" }}>{t.weatherCall}</div>
              <div className="mt-1 font-bold" style={{ color: "#f2f0ea" }}>{weatherPrompt.toRain ? t.weatherRainSoon : t.weatherDrySoon}</div>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                {(weatherPrompt.toRain ? (["inter", "wet"] as const) : (["soft", "medium"] as const)).map((c) => (
                  <button key={c} type="button" className="driver-toggle font-bold" style={{ minHeight: 48, padding: "10px 18px" }}
                    onClick={() => { queuePit(c); setWeatherPrompt(null); }}>
                    <span className="team-bar mr-1 inline-block" style={{ background: COMPOUND_COLOR[c] }} />
                    Box: {c === "medium" ? t.medium : t[c]}
                  </button>
                ))}
                <button type="button" className="driver-toggle font-bold" style={{ minHeight: 48, padding: "10px 18px" }}
                  onClick={() => { setWeatherPrompt(null); pushRadio("Staying out — careful, grip will change.", "ဆက်မောင်းမည် — grip ပြောင်းမည် သတိထား။", 2); }}>
                  {t.weatherStay}
                </button>
              </div>
            </div>
          )}
          {/* pit stop mini-game */}
          {!photoMode && !podiumShow && pitGame && wk.pitTimer > 0 && (
            <div className="absolute bottom-24 left-1/2 w-[min(480px,94%)] -translate-x-1/2 border p-3 text-center" style={{ background: "rgba(10,10,14,0.94)", borderColor: "#ffd12e" }} role="dialog" aria-label={t.pitGame}>
              <div className="font-bold" style={{ color: "#f2f0ea" }}>{t.pitGame}</div>
              <div className="tnum mt-1 flex items-center justify-center gap-2 text-sm font-bold">
                {[t.pitJack, "FL", "FR", "RL", "RR", t.pitDrop].map((label, i) => (
                  <span key={label} style={{
                    padding: "3px 8px", border: "1px solid var(--border)",
                    background: i < pitGame.step ? (pitGame.results[i] === "perfect" ? "#2fbf71" : pitGame.results[i] === "good" ? "#ffd12e" : "#e10600") : i === pitGame.step ? "#f2f0ea" : "#23232c",
                    color: i <= pitGame.step ? "#16161d" : "#9b978c",
                  }}>{label}</span>
                ))}
                <span style={{ color: "#ffd12e" }}>{wk.pitTimer.toFixed(1)}s</span>
              </div>
              <div className="relative mt-2 h-6 w-full border" style={{ borderColor: "var(--border)", background: "#2c2c35" }}>
                <div className="absolute top-0 h-full" style={{ left: "33%", width: "34%", background: "rgba(255,209,46,0.45)" }} />
                <div className="absolute top-0 h-full" style={{ left: "43%", width: "14%", background: "#2fbf71" }} />
                <div className="absolute top-0 h-full" style={{ left: `${pitNeedle(pitGame.startedAt) * 100}%`, width: 4, background: "#fff", transform: "translateX(-2px)" }} />
              </div>
              <button type="button" className="driver-toggle mt-2 w-full font-bold" style={{ minHeight: 56, fontSize: 19, background: "#e10600", color: "#fff" }}
                aria-label={t.pitGame} onPointerDown={(e) => { e.preventDefault(); pitTap(); }}>
                {pitGame.step === 0 ? t.pitJack : pitGame.step >= 5 ? t.pitDrop : `${t.pitGun} ${["FL", "FR", "RL", "RR"][pitGame.step - 1] ?? ""}`} — TAP
              </button>
              <div className="mt-1 text-xs" style={{ color: "#9b978c" }}>{t.pitGameNote}</div>
            </div>
          )}
          {/* podium celebration */}
          {!photoMode && podiumShow && classification.length >= 3 && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center overflow-hidden" style={{ background: "rgba(6,8,14,0.82)" }} role="dialog" aria-label={t.podiumTitle}>
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                {Array.from({ length: 70 }, (_, i) => (
                  <span key={i} className="confetti-piece" style={{
                    left: `${(i * 13.7) % 100}%`,
                    background: ["#e10600", "#ffd12e", "#2fbf71", "#3671c6", "#f2f0ea"][i % 5],
                    animationDelay: `${(i % 14) * 0.22}s`,
                    animationDuration: `${2.6 + (i % 7) * 0.35}s`,
                  }} />
                ))}
              </div>
              <div className="serif text-3xl font-bold" style={{ color: "#ffd12e" }}>{t.podiumTitle}</div>
              <svg viewBox="0 0 60 64" className="mt-0.5 h-10 shrink-0" role="img" aria-label="Trophy">
                <path d="M14 6 L46 6 L44 26 Q42 38 30 38 Q18 38 16 26 Z" fill="#ffd12e" />
                <path d="M14 10 Q4 12 8 22 Q11 29 18 27 M46 10 Q56 12 52 22 Q49 29 42 27" fill="none" stroke="#ffd12e" strokeWidth="4" />
                <rect x="26" y="38" width="8" height="10" fill="#d9a80f" />
                <rect x="18" y="48" width="24" height="6" fill="#8a6d1f" />
                <path d="M30 13 L32.5 19 L39 19.5 L34 23.5 L35.5 30 L30 26.5 L24.5 30 L26 23.5 L21 19.5 L27.5 19 Z" fill="#fff3c4" />
              </svg>
              <div className="mt-2 flex items-end justify-center gap-3 px-3">
                {[classification[1], classification[0], classification[2]].map((r, i) => r && (
                  <div key={r.code} className="flex flex-col items-center">
                    <div style={{ height: i === 1 ? 86 : 68, width: i === 1 ? 70 : 55 }}>
                      <DriverFigure
                        driver={r.code === "YOU" ? (design.driver ?? { helmet: "#ffd12e", helmetStripe: "#16161d", suit: design.body, gloves: "#f2f0ea", pattern: "stripe" })
                          : { helmet: r.color, helmetStripe: "#f2f0ea", suit: r.color, gloves: "#16161d", pattern: (["stripe", "split", "band"] as const)[i % 3] as DriverPattern }}
                        wave={i === 1}
                      />
                    </div>
                    <div className="tnum font-bold" style={{ color: "#f2f0ea" }}>{r.code}</div>
                    <div className="flex w-24 items-start justify-center border pt-1" style={{
                      height: i === 1 ? 56 : i === 0 ? 42 : 30,
                      background: i === 1 ? "#3a3a44" : "#23232c", borderColor: "var(--border)",
                    }}>
                      <span className="serif text-2xl font-bold" style={{ color: i === 1 ? "#ffd12e" : "#c8ccd4" }}>{i === 1 ? 1 : i === 0 ? 2 : 3}</span>
                    </div>
                    <div className="tnum text-sm" style={{ color: "#9b978c" }}>{r.points} {t.points}</div>
                  </div>
                ))}
              </div>
              <button type="button" className="driver-toggle mt-3 font-bold" style={{ minHeight: 48, padding: "10px 22px" }} onClick={() => setPodiumShow(false)}>
                {t.podiumClose}
              </button>
            </div>
          )}
          {/* grid walk */}
          {!photoMode && gridWalk && (
            <div className="absolute inset-0 z-20 flex flex-col" style={{ background: "linear-gradient(180deg,#141c2c 0%,#23232c 58%,#2c2c35 58.2%,#1c1c22 100%)" }} role="dialog" aria-label={t.gridWalk}>
              <div className="flex flex-wrap items-center gap-3 px-3 py-2">
                <span className="serif text-xl font-bold" style={{ color: "#f2f0ea" }}>{t.gridWalk}</span>
                <span className="hidden text-sm min-[560px]:inline" style={{ color: "#9b978c" }}>{t.gridWalkNote}</span>
                <button type="button" className="driver-toggle ml-auto font-bold" style={{ minHeight: 44 }} onClick={() => setGridWalk(false)}>{t.gridWalkClose} ✕</button>
              </div>
              <div className="grid-walk-scroll flex flex-1 items-end gap-1 overflow-x-auto px-4 pb-3" style={{ scrollSnapType: "x proximity" }}>
                {(wk.gridOrder.length === 20 ? wk.gridOrder : ["YOU", ...AI_ROSTER.map((r) => r[0])]).map((code, i) => {
                  const ai = aiRef.current.find((a) => a.code === code);
                  const color = code === "YOU" ? design.body : (ai?.color ?? "#888");
                  const compound = code === "YOU" ? car.compound : (ai?.compound ?? "soft");
                  const sel = gridSel === code;
                  return (
                    <button key={code} type="button" aria-label={`${t.gridPos} ${i + 1} ${code}`}
                      aria-pressed={sel}
                      onClick={() => setGridSel(sel ? null : code)}
                      className="flex flex-none flex-col items-center"
                      style={{ width: "min(196px, 46vw)", scrollSnapAlign: "center", background: sel ? "rgba(255,209,46,0.14)" : "transparent", border: sel ? "2px solid #ffd12e" : "2px solid transparent", padding: 6 }}>
                      <span className="tnum font-bold" style={{ color: "#ffd12e" }}>P{i + 1}</span>
                      <span className="flex items-end">
                        <span style={{ width: 44, height: 56, display: "block" }}>
                          <DriverFigure driver={code === "YOU" ? (design.driver ?? { helmet: "#ffd12e", helmetStripe: "#16161d", suit: design.body, gloves: "#f2f0ea", pattern: "stripe" })
                            : { helmet: color, helmetStripe: "#f2f0ea", suit: color, gloves: "#16161d", pattern: (["stripe", "split", "band", "plain"] as const)[i % 4] as DriverPattern }} />
                        </span>
                        <svg viewBox="-4.2 -2.1 8.4 4.2" style={{ width: 132, display: "block" }} aria-hidden="true">
                          <CarShape design={{ ...design, body: color, stripe: code === "YOU" ? design.stripe : "#f2f0ea", number: code === "YOU" ? design.number : "" }} compound={compound} />
                        </svg>
                      </span>
                      <span className="tnum font-bold" style={{ color: "#f2f0ea" }}>
                        {code} <span className="team-bar mx-1 inline-block" style={{ background: COMPOUND_COLOR[compound] }} />{COMPOUND_LETTER[compound]}
                      </span>
                    </button>
                  );
                })}
              </div>
              {gridSel && (() => {
                const order = wk.gridOrder.length === 20 ? wk.gridOrder : ["YOU", ...AI_ROSTER.map((r) => r[0])];
                const pos = order.indexOf(gridSel) + 1;
                const ai = aiRef.current.find((a) => a.code === gridSel);
                const compound = gridSel === "YOU" ? car.compound : (ai?.compound ?? "soft");
                const q = quali.find((r) => r.code === gridSel);
                return (
                  <div className="mx-3 mb-3 border p-3" style={{ background: "rgba(10,10,14,0.94)", borderColor: "#ffd12e" }} role="status">
                    <span className="tnum text-lg font-bold" style={{ color: "#f2f0ea" }}>P{pos} · {gridSel}</span>
                    <span className="ml-3" style={{ color: "#c8ccd4" }}>
                      {t.teamLabel}: {gridSel === "YOU" ? design.team : `Team ${gridSel}`}
                      {" · "}{t.compound}: <span className="team-bar mx-1 inline-block" style={{ background: COMPOUND_COLOR[compound] }} />{compound}
                      {q?.time != null ? ` · ${t.qualiTime}: ${fmtTime(q.time)}` : ""}
                      {gridSel === "YOU" ? ` · #${design.number}` : ""}
                    </span>
                  </div>
                );
              })()}
            </div>
          )}
          {/* start sequence: helmet in hand -> walk -> helmet on ->
              climb in -> wheel attached -> engine start (skippable) */}
          {!photoMode && startSeq && (
            <div className="absolute inset-0 z-30 flex flex-col" style={{ background: "linear-gradient(180deg,#101623 0%,#1d2739 55%,#26262e 55.2%,#17171d 100%)" }}
              role="dialog" aria-label={t.startSeq} data-start-stage={startStage}
              onPointerDown={skipStartSeq}>
              <div className="flex items-center gap-3 px-3 py-2">
                <span className="eyebrow" style={{ color: "#9b978c" }}>{t.startSeq}</span>
                <span className="flex gap-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} style={{ width: 26, height: 5, background: i <= startStage ? "#e10600" : "#3a3a44", display: "inline-block" }} />
                  ))}
                </span>
                <button type="button" className="driver-toggle ml-auto font-bold" style={{ minHeight: 48, padding: "10px 22px" }}
                  aria-label={t.startSeqSkip}
                  onPointerDown={(e) => { e.stopPropagation(); skipStartSeq(); }}>
                  {t.startSeqSkip} ≫
                </button>
              </div>
              <div className="relative flex-1 overflow-hidden">
                {/* car waiting on the grid */}
                <svg viewBox="-4.2 -2.1 8.4 4.2" className="absolute" style={{ width: "min(520px,66%)", right: "3%", bottom: "20%" }} aria-hidden="true">
                  <CarShape design={design} compound={car.compound} />
                </svg>
                {/* driver: walks in holding helmet, puts it on, climbs */}
                <div className="absolute transition-all duration-1000" style={{
                  width: startStage >= 2 ? 76 : 112,
                  left: startStage === 0 ? "6%" : startStage === 1 ? "34%" : "60%",
                  bottom: startStage >= 2 ? "31%" : "14%",
                  opacity: startStage >= 3 ? 0 : 1,
                }}>
                  <DriverFigure
                    driver={design.driver ?? { helmet: "#ffd12e", helmetStripe: "#16161d", suit: design.body, gloves: "#f2f0ea", pattern: "stripe" }}
                    helmetOn={startStage >= 1}
                    wave={startStage === 4}
                  />
                </div>
                {/* steering wheel attaches at stage 3 */}
                {startStage >= 3 && (
                  <svg viewBox="0 0 100 100" className="absolute" style={{ width: 76, left: "66%", bottom: "37%" }} aria-hidden="true">
                    <circle cx="50" cy="50" r="38" fill="none" stroke="#16161d" strokeWidth="11" />
                    <rect x="14" y="45" width="72" height="10" fill="#16161d" />
                    <rect x="34" y="34" width="32" height="26" fill="#0a0c12" stroke="#3a3a44" />
                    {[0, 1, 2, 3, 4].map((i) => (
                      <circle key={i} cx={34 + i * 8} cy="28" r="3.2" fill={startStage >= 4 ? (i < 3 ? "#2fbf71" : "#e10600") : "#3a3a44"} />
                    ))}
                    <text x="50" y="53" textAnchor="middle" fontSize="17" fontWeight="900" fill="#f2f0ea">N</text>
                  </svg>
                )}
                {startStage >= 4 && (
                  <div className="tnum absolute font-bold" style={{ right: "8%", bottom: "52%", color: "#2fbf71", fontSize: 21 }}>
                    ENGINE START ▸▸
                  </div>
                )}
              </div>
              <div className="px-4 pb-4 text-center text-lg font-bold" style={{ color: "#f2f0ea" }} role="status">
                {[t.seqWalk, t.seqHelmet, t.seqClimb, t.seqWheel, t.seqEngine][startStage]}
              </div>
            </div>
          )}
          {/* touch controls */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-2 pb-safe" style={{ display: photoMode ? "none" : undefined }}>
            {feel.steerMode === "wheel" ? (
              <div className="pointer-events-auto">{steeringWheel}</div>
            ) : (
              <div className="pointer-events-auto flex gap-1.5">
                {padButton(t.steerLeft, "left", "◀")}
                {padButton(t.steerRight, "right", "▶")}
              </div>
            )}
            <div className="pointer-events-auto flex gap-1.5">
              {padButton(t.reverse, "reverse", "REV", false, true)}
              {padButton(t.brake, "brake", "BRAKE")}
              {padButton(t.throttle, "throttle", "GAS", true)}
            </div>
          </div>
        </div>

        <div className="drive-extra mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
          <button type="button" className="text-link font-bold" onClick={resetToTrack}>{t.resetCar}</button>
          {steerModeGroup}
          <button type="button" className="text-link" onClick={backToStart}>{t.restartLap}</button>
          <span className="flex items-center gap-1" role="group" aria-label="View">
            <button type="button" className="text-link font-bold" aria-pressed={!view3d} aria-label={t.view2d} onClick={() => setView3d(false)}>{t.view2d}</button>
            <button type="button" className="text-link font-bold" aria-pressed={view3d} aria-label={t.view3d} onClick={() => setView3d(true)}>{t.view3d}</button>
          </span>
          <span className="flex items-center gap-1" role="group" aria-label="Camera">
            <button type="button" className="text-link" aria-pressed={followCam && cameraMode === "chase"} onClick={() => { setFollowCam(true); setCameraMode("chase"); }}>{t.cameraFollow}</button>
            <button type="button" className="text-link" aria-pressed={!followCam && cameraMode === "chase"} onClick={() => { setFollowCam(false); setCameraMode("chase"); }}>{t.cameraFull}</button>
            {(["cockpit", "nose", "pod", "tv"] as const).map((m) => (
              <button key={m} type="button" className="text-link font-bold" aria-pressed={cameraMode === m}
                aria-label={`${m} camera`} onClick={() => setCameraMode(cameraMode === m ? "chase" : m)}>
                {m === "cockpit" ? t.cameraCockpit : m === "nose" ? "Nose cam" : m === "pod" ? "Pod cam" : "TV cam"}
              </button>
            ))}
          </span>
          <button type="button" className="text-link" aria-pressed={mirrorOn} aria-label={`${t.mirror} ${mirrorOn ? t.on : t.off}`} onClick={() => setMirrorOn(!mirrorOn)}>
            {t.mirror} — {mirrorOn ? t.on : t.off}
          </button>
          <button type="button" className="text-link" aria-pressed={coachOn} aria-label={`${t.coach} ${coachOn ? t.on : t.off}`} onClick={() => setCoachOn(!coachOn)}>
            {t.coach} — {coachOn ? t.on : t.off}
          </button>
          <button type="button" className="text-link" aria-pressed={coachVoice} aria-label={`${t.coachVoice} ${coachVoice ? t.on : t.off}`} onClick={() => setCoachVoice(!coachVoice)}>
            {t.coachVoice} — {coachVoice ? t.on : t.off}
          </button>
          <button type="button" className="text-link" aria-pressed={radioVoice} aria-label={`Engineer radio voice ${radioVoice ? t.on : t.off}`}
            onClick={() => { const v = !radioVoice; setRadioVoice(v); try { window.localStorage.setItem("f1-radio-voice", v ? "1" : "0"); } catch { /* noop */ } if (v) voiceQueue.unlock(); else voiceQueue.cancelAll(); }}>
            {lang === "my" ? "Engineer radio အသံ (မြန်မာ)" : "Engineer radio voice"} — {radioVoice ? t.on : t.off}
          </button>
          {reactionMs !== null && <span className="tnum font-bold" style={{ color: reactionMs < 200 ? "var(--good)" : reactionMs < 320 ? undefined : "#ffd12e" }}>Reaction {reactionMs} ms</span>}
          <button type="button" className="text-link font-bold" aria-label={paused ? t.resume : t.pause} onClick={() => setPaused(!paused)}>{paused ? t.resume : t.pause}</button>
          <span className="flex items-center gap-1" role="group" aria-label={t.racingLine}>
            <button type="button" className="text-link" aria-pressed={feel.racingLine}
              aria-label={`${t.racingLine} ${feel.racingLine ? t.on : t.off}`}
              onClick={() => updateFeel({ racingLine: !feel.racingLine })}>
              {t.racingLine} — {feel.racingLine ? t.on : t.off}
            </button>
            {feel.racingLine && ([
              ["full", t.lineFull], ["braking", t.lineBraking], ["minimal", t.lineMinimal],
            ] as [RacingLineLevel, string][]).map(([level, label]) => (
              <button key={level} type="button" className="text-link" aria-pressed={feel.racingLineLevel === level}
                aria-label={`${t.racingLine}: ${label}`}
                onClick={() => updateFeel({ racingLineLevel: level })}>
                {label}
              </button>
            ))}
          </span>
          <button type="button" className="text-link font-bold" aria-label={t.photoMode} onClick={enterPhoto}>{t.photoMode}</button>
          {analysis && (
            <button type="button" className="text-link font-bold" aria-label={t.reopenAnalysis} onClick={() => setAnalysisOpen(true)}>
              {t.reopenAnalysis}
            </button>
          )}
          <span className="flex items-center gap-1" role="group" aria-label={t.zoom}>
            <span className="eyebrow">{t.zoom}</span>
            {[140, 210, 320].map((w) => (
              <button key={w} type="button" className="text-link tnum" aria-pressed={zoomW === w} aria-label={`${t.zoom} ${w}`} onClick={() => { setZoomW(w); setFollowCam(true); }}>
                {w === 140 ? "Close" : w === 210 ? "Mid" : "Far"}
              </button>
            ))}
          </span>
          <button type="button" className="text-link font-bold" aria-label={isFullscreen ? t.exitFullscreen : t.fullscreen} onClick={() => void toggleFullscreen()}>
            {isFullscreen ? t.exitFullscreen : t.fullscreen}
          </button>
          <button
            type="button"
            className="text-link ml-auto font-bold"
            aria-pressed={soundOn && audioReady}
            aria-label={`${t.sound} ${soundOn ? t.soundOn : t.soundOff}`}
            onClick={toggleSound}
          >
            ♪ {soundOn ? (audioReady ? t.soundBtnOn : t.soundBtnTap) : t.soundBtnOff}
          </button>
        </div>
        <div className="drive-extra mt-1 flex flex-wrap items-center gap-x-5 gap-y-1">
          <button type="button" className="text-link" aria-pressed={opponentsOn} aria-label={`${t.opponents} ${opponentsOn ? t.on : t.off}`} onClick={() => setOpponentsOn(!opponentsOn)}>
            {t.opponents} — {opponentsOn ? t.on : t.off}
          </button>
          <button type="button" className="text-link" aria-pressed={ghostOn} aria-label={`${t.ghost} ${ghostOn ? t.on : t.off}`} onClick={() => setGhostOn(!ghostOn)}>
            {t.ghost} — {ghostOn ? t.on : t.off}
          </button>
          <button type="button" className="text-link" aria-pressed={rainOn} aria-label={`${t.rain} ${rainOn ? t.on : t.off}`} onClick={() => setRainOn(!rainOn)}>
            {t.rain} — {rainOn ? t.on : t.off}
          </button>
          <button
            type="button"
            className="text-link font-bold"
            onClick={() => { car.tyreWear = 0; car.tyreTemp = 88; car.fuel = 100; car.damage = 0; car.compound = rainOn ? "wet" : "medium"; }}
          >
            {t.pitReset}
          </button>
          <button type="button" className="text-link" aria-pressed={autoWeather} aria-label={`${t.weatherAuto} ${autoWeather ? t.on : t.off}`} onClick={() => setAutoWeather(!autoWeather)}>
            {t.weatherAuto} — {autoWeather ? t.on : t.off}
          </button>
          <button type="button" className="text-link" aria-pressed={tiltOn} aria-label={`${t.tilt} ${tiltOn ? t.on : t.off}`} onClick={() => void enableTilt()}>
            {t.tilt} — {tiltOn ? t.on : t.off}
          </button>
          {tiltOn && (
            <button type="button" className="text-link" aria-label={t.tiltCalibrate} onClick={() => { tiltRef.current.zero = null; }}>
              {t.tiltCalibrate}
            </button>
          )}
          <button
            type="button" className="text-link" aria-pressed={hapticsOn}
            aria-label={`${t.haptics} ${hapticsOn ? t.on : t.off}`}
            onClick={() => {
              const next = !hapticsOn;
              updateFeel({ haptics: next });
              if (next) { try { navigator.vibrate?.([30, 30, 45]); } catch { /* noop */ } }
            }}
          >
            {t.haptics} — {hapticsOn ? t.on : t.off}
          </button>
          <button type="button" className="text-link font-bold" aria-label={t.gridWalk} onClick={() => { setGridWalk(true); setGridSel(null); }}>
            {t.gridWalk}
          </button>
          <button type="button" className="text-link" aria-label={t.startSeq} onClick={() => setStartSeq(true)}>
            {t.startSeq} ↺
          </button>
        </div>
        {/* Setup tuning (arcade, labelled) */}
        <div className="drive-extra mt-2 border p-3" style={{ borderColor: "var(--border)", background: "var(--panel)" }} aria-label={t.setup}>
          <span className="eyebrow">{t.setup}</span>
          <div className="mt-2 grid gap-x-8 gap-y-2 sm:grid-cols-3">
            {([
              ["wing", t.wingAngle, 0, 10, 1, ""],
              ["pressure", t.tyrePressure, 19, 27, 0.5, " psi"],
              ["brakeBalance", t.brakeBalance, 50, 66, 1, "%"],
            ] as const).map(([key, label, min, max, step, unit]) => (
              <label key={key} className="flex flex-col">
                <span className="flex items-baseline justify-between">
                  <span className="eyebrow">{label}</span>
                  <span className="tnum font-bold">{setup[key]}{unit}</span>
                </span>
                <input
                  type="range" className="scrub" aria-label={label}
                  min={min} max={max} step={step} value={setup[key]}
                  onChange={(e) => updateSetup({ [key]: Number(e.target.value) } as Partial<Setup>)}
                />
              </label>
            ))}
          </div>
          <p className="mt-1 text-sm text-[var(--dim)]">{t.setupNote} {t.handlingNote}</p>
        </div>
        {/* Driving feel + assists */}
        <div className="drive-extra mt-2 border p-3" style={{ borderColor: "var(--border)", background: "var(--panel)" }} aria-label={t.feel}>
          <span className="eyebrow">{t.feel}</span>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
            {steerModeGroup}
            <span className="text-sm text-[var(--dim)]">{t.steerWheelHint}</span>
          </div>
          <div className="mt-2 grid gap-x-8 gap-y-2 sm:grid-cols-3">
            {([
              ["steerSensitivity", t.steerSens, 0.6, 1.6, 0.05],
              ["throttleCurve", t.throttleCurve, 0.6, 1.8, 0.05],
              ["brakeCurve", t.brakeCurve, 0.6, 1.8, 0.05],
              ["cameraHeight", t.camHeight, 0.7, 1.6, 0.05],
              ["cameraDistance", t.camDistance, 0.7, 1.5, 0.05],
              ["cameraShake", t.cameraShake, 0, 1.5, 0.05],
              ["coachVolume", t.coachVolume, 0, 1, 0.05],
            ] as const).map(([key, label, min, max, step]) => (
              <label key={key} className="flex flex-col">
                <span className="flex items-baseline justify-between">
                  <span className="eyebrow">{label}</span>
                  <span className="tnum font-bold">{feel[key].toFixed(2)}×</span>
                </span>
                <input
                  type="range" className="scrub" aria-label={label}
                  min={min} max={max} step={step} value={feel[key]}
                  onChange={(e) => updateFeel({ [key]: Number(e.target.value) } as Partial<F1Settings>)}
                />
              </label>
            ))}
            <div className="flex flex-col justify-end">
              <button type="button" className="text-link text-left" aria-pressed={feel.fovEffect}
                aria-label={`${t.fovEffect} ${feel.fovEffect ? t.on : t.off}`}
                onClick={() => updateFeel({ fovEffect: !feel.fovEffect })}>
                {t.fovEffect} — {feel.fovEffect ? t.on : t.off}
              </button>
              <button type="button" className="text-link text-left" aria-pressed={feel.spatialSound}
                aria-label={`${t.spatial} ${feel.spatialSound ? t.on : t.off}`}
                onClick={() => updateFeel({ spatialSound: !feel.spatialSound })}>
                {t.spatial} — {feel.spatialSound ? t.on : t.off}
              </button>
              <button type="button" className="text-link text-left" aria-pressed={feel.helmetView}
                aria-label={`${t.helmetView} ${feel.helmetView ? t.on : t.off}`}
                onClick={() => updateFeel({ helmetView: !feel.helmetView })}>
                {t.helmetView} — {feel.helmetView ? t.on : t.off}
              </button>
              <button type="button" className="text-link text-left" aria-pressed={feel.startSequence}
                aria-label={`${t.startSeq} ${feel.startSequence ? t.on : t.off}`}
                onClick={() => updateFeel({ startSequence: !feel.startSequence })}>
                {t.startSeq} — {feel.startSequence ? t.on : t.off}
              </button>
              <button type="button" className="text-link text-left font-bold"
                aria-label="Test coach voice"
                onClick={coachTest}>
                {lang === "my" ? "Coach အသံ စမ်းရန် (Test coach voice)" : "Test coach voice"}
              </button>
              <span className="tnum text-sm" title={`${t.tyreTemp}: ${car.tyreTemp < 82 ? t.tyreCold : car.tyreTemp > 114 ? t.tyreHot : t.tyreOpt}`}>
                <span className="eyebrow mr-2">{t.tyreTemp}</span>
                <span className="font-bold" style={{ color: car.tyreTemp < 82 ? "#7aa7c7" : car.tyreTemp > 114 ? "var(--accent)" : "var(--good)" }}>
                  {Math.round(car.tyreTemp)}°C — {car.tyreTemp < 82 ? t.tyreCold : car.tyreTemp > 114 ? t.tyreHot : t.tyreOpt}
                </span>
              </span>
            </div>
          </div>
          <p className="mt-1 text-sm text-[var(--dim)]">{t.curveNote} {t.lineNote}</p>
          <p className="mt-1 text-sm text-[var(--dim)]">
            {t.immersion}: {t.spatial} · {t.helmetView} · {t.haptics}.{" "}
            {speechAvailable() ? (myVoice ? t.voiceNoteMy : t.voiceNote) : t.voiceNote}
          </p>
          {/* Estimated elevation profile */}
          <div className="mt-3">
            <span className="eyebrow">{t.elevation} — {geom.name}</span>
            <svg viewBox="0 0 100 30" className="mt-1 block h-14 w-full" preserveAspectRatio="none" role="img"
              aria-label={`${t.elevation}: ${Math.round(geom.relief)}m`}>
              <path d={`${overlayPaths.elevProfile} L100,30 L0,30 Z`} fill="rgba(255,179,92,0.18)" stroke="none" />
              <path d={overlayPaths.elevProfile} fill="none" stroke="#ffb35c" strokeWidth={0.7} vectorEffect="non-scaling-stroke" />
              <line x1={car.arc * 100} y1={0} x2={car.arc * 100} y2={30} stroke="#e10600" strokeWidth={0.7} vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="tnum text-sm text-[var(--dim)]">
              {t.elevationNote} {Math.round(geom.relief)}m · {Math.round(car.elevation)}m
              {car.grade > 0.012 ? ` · ▲ ${t.uphill} ${(car.grade * 100).toFixed(1)}%` : car.grade < -0.012 ? ` · ▼ ${t.downhill} ${Math.abs(car.grade * 100).toFixed(1)}%` : ` · ${t.flat}`}
            </p>
          </div>
          <p className="mt-2 text-sm text-[var(--dim)]">
            {t.aiBalanceNote} ±{(AI_BALANCE[difficulty].rubberBand * 100).toFixed(1)}% ({t[difficulty]}). {t.aiMistakes}
          </p>
        </div>
        </div>{/* /drive-immersive */}
        <p className="mt-2 max-w-3xl text-sm text-[var(--dim)]">{t.note} {t.weekendNote} {t.view3dNote} {t.aiNote} {t.drsNote} {t.gamepad}{rivalGhost ? ` ${t.rival}: ${rivalGhost.name} (${fmtTime(rivalGhost.best)}).` : ""}</p>
        <p className="text-sm text-[var(--dim)]">{t.credit} — {geom.name}</p>
      </section>

      {/* Car customizer */}
      <section className="rule pt-5">
        <h3 className="serif text-2xl font-bold">{t.customTitle}</h3>
        <p className="mt-1 text-[var(--dim)]">{t.customNote}</p>
        <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="border" style={{ borderColor: "var(--border)", background: "#101216" }}>
            <div className="flex items-end">
              <svg viewBox="-4.2 -2.1 8.4 4.2" className="block min-w-0 flex-1" role="img" aria-label={`${design.team} car preview`}>
                <CarShape design={design} />
              </svg>
              <div style={{ width: 92, height: 116 }} className="flex-none pb-1" aria-label={t.driverTitle}>
                <DriverFigure driver={design.driver ?? { helmet: "#ffd12e", helmetStripe: "#16161d", suit: design.body, gloves: "#f2f0ea", pattern: "stripe" }} />
              </div>
            </div>
            <div className="flex items-baseline justify-between px-3 pb-3">
              <span className="serif text-xl font-bold">{design.team || "—"}</span>
              <span className="tnum text-lg font-bold" style={{ color: "var(--accent)" }}>#{design.number}</span>
            </div>
          </div>
          <div className="space-y-4">
            {/* Era selector: whole-car shape, colours stay changeable */}
            <div>
              <span className="eyebrow">{t.eraTitle}</span>
              <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={t.eraTitle}>
                {CAR_ERAS.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    className="driver-toggle"
                    aria-pressed={(design.era ?? "2026") === e.id}
                    aria-label={`${t.eraTitle}: ${e.label}`}
                    onClick={() => updateDesign({ era: e.id })}
                  >
                    {e.label}
                  </button>
                ))}
              </div>
              {(() => {
                const info = eraInfoOf(design.era);
                const bars: [string, number, string][] = [
                  [t.eraPower, info.powerHp / 10, `${info.powerHp} hp`],
                  [t.eraTopSpeed, (info.topKmh - 250) / 1.1, `${info.topKmh} km/h`],
                  [t.eraGrip, info.grip, `${info.grip}/100`],
                  [t.eraDownforce, info.downforce, `${info.downforce}/100`],
                ];
                return (
                  <div className="mt-3 border p-3" style={{ borderColor: "var(--border)" }}>
                    <p className="font-bold">{info.label} <span className="tnum text-[var(--dim)]">{info.years}</span></p>
                    <p className="mt-1 text-sm text-[var(--dim)]">{info.desc}</p>
                    <div className="mt-2 space-y-1">
                      {bars.map(([label, pct, value]) => (
                        <div key={label} className="flex items-center gap-2 text-sm">
                          <span className="w-40 flex-none text-[var(--dim)]">{label}</span>
                          <span className="h-2 flex-1" style={{ background: "var(--border)" }}>
                            <span className="block h-2" style={{ width: `${Math.max(2, Math.min(100, pct))}%`, background: "var(--accent)" }} />
                          </span>
                          <span className="tnum w-20 flex-none">{value}</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 text-sm text-[var(--dim)]">{t.eraSound}: {info.sound}</p>
                    <p className="mt-1 text-sm text-[var(--dim)]">{t.eraNote}</p>
                  </div>
                );
              })()}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="driver-toggle"
                  aria-pressed={!design.aiMixedEras}
                  onClick={() => updateDesign({ aiMixedEras: false })}
                >
                  {t.aiSameEra}
                </button>
                <button
                  type="button"
                  className="driver-toggle"
                  aria-pressed={Boolean(design.aiMixedEras)}
                  onClick={() => updateDesign({ aiMixedEras: true })}
                >
                  {t.aiMixedEras}
                </button>
              </div>
            </div>
            {swatchRow(t.bodyColour, design.body, (c) => updateDesign({ body: c }))}
            {swatchRow(t.stripeColour, design.stripe, (c) => updateDesign({ stripe: c }))}
            {swatchRow(t.wingColour, design.wing, (c) => updateDesign({ wing: c }))}
            <div className="border-t pt-3" style={{ borderColor: "var(--border)" }}>
              <span className="eyebrow">{t.driverTitle}</span>
              <p className="mt-1 text-sm text-[var(--dim)]">{t.driverNote}</p>
              <div className="mt-2 space-y-3">
                {swatchRow(t.helmetColour, design.driver?.helmet ?? "#ffd12e", (c) => updateDesign({ driver: { ...(design.driver ?? { helmet: "#ffd12e", helmetStripe: "#16161d", suit: design.body, gloves: "#f2f0ea", pattern: "stripe" as DriverPattern }), helmet: c } }))}
                {swatchRow(t.helmetStripe, design.driver?.helmetStripe ?? "#16161d", (c) => updateDesign({ driver: { ...(design.driver ?? { helmet: "#ffd12e", helmetStripe: "#16161d", suit: design.body, gloves: "#f2f0ea", pattern: "stripe" as DriverPattern }), helmetStripe: c } }))}
                {swatchRow(t.suitColour, design.driver?.suit ?? design.body, (c) => updateDesign({ driver: { ...(design.driver ?? { helmet: "#ffd12e", helmetStripe: "#16161d", suit: design.body, gloves: "#f2f0ea", pattern: "stripe" as DriverPattern }), suit: c } }))}
                {swatchRow(t.gloveColour, design.driver?.gloves ?? "#f2f0ea", (c) => updateDesign({ driver: { ...(design.driver ?? { helmet: "#ffd12e", helmetStripe: "#16161d", suit: design.body, gloves: "#f2f0ea", pattern: "stripe" as DriverPattern }), gloves: c } }))}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="eyebrow w-36 flex-none">{t.driverPattern}</span>
                  {([["stripe", t.patStripe], ["split", t.patSplit], ["band", t.patBand], ["plain", t.patPlain]] as [DriverPattern, string][]).map(([pat, label]) => (
                    <button key={pat} type="button" className="driver-toggle" aria-pressed={(design.driver?.pattern ?? "stripe") === pat}
                      aria-label={`${t.driverPattern}: ${label}`}
                      onClick={() => updateDesign({ driver: { ...(design.driver ?? { helmet: "#ffd12e", helmetStripe: "#16161d", suit: design.body, gloves: "#f2f0ea", pattern: "stripe" as DriverPattern }), pattern: pat } })}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow w-36 flex-none">{t.wingStyle}</span>
              {([
                ["standard", t.wingStandard],
                ["high", t.wingHigh],
                ["low", t.wingLow],
              ] as [WingStyle, string][]).map(([style, label]) => (
                <button
                  key={style}
                  type="button"
                  className="driver-toggle"
                  aria-pressed={design.wingStyle === style}
                  aria-label={`${t.wingStyle}: ${label}`}
                  onClick={() => updateDesign({ wingStyle: style })}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow w-36 flex-none">{t.pattern}</span>
              {([
                ["classic", "Classic"], ["twin", "Twin stripes"], ["diagonal", "Diagonal slash"],
                ["retro", "Retro bands"], ["split", "Two-tone split"], ["chevron", "Chevron"],
              ] as [LiveryPattern, string][]).map(([pat, label]) => (
                <button key={pat} type="button" className="driver-toggle"
                  aria-pressed={(design.pattern ?? "classic") === pat}
                  aria-label={`${t.pattern}: ${label}`}
                  onClick={() => updateDesign({ pattern: pat })}>
                  {label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <label className="flex flex-col">
                <span className="eyebrow">{t.number}</span>
                <input
                  className="u-select tnum w-24 text-lg font-bold"
                  aria-label={t.number}
                  inputMode="numeric"
                  maxLength={2}
                  value={design.number}
                  onChange={(e) => updateDesign({ number: e.target.value.replace(/[^0-9]/g, "").slice(0, 2) })}
                />
              </label>
              <label className="flex min-w-0 flex-1 flex-col">
                <span className="eyebrow">{t.teamName}</span>
                <input
                  className="u-select text-lg font-bold"
                  aria-label={t.teamName}
                  maxLength={32}
                  value={design.team}
                  onChange={(e) => updateDesign({ team: e.target.value.slice(0, 32) })}
                />
              </label>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
