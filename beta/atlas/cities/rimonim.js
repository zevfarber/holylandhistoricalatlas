// Rimonim, on the eastern ridge of the Benjamin hills above the Jordan valley rift, between Rammun and Taybeh:
// an Israeli settlement founded in 1977. The land is given in each side's own words once anchored. Bedouin of the
// area and any removal: brief asks (own exact stop if any).
// Started 31 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Village lands", from:1517, to:1967, ruler:"The Ottoman Empire, the British Mandate, then Jordan (from 1948)", tint:"#cdb8a2", note:"Grazing land on the eastern slopes, between the villages of Rammun and Taybeh, used by villagers and Bedouin (which, to anchor)."},
  {name:"Israeli military rule", from:1967, to:1977, exactFrom:true, ruler:"Israel (military government)", tint:"#c9c0d8", note:"In June 1967 Israel takes the West Bank; the ridge comes under Israeli military rule (to anchor)."},
  {name:"Settlement", from:1977, to:2026, exactFrom:true, ruler:"Israel (military government, then Civil Administration); Area C from 1995", tint:"#c9c0d8", note:"In 1977 an Israeli Nahal army outpost is set up on the ridge, approved by the government the year before; it becomes a civilian settlement in 1980 (to anchor). A Palestinian research institute counts 393 dunums taken from Taybeh for it, and a Palestinian land project places it on Rammun's land. The settlers' own account and the legal basis of the land are still being researched. Popular culture and memory, on every side (to anchor)."}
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
PERIOD_ANCHORS[2] = {"site": "town", "status": "draft", "claim": "Rimonim is set up on land of the Palestinian villages around it; a Palestinian research institute counts the land taken from Taybeh, and Israel's government had approved a new site on this ridge the summer before.", "shows": "A Palestinian research institute's count of the land taken from Taybeh for Rimonim.", "quote": "Israeli Occupation Authorities confiscated 415 dunums of land in Et Taiyiba town for the construction of Rimmonim Israeli settlement on the town‟s eastern lands and Ofra Israeli settlement west of the town", "where": "Applied Research Institute–Jerusalem (ARIJ), ‘Et Taiyiba Town Profile (including Badiw al Mu’arrajat Locality)’ (2012), p. 21; its Table 13 gives Rimmonim, built 1977, 393 dunums (source ARIJ-GIS, 2011). Spelling as printed.", "also": [{"claim": "ISRAEL'S GOVERNMENT, JUNE 1976, AS A NEWS AGENCY REPORTED IT.", "shows": "A Jewish news agency's report of the government's approval of two new sites on the eastern edge of Samaria; it does not name them.", "quote": "The government approved two new settlement sites today, both on the eastern fringe of the Samaria region of the West Bank. One is in the Jordan Valley and the other in the hills overlooking the Jordan rift.", "where": "Jewish Telegraphic Agency, Daily News Bulletin, 30 June 1976 (page not checked). That the hill site was Rimonim is said by Hebrew Wikipedia, citing Maariv, 30 June 1976 (not seen); the Nahal outpost's founding in February 1977 is reported in Maariv, 17 February 1977 (not seen)."}, {"claim": "A PALESTINIAN LAND-MONITORING PROJECT, 2020.", "shows": "The same institute's land project describing Rimonim as standing on Rammun's land and new outposts beside it.", "quote": "At-Taybeh is surrounded by Deir Jarir (north) , Silwad (west) , Al-Mu’arejat (east) , and blocked by “Kokhav Hashaher” and “Rimonim” east on Rammun village lands.", "where": "ARIJ / Land Research Center, POICA, ‘New outpost constructed on At-Taybeh lands north Ramallah’, 29 February 2020 (spacing as printed). It quotes ʿAhed al-Kaʿabneh of the ʿArab al-Kaʿabneh Bedouin community on outposts set up near Rimonim in 2019."}], "more": ["Still to be found in their own words: the settlers' own account of the founding (Maariv, 17 February 1977; the regional council's page), the legal basis of the land (a seizure order or state-land declaration, with number), and Rammun's own figures. Whether any Bedouin family was moved from the site itself is not yet known.", "ARIJ 2012 profile: http://vprofile.arij.org/ramallah/pdfs/vprofile/Et%20Taiyiba_en.pdf", "JTA: https://www.jta.org/archive/2-new-settlement-sites-approved", "POICA: https://poica.org/2020/01/new-outpost-constructed-on-at-taybeh-lands-north-ramallah/"]};

const SITES = [
  {id:"town", at:[35.3401, 31.9345], side:"right", phases:[
    ...perPeriod(1977, 2027, {name:"Rimonim", state:"active", blurb:"The settlement. Position: OpenStreetMap way 542264081.", known:"general", basis:"General knowledge."})
  ]},
  {id:"land", at:[35.3401, 31.9345], side:"left", phases:[
    ...perPeriod(1517, 1977, {name:"(no village yet)", state:"active", blurb:"Grazing land between Rammun and Taybeh. Position: OpenStreetMap way 542264081.", known:"consensus", basis:"Ottoman, Mandate and Jordanian records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1977, to:2027, name:"Rimonim"}
];

const EXTENTS = [];

const NAMES = [
  {form:"רימונים Rimonim", lang:"Hebrew", when:"1977 to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "rimonim", name: "Rimonim", title: "Rimonim through time",
  tri: [{t:"רימונים", lang:"he"}, {t:"ريمونيم", lang:"ar"}, {t:"Rimonim"}],
  center: [35.3401, 31.9345], zoom: 14, start: 0.5,
  labelAt: [35.3401, 31.9368], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Rimonim · רימונים"
});
})();
