// ʿAtlit: harbour cape south of Haifa; Castle Pilgrim of the Templars (1218–1291); an Arab village in the ruins; a Jewish
// moshava (1903); the British detention camp for Jewish immigrants (1939–48); an Israeli naval base in the castle.
// Started 23 Dec 2026 (first lean pass, city pipeline, round 1). Removal stops: exact "1291" (Templars leave) and exact
// "1948" (Arab village of ʿAtlit, bare frame). Brief atlit also asks whether the village was moved before 1948 (land sales).
// Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ancient harbour", from:-900, to:1218, ruler:"Phoenician cities, Persia, the Hellenistic kingdoms, Rome, Byzantium, then the caliphates and the Crusaders", tint:"#d2c4a8", note:"A harbour town on the cape, with Phoenician and Persian-period remains and a cemetery (excavations, to anchor). In later centuries little is known of it."},
  {name:"Castle Pilgrim", from:1218, to:1291, ruler:"The Crusader Kingdom of Jerusalem (Knights Templar)", tint:"#e5c686", note:"In 1218 the Templars and pilgrims build Château Pèlerin, ‘Castle Pilgrim’, on the cape, one of the strongest Crusader castles; it is never taken by storm (to anchor)."},
  {name:"1291", from:1291, to:1292, exact:true, ruler:"The Mamluks", tint:"#d8a898", note:"After Acre falls in 1291, the people of Castle Pilgrim see that they cannot hold it, abandon it and go to Cyprus; the Mamluks later pull it down, as a chronicler of the time tells. The exact date is still being researched."},
  {name:"Village in the ruins", from:1292, to:1903, ruler:"The Mamluks, then the Ottoman Empire", tint:"#c9d4b0", note:"An Arab village lives among the castle ruins; travellers describe it in the 18th and 19th centuries (to anchor)."},
  {name:"Moshava and camp", from:1903, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#d8b4b4", note:"In 1903 a Jewish moshava is founded by Baron de Rothschild's agency south of the cape (to anchor). From 1939 the British hold Jewish immigrants who came without permits in a detention camp here; in October 1945 the Palmach breaks in and frees the detainees (to anchor). Whether the Arab villagers were moved off the land sold to the colony is still being researched."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"British Mandate, then Israel", tint:"#d6c2a0", note:"The Arab village of ʿAtlit is emptied of its people in 1948 (to anchor). How and when is still being researched; nothing more is shown until each side's account is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The castle becomes a naval commando base, closed to visitors (to anchor). The detention camp is now a museum of the illegal immigration (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "castle", "status": "draft", shows:"A Crusader chronicler says that the people of the castle left for Cyprus once they saw that all was lost. Two Egyptian chroniclers list ʿAthlīth among the places given up without a fight.", "claim": "The chronicler known as the Templar of Tyre, who lived through the fall of Acre, says the people of Castle Pilgrim abandoned it for Cyprus when they saw all was lost, and that the Saracens later had it pulled down.", "quote": "Or sachés que siaus dou Chasteau Pelerin, quant il virent que tout fu perdu, si virent bien que il n'en aveent poier de défendre le chastiau; si l'abandonerent [& alerent] en l'ihle de Chipre, & Sarazins depuis le firent abatre tout à terre.", "trans": "Know that those of Castle Pilgrim, when they saw that all was lost, saw well that they had no power to defend the castle; so they abandoned it and went to the island of Cyprus, and the Saracens afterwards had it pulled down to the ground.", "transNote": "translation by Claude, not yet checked", "where": "Les Gestes des Chiprois (the Templar of Tyre), § 512, ed. G. Raynaud (Geneva 1887), p. 258 (archive.org lesgestesdeschip00raynuoft; long s normalised).", "also": [{"claim": "A Mamluk amir and historian of the time.", "quote": "وهي صور وصيدا وعثليث وبيروت وحيفا", "rtl": "ar", "trans": "…namely Tyre, Sidon, ʿAthlīth, Beirut and Haifa.", "transNote": "AI translation (Grok)", "where": "Baybars al-Manṣūrī (d. 1325), Zubdat al-fikra, ed. D. S. Richards (Beirut 1998), p. 282, under ‘the conquest of the fortresses’, Jumādā II 690 (June 1291). He writes that their people, in fear, agreed to hand them over and ‘departed from them unwillingly’, and that the sultan had them torn down."}, {"claim": "A later Egyptian historian.", "quote": "وفتحت صور وحيفا وعثليث وبعض صيدا بغير قتال ، [ و ] فرّ أهلها خوفا على أنفسهم", "rtl": "ar", "trans": "Tyre, Haifa, ʿAthlīth and part of Sidon were taken without fighting, and their people fled in fear for their lives.", "transNote": "AI translation (Grok)", "where": "al-Maqrīzī (d. 1442), al-Sulūk, vol. 1 part 3, ed. M. M. Ziyāda (Cairo 1939), p. 765, in the rest of Jumādā I 690 (late May 1291); a note in two manuscripts (p. 765 n. 3) puts the handover of ʿAthlīth on 1 Shaʿbān (30 July 1291)."}], "more": ["The month differs between the sources: late May, June or 30 July 1291; the Templar of Tyre gives none."]};
PERIOD_ANCHORS[4] = {"site": "castle", "status": "draft", shows:"The figures of 1945 give ʿAtlit 660 people, 510 Jews and 150 Arabs.", "claim": "The Mandate's Village Statistics of 1945 count 660 people at ʿAtlit: 150 Arabs and 510 Jews.", "where": "Village Statistics, April 1945, Haifa sub-district, as reprinted in S. Hadawi, Village Statistics 1945 (1970), p. 47."};

const SITES = [
  {id:"castle", at:[34.9345, 32.7070], side:"left", phases:[
    ...perPeriod(-900, 1218, {name:"ʿAtlit (harbour)", state:"active", blurb:"Harbour town on the cape. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1218, 1292, {name:"Castle Pilgrim", state:"active", blurb:"Templar castle on the cape. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1292, 1949, {name:"ʿAtlit (village in the castle)", state:"active", blurb:"Arab village among the ruins. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1949, 2027, {name:"Castle Pilgrim (naval base)", state:"ruin", blurb:"Closed military area. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"moshava", at:[34.9430, 32.6880], side:"right", phases:[
    ...perPeriod(1903, 2027, {name:"ʿAtlit (moshava)", state:"active", blurb:"Jewish village founded 1903. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"camp", at:[34.9470, 32.7000], side:"right", phases:[
    ...perPeriod(1939, 1949, {name:"ʿAtlit detention camp", state:"active", blurb:"British camp for Jewish immigrants. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"ʿAtlit camp (museum)", state:"active", blurb:"Museum of the illegal immigration. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-900, to:1218, name:"ʿAtlit"},
  {from:1218, to:1292, name:"Castle Pilgrim"},
  {from:1292, to:2027, name:"ʿAtlit"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Castrum Peregrinorum / Château Pèlerin", lang:"Latin / French", when:"1218–1291", anchor:"‘Castle of the Pilgrims’ (to cite)."},
  {form:"عتليت ʿAtlīt", lang:"Arabic", when:"Mamluk to today", anchor:"To cite."},
  {form:"עתלית Atlit", lang:"Hebrew", when:"From 1903", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "atlit", name: "ʿAtlit", title: "ʿAtlit and Castle Pilgrim through time",
  tri: [{t:"עתלית", lang:"he"}, {t:"عتليت", lang:"ar"}, {t:"ʿAtlit"}],
  center: [34.940, 32.698], zoom: 13.8, start: 0.4,
  labelAt: [34.942, 32.694], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "ʿAtlit · Castle Pilgrim"
});
})();
