// Mikhmas / Mukhmas (and Maʿale Mikhmas): city data for the shared beta atlas map. Started 19 Dec 2026 (first lean pass,
// city pipeline; Zev's request, 15–16 Dec). Ancient Mikhmas = the village Mukhmas (name kept; ruins Kh. el-Hara el-Fauqa at
// its north edge). Maʿale Mikhmas (1981) is about 3 km ENE, named after it but not on the site: its own modern spot.
// Name rule (Zev, 16 Dec): "Mikhmas" everywhere; the Masoretic spelling has sin (read s), proven by samekh in Ezra/Nehemiah;
// "Michmash" is a misreading. Zev saw remains an archaeologist called Hasmonean near Klil HaHoresh st. in Maʿale Mikhmas:
// NOT on the map until published (brief mukhmas asks). Kh. el-Hara el-Fauqa, Kh. ed-Dawwara and the pass are placed
// approximately. Hard items in brief mukhmas; routine in mukhmas-routine (HELD for ChatGPT). PERIOD_ANCHORS all null.
(function(){

const STOPS = [
  {name:"Iron Age", from:-1150, to:-586, ruler:"Not known, then the kingdoms of Israel and Judah (border land of Benjamin)", tint:"#cba3b3", note:"On a ridge east of Mikhmas, Khirbet ed-Dawwara is a fortified Iron Age I site (to anchor). The Book of Samuel sets Jonathan's raid on the Philistine post at the pass of Mikhmas (1 Samuel 13–14); it was written after the events it tells, how long after is debated. The Book of Isaiah has the Assyrian army ‘lay up his baggage at Mikhmas’ (Isaiah 10:28); when this oracle was first spoken or written down is debated (wording to quote)."},
  {name:"586 BCE", from:-586, to:-585, exact:true, ruler:"Babylon", tint:"#d6c2a0", note:"Babylon takes Judah's towns and exiles many of their people. The Book of Ezra counts ‘the men of Mikhmas’ among those who return from Babylon (Ezra 2:27, to quote). What happened at the site itself in 586 is not known."},
  {name:"Persian", from:-585, to:-330, ruler:"Babylon, then Persia (province of Yehud)", tint:"#cfc6b0", note:"The returnees' lists in Ezra and Nehemiah name Mikhmas, spelled there with samekh (מכמס), and Nehemiah lists Benjaminites living there (Nehemiah 11:31, to quote)."},
  {name:"Hasmonean seat", from:-330, to:-37, ruler:"The Hellenistic kingdoms, then the Hasmoneans", tint:"#cbb5c8", note:"The First Book of Maccabees says Jonathan son of Mattathias lived at Mikhmas and began to judge the people there (1 Maccabees 9:73, to quote). Whether the Hasmonean town lay on the village or beside it is to anchor."},
  {name:"Roman", from:-37, to:324, ruler:"Herod, then Rome", tint:"#d2c4a8", note:"Burial caves with menorah drawings around Mikhmas are dated by D. Raviv to c. 150 BCE–136 CE, and refuge caves at el-ʿAliliyat by J. Patrich (to anchor). The Mishnah (c. 200 CE) names Mikhmas among the best places for the Temple's fine flour (Menahot 8:1, to quote)."},
  {name:"Byzantine", from:324, to:638, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"Eusebius' Onomasticon still describes Machmas as a village (wording and distance to quote)."},
  {name:"Not known", from:638, to:1517, ruler:"The caliphates, Crusaders, Ayyubids, then Mamluks", tint:"#cdb8a2", note:"Whether a village stood here in these centuries is not known here."},
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#c9d4b0", note:"Mukhmas appears as a village in the Ottoman tax register (year and entry to anchor) and in the Survey of Western Palestine (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The Mandate counts the village (figure to anchor)."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed 1950; contested)", tint:"#c8b9a8", note:"Mukhmas lies on the Jordanian side of the 1949 line, north-east of Jerusalem."},
  {name:"Israeli rule", from:1967, to:2026, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"Israel takes the West Bank in 1967. In 1981 the settlement of Maʿale Mikhmas is founded about 3 km east-north-east of the village, named after it (to anchor). The village lies in Area B, the settlement in Area C. The terms used for this rule, and the settlement's status, are contested."}
];

function perPeriod(from, to, f){
  return STOPS.filter(s => s.to > from && s.from < to).map(s => {
    const a = Math.max(from, s.from), b = s.to >= 2026 && to >= 2026 ? 2027 : Math.min(to, s.to);
    const p = Object.assign({}, f, {from:a, to:b});
    if (a === s.from && (s.exactFrom || s.exact)) p.exactFrom = true;
    if (b === s.to && (s.exactTo || s.exact)) p.exactTo = true;
    return p;
  });
}

const PERIOD_ANCHORS = STOPS.map(() => null);

const SITES = [
  {id:"village", at:[35.2775, 31.8722], side:"left", phases:[
    ...perPeriod(-585, 638, {name:"Mikhmas", state:"active", blurb:"Ancient Mikhmas, under and beside today's village.", known:"consensus", basis:"Name continuity Mikhmas–Mukhmas; Eusebius (to quote)."}),
    ...perPeriod(1517, 2027, {name:"Mukhmas", state:"active", blurb:"The village keeps the ancient name.", known:"consensus", basis:"Ottoman register and SWP (to cite)."})
  ]},
  {id:"hara", at:[35.2775, 31.8760], side:"right", phases:[
    ...perPeriod(-1150, 638, {name:"Kh. el-Hara el-Fauqa", state:"active", blurb:"Ruins at the north edge of the village, part of ancient Mikhmas. Position approximate.", known:"consensus", basis:"Survey literature (to cite; brief mukhmas-routine)."}),
    ...perPeriod(638, 2027, {name:"Kh. el-Hara el-Fauqa (ruin)", state:"ruin", blurb:"Ruins at the north edge of the village. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"dawwara", at:[35.2900, 31.8620], side:"right", phases:[
    ...perPeriod(-1150, -950, {name:"Kh. ed-Dawwara", state:"active", blurb:"Fortified Iron Age I site. Position approximate.", known:"consensus", basis:"Finkelstein's excavation (to cite)."}),
    ...perPeriod(-950, 2027, {name:"Kh. ed-Dawwara (ruin)", state:"ruin", blurb:"Iron Age I site. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"pass", at:[35.2700, 31.8660], side:"left", phases:[
    ...perPeriod(-1150, 2027, {name:"The pass of Mikhmas (Wadi es-Suweinit)", state:"active", blurb:"The gorge between Mikhmas and Geba. Position approximate.", known:"consensus", basis:"Identification since Robinson (to cite)."})
  ]},
  {id:"maale", at:[35.3062, 31.8790], side:"right", phases:[
    ...perPeriod(1981, 2027, {name:"Maʿale Mikhmas", state:"active", blurb:"Israeli settlement founded 1981, named after Mikhmas but not on its site. Status contested.", known:"general", basis:"The settlement today."})
  ]}
];

const CITY_NAMES = [
  {from:-1150, to:638, name:"Mikhmas"},
  {from:638, to:1517, name:"Mikhmas?"},
  {from:1517, to:2027, name:"Mukhmas"}
];

const EXTENTS = [];

const NAMES = [
  {form:"מִכְמָשׂ Mikhmas (read s)", lang:"Hebrew (Bible, written with sin)", when:"Bible", anchor:"1 Samuel 13:2 and Isaiah 10:28 (to quote). Minchat Shai on 1 Sam 13:2: accurate manuscripts have the dot on the left (sin)."},
  {form:"מכמס Mikhmas", lang:"Hebrew (with samekh)", when:"Ezra–Nehemiah; Mishnah", anchor:"Ezra 2:27, Nehemiah 7:31 (to quote). The samekh spelling shows the name was read with s."},
  {form:"Machmas", lang:"Greek/Latin", when:"4th c. CE", anchor:"Eusebius, Onomasticon (to quote)."},
  {form:"مخماس Mukhmas", lang:"Arabic", when:"Ottoman to today", anchor:"Ottoman register; SWP (to cite)."}
];
const NAME_MORE = ["‘Michmash’, with sh, is a misreading of the biblical sin as shin; this atlas writes Mikhmas."];
const NAME_ALT = "";

ATLAS.addCity({
  id: "mukhmas", name: "Mikhmas", title: "Mikhmas / Mukhmas through time",
  tri: [{t:"מכמס", lang:"he"}, {t:"مخماس", lang:"ar"}, {t:"Mikhmas"}],
  center: [35.2860, 31.8720], zoom: 13.2, start: 0.1, mapAt: [35.2775, 31.8722],
  labelAt: [35.2790, 31.8780], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Mikhmas · Mukhmas · Maʿale Mikhmas"
});
})();
