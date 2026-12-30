// Montfort / Qalʿat al-Qurayn / Starkenberg: castle of the Teutonic Knights on a ridge above Wadi al-Qarn (Nahal Kziv),
// Western Galilee. Built from about 1226 on land the Order bought in 1220; taken by Baybars in June 1271 after a siege, the
// garrison leaving under terms (on the card: a garrison, not a people) and the castle slighted; a ruin; dug by the
// Metropolitan Museum in 1926. No removal stop. Started 29 Dec 2026 (first lean pass, city pipeline). Claude research 30 Dec 2026: 1271 anchored
// (Ibn ʿAbd al-Ẓāhir; Templar of Tyre).
(function(){

const STOPS = [
  {name:"Frankish estate", from:1187, to:1226, ruler:"The Kingdom of Jerusalem (from 1192 its Acre-based second kingdom)", tint:"#e5c686", note:"The ridge lies in a Frankish estate of the de Milly family, which the Teutonic Knights buy in 1220 (to anchor)."},
  {name:"Teutonic castle", from:1226, to:1271, ruler:"The Teutonic Order (Kingdom of Jerusalem)", tint:"#e5c686", note:"The Teutonic Knights build their castle on the ridge, calling it Starkenberg, Montfort in French; it is their seat in the East and holds their archive and treasury (to anchor). Baybars' army attacks the area in 1266 (to anchor)."},
  {name:"1271", from:1271, to:1272, exact:true, event:true, ruler:"The Mamluks (Baybars)", tint:"#d8a898", note:"In June 1271 Baybars besieges Montfort. By his secretary Ibn ʿAbd al-Ẓāhir's account, the suburb and the barbican fall in the first days of Dhū al-Qaʿda 669, the walls are mined, and the defenders agree to leave without money or arms; they are escorted to Acre, and the castle is pulled down within the month. The Frankish Templar of Tyre dates the surrender to 12 June, with their lives spared."},
  {name:"Ruin", from:1272, to:1926, ruler:"The Mamluks, the Ottoman Empire, then the British Mandate", tint:"#cdb8a2", note:"The ruin on its ridge, called Qalʿat al-Qurayn, \"castle of the little horn\" (to anchor); 19th-century surveyors describe it (to anchor)."},
  {name:"Excavated", from:1926, to:1948, exactTo:true, ruler:"The British Mandate", tint:"#d8b4b4", note:"In 1926 the Metropolitan Museum of Art, New York, digs at Montfort under Bashford Dean; finds go to New York and Jerusalem (to anchor)."},
  {name:"Nature reserve", from:1948, to:2026, exactFrom:true, ruler:"Israel", tint:"#b4c6e0", note:"The ruin stands in the Nahal Kziv nature reserve; new excavations and conservation work go on (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "castle", "status": "draft", "claim": "In June 1271 (Dhū al-Qaʿda 669) Baybars takes Montfort after a short siege; the garrison leaves under terms, without money or arms, and is taken to Acre, and the castle is pulled down.", shows:"Both sides of the siege in their own words: the sultan's secretary Ibn ʿAbd al-Ẓāhir, who says he wrote the safe-conduct himself, and the Frankish chronicle of the Templar of Tyre. They agree on surrender with lives spared; the Arabic adds the terms and the razing.", "quote": "وفي مستهل ذي القعدة ملك الربض ، وفي ثانيه أخذت الباشورة ، وأخذت النقوب في السور ، وشرط للحجارين عن كل حجر ألف درهم واشتد القتال [ وحضر رسلهم ] وتقرر خروجهم ، وتوجيههم حيث شاءوا ، وأنهم لا يستصحبون مالا ولا سلاحا.", "rtl": true, "trans": "At the start of Dhū al-Qaʿda he took the suburb, and on the second of the month the barbican was taken; mines were dug under the wall, and he promised the stone-cutters a thousand dirhams for every stone, and the fighting grew fierce. [Their envoys came,] and it was settled that they would come out and be sent wherever they wished, taking with them neither money nor weapons.", "transNote": "AI translation (Claude)", "where": "Ibn ʿAbd al-Ẓāhir, al-Rawḍ al-zāhir fī sīrat al-Malik al-Ẓāhir, chapter ‘The conquest of al-Qurayn’ (OpenITI digital text; vol. 1 p. 386 of the printed edition, probably al-Khuwayṭir, Riyadh 1976, by OpenITI's page markers; printed page not seen). The same passage: ‘the author of the biography said: “I wrote the safe-conduct at the sultan's direction”’; the emir Badr al-Dīn Baysarī escorted them to Acre; the sultan ordered the castle pulled down, and the demolition was finished on 24 Dhū al-Qaʿda. He calls it a castle of the ‘Hospitallers of the Armenians’ (that is, the Germans). Arabic from the digital text, translated by AI; not yet checked by a native reader.", "also": [{"claim": "THE TEMPLAR OF TYRE (FRANKISH CHRONICLE).", "quote": "En cel an, asega le soudan Monfort des Alemans, .j. chastyau bien pres d'Acre, & le prist a .xij. jours dou mois de jun a fiance, sauve lor vies, & a .xvj. jours de junet mena les gens devant Acre, & les laissa aler", "rtl": "", "trans": "In that year the sultan besieged Montfort of the Germans, a castle very near Acre, and took it on the 12th day of the month of June on terms, their lives spared; and on the 16th day of July he led the people before Acre and let them go.", "transNote": "AI translation (Claude)", "where": "Les Gestes des Chiprois, ed. Gaston Raynaud (Geneva, 1887), §378, pp. 199–200 (archive.org scan; the scan prints the long s, normalised here). ‘junet’ is July in this French; the Arabic has the garrison escorted to Acre straight after the surrender, so the second date may be a slip (to check)."}], "more": ["The two dates agree closely: 1 Dhū al-Qaʿda 669 fell about 11 June 1271 (calendar conversion, Claude), against the Templar of Tyre's 12 June for the surrender.", "Only the garrison and those inside the castle left; no source read here tells of a village population removed. Captives and garrisons go on the card, not a stop of their own.", "Al-Maqrīzī's account (al-Sulūk) and the charters of the Order's purchase of the land in 1220 (Strehlke, Tabulae ordinis Theutonici, 1869) are still to be read."]};
const SITES = [
  {id:"castle", at:[35.2266, 33.0444], side:"right", phases:[
    ...perPeriod(1226, 1272, {name:"Montfort (Starkenberg)", state:"active", blurb:"The Teutonic castle on its ridge. Position: OpenStreetMap way 29990335.", known:"consensus", basis:"Frankish charters and excavations (to cite)."}),
    ...perPeriod(1272, 2027, {name:"Montfort (Qalʿat al-Qurayn)", state:"ruin", blurb:"The ruined castle. Position: OpenStreetMap way 29990335.", known:"consensus", basis:"Surveys and excavations (to cite)."})
  ]},
  {id:"ridge", at:[35.2266, 33.0444], side:"left", phases:[
    ...perPeriod(1187, 1226, {name:"Ridge above Wadi al-Qarn", state:"active", blurb:"Before the castle. Position: OpenStreetMap way 29990335.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:1187, to:1272, name:"Montfort"},
  {from:1272, to:1948, name:"Qalʿat al-Qurayn (Montfort)"},
  {from:1948, to:2027, name:"Montfort"}
];

const EXTENTS = [];

const NAMES = [
  {form:"Starkenberg", lang:"German", when:"Teutonic Order, 13th century", anchor:"To cite."},
  {form:"Montfort", lang:"French/Latin", when:"13th century", anchor:"To cite."},
  {form:"قلعة القرين Qalʿat al-Qurayn", lang:"Arabic", when:"Mamluk period to today", anchor:"To cite."},
  {form:"מבצר מונפור Mivtzar Monfor", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "montfort", name: "Montfort", title: "Montfort through time",
  tri: [{t:"מונפור", lang:"he"}, {t:"قلعة القرين", lang:"ar"}, {t:"Montfort"}],
  center: [35.2266, 33.0444], zoom: 14.5, start: 0.3,
  labelAt: [35.2266, 33.0470], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Montfort · Starkenberg · Qalʿat al-Qurayn · מונפור · قلعة القرين"
});
})();
