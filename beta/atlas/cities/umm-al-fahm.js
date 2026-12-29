// Umm al-Fahm: Arab town in Wadi ʿAra, on the hills above the Jezreel valley. An Ottoman village; in 1948 people of
// nearby al-Lajjūn and other villages emptied in the war come here; handed to Israel under the armistice with Jordan
// (April 1949, area taken over in May 1949); a city from 1985; the al-Rawha land protests (1998) and October 2000.
// Started 24 Dec 2026 (first lean pass, city pipeline, round 2). Removal stop: "1948" (bare frame, al-Lajjun's people
// and others who came here). Most of Umm al-Fahm's own people stayed in 1949; the UN recorded expulsions of others from
// the Triangle that year (Baqa al-Gharbiyya), with Israel's and Jordan's positions (see the 1949 anchor). Check applied 29 Dec 2026.
(function(){

const STOPS = [
  {name:"Village", from:1500, to:1917, ruler:"The Mamluks, then the Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the hills of Bilād al-Rūḥa above the Jezreel valley; its name is said to come from charcoal (faḥm) made from the oak woods around it (to anchor). Ottoman registers and 19th-century travellers record it (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate (Jenin district)", tint:"#d8b4b4", note:"A large village of the Jenin district with outlying hamlets on its lands; the 1945 count lists al-Lajjūn among them. In the revolt of 1936–39 some of its men join the rebel bands (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces hold the area (to anchor)", tint:"#d6c2a0", note:"In 1948 the people of nearby al-Lajjūn and other villages of the area leave or are driven out, and many come to Umm al-Fahm. Accounts differ; each side's own words are being gathered."},
  {name:"Handed to Israel", from:1949, to:1950, exact:true, ruler:"Israel (under the armistice with Jordan)", tint:"#d6c2a0", note:"Under the armistice agreement of April 1949 between Israel and Jordan, the line is moved so that Wadi ʿAra with Umm al-Fahm comes under Israeli control; the agreement says the line is without prejudice to a final settlement. An Israeli government photograph dated 20 May 1949 shows the village chief signing an oath of allegiance before Israeli soldiers. Most of its people stay and become citizens under military rule (to anchor). Elsewhere in the Triangle, Jordan complained to the UN that Israel expelled about 1,500 people from the Baqa al-Gharbiyya area in June 1949; Israel said many in the handed-over villages were refugees from elsewhere, not residents (UN report, February 1950)."},
  {name:"Israel", from:1950, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"Military rule ends in 1966 (to anchor); Umm al-Fahm becomes a city in 1985 (to anchor). In 1998 protests over the closing of al-Rawha lands, and in October 2000 deadly clashes with police, mark the town (to anchor). Today one of the largest Arab cities in Israel, with an art gallery (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[1] = {"site": "town", "status": "draft", "claim": "The Government of Palestine's village list of 1945 counts 5,490 Arabs in Umm al-Fahm (an estimate for the end of 1944), its land of 77,242 dunams taking in eight places listed with it, al-Lajjūn among them.", shows:"The Mandate government's own village figures, published in 1945: one line for Umm al-Fahm with eight places listed with it, among them the village of al-Lajjūn. The population is the government's estimate, not a census.", "quote": "Umm el Fahm (includes ‘Aqqâda, ‘Ein Ibrâhîm, Khirbat el Buweishât, El Murtafi‘a, Lajjûn, Mu‘âwiya, Musheirifa and Musmus)  5,490  5,490  68,311  8,931  77,242", "where": "Government of Palestine, Village Statistics 1945, Jenin Sub-District, Table I (continued), p. 55 of the facsimile edited by Sami Hadawi (1970) (columns: Arabs, total population, Arab-owned land, public land, total dunams). The population figures are estimates for the end of 1944 (Hadawi, pp. 12–13).", "also": [{"claim": "THE 1945 EDITION ITSELF.", "quote": "5,430 Moslems and 60 Christians", "where": "Government of Palestine, Village Statistics, April 1945, p. 17, Jenin Sub-District, no. 51 (summarised from the table's columns, total 5,490). Its 8,838 dunams of public land and 93 of roads and streams make Hadawi's 8,931."}]};
PERIOD_ANCHORS[3] = {"site": "town", "status": "draft", "claim": "The armistice of 3 April 1949 moves the line so that villages of Wadi ʿAra come under Israeli control, and promises their people that they may stay.", shows:"The text Israel and Jordan signed at Rhodes in April 1949: it promises the people of villages that change hands their homes, property and freedom, and forbids Israeli forces to be stationed in those villages. What the people of Umm al-Fahm said then is still missing; a US consul reported anger in the Triangle at the handover.", "quote": "the inhabitants of such villages shall be entitled to maintain, and shall be protected in, their full rights of residence, property and freedom", "where": "Israel–Hashemite Jordan General Armistice Agreement, Rhodes, 3 April 1949, Article VI, paragraph 6 (UN Treaty Series vol. 42, no. 656, pp. 310, 312). The same paragraph lets those who leave take their movable property and receive ‘full compensation for the land which they have left’, and says: ‘It shall be prohibited for Israeli forces to enter or to be stationed in such villages’. Art. VI(9): the lines are agreed ‘without prejudice to future territorial settlements or boundary lines’.", "also": [{"claim": "20 MAY 1949, AN ISRAELI GOVERNMENT PHOTOGRAPH.", "quote": "ARAB CHIEF OF UM EL FAHM SIGNS OATH OF ALLEGIANCE TO ISRAELI GOVERNMENT.", "where": "Government Press Office, National Photo Collection D323-098, dated 20 May 1949 in the catalogue (copy on Wikimedia Commons). The photograph does not say this was the day Israeli forces entered; the armistice gave seven weeks, to 22 May, for the Wadi ʿAra area."}, {"claim": "THE TRIANGLE IN APRIL 1949, AS A US CONSUL HEARD IT.", "quote": "Asserted villagers defended homes during entire period of conflict and saw no justification for surrender their lands.", "where": "US Consul in Jerusalem (Burdett) to the Secretary of State, 8 April 1949, FRUS 1949 vol. VI, p. 900: his summary of what he heard in Jerusalem, not the villagers' own words."}, {"claim": "THE UN ON THOSE MOVED OUT OF THE TRIANGLE, WITH BOTH POSITIONS.", "quote": "The Government of Israel, on the other hand, contended that many inhabitants of the transferred villages were not bona fide residents but refugees from other parts who had only recently settled in the affected villages and who, therefore, were to be returned to the Arab side.", "where": "UN Security Council S/1459, report of the UNTSO Chief of Staff, 12 February 1950, p. 8. The same page gives the Arab position, that ‘all Arabs living in the villages at the time of the transfer, should be permitted to remain’, and Jordan's complaint of 28 June 1949 of ‘the expulsion of approximately 1500 Arab civilians from the Baqa el Gharbyia area’, which the Mixed Armistice Commission upheld by majority vote."}, {"claim": "JORDAN, NOVEMBER 1949.", "quote": "ISRAELI AUTHORITIES CONTINUALLY EXPELLING ARAB INHABITANTS FROM THEIR TERRITORIES ACROSS ARMISTICE DEMARCATION LINES IN MANNER WHICH THEY USED TO BAQA GHARBIYA.", "where": "Cable of Ruhi Abdul Hadi, Foreign Minister of Jordan, 17 November 1949, UN Security Council S/1420, p. 1."}], "more": ["Israel's position at the Mixed Armistice Commission, August 1949, as a US consul reported it: Israel would not let expelled Arabs return except as part of a general refugee settlement (FRUS 1949 vol. VI, p. 1314).", "Adel Manna, Nakba and Survival (2022), pp. 165–168: most original inhabitants of the Triangle stayed while thousands of refugees were expelled, citing Hillel Cohen. Amiram Ezov, ‘The takeover of the Wadi Ara area, April 1948 – April 1949’ (Hebrew), Israel 25 (2018), from p. 31.", "The words of the people of Umm al-Fahm in 1949 are still being researched."]};

const SITES = [
  {id:"town", at:[35.1525, 32.5158], side:"right", phases:[
    ...perPeriod(1500, 1949, {name:"Umm al-Faḥm", state:"active", blurb:"The village on the hills above Wadi ʿAra. Position: OpenStreetMap (town centre).", known:"consensus", basis:"Ottoman and Mandate records (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Umm al-Fahm", state:"active", blurb:"Arab city in Israel. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]},
  {id:"lajjun", at:[35.1780, 32.5730], side:"left", phases:[
    ...perPeriod(1500, 1948, {name:"al-Lajjūn", state:"active", blurb:"Village by the old Roman camp of Legio, near Megiddo. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1948, 2027, {name:"al-Lajjūn (emptied 1948)", state:"ruin", blurb:"See the 1948 stop. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1500, to:2027, name:"Umm al-Fahm"}
];

const EXTENTS = [];

const NAMES = [
  {form:"أم الفحم Umm al-Faḥm", lang:"Arabic", when:"Ottoman period to today", anchor:"To cite."},
  {form:"אום אל-פחם Um al-Faḥm", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "umm-al-fahm", name: "Umm al-Fahm", title: "Umm al-Fahm through time",
  tri: [{t:"אום אל-פחם", lang:"he"}, {t:"أم الفحم", lang:"ar"}, {t:"Umm al-Fahm"}],
  center: [35.160, 32.540], zoom: 12.6, start: 0.5,
  labelAt: [35.1525, 32.5190], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Umm al-Fahm · أم الفحم · אום אל-פחם"
});
})();
