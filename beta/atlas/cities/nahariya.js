// Nahariya, on the coast north of Acre: a Jewish town founded in 1934 by immigrants from Germany on land bought near
// the spring of al-Ghabisiyya. Beside it, the Arab villages of al-Sumayriyya and al-Ghabisiyya, both emptied in 1948 (own
// exact stops, bare frames until every side is anchored). The Yechiam convoy of 27 March 1948 (own event stop, bare
// frame). Rockets from Lebanon (to anchor). Started 30 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null.
// No quotes from memory.
(function(){

const STOPS = [
  {name:"Villages", from:1500, to:1934, ruler:"The Mamluks, then the Ottoman Empire, then the British", tint:"#cdb8a2", note:"Before Nahariya, the coast north of Acre has Arab villages, among them al-Sumayriyya by the sea and al-Ghabisiyya inland (Ottoman records and travellers, to anchor)."},
  {name:"Founding", from:1934, to:1948, exactFrom:true, ruler:"The British Mandate (Acre district)", tint:"#d8b4b4", note:"In 1934 Jewish immigrants from Germany found Nahariya on land bought on the coast, at first as a farming village; it soon takes in summer visitors (to anchor). The 1945 village list counts 1,440 Jews in Nahariya and 760 Arabs in al-Sumayriyya (Village Statistics, to anchor)."},
  {name:"Yechiam convoy", from:1948, to:1949, exact:true, event:true, ruler:"War, at the end of the British Mandate", tint:"#d8a898", note:"On 27 March 1948 a Haganah convoy from Nahariya to the besieged kibbutz of Yechiam is ambushed near al-Kabri; the British government reports 42 Jews killed (JTA, 29 March 1948). The attackers' side is still to be heard in its own words."},
  {name:"al-Sumayriyya, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In May 1948 Israeli forces take al-Sumayriyya, south of Nahariya, and its people leave or are driven out (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"al-Ghabisiyya, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In May 1948 Israeli forces take al-Ghabisiyya, east of Nahariya; what happened to its people then is told differently (to anchor). Each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"al-Ghabisiyya, 1950", from:1950, to:1951, exact:true, event:true, ruler:"Israel", tint:"#d6c2a0", note:"In 1950 the people who had come back to al-Ghabisiyya are removed from it again, by the account of the historian Adel Manna (Nakba and Survival, 2022, pp. 177–178), and a court case follows. Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Town", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Nahariya grows into a coastal town and resort; immigrants settle in it (to anchor). From the 1970s rockets and raids from Lebanon reach it at times, among them in 2006 and from 2023 (to anchor). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[1] = {"site": "sumayriyya", "status": "draft", "claim": "In 1945 the Mandate government counts 760 people at al-Sumayriyya and 1,240 at al-Ghabisiyya with its neighbours, all Arabs.", "shows": "The government's own village list of 1945: one line of its population and land table for the Acre sub-district.", "quote": "Sumeiriya, Es   760   760   7,935   607   8,542", "trans": "al-Sumayriyya: population, Arabs 760, total 760; land in dunams, Arab-owned 7,935, public (in Hadawi's grouping) 607, total 8,542.", "where": "Government of Palestine, Village Statistics, 1945, as reprinted by Sami Hadawi (PLO Research Center, Beirut, 1970), Acre Sub-District, Table I, p. 41 (scan read as machine text; the original edition's page not checked here).", "also": [{"claim": "THE SAME TABLE, AL-GHABISIYYA.", "shows": "The same list's line for al-Ghabisiyya, counted together with Sheikh Dawud and Sheikh Danun.", "quote": "Ghabisiya, El and Sheikh Dawid (includes Sheikh Dannun)   1,240   1,240   11,771   15   11,786", "where": "Hadawi's reprint, Acre Sub-District, Table I, p. 40 (machine text of the scan; the spelling of the two sheikhs' names is as the machine read it, to check)."}]};
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "On 27 March 1948 a Jewish supply convoy from Nahariya is destroyed in an ambush; the British government's communiqué reports 42 Jews killed.", "shows": "A Jewish news agency's report of the British government's communiqué, two days after the ambush.", "quote": "Forty-two Jews died in an Arab ambush of a convoy near Naharia, a short distance north of Acre, it was officially reported today in government communique", "where": "JTA, ‘Jews Die in Arab Trap in North Palestine; Truce Arragned in Battle Near Jerusalem’ (title as printed), 29 March 1948. The same report gives the attackers as ‘estimated to number about 250 men’ and five of their dead found. The communiqué's own text: wording not seen. The attackers' side (the fighters of al-Kabri and the region, the Arab press) is still to be found in its own words."};

const SITES = [
  {id:"town", at:[35.0946, 33.0063], side:"left", phases:[
    ...perPeriod(1934, 2027, {name:"Nahariya", state:"active", blurb:"The town. Position: OpenStreetMap node 140377675.", known:"general", basis:"General knowledge."})
  ]},
  {id:"sumayriyya", at:[35.095, 32.981], side:"left", phases:[
    ...perPeriod(1500, 1948, {name:"al-Sumayriyya", state:"active", blurb:"Arab village by the sea, south of Nahariya. Position approximate (to check).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of al-Sumayriyya", state:"ruin", blurb:"See the 1948 stop. Position approximate (to check).", known:"general", basis:"To anchor."})
  ]},
  {id:"ghabisiyya", at:[35.145, 33.024], side:"right", phases:[
    ...perPeriod(1500, 1948, {name:"al-Ghabisiyya", state:"active", blurb:"Arab village inland, east of Nahariya. Position approximate (to check).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of al-Ghabisiyya", state:"ruin", blurb:"See the 1948 stop; its mosque still stands (to anchor). Position approximate (to check).", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:1934, name:"al-Sumayriyya and al-Ghabisiyya"},
  {from:1934, to:2027, name:"Nahariya"}
];

const EXTENTS = [];

const NAMES = [
  {form:"נהריה Nahariya", lang:"Hebrew", when:"1934 to today", anchor:"To cite."},
  {form:"نهاريا Nahāriyyā", lang:"Arabic", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "nahariya", name: "Nahariya", title: "Nahariya through time",
  tri: [{t:"נהריה", lang:"he"}, {t:"نهاريا", lang:"ar"}, {t:"Nahariya"}],
  center: [35.11, 33.0], zoom: 12.6, start: 0.5,
  labelAt: [35.0946, 33.009], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Nahariya · נהריה · نهاريا"
});
})();
