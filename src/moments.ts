// Curated iconic F1 moments. Facts and numbers checked against the
// Jolpica/Ergast API on 2026-12-23 (results for each season/round below).
// Text + data only — no video, no photos. Replay opens the race in this
// app's own track map; Donington 1993 has no lap timing in the free data
// (laps start in 1996), so it is data-only and labelled as such.

export interface Moment {
  id: string;
  season: number;
  round: number;
  hasReplay: boolean;
  titleMy: string;
  titleEn: string;
  metaMy: string;
  metaEn: string;
  storyMy: string;
  storyEn: string;
  whyMy: string;
  whyEn: string;
  numbersMy: string[];
  numbersEn: string[];
}

export const MOMENTS: Moment[] = [
  {
    id: "senna-donington-1993",
    season: 1993,
    round: 3,
    hasReplay: false,
    titleMy: "Senna ၏ Donington ပထမ lap (1993)",
    titleEn: "Senna's Donington first lap (1993)",
    metaMy: "European GP · Donington Park · 1993-04-11 · မိုးရွာ",
    metaEn: "European GP · Donington Park · 11 Apr 1993 · Wet",
    storyMy:
      "Ayrton Senna က grid 4 ကနေ စပြီး မိုးရွာထဲ ပထမ lap တစ်ခုတည်းမှာ Schumacher၊ Wendlinger၊ Hill နဲ့ Prost ကို ကျော်တက်ပြီး ဦးဆောင်သွားတယ်။ Williams ကားတွေက ပိုမြန်ပေမယ့် မိုးထဲမှာ Senna ကို ဘယ်သူမှ မမီခဲ့ဘူး။",
    storyEn:
      "Ayrton Senna started 4th and, in the rain, passed Schumacher, Wendlinger, Hill and Prost on the opening lap alone to take the lead. The Williams cars were faster, but in the wet nobody could live with him.",
    whyMy: "F1 သမိုင်းမှာ အကောင်းဆုံး ပထမ lap လို့ အများက သတ်မှတ်ကြတယ် — ကားအားနည်းချက်ကို driver ကျွမ်းကျင်မှုနဲ့ ကျော်လွှားပြတဲ့ နမူနာ။",
    whyEn: "Widely regarded as the greatest opening lap in F1 history — driver skill overcoming a car disadvantage.",
    numbersMy: [
      "Senna: grid 4 → အနိုင်၊ 76 lap",
      "Hill (P2) နှင့် ကွာဟချက် +1:23.199",
      "Prost (pole) က P3၊ တစ်ပတ် နောက်ကျ",
    ],
    numbersEn: [
      "Senna: grid 4 → win, 76 laps",
      "Margin over Hill (P2): +1:23.199",
      "Prost (pole) finished P3, a lap down",
    ],
  },
  {
    id: "hakkinen-spa-2000",
    season: 2000,
    round: 13,
    hasReplay: true,
    titleMy: "Häkkinen က Schumacher ကို Spa မှာ ကျော်ခြင်း (2000)",
    titleEn: "Häkkinen passes Schumacher at Spa (2000)",
    metaMy: "Belgian GP · Spa-Francorchamps · 2000-08-27",
    metaEn: "Belgian GP · Spa-Francorchamps · 27 Aug 2000",
    storyMy:
      "Mika Häkkinen က Michael Schumacher နောက်မှာ လိုက်နေရင်း lap 41 (44 lap အနက်) မှာ Kemmel straight ပေါ် backmarker Zonta ရဲ့ တစ်ဖက်ကနေ သုံးစီးယှဉ် ကျော်တက်ပြီး ဦးဆောင်မှုကို ရယူခဲ့တယ်။",
    storyEn:
      "Mika Häkkinen hunted Michael Schumacher down and on lap 41 of 44 swept past on the Kemmel straight, going three-wide around the backmarker Zonta to take the lead.",
    whyMy: "အရှိန်အပြည့်နဲ့ သုံးစီးယှဉ် ကျော်တက်မှုက F1 သမိုင်းမှာ အရဲရင့်ဆုံး overtake တွေထဲက တစ်ခုအဖြစ် ကျန်ရစ်တယ်။",
    whyEn: "The flat-out, three-wide move remains one of the bravest overtakes in F1 history.",
    numbersMy: [
      "Häkkinen: pole → အနိုင်၊ 44 lap",
      "Schumacher (P2) နှင့် ကွာဟချက် +1.104s သာ",
      "Ralf Schumacher P3 က +38.096s နောက်ကျ",
    ],
    numbersEn: [
      "Häkkinen: pole → win, 44 laps",
      "Margin over Schumacher (P2): just +1.104s",
      "Ralf Schumacher P3 was +38.096s back",
    ],
  },
  {
    id: "hamilton-silverstone-2008",
    season: 2008,
    round: 9,
    hasReplay: true,
    titleMy: "Hamilton ၏ Silverstone မိုးထဲက အနိုင် (2008)",
    titleEn: "Hamilton's wet-weather masterclass, Silverstone (2008)",
    metaMy: "British GP · Silverstone · 2008-07-06 · မိုးရွာ",
    metaEn: "British GP · Silverstone · 6 Jul 2008 · Wet",
    storyMy:
      "Lewis Hamilton က grid 4 ကနေ စပြီး မိုးသည်းထန်တဲ့ Silverstone မှာ တခြားသူတွေ လည်ထွက်၊ မှားယွင်းနေချိန်မှာ အမှားမရှိ မောင်းပြီး တစ်မိနစ်ကျော် အသာနဲ့ အနိုင်ရခဲ့တယ်။",
    storyEn:
      "Lewis Hamilton started 4th at a soaked Silverstone and drove error-free while rivals spun and slid, winning by over a minute.",
    whyMy: "မိုးထဲ မောင်းနှင်မှု ကျွမ်းကျင်ချက်ရဲ့ စံနမူနာအဖြစ် ဒီနေ့ထိ ကိုးကားခံရတဲ့ ပြိုင်ပွဲ။",
    whyEn: "Still cited as the benchmark wet-weather drive of its era.",
    numbersMy: [
      "Hamilton: grid 4 → အနိုင်၊ 60 lap",
      "Heidfeld (P2) နှင့် ကွာဟချက် +1:08.577",
      "Barrichello က grid 16 → P3 တက်လာ",
    ],
    numbersEn: [
      "Hamilton: grid 4 → win, 60 laps",
      "Margin over Heidfeld (P2): +1:08.577",
      "Barrichello climbed grid 16 → P3",
    ],
  },
  {
    id: "button-canada-2011",
    season: 2011,
    round: 7,
    hasReplay: true,
    titleMy: "Button နောက်ဆုံးကနေ အနိုင်ရခြင်း၊ Canada (2011)",
    titleEn: "Button from last to first, Canada (2011)",
    metaMy: "Canadian GP · Montreal · 2011-06-12 · မိုးရွာ၊ red flag",
    metaEn: "Canadian GP · Montreal · 12 Jun 2011 · Wet, red flag",
    storyMy:
      "Jenson Button က ပြိုင်ပွဲလယ်မှာ နောက်ဆုံးအဆင့်ထိ ကျသွားပြီး pit stop ၆ ကြိမ် ဝင်ခဲ့ရတယ်။ ဒါပေမယ့် နောက်ဆုံး lap မှာ ဦးဆောင်သူ Vettel ကို ဖိအားပေးပြီး ကျော်တက် အနိုင်ရခဲ့တယ်။",
    storyEn:
      "Jenson Button fell to last place mid-race and made six pit stops, yet pressured leader Sebastian Vettel into a final-lap mistake and swept through to win.",
    whyMy: "F1 သမိုင်းမှာ အရှည်ဆုံး ပြိုင်ပွဲတွေထဲက တစ်ခု၊ နောက်ဆုံးကနေ အနိုင်ရတဲ့ အံ့အားသင့်ဆုံး comeback။",
    whyEn: "One of the longest races in F1 history and its most improbable last-to-first comeback.",
    numbersMy: [
      "Button: grid 7 → အနိုင်၊ 70 lap",
      "ပြိုင်ပွဲကြာချိန် 4:04:39.537 (red flag အပါအဝင်)",
      "Vettel (P2) နှင့် ကွာဟချက် +2.709s၊ Button fastest lap 1:16.956 (lap 69)",
    ],
    numbersEn: [
      "Button: grid 7 → win, 70 laps",
      "Race time 4:04:39.537 (including the red flag)",
      "Margin over Vettel (P2): +2.709s; Button fastest lap 1:16.956 (lap 69)",
    ],
  },
  {
    id: "alonso-valencia-2012",
    season: 2012,
    round: 8,
    hasReplay: true,
    titleMy: "Alonso အိမ်ကွင်းမှာ grid 11 ကနေ အနိုင် (2012)",
    titleEn: "Alonso wins at home from grid 11 (2012)",
    metaMy: "European GP · Valencia · 2012-06-24",
    metaEn: "European GP · Valencia · 24 Jun 2012",
    storyMy:
      "Fernando Alonso က ကိုယ့်နိုင်ငံ ပရိသတ်ရှေ့မှာ grid 11 ကနေ စပြီး safety car အခွင့်အရေးနဲ့ ရဲရင့်တဲ့ ကျော်တက်မှုတွေနဲ့ ဦးဆောင်မှုကို ရယူ အနိုင်ရခဲ့တယ်။",
    storyEn:
      "Fernando Alonso started 11th in front of his home crowd, seized the safety-car opportunity, and carved through the field to take the lead and the win.",
    whyMy: "Ferrari ကား အားအနည်းဆုံး နှစ်တွေထဲက တစ်ခုမှာ Alonso ရဲ့ အကောင်းဆုံး မောင်းနှင်မှုလို့ သတ်မှတ်ခံရတယ်။",
    whyEn: "Regarded as one of Alonso's finest drives, in one of Ferrari's weaker seasons.",
    numbersMy: [
      "Alonso: grid 11 → အနိုင်၊ 57 lap",
      "Räikkönen (P2) နှင့် ကွာဟချက် +6.421s",
      "Schumacher က grid 12 → P3 (နောက်ဆုံး podium)",
    ],
    numbersEn: [
      "Alonso: grid 11 → win, 57 laps",
      "Margin over Räikkönen (P2): +6.421s",
      "Schumacher grid 12 → P3 (his final podium)",
    ],
  },
  {
    id: "verstappen-brazil-2016",
    season: 2016,
    round: 20,
    hasReplay: true,
    titleMy: "Verstappen ၏ Brazil မိုးထဲက မောင်းနှင်မှု (2016)",
    titleEn: "Verstappen's wet-weather charge, Brazil (2016)",
    metaMy: "Brazilian GP · Interlagos · 2016-11-13 · မိုးရွာ",
    metaEn: "Brazilian GP · Interlagos · 13 Nov 2016 · Wet",
    storyMy:
      "အသက် ၁၉ နှစ်အရွယ် Max Verstappen က မိုးရွာထဲ ကားကို ထိန်းရင်း နောက်ဆုံးပိုင်း lap တွေမှာ ကားအများအပြားကို ကျော်တက်ပြီး podium ရခဲ့တယ်။ Hamilton က ပြိုင်ပွဲကို အနိုင်ရခဲ့တယ်။",
    storyEn:
      "Nineteen-year-old Max Verstappen caught huge slides in the rain and carved through the field in the closing laps to reach the podium. Lewis Hamilton won the race.",
    whyMy: "Senna၊ Schumacher တို့နဲ့ နှိုင်းယှဉ်ခံရတဲ့ မိုးထဲက မောင်းနှင်မှု — Verstappen ခေတ်ရဲ့ အစပြုချက်။",
    whyEn: "A wet drive compared with Senna and Schumacher — the announcement of the Verstappen era.",
    numbersMy: [
      "Verstappen: grid 4 → P3၊ fastest lap 1:25.305 (lap 67)",
      "Hamilton အနိုင်၊ Rosberg P2 (+11.455s)",
      "ပြိုင်ပွဲကြာချိန် 3:01:01.335 (red flag များ အပါအဝင်)",
    ],
    numbersEn: [
      "Verstappen: grid 4 → P3, fastest lap 1:25.305 (lap 67)",
      "Hamilton won, Rosberg P2 (+11.455s)",
      "Race time 3:01:01.335 (including red flags)",
    ],
  },
  {
    id: "hamilton-brazil-2021",
    season: 2021,
    round: 19,
    hasReplay: true,
    titleMy: "Hamilton ၏ São Paulo comeback (2021)",
    titleEn: "Hamilton's São Paulo comeback (2021)",
    metaMy: "São Paulo GP · Interlagos · 2021-11-14",
    metaEn: "São Paulo GP · Interlagos · 14 Nov 2021",
    storyMy:
      "Lewis Hamilton က sprint မှာ နောက်ဆုံးကနေ စတင်ခဲ့ရပြီး race မှာ grid 10 ကနေ စခဲ့ရတယ်။ ဒါပေမယ့် ကားတွေကို တစ်စီးပြီး တစ်စီး ကျော်တက်ပြီး Verstappen ကို ကျော်ကာ အနိုင်ရခဲ့တယ်။",
    storyEn:
      "Lewis Hamilton started the sprint from last and the race from 10th, yet passed car after car and finally overtook Max Verstappen to win.",
    whyMy: "Penalty တွေကြားက အနိုင်ရတဲ့ weekend — championship တိုက်ပွဲရဲ့ အလှည့်အပြောင်း။",
    whyEn: "A win through penalties — the turning-point weekend of the title fight.",
    numbersMy: [
      "Hamilton: grid 10 → အနိုင်၊ 71 lap",
      "Verstappen (P2) နှင့် ကွာဟချက် +10.496s",
      "Pérez fastest lap 1:11.010 (နောက်ဆုံး lap)",
    ],
    numbersEn: [
      "Hamilton: grid 10 → win, 71 laps",
      "Margin over Verstappen (P2): +10.496s",
      "Pérez fastest lap 1:11.010 (final lap)",
    ],
  },
  {
    id: "abu-dhabi-2021",
    season: 2021,
    round: 22,
    hasReplay: true,
    titleMy: "Abu Dhabi 2021 နောက်ဆုံး lap — championship အဆုံးအဖြတ်",
    titleEn: "Abu Dhabi 2021, final lap — the title decider",
    metaMy: "Abu Dhabi GP · Yas Marina · 2021-12-12",
    metaEn: "Abu Dhabi GP · Yas Marina · 12 Dec 2021",
    storyMy:
      "Hamilton နဲ့ Verstappen က အမှတ်တူညီစွာ နောက်ဆုံး ပြိုင်ပွဲကို ရောက်လာတယ်။ Hamilton ဦးဆောင်နေချိန် နောက်ပိုင်း safety car ထွက်လာပြီး နောက်ဆုံး lap တစ်ခုတည်းမှာ Verstappen က ကျော်တက်ပြီး ပြိုင်ပွဲနဲ့ championship ကို ရယူခဲ့တယ်။",
    storyEn:
      "Hamilton and Verstappen arrived at the finale level on points. Hamilton led until a late safety car set up a one-lap shootout, in which Verstappen passed him to take the race and the championship.",
    whyMy: "F1 သမိုင်းမှာ အငြင်းပွားဆုံး၊ အမှတ်ရဆုံး နောက်ဆုံး lap တွေထဲက တစ်ခု။",
    whyEn: "One of the most controversial and unforgettable final laps in F1 history.",
    numbersMy: [
      "Verstappen: pole → အနိုင်၊ 58 lap၊ fastest lap 1:26.103 (lap 39)",
      "Hamilton (P2) နှင့် ကွာဟချက် +2.256s",
      "Sainz P3 (+5.173s)",
    ],
    numbersEn: [
      "Verstappen: pole → win, 58 laps, fastest lap 1:26.103 (lap 39)",
      "Margin over Hamilton (P2): +2.256s",
      "Sainz P3 (+5.173s)",
    ],
  },
];
