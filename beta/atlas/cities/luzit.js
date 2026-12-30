// Luzit / Dayr al-Dubban: moshav in the Judean foothills (Adullam area) founded 1955 on the north-east lands of the
// Arab village of Dayr al-Dubban, emptied in October 1948 (own removal stop, bare frame until every side is anchored).
// Bell caves with early Islamic inscriptions (to anchor). Zev asked for it, 25 Dec 2026.
// Started 26 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Bell caves", from:600, to:1000, ruler:"The Byzantine Empire, then the caliphates", tint:"#d2c4a8", note:"Large bell-shaped caves are cut into the chalk here, like those of Beit Guvrin; 19th-century visitors saw crosses and early Arabic inscriptions on their walls, which the epigrapher Moshe Sharon dates to the 8th–10th centuries. What they were cut for is debated; Robinson could not tell. The period shown here rests on that dating."},
  {name:"Village of Dayr al-Dubban", from:1500, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#c9d4b0", note:"A village where the Judean foothills meet the plain (to anchor). The 1945 Village Statistics record 730 people."},
  {name:"October 1948", from:1948, to:1949, exact:true, event:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In October 1948, by the accounts of historians (to anchor), Israeli forces take the area and the people of Dayr al-Dubban are no longer there. How it happened is told differently; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Moshav Luzit", from:1955, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Luzit is founded in 1955 by immigrants from North Africa, first under the name Dir Duban Bet, on the village's lands (to anchor). The caves are now a nature site (to anchor). Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[0] = {"site": "caves", "status": "draft", shows:"Three 19th-century visitors describe the caves. Robinson saw old Arabic inscriptions and crosses on the walls, and Warren, in 1871, noticed a cross carved above one of the inscriptions and reported a reading of them as Syriac. What the caves were cut for, and when, is not said by these visitors.", "claim": "The Survey of Western Palestine finds large caverns by the village, like those of Beit Jibrin, one of them with Kufic (early Arabic) inscriptions.", "quote": "Near the modern village, which has the appearance of being on an ancient site, there are large caverns similar to those at Beit Jibrin, and a rock-cut wine-press, cisterns, and heaps of stones.", "where": "C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs, vol. II (London, 1882), p. 420, ‘Deir edh Dhibbân’ (archive.org, surveyofwesternp02conduoft). Robinson, quoted there on p. 421, could not explain the caves: ‘Cisterns they were not ; and quarries they could hardly have been … I am unable to solve the mystery’.", "also": [{"claim": "Edward Robinson, who visited in 1838, saw crosses in one chamber and early Arabic (Cufic) inscriptions in another of the same group.", "quote": "In the same apartment are several crosses cut in the wall ; and in another of the same suite, are several very old Cufic inscriptions, one of which is quite long.", "where": "Edward Robinson, Biblical Researches in Palestine, vol. II (Boston, 1841), p. 353 (the journal of his travels in 1838); also quoted in the Survey of Western Palestine, vol. II, p. 421. He adds: ‘These we neglected to copy, much to our subsequent regret’."}, {"claim": "Charles Warren notes a cross over one of the inscriptions.", "quote": "There is a Byzantine cross over one of the inscriptions.", "where": "Charles Warren, ‘The Plain of Philistia’, Palestine Exploration Fund Quarterly Statement, April 1871, p. 91. He reports that the Syrian Bishop of Jerusalem read the inscriptions as Syriac, the work of Christians who came here from Jerusalem at the Persian invasion; Robinson and the Survey call them Cufic."}], "more": ["Moshe Sharon dates the Arabic inscriptions from the early 8th to the early 10th century (Corpus Inscriptionum Arabicarum Palaestinae, vol. III, Leiden: Brill, 2004; wording not seen)."]};
PERIOD_ANCHORS[1] = {"site": "village", "status": "draft", shows:"The Mandate's 1945 village tables record Dayr al-Dubban with 730 people, all in the Arab column. The British surveyors note its well.", "claim": "The 1945 Village Statistics record Dayr al-Dubban with 730 people, all in the Arab column, and 7,784 dunams of land.", "quote": "Deir ed Dubbân  730  730  7,777  7  7,784", "where": "Government of Palestine, Village Statistics 1945, Hebron Sub-District, Table I, p. 50 of the facsimile edited by Sami Hadawi (1970) (columns as printed: population Arabs, total; land Arabs, public, total; the Jewish columns are blank).", "also": [{"claim": "The Survey of Western Palestine lists it among the villages of the area.", "quote": "Deir edh Dhibbân (I u).—See Section B. It has a well to the west.", "where": "Survey of Western Palestine, Memoirs, vol. II (1882), p. 415."}]};
const SITES = [
  {id:"caves", at:[34.9099, 31.6825], side:"left", phases:[
    ...perPeriod(600, 1000, {name:"Bell caves", state:"active", blurb:"Bell cave and columbarium. Position: OpenStreetMap node 7921363785.", known:"consensus", basis:"Surveys (to cite)."}),
    ...perPeriod(1000, 2027, {name:"Bell caves", state:"ruin", blurb:"Bell cave and columbarium. Position: OpenStreetMap node 7921363785.", known:"consensus", basis:"Surveys (to cite)."})
  ]},
  {id:"village", at:[34.9067, 31.6830], side:"right", phases:[
    ...perPeriod(1500, 1948, {name:"Dayr al-Dubbān", state:"active", blurb:"The village. Position approximate.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Dayr al-Dubbān (ruins)", state:"ruin", blurb:"The village site. Position approximate.", known:"consensus", basis:"To cite."})
  ]},
  {id:"moshav", at:[34.8877, 31.6878], side:"right", phases:[
    ...perPeriod(1955, 2027, {name:"Luzit", state:"active", blurb:"The moshav. Position: OpenStreetMap way 82627728.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:600, to:1955, name:"Dayr al-Dubban"},
  {from:1955, to:2027, name:"Luzit"}
];

const EXTENTS = [];

const NAMES = [
  {form:"دير الدبان Dayr al-Dubbān", lang:"Arabic", when:"Ottoman period to 1948", anchor:"To cite."},
  {form:"לוזית Luzit", lang:"Hebrew", when:"From 1955", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "luzit", name: "Luzit", title: "Luzit and Dayr al-Dubban through time",
  tri: [{t:"לוזית", lang:"he"}, {t:"دير الدبان", lang:"ar"}, {t:"Luzit"}],
  center: [34.898, 31.684], zoom: 13.4, start: 0.75,
  labelAt: [34.8877, 31.6905], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Luzit · Dayr al-Dubban · دير الدبان · לוזית"
});
})();
