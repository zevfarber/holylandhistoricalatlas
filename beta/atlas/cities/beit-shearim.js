// Beit Sheʿarim / al-Shaykh Burayk: a Jewish town of the Roman period, seat of Rabbi Judah ha-Nasi's court by rabbinic
// tradition, with a great necropolis of catacombs; burnt in the 4th century; the Arab village of al-Shaykh Burayk on the
// hill; land bought in the 1920s; catacombs found in 1936; Moshav Beit Sheʿarim (1936) is nearby. Started 23 Dec 2026
// (first lean pass, city pipeline, round 2). Removal stop: "1920s" tenants leave after the 1925 land sale (beit-shearim-check applied 29 Dec 2026; tenants' words still missing).
// Positions approximate. No quotes from memory.
(function(){

const STOPS = [
  {name:"Jewish town", from:-100, to:200, ruler:"The Hasmoneans, Herod's kingdom, then Rome", tint:"#d2c4a8", note:"Josephus mentions Besara, a village on the estate of Berenice, often identified with Beit Sheʿarim (to anchor). Excavations show a town of the Roman period (to anchor)."},
  {name:"Rabbi Judah's town and necropolis", from:200, to:352, ruler:"Rome", tint:"#d2c4a8", note:"Rabbinic tradition says the Sanhedrin sat here under Rabbi Judah ha-Nasi, who was buried here (to anchor). Jews from the Land and abroad are brought to the catacombs for burial, with inscriptions in Hebrew, Aramaic, Greek and Palmyrene (to anchor)."},
  {name:"Burnt and reduced", from:352, to:1517, ruler:"Rome and Byzantium, then the caliphates and later Islamic states", tint:"#cdb8a2", note:"The town is burnt in the mid-4th century. The excavators Mazar and Avigad link this to the putting down of the Jewish revolt under Gallus (351–352); Kenneth Russell (1980) puts it down to the earthquake of 363; Adi Erlich, who leads the renewed digs, writes (2021) that the date and circumstances cannot be fixed. No ancient text names Beit Sheʿarim in the revolt. The town is rebuilt and declines in the 5th–6th centuries (Erlich)."},
  {name:"al-Shaykh Burayk", from:1517, to:1925, ruler:"The Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"An Arab village on the hill, named after a holy man's tomb (to anchor)."},
  {name:"1920s", from:1925, to:1926, exact:true, ruler:"The British Mandate", tint:"#d8a898", note:"Alexander Sursock of Beirut sells the lands of al-Shaykh Burayk, al-Ḥārithiyya and Harbaj in 1925 (list given to the Shaw Commission). British letters of June–July 1925 name the Palestine Land Development Company and the Nahlat Yaʿakov company as buyers, and say the villagers may not be there next year; by 1946 the land is registered to the Jewish National Fund. Zochrot says Yehoshua Hankin made the purchase and writes that “a total of 59 Arab tenants were evicted from the three villages”, with £3,314 paid in compensation. A Jewish settlement, Sheikh Abreikh, is listed from 1925. The tenants' own words are still being researched."},
  {name:"Catacombs found", from:1926, to:1948, ruler:"The British Mandate", tint:"#b4c6e0", note:"A guard, Alexander Zaïd, finds the catacombs in 1936, and Benjamin Mazar begins excavations; Moshav Beit Sheʿarim is founded nearby the same year (to anchor)."},
  {name:"National park", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"Excavations go on; a national park and, from 2015, a World Heritage Site (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "Jerome's Chronicle records that Gallus put down a Jewish revolt and burnt Diocaesarea (Sepphoris), Tiberias, Diospolis (Lod) and very many towns.", shows:"A Latin chronicle written by Jerome about 380, a generation later. It does not name Beit Sheʿarim: the link rests on the excavators' reading of the burnt layer and its coins, which others dispute.", "quote": "Gallus Judaeos qui interfectis per noctem militibus arma ad rebellandum invaserant oppressit caesis multis hominum milibus usque ad innoxiam aetatem et civitates eorum Diocaesariam Tiberiadem et Diospolim plurimaque oppida igni tradidit.", "trans": "Gallus crushed the Jews, who after killing the soldiers by night had taken possession of arms in order to rebel, with the slaughter of many thousands of men, even up to those of innocent years, and turned over to fire their cities, Diocaesaria, Tiberias and Diospolis, and very many towns.", "where": "Jerome, Chronicle, year 352 in the edition (ed. J. K. Fotheringham, Oxford 1905, pp. 320–321; translation R. Pearse et al., 2005, tertullian.org).", "also": [{"claim": "THE PRESENT EXCAVATOR, 2021.", "quote": "it is impossible to determine the exact date and circumstances of the town’s destruction and decline in the mid-fourth century CE.", "where": "Adi Erlich, ‘Horbat Bet Sheʿarim’, Hadashot Arkheologiyot 133 (2021). In 2018 (ASOR, The Ancient Near East Today 6/2) she wrote: ‘perhaps by the 363 CE earthquake’."}], "more": ["Benjamin Mazar, Beth Sheʿarim vol. 1 (1973), pp. 3, 6, 19: a hoard of about 1,200 coins in the burnt layer, Gallus, 352. Avigad and Mazar, New Encyclopedia of Archaeological Excavations (1993), vol. 1: Gallus, 351.", "Kenneth W. Russell, ‘The Earthquake of May 19, A.D. 363’, BASOR 238 (1980), pp. 47–64, following Saul Lieberman (1946) and Jeremy Cohen (1976), who saw the revolt as limited."]};
PERIOD_ANCHORS[4] = {"site": "town", "status": "draft", "claim": "In 1925 the lands of al-Shaykh Burayk were bought from their Beirut owner, and the British expected the villagers to leave.", shows:"A British official's letter of 17 June 1925 about protecting the tombs: the villagers are still there, and he expects them to be gone. The tenants' own words have not been found; the two sides' 1930 statements on the Jezreel valley sales as a whole are below.", "quote": "I do not know how long these villagers will be there: all the land has been purchased by the Palestine Land Development Company", "where": "Haifa Governorate to Professor John Garstang, 17 June 1925 (Israel Antiquities Authority archive, file ATQ/2655, item 93343). On 21 July 1925 the District Commissioner wrote that the company had passed his request to ‘the Nahlat Yacob Coy. who have purchased the land’ (item 93346).", "also": [{"claim": "THE SELLER AND YEAR.", "quote": "Sheikh-Breik  40  50  1925  Do.", "where": "Shaw Commission, Minutes of Evidence (1930), Exhibit 71, p. 1074, list of villages sold by the Sursocks: 40 feddans, 50 families, sold 1925 by Alexander Sursock (‘Do.’); figures ‘approximate’."}, {"claim": "THE ARAB EXECUTIVE'S EVIDENCE, 1930, ON THE VALLEY SALES AS A WHOLE.", "quote": "the total number of Arab families who were displaced in consequence of these transactions was about 1,746", "where": "Shaw Commission report, Cmd. 3530 (1930), p. 118, recording Mr Farah for the Arab Executive; it quotes him that those displaced are ‘scattered all over’ because ‘nothing was left to live on’."}, {"claim": "THE ZIONIST EXECUTIVE'S EVIDENCE, SAME REPORT.", "quote": "the number of tenants who had to leave the land purchased by the Jewish organizations was between seven and eight hundred but, he added, nearly all of them remained in the same district and found other land which they could cultivate.", "where": "Shaw Commission report, Cmd. 3530 (1930), pp. 117–118, recording Dr Arthur Ruppin; he added that the land companies paid more than £30,000 in compensation though not legally obliged to."}], "more": ["Kenneth W. Stein, The Land Question in Palestine (1984), p. 60, Table 5, gives one row for the three villages: 59 tenants and £E3,314 compensation, from the Central Zionist Archives; the table does not say ‘evicted’.", "Jewish Agency, Land and Agricultural Development in Palestine (1930), p. 49: ‘Sheikh Abreikh’, founded 1925, 45 people, JNF land. A 1946 court judgment records the village lands as registered to the Keren Kayemet (IAA item 93470).", "Zochrot, ‘Sheikh Bureik’ (web page): the Sursuqs sold to the JNF ‘via Yehoshua Hankin’; Avneri, The Claim of Dispossession (1984), p. 122. Neither checked against a 1925 record."]};
const SITES = [
  {id:"town", at:[35.1292, 32.7038], side:"left", phases:[
    ...perPeriod(-100, 352, {name:"Beit Sheʿarim (town)", state:"active", blurb:"The town on the hill. Position approximate.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(352, 1517, {name:"Beit Sheʿarim (town)", state:"active", blurb:"Smaller later settlement. Position approximate.", known:"consensus", basis:"To cite."}),
    ...perPeriod(1517, 1926, {name:"al-Shaykh Burayk", state:"active", blurb:"The village on the hill. Position approximate.", known:"general", basis:"To anchor."}),
    ...perPeriod(1926, 2027, {name:"(al-Shaykh Burayk)", state:"ruin", blurb:"Site of the village. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"necropolis", at:[35.1287, 32.7032], side:"right", phases:[
    ...perPeriod(200, 352, {name:"Necropolis", state:"active", blurb:"The catacombs; marked at the Cave of Rabbi Judah (OpenStreetMap).", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(352, 2027, {name:"Necropolis", state:"ruin", blurb:"The catacombs; marked at the Cave of Rabbi Judah (OpenStreetMap).", known:"consensus", basis:"To cite."})
  ]},
  {id:"moshav", at:[35.1795, 32.6962], side:"right", phases:[
    ...perPeriod(1936, 2027, {name:"Moshav Beit Sheʿarim", state:"active", blurb:"Founded 1936. Position from OpenStreetMap.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-100, to:1517, name:"Beit Sheʿarim"},
  {from:1517, to:1926, name:"al-Shaykh Burayk"},
  {from:1926, to:2027, name:"Beit Sheʿarim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"בית שערים Beit Sheʿarim", lang:"Hebrew", when:"Roman period; today", anchor:"Mishnah / Talmud (to cite)."},
  {form:"Βησαρα Besara", lang:"Greek", when:"1st century", anchor:"Josephus, Life (to cite); identification likely."},
  {form:"الشيخ بريك al-Shaykh Burayk", lang:"Arabic", when:"Ottoman to 1920s", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "beit-shearim", name: "Beit Sheʿarim", title: "Beit Sheʿarim and al-Shaykh Burayk through time",
  tri: [{t:"בית שערים", lang:"he"}, {t:"الشيخ بريك", lang:"ar"}, {t:"Beit Sheʿarim"}],
  center: [35.130, 32.702], zoom: 14.6, start: 0.3,
  labelAt: [35.1290, 32.7055], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Besara? · Beit Sheʿarim · al-Shaykh Burayk"
});
})();
