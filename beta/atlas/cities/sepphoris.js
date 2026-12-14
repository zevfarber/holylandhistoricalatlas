// Sepphoris / Tzippori / Ṣaffūriyya: Galilee's capital in Roman times, seat of Rabbi Judah ha-Nasi, a Crusader tower, a large Arab
// village emptied in 1948, and today a national park and a moshav. Started 12 Dec 2026 (first lean pass, automatic pipeline).
// Bar for each period (Zev, 7 Dec): the place existed then, where it stood, and who ruled it.
// First pass: consensus / general-knowledge labels, no anchors yet. Anchors come from Grok's report (brief: holylandatlas-research/
// briefs/sepphoris.md). Never fill quotes in from memory.
// The emptying of Ṣaffūriyya in 1948 gets its own stop (Zev, 10 Dec), shown only as a bare frame until each side's account is
// anchored; no unanchored or one-sided claim (Zev, 11 Dec).
(function(){

const STOPS = [
  {name:"Hasmonean town", from:-100, to:-4, ruler:"The Hasmoneans, then Rome (63 BCE) and Herod", tint:"#b7c8c0", note:"A fortified Jewish town stands on the hill. The Roman governor Gabinius makes it the seat of a council for Galilee; Herod takes it in his war for the throne."},
  {name:"4 BCE", from:-4, to:-3, exact:true, ruler:"Rome (the governor of Syria, Varus)", tint:"#d6c2a0", note:"After a revolt at Herod's death, the Roman governor Varus burns the town and sells its people as slaves, as Josephus tells."},
  {name:"Antipas' capital", from:-3, to:70, ruler:"Herod Antipas, then Rome", tint:"#c5b1d8", note:"Herod Antipas rebuilds it as his capital, 'the ornament of all Galilee'. In the revolt of 66 the city sides with Rome."},
  {name:"Roman city", from:70, to:363, ruler:"Rome", tint:"#c5b1d8", note:"Renamed Diocaesarea, the city has a theatre, colonnaded streets and rich mosaics. Rabbinic tradition places Rabbi Judah ha-Nasi, who edited the Mishnah about 200 CE, here in his last years. An earthquake strikes in 363."},
  {name:"Byzantine", from:363, to:640, ruler:"The Eastern Roman Empire", tint:"#c5b1d8", note:"The city is rebuilt; Jews and Christians live side by side, with a synagogue with a zodiac mosaic and churches with a bishop."},
  {name:"Early Islamic and Crusader", from:640, to:1187, ruler:"The caliphates, then the Kingdom of Jerusalem (from 1099)", tint:"#d4c5a0", note:"The town shrinks to the village of Ṣaffūriyya. The Crusaders build a tower on the hill; in 1187 their army gathers at the springs of Sepphoris before the battle of Hattin."},
  {name:"Village", from:1187, to:1917, ruler:"The Ayyubids, the Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"Ṣaffūriyya is a farming village around the hill. In the 18th century the Galilee ruler Ẓāhir al-ʿUmar rebuilds the tower on the summit."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Ṣaffūriyya is one of the largest villages in Galilee, with a school and wide olive groves."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In July 1948 Israeli forces take Ṣaffūriyya and the village is emptied of its people. How and why this happened is told differently. The accounts are being gathered; each side's account will be shown here, in its own words, once it is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The moshav of Tzippori is founded on the village's land in 1949. The ancient city is excavated and becomes a national park. Many families from Ṣaffūriyya live in Nazareth."}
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
  {id:"acropolis", at:[35.2795, 32.7530], side:"left", phases:[
    ...perPeriod(-100, 640, {name:"Upper city", state:"active", blurb:"Houses, the theatre and the mansion with the Dionysus mosaic on the hilltop.", known:"consensus", basis:"Excavations (Meyers, Netzer & Weiss; to cite)."}),
    ...perPeriod(640, 1100, {name:"Hilltop (village)", state:"active", blurb:"The village of Ṣaffūriyya around the hill.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1100, 2027, {name:"Crusader tower / citadel", state:"active", blurb:"Crusader tower, rebuilt by Ẓāhir al-ʿUmar; later a school.", known:"consensus", basis:"The building itself."})
  ]},
  {id:"lower", at:[35.2815, 32.7515], side:"right", phases:[
    ...perPeriod(70, 640, {name:"Lower city", state:"active", blurb:"Colonnaded streets, the synagogue with the zodiac mosaic, a church.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(640, 2027, {name:"Lower city (ruin)", state:"ruin", blurb:"Excavated remains in the national park.", known:"consensus", basis:"The site itself."})
  ]},
  {id:"village", at:[35.2770, 32.7550], side:"right", phases:[
    ...perPeriod(1187, 1948, {name:"Ṣaffūriyya (village)", state:"active", blurb:"The village on the hill's northern slope. Position approximate.", known:"consensus", basis:"Village Statistics 1945; Survey of Palestine map (to cite)."}),
    ...perPeriod(1948, 1949, {name:"Ṣaffūriyya (1948)", state:"ruin", blurb:"See the 1948 stop: shown only as anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1949, 2027, {name:"Ṣaffūriyya (site)", state:"ruin", blurb:"Site of the village; little of it stands. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"springs", at:[35.2780, 32.7400], side:"left", phases:[
    ...perPeriod(1100, 1200, {name:"Springs of Sepphoris", state:"active", blurb:"Where the Crusader army gathered before Hattin, 1187. Position approximate.", known:"consensus", basis:"Crusader and Arabic chronicles (to quote)."})
  ]},
  {id:"moshav", at:[35.2700, 32.7590], side:"left", phases:[
    ...perPeriod(1949, 2027, {name:"Tzippori (moshav)", state:"active", blurb:"Founded in 1949. Position approximate.", known:"general", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:70,   name:"Sepphoris"},
  {from:70,   to:640,  name:"Sepphoris · Diocaesarea"},
  {from:640,  to:1100, name:"Ṣaffūriyya"},
  {from:1100, to:1187, name:"Le Sephorie"},
  {from:1187, to:1948, name:"Ṣaffūriyya"},
  {from:1948, to:2027, name:"Tzippori · Ṣaffūriyya"}
];

const EXTENTS = [
  {cls:"walled", from:-100, to:70,   ring:oval(35.2795, 32.7530, 0.0030, 0.0020)},
  {cls:"town",   from:70,   to:640,  ring:oval(35.2805, 32.7525, 0.0060, 0.0035)},
  {cls:"town",   from:1187, to:1948, ring:oval(35.2780, 32.7545, 0.0040, 0.0025)}
];

const NAMES = [
  {form:"Σέπφωρις Sepphōris", lang:"Greek", when:"Hasmonean–Roman", anchor:"Josephus (to quote)."},
  {form:"צִפּוֹרִי Tsippori", lang:"Hebrew (Mishnah, Talmud)", when:"Roman–Byzantine", anchor:"Mishnah and Talmud (to quote)."},
  {form:"Diocaesarea", lang:"Greek / Latin", when:"From the 2nd c. CE", anchor:"City coins (to quote)."},
  {form:"Le Sephorie", lang:"Old French", when:"Crusader", anchor:"Crusader charters (to quote)."},
  {form:"صفورية Ṣaffūriyya", lang:"Arabic", when:"From the early Islamic period", anchor:"Arabic geographers; Ottoman registers (to quote)."},
  {form:"ציפורי Tzippori", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = ["The Talmud links the name to tsippor, 'bird', because the city 'sits on top of a hill like a bird' (BT Megillah 6a; to quote)."];
const NAME_ALT = "Ṣaffūriyya keeps the old name Tsippori.";

ATLAS.addCity({
  id: "sepphoris", name: "Sepphoris", title: "Sepphoris through time",
  tri: [{t:"ציפורי", lang:"he"}, {t:"صفورية", lang:"ar"}, {t:"Sepphoris"}],
  center: [35.2780, 32.7520], zoom: 14.6, start: 0.2,
  labelAt: [35.2795, 32.7530], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Sepphoris · Tsippori · Diocaesarea · Le Sephorie · Ṣaffūriyya · Tzippori"
});
})();
