// Rosh Pina, on the eastern slope of the Upper Galilee hills below Safed: Gei Oni, founded in 1878 by Jews of Safed,
// and the moshava Rosh Pina, refounded in 1882 by immigrants from Romania and supported by Baron Edmond de Rothschild.
// Beside it, the Arab village of al-Jaʿuna, emptied in 1948 (own exact stop, bare frame until every side is anchored).
// Started 30 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"al-Jaʿuna", from:1500, to:1878, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"An Arab village on the slope east of Safed, above the Hula valley (Ottoman records and travellers, to anchor)."},
  {name:"Gei Oni", from:1878, to:1882, exactFrom:true, exactTo:true, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"In 1878 Jews of Safed buy land beside al-Jaʿuna and found a farming village, Gei Oni; most leave within a few years (to anchor)."},
  {name:"Moshava", from:1882, to:1917, exactFrom:true, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"In 1882 immigrants from Romania refound the village as Rosh Pina; Baron Edmond de Rothschild takes it under his patronage, with silk and tobacco (to anchor). Arabs of al-Jaʿuna and the settlers live side by side (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Safad district)", tint:"#d8b4b4", note:"The 1945 village list counts Rosh Pinna and al-Jaʿuna side by side (Village Statistics, to anchor)."},
  {name:"al-Jaʿuna, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In spring 1948 the people of al-Jaʿuna leave or are driven out (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Immigrants are housed in al-Jaʿuna's houses, later the neighbourhood of Mizpe Rosh Pina (to anchor). Rosh Pina's old stone houses are restored and it becomes a place of galleries and guest houses (to anchor). Popular culture and memory, on every side (to anchor)."}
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
  {id:"moshava", at:[35.5438, 32.9682], side:"left", phases:[
    ...perPeriod(1878, 1882, {name:"Gei Oni", state:"active", blurb:"The first village. Position approximate (Rosh Pina, OpenStreetMap relation 1379241).", known:"consensus", basis:"To cite."}),
    ...perPeriod(1882, 2027, {name:"Rosh Pina", state:"active", blurb:"The moshava. Position: OpenStreetMap relation 1379241.", known:"general", basis:"General knowledge."})
  ]},
  {id:"jauna", at:[35.553, 32.970], side:"right", phases:[
    ...perPeriod(1500, 1948, {name:"al-Jaʿuna", state:"active", blurb:"Arab village beside Rosh Pina. Position approximate (to check).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of al-Jaʿuna", state:"ruin", blurb:"See the 1948 stop; some of its houses still stand (to anchor). Position approximate (to check).", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:1878, name:"al-Jaʿuna"},
  {from:1878, to:1882, name:"Gei Oni"},
  {from:1882, to:2027, name:"Rosh Pina"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ראש פינה Rosh Pina", lang:"Hebrew", when:"1882 to today", anchor:"To cite."},
  {form:"גיא אוני Gei Oni", lang:"Hebrew", when:"1878–1882", anchor:"To cite."},
  {form:"الجاعونة al-Jāʿūna", lang:"Arabic", when:"Ottoman to 1948", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "rosh-pina", name: "Rosh Pina", title: "Rosh Pina through time",
  tri: [{t:"ראש פינה", lang:"he"}, {t:"روش بينا", lang:"ar"}, {t:"Rosh Pina"}],
  center: [35.548, 32.969], zoom: 14, start: 0.5,
  labelAt: [35.5438, 32.971], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Rosh Pina · Gei Oni · al-Jāʿūna · ראש פינה · الجاعونة"
});
})();
