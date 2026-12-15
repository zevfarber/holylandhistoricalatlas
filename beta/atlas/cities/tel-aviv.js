// Tel Aviv: the first Hebrew city, founded 1909 on the dunes north of Jaffa. Started 12 Dec 2026 (first lean pass, automatic pipeline).
// Jaffa has its own entry; this one covers the new city and the villages on whose land it grew.
// First pass: periods and spots from general knowledge (Zev, 9 Dec: modern facts are "General knowledge", a photo is the eventual anchor),
// no anchors yet. Anchors come from Grok's report (brief: holylandatlas-research/briefs/tel-aviv.md). Never fill quotes in from memory.
// Tel Qasile (Philistine town on the Yarkon, inside today's city) added 12 Dec at Zev's request: the three earliest stops.
// Removals, each its own stop (Zev, 10 Dec): the Ottoman expulsion of Jaffa and Tel Aviv's Jews in 1917; the emptying in 1948 of the
// Arab villages now inside the city (al-Shaykh Muwannis, Summayl, Salama, al-Jammasin). The 1948 stop shows only a bare frame until each
// side's account is anchored; no unanchored or one-sided claim (Zev, 11 Dec).
(function(){

const STOPS = [
  {name:"Philistine town", from:-1150, to:-980, ruler:"The Philistines", tint:"#d9c9a8", note:"On a low hill on the north bank of the Yarkon, near its mouth, the Philistines found a port town, Tell Qasile, with a temple rebuilt three times. In the early 10th century BCE the town is destroyed in a fire; who destroyed it is debated."},
  {name:"Later settlements", from:-980, to:1400, ruler:"Israel, Assyria, Persia, the Hellenistic kingdoms, Rome, Byzantium, the caliphates, Crusaders and Mamluks", tint:"#cdb8a2", note:"The hill is used again and again, with gaps: an Iron Age town, Persian buildings, a Byzantine bathhouse, an early Islamic courtyard building (perhaps a caravanserai), and medieval sugar works. No settlement is known after them."},
  {name:"Dunes and fields", from:1400, to:1909, ruler:"The Mamluks, then the Ottoman Empire (from 1516)", tint:"#cdb8a2", note:"North of Jaffa lie sand dunes, orchards and the fields of Arab villages along the Yarkon."},
  {name:"Founding", from:1909, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"In 1909 a group of Jewish families from Jaffa draw lots for plots on the sand dunes to its north and build a garden suburb, Ahuzat Bayit, soon named Tel Aviv. Older Jewish quarters such as Neve Tzedek (1887) stand between it and Jaffa."},
  {name:"1917", from:1917, to:1918, exact:true, ruler:"The Ottoman Empire, then British military rule (from November 1917)", tint:"#d6c2a0", note:"In the spring of 1917, as the British front nears, the Ottoman authorities order the Jews of Jaffa and Tel Aviv to leave. Most go north to Galilee and Samaria; many return after the British take Jaffa in November 1917."},
  {name:"British", from:1918, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Tel Aviv becomes a separate town (1921) and a municipality (1934), and grows into the largest Jewish city in the land, with the 'White City' of the 1930s and its own port (1936). Arab villages stand on its northern and eastern edges."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"On 14 May 1948 the State of Israel is declared in Tel Aviv. In the same months the Arab villages on its edges are emptied of their people. How and why this happened is told differently. The accounts are being gathered; each side's account will be shown here, in its own words, once it is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Tel Aviv and Jaffa are joined as one city in 1950. Tel Aviv University is built on the land of al-Shaykh Muwannis. The White City is a UNESCO World Heritage Site since 2003."}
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

const FP = "https://commons.wikimedia.org/wiki/Special:FilePath/", C = "https://commons.wikimedia.org/wiki/File:";
const PERIOD_ANCHORS = [
  {site:"qasile", status:"draft",
   photo:{src:FP+"Tel_Qasile_temples_complex%2C_Eretz_Israel_Museum_in_Tel_Aviv.jpg?width=960", caption:"The Philistine temple complex at Tell Qasile, in the grounds of the Eretz Israel Museum: three temples built one above another (strata XII–X).", credit:"Talmoryair (2006), public domain, via Wikimedia Commons (licence as reported; to check)", link:C+"Tel_Qasile_temples_complex%2C_Eretz_Israel_Museum_in_Tel_Aviv.jpg"},
   claim:"A Philistine town stood on Tell Qasile from the 12th century BCE. Its temple was rebuilt three times on the same spot (Buildings 319, 200 and 131). In the early 10th century BCE the town was destroyed in a fierce fire.",
   where:"The excavated temples, Area C. Plan: A. Mazar, ‘Qasile, Tell’, NEAEHL 4 (1993), p. 1208 (‘Area C: plan of the temples in strata XII-X’); A. Mazar, Excavations at Tell Qasile I (Qedem 12, 1980), pp. 33–47.",
   more:["Date of the fire: Mazar and Bronk Ramsey, Radiocarbon 50 (2008), p. 167 (‘The severe destruction layer at Tell Qasile Stratum X yielded several concentrations of seeds found in bins’); the radiocarbon range is about 1000–920 BCE (C. Fiaccavento 2014, pp. 238–239). The map's 980 BCE is a rounded marker, not a known date.", "Source: ChatGPT research report, 15 Dec 2026 (reports/tel-aviv-2); several quotes were read in reproductions, not the original volumes."],
   alt:"Who destroyed the town. B. Mazar (1951; 1964) linked it to David. A. Mazar (1980, pp. 46–47): ‘A violent conquest of this site at such a time may be attributed to King David’, while weighing an earthquake. A. Kempinski (1989, pp. 89–90) and C. Fiaccavento (2014) argue for an earthquake. A. Mazar, Qedem 66 (2026), pp. 594–595, rejects the earthquake (plundered, deliberately broken cult objects), thinks an attack from the highlands plausible, and ends: ‘However, this cannot be determined with any certainty.’ He cites, among others, A. Faust and Z. I. Farber, The Bible's First Kings (2025)."},
  {site:"qasile", status:"draft",
   claim:"The hill was used again after the fire, with gaps. A Hebrew ostracon of the 8th or early 7th century BCE, found on the surface, records gold of Ophir. Later finds include Persian buildings, a Byzantine bathhouse, an early Islamic courtyard building (perhaps a caravanserai) and Crusader or early Mamluk sugar works.",
   quote:"[ז]הב אפר לבית חרן ש 30", rtl:"he",
   trans:"Gold of Ophir for (or: to) Beth-Horon: 30 shekels", transNote:"Square script from the published transliteration ‘[z]hb ʾpr lbyt ḥrn š 30’ (Andrews University Seminary Studies 17, 1979, p. 61); first letter restored. The Posen Library translates ‘to/of Beth Horon’.",
   where:"Ostracon from the surface of Tell Qasile, published by B. Maisler (Mazar), ‘Two Hebrew Ostraca from Tell Qasîle’, Journal of Near Eastern Studies 10/4 (1951), pp. 265–267. Museum number not found.",
   more:["Later periods: A. Mazar, NEAEHL 4 (1993), p. 1207 (‘A small quantity of Attic pottery from the fifth and fourth centuries BCE was found’; Hellenistic remains ‘do not form an identifiable pattern’) and p. 1212 (Herodian pit, Late Roman finds near the mound, Byzantine bathhouse with a coin of Khosrow II, early Islamic courtyard building, sugar installations).", "Beth-Horon may be the town or a temple of the god Horon (A. Mazar, NEAEHL 4, p. 1212).", "Source: ChatGPT research report, 15 Dec 2026 (reports/tel-aviv-2)."]},
  null, null, null, null, null, null
];

const SITES = [
  {id:"qasile", at:[34.7975, 32.1015], side:"right", phases:[
    ...perPeriod(-1150, -980, {name:"Tell Qasile (Philistine town)", state:"active", blurb:"Port town with a Philistine temple, on the Yarkon. Position approximate.", known:"consensus", basis:"Excavations of Benjamin Mazar (1948–50; the first excavation licence issued by the State of Israel) and Amihai Mazar (1971–74, 1982–92); A. Mazar, NEAEHL 4 (1993), pp. 1204–1212."}),
    ...perPeriod(-980, 1400, {name:"Tell Qasile (later settlements)", state:"active", blurb:"Settlements and works on the hill in many periods, with gaps.", known:"consensus", basis:"A. Mazar, NEAEHL 4 (1993), pp. 1206–1207, 1212."}),
    ...perPeriod(1400, 1949, {name:"Tell Qasile (mound)", state:"ruin", blurb:"A low mound on the north bank of the Yarkon.", known:"consensus", basis:"On the land of al-Shaykh Muwannis on 19th-century maps (Survey of Western Palestine, Sheet XIII, 1880; to check the label)."}),
    ...perPeriod(1949, 2027, {name:"Tel Qasile (Eretz Israel Museum)", state:"ruin", blurb:"Excavated from 1948; now inside the grounds of the Eretz Israel Museum.", known:"general", basis:"The site itself."})
  ]},
  {id:"ahuzat", at:[34.7720, 32.0636], side:"left", phases:[
    ...perPeriod(1909, 1917, {name:"Ahuzat Bayit", state:"active", blurb:"The first houses, around today's Rothschild Boulevard and Herzl Street.", known:"general", basis:"General knowledge; to anchor (the 1909 lottery photo)."}),
    ...perPeriod(1917, 1918, {name:"Tel Aviv (1917)", state:"ruin", blurb:"Emptied of most of its people by the Ottoman order; see the 1917 stop.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1918, 2027, {name:"Rothschild Boulevard", state:"active", blurb:"The founding quarter, and Dizengoff's house, where Israel was declared in 1948.", known:"general", basis:"General knowledge."})
  ]},
  {id:"nevetzedek", at:[34.7660, 32.0610], side:"right", phases:[
    ...perPeriod(1909, 2027, {name:"Neve Tzedek", state:"active", blurb:"Jewish quarter of 1887, outside Jaffa, older than Tel Aviv.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"port", at:[34.7730, 32.0970], side:"right", phases:[
    ...perPeriod(1936, 2027, {name:"Tel Aviv port", state:"active", blurb:"Opened in 1936 when Jaffa's port was shut by the Arab strike.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"muwannis", at:[34.8040, 32.1145], side:"left", phases:[
    ...perPeriod(1909, 1948, {name:"al-Shaykh Muwannis (village)", state:"active", blurb:"Arab village north of the Yarkon. Position approximate.", known:"consensus", basis:"Village Statistics 1945; Survey of Palestine map (to cite)."}),
    ...perPeriod(1948, 1949, {name:"al-Shaykh Muwannis (1948)", state:"ruin", blurb:"See the 1948 stop: shown only as anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1949, 2027, {name:"Tel Aviv University / Ramat Aviv", state:"active", blurb:"Built on the village's land; the 'Green House' of the village still stands.", known:"general", basis:"General knowledge; to anchor."})
  ]},
  {id:"summayl", at:[34.7850, 32.0830], side:"right", phases:[
    ...perPeriod(1909, 1948, {name:"Summayl (village)", state:"active", blurb:"Arab village east of the growing city. Position approximate.", known:"consensus", basis:"Village Statistics 1945 (to cite)."}),
    ...perPeriod(1948, 1949, {name:"Summayl (1948)", state:"ruin", blurb:"See the 1948 stop: shown only as anchored.", known:"general", basis:"General knowledge; to anchor."}),
    ...perPeriod(1949, 2027, {name:"Summayl (city quarter)", state:"active", blurb:"Some village houses still stand among the city's streets.", known:"general", basis:"General knowledge; to anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-1150, to:1909, name:"(Tell Qasile)"},
  {from:1909, to:1910, name:"Ahuzat Bayit"},
  {from:1910, to:1950, name:"Tel Aviv"},
  {from:1950, to:2027, name:"Tel Aviv–Yafo"}
];

const EXTENTS = [
  {cls:"town",   from:1909, to:1921, ring:oval(34.7720, 32.0640, 0.0040, 0.0035)},
  {cls:"sprawl", from:1921, to:1948, ring:oval(34.7760, 32.0760, 0.0110, 0.0170)},
  {cls:"sprawl", from:1948, to:2027, ring:oval(34.7900, 32.0850, 0.0250, 0.0350)}
];

const NAMES = [
  {form:"אחוזת בית Ahuzat Bayit", lang:"Hebrew", when:"1909–1910", anchor:"The society's minutes (to quote)."},
  {form:"תל אביב Tel Aviv", lang:"Hebrew", when:"From 1910", anchor:"The naming vote of May 1910 (to quote); the name from Sokolow's translation of Herzl's Altneuland and Ezekiel 3:15."},
  {form:"تل أبيب Tall Abīb", lang:"Arabic", when:"From the Mandate", anchor:"General knowledge."}
];
const NAME_MORE = ["Tel Aviv–Yafo: the joint name since 1950 (to cite the decision)."];
const NAME_ALT = "Tel Aviv, 'hill of spring', is Nahum Sokolow's Hebrew title for Herzl's novel Altneuland (1902), taken from Ezekiel 3:15 (to quote).";

ATLAS.addCity({
  id: "tel-aviv", name: "Tel Aviv", title: "Tel Aviv through time",
  tri: [{t:"תל אביב", lang:"he"}, {t:"تل أبيب", lang:"ar"}, {t:"Tel Aviv"}],
  center: [34.7850, 32.0800], zoom: 12.6, start: 0.7,
  labelAt: [34.7760, 32.0760], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Ahuzat Bayit · Tel Aviv · Tel Aviv–Yafo"
});
})();
