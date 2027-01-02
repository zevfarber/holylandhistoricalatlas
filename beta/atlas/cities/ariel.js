// Ariel, in the hills of Samaria between Nablus and the coast: an Israeli settlement founded in 1978, declared a city
// in 1998, with a university; built on hill land claimed by the nearby Palestinian villages (Salfit, Iskaka, Marda, Kifl Haris).
// The land dispute is given in each side's own words once anchored. No removal of a population found so far (brief asks).
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village lands", from:1517, to:1967, ruler:"The Ottoman Empire, the British Mandate, then Jordan (from 1948)", tint:"#cdb8a2", note:"Hill land of olive groves and grazing between the villages of Salfit, Iskaka, Marda and Kifl Haris (which village's land lies where, to anchor)."},
  {name:"Israeli military rule", from:1967, to:1978, exactFrom:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"In June 1967 Israel takes the West Bank; the hills come under Israeli military rule (to anchor)."},
  {name:"Settlement", from:1978, to:1998, exactFrom:true, exactTo:true, ruler:"Israel (military government, then Civil Administration); Area C from 1995", tint:"#c9c0d8", note:"In August 1978 the first families, with the government's approval, settle on the ridge (the town's own history). A Palestinian institute counts 300 hectares of Salfit's land taken for it; in 1981 more land around Salfit is declared state land for its growth, which the villagers contest (JTA, 1981). The orders themselves and the village councils' own words are still to be found. Under the Oslo accords the town lies in Area C (to anchor)."},
  {name:"City", from:1998, to:2026, exactFrom:true, ruler:"Israel (Civil Administration; Area C)", tint:"#c9c0d8", note:"Ariel is declared a city in 1998 (to anchor); its college becomes Ariel University (to anchor). The separation barrier is planned to loop around it (to anchor). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "In August 1978 the first families settle on the ridge that becomes Ariel; the town calls the hill barren state land, while a Palestinian institute counts it as land of Salfit.", "shows": "The town of Ariel's own history page, as the settlement tells its founding.", "quote": "In 1978, with the approval and support of the Israeli government, 40 families, led by Ron Nachman, took up residence", "where": "City of Ariel, ‘History’ (en.ariel.muni.il/10/), undated web page (excerpt; the sentence continues). The same page dates the arrival of the first 40 families to 17 August 1978.", "also": [{"claim": "THE TOWN OF ARIEL ON ITS LAND.", "shows": "How the town's own history page describes the land it was built on.", "quote": "This public land, state property and what was previously considered a barren mountain incapable of growth and development, would serve as the home of a thriving Jewish city.", "where": "City of Ariel, ‘History’ (en.ariel.muni.il/10/), undated. The page also says that in early 1977 a government settlement committee decided ‘to purchase the first 1,000 Square kilometers from the village of Haris’ (unit as printed; no purchase document found)."}, {"claim": "A PALESTINIAN RESEARCH INSTITUTE, 1998.", "shows": "The Applied Research Institute–Jerusalem's account of Salfit's land, in English.", "quote": "The first reported case of Israeli colonizing efforts in the province occured in 1978 when the Israeli colony of Ariel was built on 300 hectares of land in northern Salfit.", "where": "Applied Research Institute–Jerusalem, ‘The Fragmentation of Salfit’, POICA, 19 May 1998 (‘occured’ as printed). ARIJ's village profiles of 2013 give instead 5,184 dunams of the lands of Iskaka, Salfit, Kifl Haris and Marda."}, {"claim": "JEWISH TELEGRAPHIC AGENCY, 11 FEBRUARY 1981.", "shows": "A Jewish news agency's report of a state-land declaration around Salfit for Ariel's growth, with both the government's and the villagers' positions as the agency put them.", "quote": "Legal notice of the changed status of the land was sent to the local leaders of Salfit village near Nablus. They were instructed to inform the villagers of the government’s intention so that they could file appeals.", "where": "JTA Daily News Bulletin, 11 February 1981, p. 2, Gil Sedan, ‘Controversy Sparked by Move to Seize Land in the Nablus Area’ (the villagers had ‘only 21 days’ to appeal). The report: ‘The land around Salfit is intended for the expansion of the settlement of Ariel’; government policy ‘is to avoid seizing Arab-owned land for settlement purposes’; ‘West Bank Arabs contend that even unregistered land is by long established custom recognized as pasturage for the nearby villages’."}], "more": ["Still to be found in their own words: the military orders and state-land declarations of 1978–81 (B'Tselem and Kerem Navot, This Is Ours – And This, Too, 2021, p. 54, n. 162, cite Seizure Order 22/79 of 11 July 1979, 4,279 dunams, later declared state land), and the village councils of Salfit, Iskaka, Marda and Kifl Haris at the time. Later disputes, over the barrier around Ariel (Israel's High Court, HCJ 1348/05 and 3290/05, 2006) and the university, belong to the city's later years."]};

const SITES = [
  {id:"town", at:[35.1851, 32.1061], side:"right", phases:[
    ...perPeriod(1978, 2027, {name:"Ariel", state:"active", blurb:"The settlement, a city from 1998. Position: OpenStreetMap relation 10011903.", known:"general", basis:"General knowledge."})
  ]},
  {id:"hills", at:[35.1851, 32.1061], side:"left", phases:[
    ...perPeriod(1517, 1978, {name:"(no town yet)", state:"active", blurb:"Hill land of the nearby villages. Position: OpenStreetMap relation 10011903.", known:"consensus", basis:"Ottoman, Mandate and Jordanian records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1978, to:2027, name:"Ariel"}
];

const EXTENTS = [];

const NAMES = [
  {form:"אריאל Ariel", lang:"Hebrew", when:"1978 to today", anchor:"To cite."},
  {form:"أريئيل Ariel", lang:"Arabic", when:"1978 to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "ariel", name: "Ariel", title: "Ariel through time",
  tri: [{t:"אריאל", lang:"he"}, {t:"أريئيل", lang:"ar"}, {t:"Ariel"}],
  center: [35.1851, 32.1061], zoom: 14, start: 0.5,
  labelAt: [35.1851, 32.1085], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ariel · אריאל · أريئيل"
});
})();
