// Tel Beit Mirsim (Tel Bet Mirsham), in the southern Shephelah: excavated by W. F. Albright in 1926–32, whose pottery sequence
// became a standard for the Bronze and Iron Ages. Its biblical name is disputed: Albright held it was Debir (Kiriath-sepher);
// most scholars now place Debir at Khirbet Rabud (drawn at its own spot, "Khirbet Rabud — Debir?"); other proposals for the
// mound: Eglon (Elliger 1934), Ashan (Kallai 1986); Killebrew (2011): no biblical name. Label stays plain "Tel Beit Mirsim".
// Holders as listed in WiBiLex (D. Jericke, 2018), to verify by research. The atlas takes no side.
// Started 2 Jan 2027 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Bronze Age town", from:-2300, to:-1150, ruler:"Canaanite city-states, under Egypt in the Late Bronze Age", tint:"#d8cfa6", note:"A walled town of the Middle and Late Bronze Ages (Albright's excavations, to anchor)."},
  {name:"Iron Age town", from:-1150, to:-586, ruler:"The kingdom of Judah (to anchor)", tint:"#d9c38f", note:"An Iron Age town of Judah (Albright's excavations, to anchor). Which biblical town it was is debated: Albright held it was Debir; most scholars now place Debir at Khirbet Rabud, and some have proposed Eglon or Ashan for this mound, or no biblical name at all (holders to verify)."},
  {name:"Abandoned", from:-586, to:1926, ruler:"The empires in turn", tint:"#cdb8a2", note:"The town ends in the late Iron Age (Albright dated its end to the Babylonian conquest, to anchor and to check against later views)."},
  {name:"Excavations and today", from:1926, to:2026, ruler:"The British Mandate; Jordan and Israel on either side of the 1949 line; Israel from 1967", tint:"#b4c6e0", note:"W. F. Albright excavates here in 1926–32 (to anchor). The tell lies near the 1949 armistice line and the separation barrier (to anchor). Popular culture and memory (to anchor)."}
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
  {id:"tell", at:[34.9166, 31.4500], side:"left", phases:[
    ...perPeriod(-2300, 2027, {name:"Tel Beit Mirsim", state:"active", blurb:"The tell. Its biblical name is disputed: Debir? (Albright), Eglon? (Elliger), Ashan? (Kallai); see also Khirbet Rabud. Position: OpenStreetMap node 278474974.", known:"consensus", basis:"Albright's excavations (to cite)."})
  ]},
  {id:"rabud", at:[35.0168, 31.4322], side:"right", phases:[
    ...perPeriod(-1150, -586, {name:"Khirbet Rabud — Debir?", state:"active", blurb:"The main candidate for Debir today (Kochavi 1974; Galling 1954; Noth earlier: to verify). See also Tel Beit Mirsim. Position: OpenStreetMap node 6238542485.", known:"consensus", basis:"Survey and excavation at Khirbet Rabud (to cite); the identification is disputed."})
  ]}
];

const CITY_NAMES = [
  {from:-2300, to:2027, name:"Tel Beit Mirsim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"تل بيت مرسم Tall Bayt Mirsim", lang:"Arabic", when:"the name of the hill", anchor:"To cite."},
  {form:"תל בית מרסים / תל בית מירשם Tel Bet Mirsham", lang:"Hebrew", when:"today", anchor:"To cite."},
  {form:"דביר Debir?", lang:"Hebrew (Bible)", when:"Albright's identification, now mostly placed at Khirbet Rabud", anchor:"To cite; disputed."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "tel-beit-mirsim", name: "Tel Beit Mirsim", title: "Tel Beit Mirsim through time",
  tri: [{t:"תל בית מרסים", lang:"he"}, {t:"تل بيت مرسم", lang:"ar"}, {t:"Tel Beit Mirsim"}],
  center: [34.965, 31.44], zoom: 11.5, start: 0.3,
  labelAt: [34.9166, 31.4528], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Tel Beit Mirsim · Debir? · תל בית מרסים · تل بيت مرسم"
});
})();
