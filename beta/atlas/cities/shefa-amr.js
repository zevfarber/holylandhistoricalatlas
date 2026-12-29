// Shefa-ʿAmr / Shefar'am: Galilee town of Muslims, Christians and Druze. Shefarʿam of the rabbinic sources (seat of the
// Sanhedrin in tradition); Crusader Saphoram; the fort of Zahir al-ʿUmar's time; taken in July 1948 (own exact stop, bare
// frame: who left and how is contested); military rule to 1966; the bus shooting of August 2005 (card note).
// Started 28 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Shefarʿam", from:135, to:640, ruler:"Rome, then Byzantium", tint:"#c5b1d8", note:"A Jewish town of western Galilee. In rabbinic tradition the Sanhedrin sits here for a time after the Bar Kokhba revolt, between Usha and Beth Shearim (to anchor; a tradition written down later)."},
  {name:"Medieval village", from:640, to:1517, ruler:"The caliphates, the Crusaders (as Saphoram), Ayyubids and Mamluks", tint:"#c9d6a6", note:"A village on the hills above the plain of Acre. The Crusaders know it as Saphoram, with a small fort (to anchor)."},
  {name:"Ottoman town", from:1517, to:1917, ruler:"The Ottoman Empire; Zahir al-ʿUmar's realm in the 18th century", tint:"#cdb8a2", note:"In the 18th century the town is part of Zahir al-ʿUmar's realm in Galilee, and a fort is built on the hill in his time (builder and date to anchor). Muslims, Christians and Druze live here (to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate (Haifa district)", tint:"#d8b4b4", note:"A town of the Haifa district: about 3,640 people in the town in 1945, and about 3,560 more on its rural lands (Village Statistics)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, at the end of the British Mandate, then the State of Israel", tint:"#d6c2a0", note:"In July 1948 Israeli forces take Shefa-ʿAmr. Who left the town then, and how, is told differently; nothing more is shown until each side is anchored in its own words."},
  {name:"Military rule", from:1949, to:1966, exactTo:true, ruler:"Israel (military government over Arab areas)", tint:"#c9c0d8", note:"The town stays under military government until 1966 (to anchor); refugees from nearby villages live here (to anchor)."},
  {name:"City", from:1966, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"A city of Muslims, Christians and Druze. On 4 August 2005 an army deserter opposed to the Gaza pullout opens fire on a bus in the town, killing four Arab citizens; he is then killed by people at the scene. Prime Minister Sharon calls him a Jewish terrorist. Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[3] = {"site": "town", "status": "draft", "claim": "In 1945 the town of Shafa ʿAmr has about 3,640 people, and its rural lands about 3,560 more.", shows:"The Mandate government's own village survey of 1945, compiled by its Department of Statistics: rounded estimates of people and land, split between the town and its rural area.", "quote": "Shafa ‘Amr (Urban)  3,630  10  3,640 … Shafa ‘Amr (Rural)  3,560  3,560  58,428  7,621  31,219  97,268", "where": "Government of Palestine, Village Statistics 1945, Haifa Sub-District, Table I (population: Arabs, Jews, total; land in dunams: Arab, Jewish, public, total), as reprinted in S. Hadawi, Village Statistics 1945 (PLO Research Center, 1970), p. 49. Land figures for the urban part are left out here."};
PERIOD_ANCHORS[6] = {"site": "town", "status": "draft", "claim": "On 4 August 2005 an Israeli army deserter opposed to the Gaza pullout opens fire on a bus in Shefa-ʿAmr, killing four Arab citizens; he is then killed by people at the scene.", shows:"The Israeli prime minister's statement the same day, as reprinted by a pro-Israel news digest, and a resident's words a few days later, as reported by a Jewish news agency. Israel later designated the shooting a terror attack.", "quote": "This was a reprehensible act by a bloodthirsty Jewish terrorist who sought to attack innocent Israeli citizens. This terrorist event was a deliberate attempt to harm the fabric of relations among all Israeli citizens.", "where": "Prime Minister Ariel Sharon, statement of 4 August 2005 (Prime Minister's Office), as reprinted in Daily Alert, 5 August 2005; the original PMO page is not yet seen. JTA, 8 August 2005: Sharon asked the National Insurance Institute to designate the attack as terrorism.", "also": [{"claim": "A RESIDENT OF SHEFA-ʿAMR.", "shows": "Shamel Ibrahim, 38, a Druze resident, as quoted by the Jewish Telegraphic Agency (Gil Sedan) five days after the shooting.", "quote": "I cannot serve in the army wearing the uniform and carrying the same rifle used by the person who committed the massacre in my hometown", "where": "Gil Sedan, ‘Seeking quiet after Shfaram attack’, JTA, 9 August 2005. The killer was named as Eden Natan-Zada (Tzuberi), 19 (JTA, 5 August 2005)."}], "more": ["Residents were later tried over the gunman's death; the trial and its outcome are still to anchor."]};
const SITES = [
  {id:"town", at:[35.1724, 32.8046], side:"right", phases:[
    ...perPeriod(135, 2027, {name:"Shefa-ʿAmr", state:"active", blurb:"The town on the hill. Position: OpenStreetMap relation 1386845.", known:"consensus", basis:"Rabbinic sources, Ottoman and Mandate records (to cite)."})
  ]},
  {id:"fort", at:[35.1686, 32.8054], side:"left", phases:[
    ...perPeriod(1700, 2027, {name:"The fort (Qalʿat Ẓāhir al-ʿUmar)", state:"active", blurb:"The fort on the hill, 18th century. Position: OpenStreetMap way 560822455.", known:"consensus", basis:"Surveys (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:135, to:640, name:"Shefarʿam"},
  {from:640, to:2027, name:"Shefa-ʿAmr"}
];

const EXTENTS = [];

const NAMES = [
  {form:"שפרעם Shefarʿam", lang:"Hebrew", when:"Rabbinic sources; today", anchor:"To cite."},
  {form:"Saphoram", lang:"Latin", when:"Crusader period", anchor:"To cite."},
  {form:"شفا عمرو Shafā ʿAmr", lang:"Arabic", when:"Medieval to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "shefa-amr", name: "Shefa-ʿAmr", title: "Shefa-ʿAmr through time",
  tri: [{t:"שפרעם", lang:"he"}, {t:"شفا عمرو", lang:"ar"}, {t:"Shefa-ʿAmr"}],
  center: [35.171, 32.805], zoom: 14, start: 0.5,
  labelAt: [35.1724, 32.8080], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Shefa-ʿAmr · Shefarʿam · שפרעם · شفا عمرو"
});
})();
