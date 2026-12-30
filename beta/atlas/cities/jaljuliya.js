// Jaljuliya: Arab town on the Sharon plain east of Kfar Saba, on the old coastal road (Via Maris / the Mamluk post road).
// A Mamluk khan and a mosque stand in ruins in the old core. Front line in 1948; passed to Israel with the 'Triangle'
// under the armistice with Jordan (1949); military rule to 1966. Removals around the 1949 handover are asked in the brief.
// Started 26 Dec 2026 (first lean pass, city pipeline; Zev asked for more central Arab towns, 25 Dec). PERIOD_ANCHORS all null.
// No quotes from memory.
(function(){

const STOPS = [
  {name:"Mamluk khan", from:1260, to:1517, ruler:"The Mamluk sultanate", tint:"#cdb8a2", note:"A village on the post road between Cairo and Damascus (to anchor), where it crosses the Sharon plain. A khan (roadside inn) stands here; Andrew Petersen, citing al-Maqrīzī, credits it to Tankiz, governor of Damascus 1312–1340."},
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the plain by the old road. Ottoman registers and 19th-century travellers record it (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"A farming village of the Tulkarm district, near the Jewish towns of Kfar Saba and Petah Tikva (figures to anchor)."},
  {name:"War", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces (to anchor)", tint:"#d6c2a0", note:"In 1948 the village lies near the front line (to anchor). What happened to its people and to refugees who came here is still being researched."},
  {name:"Handed to Israel", from:1949, to:1950, exact:true, ruler:"Israel (under the armistice with Jordan)", tint:"#d6c2a0", note:"Under the armistice agreement of April 1949 between Israel and Jordan, the village passes to Israel with the other villages of the ‘Triangle’. The historian Adel Manna writes that most original inhabitants of the Triangle stayed, while thousands of refugees there were expelled; for Jaljuliya itself, what happened to villagers and refugees is still being researched."},
  {name:"Military rule", from:1950, to:1966, exactTo:true, ruler:"Israel (military government)", tint:"#b4c6e0", note:"The village lives under military government, with permits for travel and work, as do the other Arab towns of Israel, until 1966 (to anchor)."},
  {name:"Israel", from:1966, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"An Arab local council in central Israel, between Kfar Saba and Rosh HaAyin, beside Highway 6 (to anchor)."}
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

PERIOD_ANCHORS[0] = {"site": "khan", "status": "draft", shows:"Victor Guérin describes the khan's plan in 1870: a rectangle around a courtyard, with vaulted galleries.", "claim": "In 1870 Victor Guérin saw the ruins of a fine khan below the village: a rectangle round a courtyard, with vaulted galleries.", "quote": "Au bas du monticule, dans la plaine, on voit les restes d'un beau khan, formant un rectangle, avec une cour au centre et des galeries voûtées alentour.", "trans": "At the foot of the mound, in the plain, one sees the remains of a fine khan, forming a rectangle, with a courtyard in the centre and vaulted galleries round it.", "transNote": "AI translation (Claude)", "where": "Victor Guérin, Description géographique, historique et archéologique de la Palestine: Samarie, vol. II (Paris, 1875), p. 368 (archive.org, descriptiongogr04gugoog), on his visit of 1870.", "more": ["Andrew Petersen gives the builder as Sayf al-Dīn Tankiz, governor of Damascus 1312–1340, citing al-Maqrīzī (Gazetteer of Buildings in Muslim Palestine, part 1, 2001, p. 178; al-Maqrīzī's wording not seen), and a 16th-century Ottoman order that still mentions the khan (Heyd 1969, p. 110, cited by Petersen). See also Petersen, ‘Jaljuliya: a village on the Cairo–Damascus road’, Levant 29 (1997), pp. 95–114."]};
PERIOD_ANCHORS[1] = {"site": "town", "status": "draft", shows:"The British surveyors saw a large mud village with a ruined mosque and khan. Guérin gives six hundred inhabitants.", "claim": "The Survey of Western Palestine finds a large mud village, with a ruined mosque and khan.", "quote": "A large mud village in the plain, with a fine ruined mosque, and a ruined Khân. It is supplied by a well on the west.", "where": "C. R. Conder and H. H. Kitchener, The Survey of Western Palestine, Memoirs, vol. II (London, 1882), p. 288 (archive.org, surveyofwesternp02conduoft).", "also": [{"claim": "Twelve years earlier, Guérin gives six hundred inhabitants.", "quote": "village de six cents habitants, situé dans la plaine, sur un faible monticule", "trans": "a village of six hundred inhabitants, set in the plain on a low mound", "transNote": "AI translation (Claude)", "where": "Victor Guérin, Description géographique, historique et archéologique de la Palestine: Samarie, vol. II (Paris, 1875), p. 368 (archive.org, descriptiongogr04gugoog), on his visit of 1870."}], "more": ["The Survey adds that the place is ‘perhaps “Gilgal of Nations” (Joshua xii. 23)’ (p. 289); Guérin discusses the link with Galgoulis of Eusebius and Jerome, which he says ‘quelques critiques’ (some critics) held, if Antipatris is at Majdal Yaba (pp. 368–369)."]};
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", shows:"The figures of 1945 give Jaljuliya 740 people, all Arabs.", "claim": "In 1945 the village has 740 people, all Arabs, and 12,685 dunams of land, of which 365 are Jewish-owned.", "quote": "Jaljūliya  740  740  11,873  365  447  12,685", "where": "Government of Palestine, Village Statistics 1945, Tulkarm Sub-District, Table I, p. 75 of the facsimile edited by Sami Hadawi (1970) (columns as printed: population Arabs, total; land in dunams Arabs, Jews, public, total)."};
PERIOD_ANCHORS[4] = {"site": "town", "status": "draft", shows:"The joint armistice agreement's undertaking to the inhabitants of villages affected by the new line: to keep their homes, property and freedom. Jaljuliya is named in Article VI.3(a), on the area west of the road from Baqa to Jaljulia.", "claim": "The armistice of 3 April 1949 moves the line so that the villages of the ‘Triangle’ pass to Israel's side, and promises their people that they may stay.", "quote": "shall be entitled to maintain, and shall be protected in, their full rights of residence, property and freedom", "where": "Israel–Hashemite Jordan General Armistice Agreement, 3 April 1949, Article VI, paragraph 6 (UN doc. S/1302/Rev.1; text at the Avalon Project, Yale Law School). The same paragraph lets those who leave take their movable property and receive ‘full compensation for the land which they have left’.", "more": ["Adel Manna writes that the handover of the southern Triangle villages began in early May 1949 (Kafr Qasim first, on 6 May, by the newspaper al-Yawm); that most of the original inhabitants stayed; and that estimates of the refugees expelled or made to leave the Triangle in the first months of Israeli military rule range from 4,000 to 8,500 (Nakba and Survival, University of California Press, 2022, pp. 165–166). The date Israeli forces entered Jaljuliya, and its people's own words, are still being researched.", "According to Manna (p. 210), when Subhi al-Ayyubi left his plantation in Habla near Jaljuliya for Jaffa after an attack near the end of August 1949, the area where he lived had been declared ‘a closed military area’; a military governor of the Jaljuliya region ordered him back; his case went to the Supreme Court in 1950 (p. 211)."]};
const SITES = [
  {id:"khan", at:[34.9486, 32.1543], side:"left", phases:[
    ...perPeriod(1260, 1917, {name:"Khan Jaljuliya", state:"active", blurb:"The roadside inn on the old road. Position: OpenStreetMap node 8778895218.", known:"consensus", basis:"Surveys of the khan (to cite)."}),
    ...perPeriod(1917, 2027, {name:"Khan Jaljuliya (ruin)", state:"ruin", blurb:"Ruins of the khan in the old core. Position: OpenStreetMap node 8778895218.", known:"general", basis:"General knowledge."})
  ]},
  {id:"town", at:[34.9537, 32.1523], side:"right", phases:[
    ...perPeriod(1260, 1949, {name:"Jaljūliya", state:"active", blurb:"The village on the Sharon plain. Position: OpenStreetMap.", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Jaljuliya", state:"active", blurb:"Arab local council in Israel. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:1260, to:2027, name:"Jaljuliya"}
];

const EXTENTS = [];

const NAMES = [
  {form:"جلجولية Jaljūliya", lang:"Arabic", when:"Mamluk period to today", anchor:"To cite."},
  {form:"ג'לג'וליה Jaljulia", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = ["Some scholars link the name to a biblical Gilgal; this is still being researched."];
const NAME_ALT = "";

ATLAS.addCity({
  id: "jaljuliya", name: "Jaljuliya", title: "Jaljuliya through time",
  tri: [{t:"ג'לג'וליה", lang:"he"}, {t:"جلجولية", lang:"ar"}, {t:"Jaljuliya"}],
  center: [34.952, 32.153], zoom: 14, start: 0.75,
  labelAt: [34.9537, 32.1555], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Jaljuliya · جلجولية · ג'לג'וליה"
});
})();
