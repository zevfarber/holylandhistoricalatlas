// Kfar Etzion and the Etzion Bloc: Jewish settlement attempts in the Hebron hills in 1927–29 and 1932–36, the bloc of four
// villages from 1943, the siege and fall of May 1948 and the killings after the surrender, refounded in 1967 by the founders'
// children. Started 23 Dec 2026 (first lean pass, city pipeline, round 1). Removal stops (Zev: removals on both sides):
// "1929", "1936", "January 1948" (evacuation of mothers and children) and "May 1948" (DYNAMITE: bare frame). Brief asks
// whether Arab tenants or villagers were moved off the land bought. Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Migdal Eder", from:1927, to:1929, ruler:"The British Mandate", tint:"#d8b4b4", note:"In January 1927 the Zikhron David society, religious Jews of Meʾa Sheʿarim in Jerusalem, founds a farm village, Migdal Eder, on the Jerusalem–Hebron road beside a Russian monastery; its first settlers are Yemenite Jews from Tel Aviv. Yohanan Ben-Yaakov, the bloc's historian, writes that ten Arab owners sold the land, each signing for his payment (to anchor). Whether anyone worked the land as tenants is still being researched."},
  {name:"1929", from:1929, to:1930, exact:true, ruler:"The British Mandate", tint:"#d6c2a0", note:"In the riots of August 1929 the few people left at Migdal Eder flee to the Russian monastery. By the settlers' account, as Ben-Yaakov tells it, about 25 men of nearby Beit Ummar sit with them through the night and then hide them in their village, until British police take them to Hebron on 26 August and on to Jerusalem; the village is looted and never resettled (to anchor). Beit Ummar's own account is still to come."},
  {name:"Kfar Etzion (first)", from:1930, to:1936, ruler:"The British Mandate", tint:"#d8b4b4", note:"In the early 1930s Shmuel Holtzman and a company buy the land again and found a village named Kfar Etzion after him (to anchor)."},
  {name:"1936", from:1936, to:1937, exact:true, ruler:"The British Mandate", tint:"#d6c2a0", note:"In the Arab revolt of 1936 the village is abandoned (to anchor). Each side's account is still being gathered."},
  {name:"The Etzion Bloc", from:1937, to:1948, ruler:"The British Mandate", tint:"#d8b4b4", note:"In 1943 a religious kibbutz resettles Kfar Etzion through the Jewish National Fund; Massuʿot Yitzhak, ʿEin Tzurim and Revadim follow (to anchor). The UN partition plan of November 1947 leaves the bloc inside the planned Arab state (to anchor)."},
  {name:"January 1948", from:1948, to:1949, exact:true, ruler:"The British Mandate (war)", tint:"#d6c2a0", note:"Under siege, the bloc's mothers and children are taken out to Jerusalem in a British-escorted convoy in January 1948 (to anchor). The same month a relief force of 35 is killed on the way (to anchor). Each side's account is still being gathered."},
  {name:"May 1948", from:1948, to:1949, exact:true, ruler:"War; then Jordan", tint:"#d6c2a0", note:"On 12–14 May 1948 the Arab Legion and local fighters take the Etzion Bloc; many of Kfar Etzion's defenders are killed, and the other three villages surrender and their people are taken prisoner. What happened at Kfar Etzion after it fell is among the most contested events of the war; each side's accounts are being gathered, and nothing more is shown until every account is anchored in its own words."},
  {name:"Jordanian rule", from:1949, to:1967, ruler:"Jordan (the West Bank, annexed 1950; contested)", tint:"#c8b9a8", note:"The ruins lie in the Jordanian-ruled West Bank; an Arab Legion camp stands nearby (to anchor)."},
  {name:"Refounded", from:1967, to:2026, ruler:"Israel (military government; contested)", tint:"#c9c0d8", note:"On 27–28 September 1967 young settlers, most of them children of the bloc's founders, move into the former Arab Legion camp on the site and refound Kfar Etzion, the first Israeli settlement in the West Bank after the war; Israeli spokesmen call it a Nahal outpost for security. Jordanian and Palestinian words on it are still to come. The Gush Etzion settlements grow around it. Their status and the terms used for this rule are contested. Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[8] = {"site": "kibbutz", "status": "draft", shows:"A Jewish news agency reports settlers moving into a former Jordanian army camp that morning, on the site of the kibbutz destroyed in 1948. No Jordanian or Palestinian is quoted here.", "claim": "The Jewish Telegraphic Agency's report on the day of the refounding, with the Israeli government's framing. Jordanian and Palestinian words are still to come.", "quote": "An advance party of young settlers moved this morning into the former Jordanian Arab Legion camp on the site of Kfar Etzion and formally reestablished the Jewish settlement there which the Jordanians destroyed in 1948.", "where": "Jewish Telegraphic Agency, 28 Sep 1967 (jta.org archive).", "more": ["Same report: 'official spokesmen reiterated that establishment of Nahal outposts in the territories occupied by Israel was for security reasons and did not prejudice a future political settlement.'"]};

const SITES = [
  {id:"migdal-eder", at:[35.1312, 31.6458], side:"left", phases:[
    ...perPeriod(1927, 1929, {name:"Migdal Eder", state:"active", blurb:"The first village, south-west of today's Gush Etzion junction. Position from Hebrew Wikipedia (approximate).", known:"general", basis:"To anchor."}),
    ...perPeriod(1929, 1930, {name:"Migdal Eder (abandoned)", state:"ruin", blurb:"See the 1929 stop.", known:"general", basis:"To anchor."})
  ]},
  {id:"kibbutz", at:[35.1150, 31.6487], side:"right", phases:[
    ...perPeriod(1930, 1936, {name:"Kfar Etzion", state:"active", blurb:"The first Kfar Etzion. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(1936, 1937, {name:"Kfar Etzion (abandoned)", state:"ruin", blurb:"See the 1936 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1937, 1948, {name:"Kfar Etzion", state:"active", blurb:"Kibbutz from 1943. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(1948, 1967, {name:"Kfar Etzion (ruins)", state:"ruin", blurb:"See the May 1948 stop.", known:"general", basis:"To anchor."}),
    ...perPeriod(1967, 2027, {name:"Kfar Etzion", state:"active", blurb:"Kibbutz refounded 1967. Status contested. Position: OpenStreetMap.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1927, to:1930, name:"Migdal Eder"},
  {from:1930, to:2027, name:"Kfar Etzion"}
];

const EXTENTS = [];

const NAMES = [
  {form:"כפר עציון Kfar Etzion", lang:"Hebrew", when:"From the 1930s", anchor:"After Shmuel Holtzman (‘holtz’ = wood, Hebrew ʿetz) (to cite)."},
  {form:"מגדל עדר Migdal Eder", lang:"Hebrew", when:"1927–1929", anchor:"After Genesis 35:21 (to cite)."},
  {form:"كفار عتصيون", lang:"Arabic", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "kfar-etzion", name: "Kfar Etzion", title: "Kfar Etzion and the Etzion Bloc through time",
  tri: [{t:"כפר עציון", lang:"he"}, {t:"كفار عتصيون", lang:"ar"}, {t:"Kfar Etzion"}],
  center: [35.115, 31.648], zoom: 14.0, start: 0.7,
  labelAt: [35.115, 31.6465], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Migdal Eder · Kfar Etzion"
});
})();
