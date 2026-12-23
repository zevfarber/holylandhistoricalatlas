// Emmaus-Nicopolis / ʿImwas: Maccabean battlefield, Roman Emmaus renamed Nicopolis, Byzantine basilica, Crusader church,
// the village of ʿImwas in the Latrun salient, emptied and destroyed in June 1967 (with Yalu and Bayt Nuba); Canada Park.
// Started 23 Dec 2026 (first lean pass, city pipeline, round 1). Removal stops: exact "4 BCE" (people flee, Varus burns the
// town; Josephus), exact "43 BCE" (Cassius enslaves the town) and exact "June 1967" (bare frame, dynamite rule). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Hellenistic town", from:-200, to:-43, ruler:"The Seleucids, then the Hasmoneans, then Rome and Herod", tint:"#d2c4a8", note:"Judas Maccabee defeats a Seleucid army near Emmaus (1 Maccabees 3–4, to anchor); the Seleucid general Bacchides later fortifies it. Under Rome it is the head of a district (to anchor)."},
  {name:"43 BCE", from:-43, to:-42, exact:true, ruler:"Rome (Cassius)", tint:"#d8a898", note:"Cassius, raising money for the Roman civil war, sells the people of Emmaus, Gophna and two other towns into slavery when their tribute comes late, as Josephus tells; Lydda shares their fate (see Lod)."},
  {name:"Town under Herod", from:-42, to:-4, ruler:"Rome, then Herod", tint:"#d2c4a8", note:"The town is resettled; how soon its people were freed or returned is still being researched."},
  {name:"4 BCE", from:-4, to:-3, exact:true, ruler:"Rome", tint:"#d8a898", note:"After Herod's death the Roman governor Varus burns Emmaus in revenge for an attack on Roman troops; Josephus says its people had fled."},
  {name:"Emmaus–Nicopolis", from:-3, to:324, ruler:"Rome", tint:"#d2c4a8", note:"A Roman legion camps here in the war of 66–70 (to anchor). In the 220s the town is refounded as Nicopolis, ‘city of victory’ (to anchor). Many Christians identify it with the Emmaus of Luke 24 (one of several candidate sites)."},
  {name:"Byzantine basilica", from:324, to:640, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A large basilica and baptistery are built (excavations, to anchor). In 639 the plague of ʿAmwas, named after the town, kills many of the Arab army's leaders (to anchor)."},
  {name:"Early Islamic", from:640, to:1099, ruler:"The caliphates", tint:"#cdb8a2", note:"ʿAmwas is the first camp of the Muslim army in Palestine; later a village (to anchor)."},
  {name:"Crusader", from:1099, to:1187, ruler:"The Crusader Kingdom of Jerusalem", tint:"#e5c686", note:"The Crusaders build a smaller church inside the ruined basilica (to anchor)."},
  {name:"Village of ʿImwas", from:1187, to:1948, ruler:"The Ayyubids, the Mamluks, the Ottoman Empire, then the British Mandate", tint:"#c9d4b0", note:"ʿImwas is a farming village near Latrun, on the road from Jaffa to Jerusalem (surveys, to anchor). Its population in 1945 is to anchor."},
  {name:"Jordanian rule", from:1948, to:1967, ruler:"Jordan (the West Bank, annexed 1950; contested)", tint:"#c8b9a8", note:"After the battles for Latrun in 1948, ʿImwas lies in the Jordanian-held Latrun salient, beside a no-man's-land (to anchor)."},
  {name:"June 1967", from:1967, to:1968, exact:true, ruler:"Israel", tint:"#d6c2a0", note:"In the war of June 1967 Israel takes the Latrun salient; the people of ʿImwas, Yalu and Bayt Nuba leave and the villages are demolished (to anchor). Why, on whose order and how is told differently; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Canada Park", from:1968, to:2026, ruler:"Israel (the area is beyond the 1949 line; its status is contested)", tint:"#b4c6e0", note:"Canada Park, planted by the Jewish National Fund with Canadian donations from the 1970s, covers the villages' land; the basilica ruins are kept by a Catholic community (to anchor). The villagers and their descendants live mostly in Ramallah, Amman and elsewhere (to anchor). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[1] = {"site": "basilica", "status": "draft", "claim": "In 43 BCE Cassius, angry at late payment of the tribute he demanded, enslaved the people of Gophna, Emmaus and two lesser towns, as Josephus tells.", "quote": "so he made slaves of Gophna and Emmaus, and two others of less note", "where": "Josephus, The Jewish War 1.11.2 (1.222), tr. W. Whiston (Project Gutenberg 2850). Antiquities 14.275 adds Lydda and Thamna (to quote)."};
PERIOD_ANCHORS[3] = {"site": "basilica", "status": "draft", "claim": "In 4 BCE, after Herod's death, the governor of Syria Varus had Emmaus burned in revenge for an attack on Roman troops; its people had fled.", "quote": "Emnaus was also burnt, upon the flight of its inhabitants, and this at the command of Varus, out of his rage at the slaughter of those that were about Arias.", "where": "Josephus, The Jewish War 2.5.1 (2.71), tr. W. Whiston (Project Gutenberg 2850; ‘Emnaus’ as printed). The attack on the Roman troops at Emmaus: War 2.4.3 (2.63)."};

const SITES = [
  {id:"basilica", at:[34.9895, 31.8390], side:"right", phases:[
    ...perPeriod(-200, 1187, {name:"Emmaus–Nicopolis", state:"active", blurb:"The town and its churches. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1187, 1967, {name:"ʿImwas", state:"active", blurb:"The village beside the ruined basilica. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1967, 1968, {name:"ʿImwas (1967)", state:"ruin", blurb:"See the June 1967 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1968, 2027, {name:"Emmaus–Nicopolis ruins (Canada Park)", state:"ruin", blurb:"The basilica ruins and the village site. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-200, to:221, name:"Emmaus"},
  {from:221, to:640, name:"Nicopolis"},
  {from:640, to:2027, name:"ʿImwas"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Ἀμμαοῦς Emmaus", lang:"Greek", when:"Hellenistic and Roman", anchor:"1 Maccabees 3:40; Josephus (to cite)."},
  {form:"Νικόπολις Nicopolis", lang:"Greek", when:"From the 220s", anchor:"To cite."},
  {form:"عمواس ʿImwās / ʿAmwās", lang:"Arabic", when:"From the 7th century", anchor:"To cite."},
  {form:"אמאוס Emmaus", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "emmaus", name: "Emmaus–ʿImwas", title: "Emmaus, Nicopolis and ʿImwas through time",
  tri: [{t:"אמאוס", lang:"he"}, {t:"عمواس", lang:"ar"}, {t:"Emmaus–ʿImwas"}],
  center: [34.9895, 31.8390], zoom: 14.6, start: 0.3,
  labelAt: [34.9895, 31.8372], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Emmaus · Nicopolis · ʿImwas"
});
})();
