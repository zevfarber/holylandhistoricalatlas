// Khirbet Qeiyafa, a fortified hilltop town above the Elah valley, excavated by Yosef Garfinkel and Saar Ganor (2007–13),
// the "Elah Fortress". Its date, who built it and its ancient name are all debated. Label plain "Khirbet Qeiyafa" (Zev, 29 Dec:
// every identification very tentative); the card lists each proposal by holder. Started 2 Jan 2027 (first lean pass, city
// pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Fortified town", from:-1020, to:-970, ruler:"Debated: early Judah, a highland polity, or a Canaanite or Philistine-border town (to anchor)", tint:"#d9c38f", note:"A short-lived town with a casemate wall and two gates, of the late 11th or early 10th century BCE by its excavators' radiocarbon dates (Garfinkel and Ganor, to anchor). An ink inscription on a potsherd (the Qeiyafa ostracon) was found here; its reading is debated. Who built the town is debated: Garfinkel ties it to the kingdom of Judah; Finkelstein and Fantalkin to a highland polity, perhaps north Israelite; Singer-Avitz dates it to late Iron I (holders to check). Proposed ancient names, each tentative: Shaʿarayim (Garfinkel and Ganor); Netaʿim (Galil); Adithaim (Dagan); the ‘camp’ of Saul's army in 1 Samuel 17:20 (Levin); Naʾaman argues against Shaʿarayim (holders to check)."},
  {name:"Abandoned", from:-970, to:-400, ruler:"Judah, then Babylon and Persia", tint:"#cdb8a2", note:"The town is abandoned or destroyed after a short life (excavators, to anchor); the hill lies empty for centuries."},
  {name:"Later settlement", from:-400, to:700, ruler:"Persia, the Hellenistic kingdoms, Rome, Byzantium", tint:"#cdb8a2", note:"Later buildings on the hill, of the Persian and Hellenistic periods and later (excavations, to anchor)."},
  {name:"Today", from:1948, to:2026, ruler:"Israel", tint:"#b4c6e0", note:"An excavated ruin above the Elah valley, near Beit Shemesh (general knowledge). Popular culture and memory, including the valley as the setting of David and Goliath (to anchor)."}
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
  {id:"site", at:[34.9574, 31.6964], side:"left", phases:[
    ...perPeriod(-1020, -970, {name:"Khirbet Qeiyafa", state:"active", blurb:"The fortified town. Proposed ancient names, all tentative: Shaʿarayim, Netaʿim, Adithaim, or Saul's camp. Position: OpenStreetMap node 2365417887.", known:"consensus", basis:"Garfinkel and Ganor's excavations (to cite); date and builders debated."}),
    ...perPeriod(-970, 700, {name:"Khirbet Qeiyafa", state:"ruin", blurb:"The ruin, with later buildings at times. Position: OpenStreetMap node 2365417887.", known:"consensus", basis:"Excavations (to cite)."}),
    ...perPeriod(1948, 2027, {name:"Khirbet Qeiyafa", state:"ruin", blurb:"The excavated site. Position: OpenStreetMap node 2365417887.", known:"general", basis:"General knowledge."})
  ]}
];

const CITY_NAMES = [
  {from:-1020, to:2027, name:"Khirbet Qeiyafa"}
];

const EXTENTS = [];

const NAMES = [
  {form:"חורבת קייאפה Ḥorbat Qeiyafa", lang:"Hebrew", when:"today", anchor:"To cite."},
  {form:"خربة قيافة Khirbat Qiyāfa", lang:"Arabic", when:"the Arabic name of the ruin", anchor:"To cite."},
  {form:"Elah Fortress", lang:"English", when:"the excavators' name", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "khirbet-qeiyafa", name: "Khirbet Qeiyafa", title: "Khirbet Qeiyafa through time",
  tri: [{t:"חורבת קייאפה", lang:"he"}, {t:"خربة قيافة", lang:"ar"}, {t:"Khirbet Qeiyafa"}],
  center: [34.9574, 31.6964], zoom: 14, start: 0.1,
  labelAt: [34.9574, 31.6990], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Khirbet Qeiyafa · Elah Fortress · חורבת קייאפה · خربة قيافة"
});
})();
