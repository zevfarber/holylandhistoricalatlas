// Montfort / Qalʿat al-Qurayn / Starkenberg: castle of the Teutonic Knights on a ridge above Wadi al-Qarn (Nahal Kziv),
// Western Galilee. Built from about 1226 on land the Order bought in 1220; taken by Baybars in June 1271 after a siege, the
// garrison leaving under terms (on the card: a garrison, not a people) and the castle slighted; a ruin; dug by the
// Metropolitan Museum in 1926. No removal stop. Started 29 Dec 2026 (first lean pass, city pipeline). Claude research 30 Dec 2026: 1271 anchored
// (Ibn ʿAbd al-Ẓāhir; Templar of Tyre).
(function(){

const STOPS = [
  {name:"Frankish estate", from:1187, to:1226, ruler:"The Kingdom of Jerusalem (from 1192 its Acre-based second kingdom)", tint:"#e5c686", note:"The ridge lies in a Frankish estate inherited from Count Joscelin; in 1220 the Teutonic Knights buy his daughter Beatrice's share from her and her husband, Count Otto of Henneberg."},
  {name:"Teutonic castle", from:1226, to:1271, ruler:"The Teutonic Order (Kingdom of Jerusalem)", tint:"#e5c686", note:"The Teutonic Knights build their castle on the ridge, calling it Starkenberg, Montfort in French; it is their seat in the East and holds their archive and treasury (to anchor). Baybars' army attacks the area in 1266 (to anchor)."},
  {name:"1271", from:1271, to:1272, exact:true, event:true, ruler:"The Mamluks (Baybars)", tint:"#d8a898", note:"In June 1271 Baybars besieges Montfort. By his secretary Ibn ʿAbd al-Ẓāhir's account, the suburb and the barbican fall in the first days of Dhū al-Qaʿda 669, the walls are mined, and the defenders agree to leave without money or arms; they are escorted to Acre, and the castle is pulled down, the work finished on 24 Dhū al-Qaʿda (about 4 July). The Frankish Templar of Tyre dates the surrender to 12 June, with their lives spared."},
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

PERIOD_ANCHORS[2] = {"site": "castle", "status": "draft", "claim": "In June 1271 (Dhū al-Qaʿda 669) Baybars takes Montfort after a short siege; the garrison leaves under terms, without money or arms, and is taken to Acre, and the castle is pulled down.", shows:"Both sides of the siege in their own words: the sultan's secretary Ibn ʿAbd al-Ẓāhir, whose text says ‘I wrote the safe-conduct’, and the Frankish chronicle of the Templar of Tyre. They agree on surrender with lives spared; the Arabic adds the terms and the razing.", "quote": "وفي مستهل ذي القعدة ملك الربض ، وفي ثانيه أخذت الباشورة ، وأخذت النقوب في السور ، وشرط للحجارين عن كل حجر ألف درهم واشتد القتال [ وحضر رسلهم ] وتقرر خروجهم ، وتوجيههم حيث شاءوا ، وأنهم لا يستصحبون مالا ولا سلاحا.", "rtl": true, "trans": "At the start of Dhū al-Qaʿda he took the suburb, and on the second of the month the barbican was taken; breaches were begun in the wall; a thousand dirhams were stipulated for the stone-cutters for every stone, and the fighting grew fierce. [Their envoys came,] and it was settled that they would come out and be sent wherever they wished, taking with them neither money nor weapons.", "transNote": "AI translation (Claude)", "where": "Ibn ʿAbd al-Ẓāhir, in the transmitted text of al-Rawḍ al-zāhir (whether this text is an abridgement by a later hand is disputed: al-Khuwayṭir holds it is his own, Ṣafwān al-Nāṣir an abridgement, perhaps by Ibn al-Qaysarānī; Tarek Sabraa and Gowaart Van den Bossche leave it open), al-Rawḍ al-zāhir fī sīrat al-Malik al-Ẓāhir, chapter ‘The conquest of al-Qurayn’ (OpenITI digital text; vol. 1 p. 386 of the printed edition, probably al-Khuwayṭir, Riyadh 1976, by OpenITI's page markers; printed page not seen). The same passage: ‘the author of the biography said: “I wrote the safe-conduct at the sultan's direction”’; the emir Badr al-Dīn Baysarī escorted them to Acre; the sultan ordered the castle pulled down, and the demolition was finished on 24 Dhū al-Qaʿda. He calls it a castle of the ‘Hospitallers of the Armenians’ (the French chronicle calls it the castle ‘of the Germans’). Arabic from the digital text, translated by AI; not yet checked by a native reader.", "also": [{"claim": "THE TEMPLAR OF TYRE (FRANKISH CHRONICLE).", "quote": "En cel an, asega le soudan Monfort des Alemans, .j. chastyau bien près d'Acre, & le prist à .xij. jours dou mois de jun à fiance, sauve lor vies, & à .xvj. jours de gunet mena les gens devant Acre, & les laissa aler", "rtl": "", "trans": "In that year the sultan besieged Montfort of the Germans, a castle very near Acre, and took it on the 12th day of the month of June on terms, their lives spared; and on the 16th day of July he led the people before Acre and let them go.", "transNote": "AI translation (Claude)", "where": "Les Gestes des Chiprois, ed. Gaston Raynaud (Geneva, 1887), §378, pp. 199–200 (archive.org scan; the scan prints the long s, normalised here). The editor's glossary (p. 348) lists this ‘gunet’ as July. The French sets the people's release beside the sultan's departure the next day; the Arabic tells of the escort to Acre before the razing, which it finishes on 24 Dhū al-Qaʿda (about 4 July). The two accounts differ on the date."}], "more": ["The dates agree closely: 2 Dhū al-Qaʿda 669, when the barbican falls in Ibn ʿAbd al-Ẓāhir and the castle is taken in al-Maqrīzī, is about 12 June 1271 (Julian, by calculation), the Templar of Tyre's day for the surrender.", "Only the garrison and those inside the castle left; no source read here tells of a village population removed. Captives and garrisons go on the card, not a stop of their own.", "Al-Maqrīzī, al-Sulūk (OpenITI digital text, vol. 2 p. 70 by its markers; printed page not seen): Baybars took it ‘on the second of Dhū al-Qaʿda’ and ‘demolished the castle on the twenty-fourth of Dhū al-Qaʿda’. Quatremère's French (1840, I/2 p. 87) has ‘ordered the demolition’ on the 24th.", "Ibn al-Furāt's account of 669 is still to be read."]};
PERIOD_ANCHORS[0] = {"site": "ridge", "status": "draft", "claim": "In May 1220 Count Otto of Henneberg, his wife Beatrice (daughter of the late Count Joscelin) and their son Otto sell her whole inheritance in the kingdom of Jerusalem to the Teutonic Knights.", shows:"The sale deed itself, as printed in the Order's charter book. It names the sellers and the price; it does not name Montfort.", "quote": "quod nos et uxor nostra, Beatrix nomine, Ioscelini comitis quondam filia, ac filius noster Otto unito penes nos consilio hospitali sancte Marie domus Theutonicorum in Ierusalem omnem hereditatem, quam ex progenitorum suorum successione uxor nostra predicta in regno Ierosolimitano possedit vel possidere debuit, diminutione qualibet remota pro septem milibus marcharum argenti et pro duobus milibus bisantiorum libere vendidimus.", "trans": "that we and our wife, Beatrice by name, daughter of the late Count Joscelin, and our son Otto, by united counsel, freely sold to the hospital of Saint Mary of the house of the Teutons in Jerusalem, without any diminution, the whole inheritance which our said wife possessed or ought to have possessed in the kingdom of Jerusalem by succession from her ancestors, for seven thousand marks of silver and for two thousand bezants.", "transNote": "AI translation (Claude)", "where": "Sale deed, Acre, 30 May 1220, in Ernst Strehlke (ed.), Tabulae ordinis Theutonici (Berlin, 1869), no. 52, pp. 42–43 (archive.org scan). King John's confirmation of the same month (no. 53, p. 43) lists the lands sold, among them Tarphile, and names the buyer as brother Hermann, master of the Order.", "more": ["Pope Gregory IX, 10 July 1230, says the duke of Austria bought the land for the brothers, and that there ‘they began to build the castle of Montfort’ (Strehlke no. 72, p. 57); the deed of 1220 names the Order as buyer. Both accounts are given here as they stand."]};
PERIOD_ANCHORS[1] = {"site": "castle", "status": "draft", "claim": "By April 1228 the castle stands: a lord exchanging his claim with the Order calls it ‘the new castle called Montfort, which the same house also fortified’.", shows:"A charter of 1228 that names Montfort as a new castle of the Teutonic Order. It shows the castle existed by then; it does not give the year building began.", "quote": "Mobilir, quod datum est in excambium mihi et heredibus meis pro Trefile et castro novo, quod dicitur Montfort, quod eciam eadem domus firmavit", "trans": "Mobilir, which was given in exchange to me and my heirs for Trefile and the new castle called Montfort, which the same house also fortified", "transNote": "AI translation (Claude)", "where": "Jacob of Amigdala's exchange with the Teutonic Order, 20 April 1228, in Strehlke, Tabulae ordinis Theutonici (1869), no. 63, pp. 51–52 (archive.org scan). Jacob held this fief through his mother, ‘daughter of Count Joscelin’.", "also": [{"claim": "POPE GREGORY IX, 10 JULY 1230.", "shows": "The pope's account of how the land was bought and the castle begun.", "quote": "in terra, quam nobilis vir dux Austrie predictis fratribus emit intuitu pietatis, castrum Montfort iuxta territorium Acconense edificare ceperunt", "trans": "in the land which the noble man the duke of Austria bought for the aforesaid brothers out of piety, they began to build the castle of Montfort near the territory of Acre", "transNote": "AI translation (Claude)", "where": "Gregory IX, Lateran, 10 July 1230, in Strehlke, Tabulae ordinis Theutonici (1869), no. 72, p. 57 (archive.org scan)."}], "more": ["The name Starkenberg, the castle as the Order's seat, archive and treasury, and the attack of 1266 are still being researched."]};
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
