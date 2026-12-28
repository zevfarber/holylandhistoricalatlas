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
  {name:"Ottoman", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#c9d6a6", note:"Khirbat Bayt Ilfa keeps an old name of the place. When Victor Guérin passes in 1870 it is a small Arab village, entirely abandoned; the British survey of the 1870s finds only ruins."},
  {name:"British, before the kibbutz", from:1917, to:1922, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The Sursock family of Beirut, absentee owners, sell the lands of Jalud and Tel el-Fer in the Harod valley in 1921, and the Jewish National Fund settles groups there in 1922. Kenneth Stein calls this the Nuris block."},
  {name:"c. 1922", from:1922, to:1923, exact:false, ruler:"British Mandate", tint:"#d6c2a0", note:"The Arab tenants who worked the sold lands leave, most with compensation that the law did not then require; some stay for a time on leases (Stein). How many were displaced, and whether they were cut off, is told differently by the two sides before the Shaw Commission in 1929–30. No source names the cultivators of these particular fields."},
  {name:"Kibbutz", from:1923, to:1948, ruler:"British Mandate", tint:"#b4c6e0", note:"Heftziba is founded in 1922 by settlers from Czechoslovakia and Germany (to anchor). In 1928–29 its members, digging a channel, find the mosaic floor of the Beth Alpha synagogue, excavated by Eleazar Sukenik (to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"British Mandate, then Israel", tint:"#d6c2a0", note:"Qumya, the Arab village to the west on whose land Ein Harod stands, is emptied of its people in 1948 (to anchor). When and how is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"In February 1949, Benny Morris writes, 1,000 dunams of Ṣaffūriya's land go to Heftziba; Ṣaffūriya's last remaining people were expelled in January 1949 (see Sepphoris). The allocation document is still to be found. The synagogue is a national park. Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "bayt-ilfa", "status": "draft", shows:"Victor Guérin saw an abandoned Arab village in 1870, its houses half collapsed.", "claim": "Victor Guérin, who travelled the land in 1870, found Khirbat Bayt Ilfa already an empty village.", "quote": "C'est un petit village arabe entièrement abandonné et dont les maisons bâties en menus matériaux et en pisé, sont à moitié renversées.", "trans": "It is a small Arab village, entirely abandoned, whose houses, built of small materials and of mud brick, are half collapsed.", "transNote": "AI translation", "where": "Victor Guérin (spring 1870), as quoted by E. L. Sukenik, The Ancient Synagogue of Beth Alpha (Jerusalem/Oxford 1932), p. 9 (archive.org).", "more": ["Conder and Kitchener, Survey of Western Palestine, Memoirs II (1882), p. 121: ‘Khŭrbet Beit Ilfa … Foundations of buildings and walls.’ The 1922 census lists no village of that name."]};
PERIOD_ANCHORS[3] = {"site": "bayt-ilfa", "status": "draft", shows:"The synagogue's excavator records that the land was bought from the Sursock family in 1921 and that two groups of settlers came in 1922.", "claim": "The excavator of the synagogue, writing in 1932, records the purchase from the Sursock family.", "quote": "In 1921 the Jewish National Fund acquired this land from the Sursock family of Beyrut, and in 1922 two Groups (Q'vutzoth) were stationed there, and they still cultivate the site.", "where": "E. L. Sukenik, The Ancient Synagogue of Beth Alpha (1932), p. 10.", "more": ["Shaw Commission, Minutes of Evidence, Exhibit 71, p. 1074 (list submitted by the Arab side): ‘Jalud and Tel-el-Fer’, about 30,000 dunams, 280 families, sold 1921 by Najeeb and Albert Sursock. Kenneth W. Stein, The Land Question in Palestine 1917–1939 (1984), pp. 56–57, gives the ‘Nuris block’ of 27,018 dunams with 38 tenant families; that the two are the same sale is likely but not stated in a primary source."]};
PERIOD_ANCHORS[4] = {"site": "bayt-ilfa", "status": "draft", "contested": true, shows:"Arthur Ruppin counted seven to eight hundred tenants who had to leave in all the valley's sales. The Arab side counted 1,746 families, about 8,730 people. The British commission laid no blame on the companies.", "claim": "Before the Shaw Commission the two sides described the tenants of all the Sursock sales in the valley, 1921–25, differently.", "quote": "the number of tenants who had to leave the land purchased by the Jewish organizations was between seven and eight hundred but, he added, nearly all of them remained in the same district and found other land which they could cultivate.", "where": "Arthur Ruppin, for the Palestine Zionist Executive, as summarised in the Report of the Commission on the Palestine Disturbances of August 1929 (Shaw Report), Cmd. 3530 (1930), p. 118.", "also": [{"claim": "FOR THE ARAB EXECUTIVE, Mr Farah.", "quote": "the total number of Arab families who were displaced in consequence of these transactions was about 1,746 and the number of persons affected, on the basis of five per family, was about 8,730.", "where": "Shaw Report, p. 118; Farah adds that others are ‘scattered all over’, since ‘nothing was left to live on’."}, {"claim": "THE COMMISSION.", "quote": "We think that the Jewish companies are not open to any criticism in respect of these transactions.", "where": "Shaw Report, p. 118; Ruppin said the companies paid ‘more than £30,000’ in compensation they were not legally obliged to pay."}], "more": ["Hope Simpson report, Cmd. 3686 (1930), ch. V: ‘of 688 Arab families which cultivated in the villages in the Vale of Esdraelon which were purchased and occupied by the Jews, only 379 are now cultivating the land.’ None of these sources names Bayt Ilfa or Nuris."]};

const SITES = [
  {id:"synagogue", at:[35.42736, 32.51860], side:"right", phases:[
    ...perPeriod(324, 640, {name:"Beth Alpha synagogue", state:"active", blurb:"The synagogue and its mosaic floor. Position: OpenStreetMap.", known:"consensus", basis:"Sukenik's excavation (to cite)."}),
    ...perPeriod(640, 1929, {name:"Beth Alpha synagogue (buried)", state:"ruin", blurb:"The floor lies buried until 1928. Position: OpenStreetMap.", known:"consensus", basis:"To anchor."}),
    ...perPeriod(1929, 2027, {name:"Beth Alpha synagogue", state:"ruin", blurb:"Found by Heftziba's members in 1928–29; a national park. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]},
  {id:"bayt-ilfa", at:[35.4312, 32.5160], side:"right", phases:[
    ...perPeriod(1517, 1923, {name:"Khirbat Bayt Ilfa", state:"ruin", blurb:"Abandoned village and ruin by 1870 (Guérin). Position approximate, just north of the Beth Alpha synagogue.", known:"consensus", basis:"Guérin 1870, quoted by Sukenik 1932, p. 9; SWP II p. 121."})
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
