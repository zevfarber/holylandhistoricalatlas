// Daliyat al-Carmel: city data for the shared beta atlas map. Started 11 Dec 2026 (first lean pass).
// Bar for each period (Zev, 7 Dec): anchor that the place existed then, where it stood, and who ruled it.
// First pass: periods and spots from scholarly consensus and general knowledge, no anchors yet. Anchors come from Grok's report
// (brief: holylandatlas-research/briefs/daliyat-al-carmel.md). Never fill quotes in from memory.
// The largest Druze town in Israel, on the Carmel ridge. The Druze villages of the Carmel were emptied in the 1830s, all but
// Daliya and ʿIsfiya: a removal, so its own stop (dates and causes to anchor).
(function(){

const STOPS = [
  {name:"Druze villages", from:1600, to:1830, ruler:"The Ottoman Empire (local lords such as Fakhr al-Din II)", tint:"#cdb8a2", note:"In the early 17th century Druze families settle the Carmel ridge, by tradition in the time of the Druze emir Fakhr al-Din II, in more than a dozen villages. Daliya is one of them."},
  {name:"Villages emptied", from:1830, to:1845, ruler:"The Ottoman Empire, then Egyptian rule (1831–1840)", tint:"#d6c2a0", note:"In the 1830s most Druze villages of the Carmel are destroyed or abandoned, during the Egyptian rule of Ibrahim Pasha and the revolts against it; only Daliya and ʿIsfiya remain. Their people go to the Galilee, the Golan and Lebanon. The dates and causes are told differently and are to anchor."},
  {name:"Ottoman", from:1845, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"Daliya is rebuilt and grows, by tradition with Druze families from the Aleppo region among others. The British writer Laurence Oliphant builds a summer house here in the 1880s."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Haifa district)", tint:"#d8b4b4", note:"Daliyat al-Karmil is a Druze village of some 2,000 people in 1945."},
  {name:"Israel", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The Druze of the Carmel are not driven out in 1948 and many side with Israel. Druze men are drafted into the Israeli army from 1956. Daliyat al-Carmel grows into a town of some 18,000, with a market and memorials to Druze soldiers; it was briefly merged with ʿIsfiya as ‘Carmel City’ (2003–2008)."}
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
  {id:"village", at:[35.0480, 32.6930], side:"left", phases:[
    {from:1600, to:1830, name:"Dāliya (Druze village)", state:"active", blurb:"One of the Druze villages of the Carmel. Position: the old core of today's town.", known:"consensus", basis:"Ottoman records; Druze tradition (to anchor)."},
    {from:1830, to:1845, name:"Dāliya (one of two villages left)", state:"active", blurb:"Most Carmel Druze villages are emptied; Daliya remains. See the Villages emptied stop.", basis:"To anchor."},
    {from:1845, to:1917, name:"Dāliyat al-Karmil (village)", state:"active", blurb:"The Druze village rebuilt and growing.", known:"consensus", basis:"Survey of Western Palestine; Oliphant, Haifa (1887; to quote)."},
    {from:1917, to:1948, name:"Dāliyat al-Karmil", state:"active", blurb:"A Druze village of about 2,000.", basis:"Village Statistics 1945 (to quote)."},
    {from:1948, to:2027, name:"Daliyat al-Carmel", state:"active", blurb:"The largest Druze town in Israel.", basis:"General knowledge."}
  ]},
  {id:"oliphant", at:[35.0455, 32.6915], side:"right", phases:[
    {from:1882, to:1917, name:"Oliphant's house", state:"active", blurb:"The summer house of Laurence Oliphant and his secretary Naftali Herz Imber. Date and position approximate.", basis:"Oliphant, Haifa (1887; to quote)."},
    ...perPeriod(1917, 2027, {name:"Oliphant House (Druze memorial)", state:"active", blurb:"Now a memorial centre for Druze soldiers.", basis:"General knowledge; to anchor."})
  ]},
  {id:"muhraqa", at:[35.0860, 32.6680], side:"right", phases:[
    ...perPeriod(1868, 2027, {name:"al-Muḥraqa (Carmelite monastery)", state:"active", blurb:"The traditional place of Elijah's sacrifice (1 Kings 18), with a Carmelite monastery of 1868. Date approximate.", known:"consensus", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1600, to:1948, name:"Dāliyat al-Karmil"},
  {from:1948, to:2027, name:"Daliyat al-Carmel"}
];

// Rough ovals, to replace with proper outlines.
const EXTENTS = [
  {cls:"town",   from:1845, to:1948, ring:oval(35.0480, 32.6930, 0.0030, 0.0025)},
  {cls:"sprawl", from:1948, to:2027, ring:oval(35.0480, 32.6900, 0.0100, 0.0090)}
];

const NAMES = [
  {form:"دالية الكرمل Dāliyat al-Karmil", lang:"Arabic", when:"From the 17th c.", anchor:"Ottoman records (to quote). ‘The grapevine of the Carmel’."},
  {form:"דאלית אל-כרמל Daliyat al-Karmel", lang:"Hebrew", when:"Modern", anchor:"The Israeli town's official name (general knowledge)."}
];
const NAME_MORE = ["Dāliya means a vine trellis."];
const NAME_ALT = "";

ATLAS.addCity({
  id: "daliyat", name: "Daliyat al-Carmel", title: "Daliyat al-Carmel through time",
  tri: [{t:"דאלית אל-כרמל", lang:"he"}, {t:"دالية الكرمل", lang:"ar"}, {t:"Daliyat al-Carmel"}],
  center: [35.0600, 32.6830], zoom: 13.2, start: 0.2,
  labelAt: [35.0480, 32.7010], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Dāliya · Dāliyat al-Karmil · Daliyat al-Carmel"
});
})();
