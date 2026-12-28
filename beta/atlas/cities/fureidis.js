// al-Fureidis: Arab village on the slope of the Carmel, about 3 km north of Zikhron Yaʿakov and older than it; it stayed in
// 1948 and took in the women, children and old people of Tantura (see dor.js). Started 21 Dec 2026 (first lean pass, city
// pipeline; Zev's request, 16 Dec). Hard items in brief fureidis: 1948 (why it stayed; Tantura's people brought here, and
// what then happened to them; bare frame beyond what dor.js anchors), any other removal. Routine items in fureidis-routine
// (HELD). Position: OpenStreetMap. PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village", from:1600, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the lower western slope of the Carmel, above the coastal road (to anchor). When it began is still being researched; older remains are reported nearby. Travellers of the 1870s describe it (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Haifa district)", tint:"#d8b4b4", note:"The village works the lands below the Carmel; many of its men work in nearby Zikhron Yaʿakov (to anchor). Figures in the Mandate statistics to anchor."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"British Mandate, then Israel", tint:"#d6c2a0", note:"Fureidis is not emptied in 1948; by the Alexandroni Brigade veterans' account its people agreed to surrender. Why it was spared is still being researched. After Tantura is taken on 22–23 May 1948, about a thousand of its women, children and old people are brought here, and survivors recall a month in Fureidis. In mid-June (13 or 18 June; sources differ) the Red Cross takes 1,086 of them across the lines to the Iraqi army and on to Tulkarm. An Israeli official's report says they asked to go; survivors remember being loaded onto trucks and walking barefoot from Tulkarm (see Dor)."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"An Arab local council in Israel (year to anchor). Some of Tantura's families stay and live here: an Israeli report of October 1948 counts 170 Tantura refugees still in Fureidis, as cited by Yoav Gelber. Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "village", "status": "draft", shows:"A woman of Tantura remembers a month in Fureidis and a child born there. An Israeli historian writes that the village's leaders asked for help because they could not feed the refugees. Veterans of the Alexandroni Brigade say that Fureidis had agreed to surrender.", "claim": "Each side's account of the Tantura refugees in Fureidis. A Tantura survivor, recorded in Syria in 2000; and the Israeli historian Yoav Gelber summarising the report of Yaakov Epstein, the Israeli official in charge, dated 21 June 1948 (Epstein's own wording not seen), with a Red Cross report of July 1948.", "quote": "We spent a month in Furaydis. A child was born there, the first child of Tantura born after the massacre.", "where": "Amina al-Masri (Umm Mustafa), b. 1925, in Mustafa al-Wali, ‘The Tantura Massacre, 22–23 May 1948’, Journal of Palestine Studies 30.3 (2001), p. 9 (Arabic original of 2000 not seen).", "also": [{"quote": "The dignitaries of Furaydis joined in the request, claiming that their village could not support the guests at its own expense. On 18 June, representatives of the Red Cross arrived in Furaydis accompanied by Jewish liaison officers, and transferred the village's 1,086 former residents out of Jewish-held territory, handing the convoy over to the Iraqi army in Wadi Ara.", "where": "Yoav Gelber, Palestine 1948 (2006), Appendix III, p. 322, citing Epstein's report of 21 June 1948 (Zikhron Yaʿakov archives) and ICRC, The International Red Cross in Palestine (July 1948), p. 12."}, {"quote": "המשא ומתן נכשל בגלל התנגדות צעירי הכפר והזרים שהיו בו, שלא כפי שקרה בפוריידיס וג'יסר–א-זרקא, שבהם הסכימו התושבים להיכנע.", "rtl": true, "trans": "The negotiations [at Tantura] failed because of the opposition of the village youths and the foreigners who were in it, unlike what happened in Fureidis and Jisr az-Zarqa, where the residents agreed to surrender.", "transNote": "AI translation (Grok)", "where": "Alexandroni Brigade Association, ‘Operation Namal’, alexandroni.co.il/he/147/ (undated, after 2000)."}], "more": ["Date: 18 June in Gelber; 13 June in the caption of a Beno Rothenberg photograph in the Israel State Archives (as printed by The Times of Israel, 2022).", "Musa ʿAbd al-Fattah al-Khatib, a Tantura fighter who escaped, stayed in Furaydis 'three days' before leaving for ʿAyn Ghazal (al-Wali, pp. 11–12). Muhammad Kamil al-Dassuki: 'The people of Furaydis welcomed us as best they could' (p. 16).", "Why Fureidis was spared: Benny Morris, 1948 and After (1994), pp. 257–284, discusses why four villages remained (not seen here). An IDF Intelligence report of 30 June 1948 lists Fureidis at 870 people and records on 24 April an Arab Army order to evacuate women and children from 'Reidis', perhaps Fureidis."]};

const SITES = [
  {id:"village", at:[34.95483, 32.59722], side:"left", phases:[
    ...perPeriod(1850, 1949, {name:"al-Furaydīs", state:"active", blurb:"The village on the Carmel slope. Position: OpenStreetMap.", known:"consensus", basis:"19th-century travellers and Mandate statistics (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Fureidis", state:"active", blurb:"Arab local council in Israel. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1600, to:2027, name:"al-Fureidis"}
];

const EXTENTS = [];

const NAMES = [
  {form:"الفريديس al-Furaydīs", lang:"Arabic", when:"Ottoman to today", anchor:"‘The little paradise’ (to cite)."},
  {form:"פוריידיס Fureidis", lang:"Hebrew", when:"Today", anchor:"General knowledge."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "fureidis", name: "Fureidis", title: "al-Fureidis through time",
  tri: [{t:"פוריידיס", lang:"he"}, {t:"الفريديس", lang:"ar"}, {t:"Fureidis"}],
  center: [34.9548, 32.5972], zoom: 14.2, start: 0.1,
  labelAt: [34.9500, 32.6010], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "al-Furaydīs · Fureidis"
});
})();
