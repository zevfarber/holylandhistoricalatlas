// Capernaum / Kfar Nahum / Talḥum: fishing village on the Sea of Galilee, Jesus' base in the Gospels, with the white limestone
// synagogue and the octagonal church over the "house of Peter"; abandoned from the 11th century; Franciscan and Greek Orthodox
// holdings. Started 23 Dec 2026 (first lean pass, city pipeline, round 1). No removal stop known: brief capernaum asks (incl.
// 1948 and any Bedouin around the ruins). Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Fishing village", from:-150, to:324, ruler:"The Hasmoneans, Herod Antipas, then Rome", tint:"#d2c4a8", note:"A village of basalt houses on the lake shore, founded in the Hasmonean period (excavations, to anchor). The Gospels make it Jesus' base in Galilee (Mark 1:21; Matthew 4:13). Josephus is carried to ‘Kepharnokos’ after a fall (to anchor)."},
  {name:"Synagogue and church", from:324, to:640, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A white limestone synagogue rises over older basalt walls, dated by its excavators to the 4th–5th century (to anchor; the date is debated). Nearby an octagonal church is built over a house venerated as Peter's; the pilgrim Egeria describes it (to anchor). Jews and Christians live in the village side by side."},
  {name:"Early Islamic", from:640, to:1100, ruler:"The caliphates", tint:"#cdb8a2", note:"The village goes on and spreads east, until it is abandoned around the 11th century (excavations, to anchor)."},
  {name:"Ruin of Talḥum", from:1100, to:1894, ruler:"The Crusaders, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The site is a ruin, Tell Ḥum or Talḥum; Edward Robinson and Charles Wilson look for Capernaum here in the 19th century (to anchor)."},
  {name:"Franciscans and Orthodox", from:1894, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#d8b4b4", note:"The Franciscan Custody buys the western part in 1894 and excavates and restores the synagogue; the Greek Orthodox Church holds the eastern part, with its church of the Twelve Apostles (to anchor)."},
  {name:"Israel", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Excavations go on (Corbo and Loffreda from 1968; Tzaferis in the Orthodox part); a modern church over the house of Peter opens in 1990 (to anchor). Pilgrims come from all over the world. Popular culture and memory (to anchor)."}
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
  {id:"synagogue", at:[35.5750, 32.8811], side:"right", phases:[
    ...perPeriod(-150, 1100, {name:"Capernaum", state:"active", blurb:"The village, its synagogue and the house of Peter. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1100, 2027, {name:"Capernaum (Talḥum)", state:"ruin", blurb:"The excavated village. Position approximate.", known:"consensus", basis:"To cite."})
  ]}
];

const CITY_NAMES = [
  {from:-150, to:1100, name:"Capernaum"},
  {from:1100, to:2027, name:"Capernaum (Talḥum)"}
];

const EXTENTS = [];

const NAMES = [
  {form:"כפר נחום Kefar Naḥum", lang:"Hebrew", when:"Ancient and today", anchor:"‘Village of Nahum’ (rabbinic texts, to cite)."},
  {form:"Καφαρναούμ Kapharnaoum", lang:"Greek", when:"Gospels", anchor:"Mark 1:21 (to cite)."},
  {form:"تلحوم Talḥūm / Tell Ḥūm", lang:"Arabic", when:"Ottoman period", anchor:"19th-century surveys (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "capernaum", name: "Capernaum", title: "Capernaum through time",
  tri: [{t:"כפר נחום", lang:"he"}, {t:"كفر ناحوم", lang:"ar"}, {t:"Capernaum"}],
  center: [35.5750, 32.8811], zoom: 15.4, start: 0.3,
  labelAt: [35.5750, 32.8800], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Kefar Naḥum · Capernaum · Talḥum"
});
})();
