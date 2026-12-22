// Heftziba: kibbutz in the Harod valley under Mount Gilboa, founded 1922 on land of the Nuris bloc purchase; its members
// found the Beth Alpha synagogue mosaic in 1928–29. Started 22 Dec 2026 (first lean pass, city pipeline; Zev's request, 21 Dec).
// Hard items in brief heftziba: Khirbat Bayt Ilfa (who lived there, when and how they left: likely with the 1920s land
// sale; bare frame), Qumya 1948 (bare frame), Ṣaffūriya land given to Heftziba in 1949 (link to sepphoris).
// Routine items in heftziba-routine (HELD). Positions: OpenStreetMap (kibbutz, synagogue); Qumya from Wikipedia;
// Bayt Ilfa placed by the kibbutz Beit Alfa that took its name (approximate). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Byzantine village", from:324, to:640, ruler:"The Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"A Jewish village in the Harod valley has a synagogue whose mosaic floor (6th century) shows the binding of Isaac, a zodiac wheel and the Ark, signed by the craftsmen Marianos and his son Ḥanina (to anchor)."},
  {name:"Little known", from:640, to:1517, ruler:"The caliphates, Crusaders, Ayyubids, then Mamluks", tint:"#cdb8a2", note:"When the village ended is not known here; still being researched."},
  {name:"Ottoman", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"The ruin and hamlet of Khirbat Bayt Ilfa keeps an old name of the place (to anchor). Who lived there, and when, is still being researched."},
  {name:"British, before the kibbutz", from:1917, to:1922, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The lands of the Nuris bloc in the Harod valley, owned by an absentee family, are bought for Jewish settlement in the early 1920s (to anchor)."},
  {name:"c. 1922", from:1922, to:1923, exact:false, ruler:"British Mandate", tint:"#d6c2a0", note:"The people of Khirbat Bayt Ilfa leave, probably when the land is sold and the Jewish settlements are founded (date and circumstances to anchor). How and on what terms they left is still being researched; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Kibbutz", from:1923, to:1948, ruler:"British Mandate", tint:"#b4c6e0", note:"Heftziba is founded in 1922 by settlers from Czechoslovakia and Germany (to anchor). In 1928–29 its members, digging a channel, find the mosaic floor of the Beth Alpha synagogue, excavated by Eleazar Sukenik (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"British Mandate, then Israel", tint:"#d6c2a0", note:"Qumya, the Arab village to the west on whose land Ein Harod stands, is emptied of its people in 1948 (to anchor). When and how is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"In 1949 Heftziba is given land of Ṣaffūriya, whose last remaining people were expelled in January 1949 (see Sepphoris) (to anchor). The synagogue is a national park. Popular culture and memory (to anchor)."}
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
  {id:"synagogue", at:[35.42736, 32.51860], side:"right", phases:[
    ...perPeriod(324, 640, {name:"Beth Alpha synagogue", state:"active", blurb:"The synagogue and its mosaic floor. Position: OpenStreetMap.", known:"consensus", basis:"Sukenik's excavation (to cite)."}),
    ...perPeriod(640, 1929, {name:"Beth Alpha synagogue (buried)", state:"ruin", blurb:"The floor lies buried until 1928. Position: OpenStreetMap.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1929, 2027, {name:"Beth Alpha synagogue", state:"ruin", blurb:"Found by Heftziba's members in 1928–29; a national park. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]},
  {id:"bayt-ilfa", at:[35.4312, 32.5160], side:"right", phases:[
    ...perPeriod(1517, 1922, {name:"Khirbat Bayt Ilfa", state:"active", blurb:"Hamlet and ruin; position approximate (by kibbutz Beit Alfa, which took its name).", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1922, 1923, {name:"Khirbat Bayt Ilfa (c. 1922)", state:"ruin", blurb:"Its people leave: see the c. 1922 stop. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"kibbutz", at:[35.42583, 32.51817], side:"left", phases:[
    ...perPeriod(1923, 2027, {name:"Heftziba", state:"active", blurb:"The kibbutz. Position: OpenStreetMap.", known:"general", basis:"General knowledge; founding year to anchor."})
  ]},
  {id:"qumya", at:[35.39583, 32.56528], side:"left", phases:[
    ...perPeriod(1917, 1948, {name:"Qumya", state:"active", blurb:"Arab village west of the valley. Position: Wikipedia coordinates (approximate).", known:"consensus", basis:"Mandate statistics (to cite)."}),
    ...perPeriod(1948, 1949, {name:"Qumya (1948)", state:"ruin", blurb:"Emptied in 1948: see the 1948 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1949, 2027, {name:"Site of Qumya (Ein Harod)", state:"ruin", blurb:"Ein Harod stands on its land.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:324, to:1922, name:"Beth Alpha"},
  {from:1922, to:2027, name:"Heftziba"}
];

const EXTENTS = [];

const NAMES = [
  {form:"חפצי-בה Ḥeftzi-Bah", lang:"Hebrew", when:"From 1922", anchor:"From Isaiah 62:4, ‘my delight is in her’ (to quote)."},
  {form:"بيت إلفا Bayt Ilfa", lang:"Arabic", when:"Ottoman", anchor:"The name of the ruin, kept in kibbutz Beit Alfa and the synagogue's name (to cite)."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "heftziba", name: "Heftziba", title: "Heftziba and Beth Alpha through time",
  tri: [{t:"חפצי-בה", lang:"he"}, {t:"حفتسيبا", lang:"ar"}, {t:"Heftziba"}],
  center: [35.415, 32.535], zoom: 12.6, start: 0.1,
  labelAt: [35.4258, 32.5250], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Beth Alpha · Bayt Ilfa · Heftziba"
});
})();
