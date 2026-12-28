// Capernaum / Kfar Nahum / Talḥum: fishing village on the Sea of Galilee, Jesus' base in the Gospels, with the white limestone
// synagogue and the octagonal church over the "house of Peter"; abandoned from the 11th century; Franciscan and Greek Orthodox
// holdings. Started 23 Dec 2026 (first lean pass, city pipeline, round 1). 24 Dec: "1948" bare frame added for al-Tabigha (whose
// 1945 lands took in Tell Hum), after Claude's research. Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Fishing village", from:-150, to:324, ruler:"The Hasmoneans, Herod Antipas, then Rome", tint:"#d2c4a8", note:"A village of basalt houses on the lake shore, founded in the Hasmonean period (excavations, to anchor). The Gospels make it Jesus' base in Galilee (Mark 1:21; Matthew 4:13). Josephus is carried to ‘Kepharnokos’ after a fall (to anchor)."},
  {name:"Synagogue and church", from:324, to:640, ruler:"The Byzantine Empire", tint:"#d2c4a8", note:"A white limestone synagogue rises over older basalt walls, dated by its Franciscan excavators, Virgilio Corbo and Stanislao Loffreda, to the late 4th or early 5th century from thousands of coins under its floor; Israeli scholars, Michael Avi-Yonah among them, held it to be of the late 2nd or 3rd century, like the other Galilean synagogues of its style. Nearby an octagonal church is built over a house venerated as Peter's; the pilgrim Egeria describes it (to anchor). Jews and Christians live in the village side by side."},
  {name:"Early Islamic", from:640, to:1100, ruler:"The caliphates", tint:"#cdb8a2", note:"The village goes on and spreads east, until it is abandoned around the 11th century (excavations, to anchor)."},
  {name:"Ruin of Talḥum", from:1100, to:1894, ruler:"The Crusaders, Ayyubids, Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The site is a ruin, Tell Ḥum or Talḥum; Edward Robinson and Charles Wilson look for Capernaum here in the 19th century (to anchor)."},
  {name:"Franciscans and Orthodox", from:1894, to:1948, ruler:"The Ottoman Empire, then the British Mandate", tint:"#d8b4b4", note:"The Franciscan Custody buys the western part in 1894 and excavates and restores the synagogue; the Greek Orthodox Church holds the eastern part, with its church of the Twelve Apostles (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War, then Israel", tint:"#d6c2a0", note:"In May 1948 the Arab people of al-Samakiyya (Talḥūm), al-Tabigha and the nearby Bedouin camps leave or are driven out. Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Excavations go on (Corbo and Loffreda from 1968; Tzaferis in the Orthodox part); a modern church over the house of Peter opens in 1990 (to anchor). Pilgrims come from all over the world. Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "synagogue", "status": "draft", shows:"One side dates the synagogue by thousands of coins found under its floor. The other dates it by its style, two or more centuries earlier.", "claim": "How each side of the dating debate argued, in BAR's summary of 1983 and in an Israeli scholar's own words.", "quote": "The Italians rely primarily on a hoard of more than 10,000 bronze coins they found under the pavement of the present synagogue building.", "where": "J. F. Strange and H. Shanks, ‘Synagogue Where Jesus Preached Found at Capernaum’, Biblical Archaeology Review 9.6 (1983), reprint at biblosfoundation.org (printed page not seen).", "also": [{"quote": "The Israelis, on the other hand, emphasize the artistic and stylistic parallels to the Capernaum building that clearly point to the end of the second or third century for its construction.", "where": "Same article."}, {"claim": "An Israeli archaeologist for the earlier date.", "quote": "The late second or third century C.E. dating [of the Capernaum synagogue] is based on architectural and stylistic parallels in contemporary Roman art and architecture in Syria and Asia Minor.", "where": "Gideon Foerster, ‘Notes on Recent Excavations at Capernaum’, in L. I. Levine (ed.), Ancient Synagogues Revealed (1981), p. 57, as quoted in Jodi Magness, Ancient Synagogues in Palestine (2024, open access), pp. 34–35."}], "more": ["The Israeli side also argued that so richly decorated a synagogue was unlikely to be allowed beside a 4th-century church, and suggested the floor was relaid later (same article). Corbo and Loffreda later found basalt walls beneath, which they took for the 1st-century synagogue.", "Magness counts 23,461 coins in and under the floor's mortar bed, the latest of Leo I (462–474) and Zeno (476–491); Loffreda (Liber Annuus 47, 1997) concluded the building was finished in the last quarter of the 5th century (Magness 2024, pp. 83–85)."]};
PERIOD_ANCHORS[4] = {"site": "synagogue", "status": "draft", shows:"The figures of 1945 give the nearby village of al-Samakiyya 330 Muslims and 50 Christians.", "claim": "British Mandate figures for 1945 for the two Arab villages by the site. Tell Ḥūm (Capernaum) lay by al-Samakiyya, also called Talḥūm; which village's lands took in the ruin itself is still to check on a Mandate village map.", "quote": "Samakîya, Es … 330 [Moslems] … 50 [Christians] … 380 [total] … 10,526 [dunams]", "where": "Government of Palestine, Village Statistics 1945, Tiberias sub-district, p. 12, no. 32. Same page, no. 39: ‘Tâbigha, Et (includes Tell el Hunûd and Khân el Minya)’, 330 people, 5,389 dunams; Tell el Hunûd is another site, on the plain of Gennesar (Leibner 2009, pp. 183–184)."};

const SITES = [
  {id:"synagogue", at:[35.5754, 32.8810], side:"right", phases:[
    ...perPeriod(-150, 1100, {name:"Capernaum", state:"active", blurb:"The village, its synagogue and the house of Peter. Position: the synagogue, OpenStreetMap (the house of Peter is about 60 m south).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1100, 2027, {name:"Capernaum (Talḥum)", state:"ruin", blurb:"The excavated village. Position: the synagogue, OpenStreetMap.", known:"consensus", basis:"To cite."})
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
