// Psagot, on Jabal al-Ṭawīl (Har Tawil) above al-Bireh and Ramallah: an Israeli settlement founded in 1981,
// with a winery; the hill's land is claimed by people of al-Bireh. The land dispute is given in each side's own words once anchored.
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Jabal al-Ṭawīl", from:1517, to:1967, ruler:"The Ottoman Empire, the British Mandate, then Jordan (from 1948)", tint:"#cdb8a2", note:"A hill east of al-Bireh, with fields and olive groves of the town (to anchor)."},
  {name:"Israeli military rule", from:1967, to:1981, exactFrom:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"In June 1967 Israel takes the West Bank; the hill comes under Israeli military rule (to anchor)."},
  {name:"Settlement", from:1981, to:2026, exactFrom:true, ruler:"Israel (Civil Administration); Area C from 1995", tint:"#c9c0d8", note:"In 1981 Israel's settlement bodies decide to settle the hill, and the Binyamin Regional Council moves its offices here (Jordan's letter to the UN, 1981; a Palestinian institute, 2007). The settlers' and the Israeli government's own account, and al-Bireh's landowners in their own words, are still to be found. Under the Oslo accords it lies in Area C, beside al-Bireh in Area A (to anchor). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "In 1981 Israel's settlement bodies decide to settle Jabal al-Tawil between Ramallah and al-Bireh; Jordan reports it to the UN as a taking of Palestinian land.", "shows": "Jordan's report to the UN in August 1981 of the decision to settle the hill.", "quote": "On 26 July, the Israeli Government-Zionist Movement Joint Settlement Canmission decided to establish a new settlement on Jabal al-Tawil between the Cities of Ramallah and Al-Birah, to he called Mattey Benjamin.", "where": "Letter of the Permanent Representative of Jordan to the UN Secretary-General, 27 August 1981, UN doc. A/36/460–S/14657, annex, p. 1, item 5 (‘Canmission’ and ‘he called’ as in the UN's scan). The same letter calls such settlement part of the taking of ‘Palestinian lands’.", "also": [{"claim": "A PALESTINIAN RESEARCH INSTITUTE, 2007.", "shows": "The Applied Research Institute–Jerusalem's account of how the settlement began, in English.", "quote": "Pesagot colony was first established in 1981, when the Israeli Benjamin Regional Council moved its premises from Beit Eale to Bour Mountain, called Jabel Al‐Taweel.", "where": "ARIJ, ‘Jabal Al Taweel – Pesagot’ (2007), p. 4 (spellings as printed). The same report says the local Palestinians petitioned Israel's High Court over the land (p. 5); the case number is not given."}], "more": ["Still to be found in their own words: the settlement's and the Israeli government's account (the settlement's own history; the decision of 1981), the military orders or state-land declarations for the hill, al-Bireh's municipality and landowners, and the High Court case."]};

const SITES = [
  {id:"town", at:[35.2241, 31.8987], side:"right", phases:[
    ...perPeriod(1981, 2027, {name:"Psagot", state:"active", blurb:"The settlement. Position: OpenStreetMap way 444788978.", known:"general", basis:"General knowledge."})
  ]},
  {id:"hill", at:[35.2241, 31.8987], side:"left", phases:[
    ...perPeriod(1517, 1981, {name:"Jabal al-Ṭawīl", state:"active", blurb:"The hill above al-Bireh. Position: OpenStreetMap way 444788978.", known:"consensus", basis:"Ottoman, Mandate and Jordanian records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:1981, name:"Jabal al-Ṭawīl"},
  {from:1981, to:2027, name:"Psagot"}
];

const EXTENTS = [];

const NAMES = [
  {form:"פסגות Psagot", lang:"Hebrew", when:"1981 to today", anchor:"To cite."},
  {form:"جبل الطويل Jabal al-Ṭawīl", lang:"Arabic", when:"The hill's name", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "pesagot", name: "Psagot", title: "Psagot through time",
  tri: [{t:"פסגות", lang:"he"}, {t:"بسغوت", lang:"ar"}, {t:"Psagot"}],
  center: [35.2241, 31.8987], zoom: 14, start: 0.5,
  labelAt: [35.2241, 31.9010], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Psagot · Jabal al-Ṭawīl · פסגות · جبل الطويل"
});
})();
