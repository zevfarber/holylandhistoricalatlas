// Rosh HaNikra / Ras al-Naqura: the white chalk cliff on the coast where today's Israel–Lebanon border meets the sea,
// the "Ladder of Tyre" of ancient writers; the coast road, the British railway tunnels of 1942, the Night of the Bridges
// (June 1946), the Israel–Lebanon armistice signed at the border post (March 1949); al-Bassa, the Arab village inland,
// emptied in May 1948 (own exact stop, bare frame until every side is anchored); Kibbutz Rosh HaNikra (1949).
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ladder of Tyre", from:-100, to:640, ruler:"The Hasmoneans and Herod's line, Rome, then Byzantium", tint:"#c5b1d8", note:"Ancient writers call the headland where the hills meet the sea the Ladder of Tyre, the narrow pass on the coast road north from Acre (Josephus and others, to anchor)."},
  {name:"Coast road", from:640, to:1917, ruler:"The caliphates, the Crusaders, the Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"The cliff path stays the main road along the coast between Acre and Tyre (travellers, to anchor). Inland, the village of al-Bassa (to anchor)."},
  {name:"Railway", from:1917, to:1946, ruler:"British military rule, then the British Mandate; from 1923 the border with French Lebanon", tint:"#d8b4b4", note:"The border between the British and French mandates, drawn in the early 1920s, runs over the headland (to anchor). In 1941–42 British and Commonwealth army engineers cut railway tunnels through the cliff for the line from Haifa to Beirut (to anchor). In 1945 al-Bassa with Maʿsub has 3,100 people, 2,950 of them Arabs (Village Statistics)."},
  {name:"Night of the Bridges", from:1946, to:1947, exact:true, event:true, ruler:"The British Mandate", tint:"#d8a898", note:"On the night of 16–17 June 1946 the Haganah blows up bridges on the borders of Palestine, among them the road and railway bridges over Nahal Akhziv just south of Rosh HaNikra, where the Palmach loses 14 men (the British government's report, 1946; the Palmach's own account). The Arab press is still to be heard in its own words."},
  {name:"al-Bassa, 1948", from:1948, to:1949, exact:true, ruler:"War; Israel", tint:"#d6c2a0", note:"In May 1948 Israeli forces take al-Bassa, and its people leave or are driven out (to anchor). Accounts differ; each side's own words are being gathered, and nothing more is shown until every side is anchored."},
  {name:"Armistice", from:1949, to:1950, exact:true, event:true, ruler:"Israel; Lebanon to the north", tint:"#d8a898", note:"On 23 March 1949 Israel and Lebanon sign their armistice agreement at Ras en-Naqoura (the agreement's own text). Kibbutz Rosh HaNikra is founded the same year (to anchor)."},
  {name:"Border", from:1950, to:2026, ruler:"Israel; Lebanon to the north", tint:"#b4c6e0", note:"The border crossing stays closed to ordinary traffic; the sea grottoes become a tourist site with a cable car (to anchor). The UN force in Lebanon meets the two sides at the crossing at times (to anchor). Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "bassa", "status": "draft", "claim": "In 1945 the Mandate government counts 2,950 Arabs at al-Bassa and 150 Jews at Maʿsub, near the headland.", "shows": "The government's own village list of 1945: one line of its population and land table for the Acre sub-district.", "quote": "2,950   150   3,100   25,258   4,178   99   29,535", "trans": "al-Bassa with Maʿsub: population, Arabs 2,950, Jews 150, total 3,100; land in dunams, Arab-owned 25,258, Jewish-owned 4,178, public (in Hadawi's grouping) 99, total 29,535.", "where": "Government of Palestine, Village Statistics, 1945, as reprinted by Sami Hadawi (PLO Research Center, Beirut, 1970), Acre Sub-District, Table I, p. 40, line ‘Bassa, El and Ma‘sûb’. The original edition (Government of Palestine, 1945), Acre Sub-District, p. 4, no. 6, counts 1,360 Moslems and 1,590 Christians at al-Bassa and 150 Jews at Maʿsub, and divides the land slightly differently."};
PERIOD_ANCHORS[3] = {"site": "cliff", "status": "draft", "claim": "On the night of 16–17 June 1946 the Haganah blows up road and rail bridges on the frontiers of Palestine, among them at Nahal Akhziv just south of here; the British government's report gives its account and quotes the Haganah's radio.", "shows": "The British government's own report to Parliament on the attacks of June 1946.", "quote": "During the evening of 16th June, 1946, Hagana carried out attacks on road and rail bridges on the frontier of Palestine", "where": "Palestine: Statement of Information relating to Acts of Violence, Cmd. 6873 (London: HMSO, July 1946), p. 8 (printed copy on Wikimedia Commons); the paragraph ends: “One British officer of the Royal Engineers was killed by the explosion.” It names no place.", "also": [{"claim": "THE HAGANAH'S RADIO, KOL ISRAEL, 18 JUNE 1946.", "shows": "The Haganah's own broadcast giving its reasons, as quoted in the British report.", "quote": "These objectives were chosen to disturb British bases and communications, to prevent the Arabs of the neighbouring countries who talked so much about coming to fight the Jews in Palestine, and to mark the closing up of these frontiers before Jewish immigrants.", "where": "Palestine: Statement of Information relating to Acts of Violence, Cmd. 6873 (London: HMSO, July 1946), p. 9 (in English as the report prints it; the Hebrew broadcast itself: wording not seen). The broadcast also speaks of casualties in the north from “an unfortunate accident”."}, {"claim": "THE PALMACH VETERANS' LATER ACCOUNT.", "shows": "The Palmach veterans' own later account, in Hebrew, of the attack near Rosh HaNikra.", "quote": "בפעולה זו היו לפלמ\"ח 14 הרוגים ו-5 פצועים. ביתר הפעולות לא היו נפגעים.", "rtl": true, "trans": "In this operation the Palmach had 14 killed and 5 wounded. In the other operations there were no casualties.", "transNote": "AI translation (Claude)", "where": "Palmach Generation Association, ‘Operation Markolet: the Night of the Bridges’ (palmach.org.il, itemId 5223), undated web page. Its page on the target (itemId 5233) places the road and railway bridges over Nahal Akhziv (Wadi Qurain), south of Rosh HaNikra near al-Zib."}], "more": ["The Arab press of June 1946 on the attacks is still to be found. The British report and the Palmach account explain the fatal explosion differently (an accident with a rocket and a lorry of explosives, in the Haganah broadcast; a bullet striking the explosives, in the Palmach's later page, itemId 6066)."]};
PERIOD_ANCHORS[5] = {"site": "cliff", "status": "draft", "claim": "On 23 March 1949 Israel and Lebanon sign their armistice agreement at Ras en-Naqoura, with the line following the old international boundary.", "shows": "The agreement's own closing words, as published by the UN.", "quote": "Done at Ras En Naqoura on the twenty-third of March nineteen forty-nine, in the presence of the Personal Deputy of the United Nations Acting Mediator on Palestine and the United Nations Chief of Staff of the Truce Supervision Organization.", "where": "Lebanese–Israeli General Armistice Agreement, 23 March 1949, UN doc. S/1296/Rev.1 (8 April 1949), Security Council Official Records, Fourth Year, Special Supplement No. 4, p. 6 (signed for Israel by Mordechai Makleff, Yehoshua Pelman and Shabtai Rosenne; for Lebanon by Toufic Salem and J. Harb). Art. V(1), p. 3: “The Armistice Demarcation Line shall follow the international boundary between the Lebanon and Palestine.”"};

const SITES = [
  {id:"cliff", at:[35.105, 33.093], side:"left", phases:[
    ...perPeriod(-100, 1917, {name:"Ladder of Tyre (Ras al-Naqura)", state:"active", blurb:"The headland and the coast road over it. Position approximate.", known:"consensus", basis:"Ancient writers and travellers (to cite)."}),
    ...perPeriod(1917, 2027, {name:"Rosh HaNikra / Ras al-Naqura", state:"active", blurb:"The cliff, the railway tunnels and the border crossing. Position approximate.", known:"general", basis:"General knowledge."})
  ]},
  {id:"kibbutz", at:[35.1151, 33.0857], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Kibbutz Rosh HaNikra", state:"active", blurb:"Founded 1949. Position: OpenStreetMap relation 21217786.", known:"general", basis:"General knowledge."})
  ]},
  {id:"bassa", at:[35.142, 33.075], side:"right", phases:[
    ...perPeriod(640, 1948, {name:"al-Bassa", state:"active", blurb:"Arab village of Muslims and Christians inland from the cliff. Position approximate (to check).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Site of al-Bassa", state:"ruin", blurb:"See the 1948 stop; Shlomi was built near it (to anchor). Position approximate (to check).", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:1917, name:"Ladder of Tyre"},
  {from:1917, to:2027, name:"Rosh HaNikra"}
];

const EXTENTS = [];

const NAMES = [
  {form:"ראש הנקרה Rosh HaNikra", lang:"Hebrew", when:"Today", anchor:"To cite."},
  {form:"رأس الناقورة Raʾs al-Nāqūra", lang:"Arabic", when:"Ottoman to today", anchor:"To cite."},
  {form:"Ladder of Tyre (Greek Klimax Tyriōn)", lang:"Greek", when:"Antiquity", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "rosh-hanikra", name: "Rosh HaNikra", title: "Rosh HaNikra through time",
  tri: [{t:"ראש הנקרה", lang:"he"}, {t:"رأس الناقورة", lang:"ar"}, {t:"Rosh HaNikra"}],
  center: [35.12, 33.085], zoom: 13, start: 0.5,
  labelAt: [35.105, 33.096], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Rosh HaNikra · Ras al-Naqura · Ladder of Tyre · ראש הנקרה · رأس الناقورة"
});
})();
