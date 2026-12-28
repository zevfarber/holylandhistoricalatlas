// Beth-Shemesh / Tel Beit Shemesh: the Bronze and Iron Age town on the border of Judah and Philistia, its Byzantine
// monastery, the village of ʿAyn Shams, the villages around it emptied in 1948 (Dayr Abān, Bayt Jiz, Ishwaʿ, Islin among
// them, to check), and the Israeli town founded in 1950. Started 20 Dec 2026 (first lean pass, city pipeline; Zev's
// request, 15 Dec). Hard items in brief beit-shemesh: 1948 (bare frame until each side is anchored), 701 BCE (whether a
// removal touched Beth-Shemesh), 2 Kgs 14 battle. Routine items in beit-shemesh-routine (HELD). Positions: town and Dayr
// Abān from OpenStreetMap; the tel placed by eye (approximate). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Canaanite town", from:-1750, to:-1150, ruler:"Local rulers, under Egypt in the Late Bronze Age", tint:"#e2c79b", note:"A walled town stands on the mound above the Sorek valley in the Middle and Late Bronze Ages (excavations, to anchor)."},
  {name:"Iron Age town", from:-1150, to:-701, ruler:"Not known, then the kingdom of Judah", tint:"#cba3b3", note:"A town on the border between the Judahite hills and Philistia. The Bible tells of the Ark brought back here from the Philistines (1 Samuel 6) and of a battle here between Amaziah of Judah and Jehoash of Israel (2 Kings 14) (to quote); scholarship has no firm date for the sources of these books, and suggested dates range widely. A large water reservoir is cut in the rock (to anchor)."},
  {name:"701 BCE", from:-701, to:-700, exact:false, ruler:"Assyria", tint:"#d6c2a0", note:"The excavators write that Sennacherib destroyed the town in his campaign against Judah in 701 BCE and that it was abandoned; the entrance to its water reservoir was blocked with tons of earth, in their reading to keep the town abandoned. His annals claim tens of thousands of people taken away from Judah; Beth-Shemesh is not named in them as far as is known here."},
  {name:"Small settlement", from:-700, to:324, ruler:"Judah, Babylon, Persia, the Hellenistic kingdoms, the Hasmoneans, then Rome", tint:"#d8b4b4", note:"The excavators report that some Judahite families came back in the 7th century BCE, refurbished the reservoir and lived nearby for a while; otherwise what stood on the mound in these centuries is still being researched."},
  {name:"Byzantine monastery", from:324, to:640, ruler:"The Eastern Roman (Byzantine) Empire", tint:"#c5b1d8", note:"A monastery is built on the mound (to anchor)."},
  {name:"ʿAyn Shams and the villages", from:640, to:1917, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, then the Ottomans", tint:"#cdb8a2", note:"The village of ʿAyn Shams, ‘spring of the sun’, keeps the old name by the mound (when it began is to anchor). Villages such as Dayr Abān, Bayt Jiz and Islin stand around the valley."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"Excavations on the tel (D. Mackenzie 1911–12, E. Grant 1928–33, to anchor). The villages of the area are counted in the Mandate statistics (figures to anchor)."},
  {name:"1948", from:1948, to:1949, exact:true, ruler:"Contested, then Israel", tint:"#d6c2a0", note:"The Arab villages around Beth-Shemesh, among them Dayr Abān, Ṣarʿa, ʿArtuf and Islin, are emptied of their people in 1948 (to anchor). When and how is contested; each side's account is being gathered, and nothing more is shown until every side is anchored."},
  {name:"Israel", from:1949, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"The Israeli town of Beit Shemesh is founded in 1950 (to anchor). The tel is excavated again from 1990 (S. Bunimovitz and Z. Lederman, to anchor). Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "tel", "status": "draft", shows:"The excavators write that Sennacherib destroyed the town in 701 BCE and that it was then abandoned.", "claim": "The Tel Aviv University expedition writes that Sennacherib destroyed the town in 701 BCE and that it was then abandoned.", "quote": "destroyed by the Assyrian king Sennacherib in his campaign against Judah in 701 BCE and abandoned", "where": "Tel Aviv University, Institute of Archaeology, ‘Beth-Shemesh’ (excavation page, S. Bunimovitz and Z. Lederman), https://en-humanities.tau.ac.il/beth-shemesh (read 22 December 2026).", "more": ["The same page says the entrance to the reservoir was blocked with some 150 tons of earth and debris, and that some families returned in the 7th century BCE. The excavators' final publication is still being researched (full citation to come).", "The excavators' page places the blocking of the reservoir and the town's final ruin after a 7th-century return, not in 701 itself.", "The reading is debated: Alexander Fantalkin (Tel Aviv 31, 2004, p. 245) dates the final destruction to the Babylonian horizon of the late 7th–early 6th century; Israel Finkelstein and Nadav Naʾaman (2004, as cited by Fantalkin) find the evidence for a destruction by Sennacherib ‘meagre at best’; Lily Singer-Avitz and Yehuda Govrin (Levant, 2026) argue from new excavations east of the tel for continuity of settlement rather than abandonment. No Sennacherib inscription names Beth-Shemesh."]};

PERIOD_ANCHORS[6] = {"site": "deir-aban", "status": "draft", shows:"The figures of 1945 count six Arab villages around today's city. Dayr Abān was the largest, with 2,100 people.", "claim": "The Mandate's Village Statistics of 1945 count 2,100 people at Dayr Abān, 350 at ʿArtuf, 340 at Ṣarʿa, 430 at Dayr Rāfāt, 620 at Ishwaʿ and 260 at Islin.", "where": "Village Statistics 1945, Jerusalem sub-district, as reprinted in S. Hadawi, Village Statistics 1945 (1970), pp. 56–58."};

const SITES = [
  {id:"tel", at:[34.97474, 31.75062], side:"left", phases:[
    ...perPeriod(-1750, -701, {name:"Beth-Shemesh (Tel Beit Shemesh)", state:"active", blurb:"The walled town on the mound. Position approximate.", known:"consensus", basis:"Excavations of Mackenzie, Grant and Wright, Bunimovitz and Lederman (to cite)."}),
    ...perPeriod(-701, 324, {name:"Tel Beit Shemesh", state:"ruin", blurb:"Not known here what stood on the mound in these centuries.", known:"consensus", basis:"To cite."}),
    ...perPeriod(324, 640, {name:"Tel Beit Shemesh (monastery)", state:"active", blurb:"A Byzantine monastery on the mound.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(640, 1949, {name:"ʿAyn Shams (village by the tel)", state:"active", blurb:"Village by the mound keeping the old name.", known:"consensus", basis:"Survey of Western Palestine (to cite)."}),
    ...perPeriod(1949, 2027, {name:"Tel Beit Shemesh (excavated mound)", state:"ruin", blurb:"Excavated from 1990.", known:"general", basis:"General knowledge."})
  ]},
  {id:"deir-aban", at:[35.01085, 31.74354], side:"right", phases:[
    ...perPeriod(640, 1948, {name:"Dayr Abān", state:"active", blurb:"Arab village east of the tel. Position: OpenStreetMap (ruins).", known:"consensus", basis:"Mandate records (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Dayr Abān (emptied 1948)", state:"ruin", blurb:"See the 1948 stop.", known:"consensus", basis:"To anchor."})
  ]},
  {id:"town", at:[34.98868, 31.74621], side:"right", phases:[
    ...perPeriod(1949, 2027, {name:"Beit Shemesh (town)", state:"active", blurb:"Israeli town founded in 1950. Position: OpenStreetMap.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-1750, to:-700, name:"Beth-Shemesh"},
  {from:-700, to:640, name:"Beth-Shemesh (mound)"},
  {from:640, to:1949, name:"ʿAyn Shams"},
  {from:1949, to:2027, name:"Beit Shemesh"}
];

const EXTENTS = [];

const NAMES = [
  {form:"בֵּית שֶׁמֶשׁ Beth-Shemesh", lang:"Biblical Hebrew", when:"Bible", anchor:"‘House of the sun’; Joshua 15:10, 1 Samuel 6 (to quote)."},
  {form:"عين شمس ʿAyn Shams", lang:"Arabic", when:"Medieval to 1948", anchor:"‘Spring of the sun’ (to cite)."},
  {form:"בית שמש Beit Shemesh", lang:"Hebrew", when:"From 1950", anchor:"General knowledge."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "beit-shemesh", name: "Beit Shemesh", title: "Beit Shemesh through time",
  tri: [{t:"בית שמש", lang:"he"}, {t:"بيت شيمش", lang:"ar"}, {t:"Beit Shemesh"}],
  center: [34.9920, 31.7480], zoom: 12.6, start: 0.1, mapAt: [34.9755, 31.7515],
  labelAt: [34.9800, 31.7560], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Beth-Shemesh · ʿAyn Shams · Beit Shemesh"
});
})();
