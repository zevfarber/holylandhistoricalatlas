// Bethel / Beitin: the Bronze and Iron Age town at Beitin (Albright's identification, generally accepted), Jeroboam's
// royal shrine, fortified by Bacchides, taken by Vespasian in 69; Byzantine Bethel; the Arab village of Beitin; the Israeli
// settlement Beit El from 1977. Started 23 Dec 2026 (first lean pass, city pipeline, round 2). Removal stop: regional
// "c. 720 BCE" (Israel's deportation; Bethel not named in Assyrian texts; brief asks). Positions approximate.
(function(){

const STOPS = [
  {name:"Canaanite town", from:-2000, to:-1150, ruler:"Canaanite city-states", tint:"#c9b48a", note:"A walled town of the Middle and Late Bronze Age at Beitin (excavations of Albright and Kelso, to anchor). The Bible says Bethel was earlier called Luz (Genesis 28:19; scholarship has no firm date for the sources of this book, and suggested dates range widely)."},
  {name:"Israel's shrine", from:-1150, to:-720, ruler:"Early Israel, then the kingdom of Israel", tint:"#cba3b3", note:"The Book of Kings says Jeroboam set a golden calf here and made Bethel a royal shrine; Amos prophesies against it (1 Kings 12:29; Amos 7:13; scholarship has no firm date for the sources of these books, and suggested dates range widely). How large the Iron Age town was is debated (to anchor)."},
  {name:"c. 720 BCE", from:-720, to:-719, exact:true, ruler:"Assyria", tint:"#d8a898", note:"Assyria ends the kingdom of Israel and deports many of its people; the Bible says a deported priest was sent back to live at Bethel (2 Kings 17:6, 17:28). Assyrian texts do not name Bethel; how far the deportation touched it is still being researched."},
  {name:"Judah and after", from:-719, to:69, ruler:"Assyria, Judah (Josiah), Babylon, Persia, the Hellenistic kingdoms, the Hasmoneans, then Rome", tint:"#d2c4a8", note:"The Bible says Josiah broke down the altar at Bethel (2 Kings 23:15). Men of Bethel are listed among the returnees (Ezra 2:28). The Seleucid general Bacchides fortifies Bethel (1 Maccabees 9:50, to anchor)."},
  {name:"69 CE", from:69, to:70, exact:true, ruler:"Rome", tint:"#c8a8a8", note:"Vespasian takes Bethel and puts a garrison in it."},
  {name:"Roman and Byzantine", from:70, to:636, ruler:"Rome, then Byzantium", tint:"#d2c4a8", note:"Eusebius calls Bethel a village; a church marks Jacob's dream (to anchor)."},
  {name:"Beitin", from:636, to:1967, ruler:"The caliphates, Crusaders, Ayyubids, Mamluks, the Ottoman Empire, the British Mandate, then Jordan", tint:"#cdb8a2", note:"The Arab village of Beitin keeps the old name; 19th-century travellers identify it with Bethel (to anchor)."},
  {name:"Under Israel", from:1967, to:2012, ruler:"Israel (military government; Beitin in Area B from 1995)", tint:"#b4c6e0", note:"From 1977 the Israeli settlement of Beit El grows on the hills by Beitin, partly on land seized for military use; Beitin's landowners take the seizure to Israel's Supreme Court in 1978–79, which upholds it. Each side's words are on the card."},
  {name:"2012: the Ulpana houses", from:2012, to:2013, exact:true, ruler:"Israel (military government)", tint:"#d8a898", note:"In June 2012, after Israel's Supreme Court ordered five apartment buildings on the Ulpana hill demolished, their 33 Israeli families leave their homes for temporary caravans; the buildings are later demolished. Each side's words are on the card."},
  {name:"Beit El and Beitin", from:2013, to:2026, ruler:"Israel (military government; Beitin in Area B)", tint:"#b4c6e0", note:"Beit El and Beitin side by side. Popular culture and memory (to anchor)."}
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
PERIOD_ANCHORS[4] = {"site": "beitin", "status": "draft", shows:"Josephus says that Vespasian took Bethel and left soldiers in it.", "claim": "In 69 CE, in the war against Rome, Vespasian took Bethel and Ephraim, two small towns, and put garrisons in them.", "quote": "After which he took Bethel and Ephraim, two small cities; and when he had put garrisons into them, he rode as far as Jerusalem", "where": "Josephus, The Jewish War 4.9.9 (4.551), tr. W. Whiston (Project Gutenberg 2850)."};

PERIOD_ANCHORS[7] = {"site": "beit-el", "status": "draft", "contested": true, shows:"The landowners' case, as the court and an English summary set it out: the army had no real military need of their land. Justice Witkon held that, in a state of war, Jewish settlement itself serves security; the court said the petitioners lost the use of land, not their homes. Their own words outside court are not yet found.", "claim": "On 15 March 1979 Israel's Supreme Court heard the owners of land in the al-Bireh area, near the Beth El army camp beside which the settlement grew. The owners kept title and were offered rent; on the army's affidavits the court found the seizure served security, and Justice Witkon held that Jewish settlement in the territories did too.", "quote": "as long as a state of belligerency exists, Jewish settlement in occupied territories serves genuine security needs.", "where": "Justice Witkon, H.C. 606/78 Ayyub et al. v. Minister of Defence (the Beth El case), with H.C. 610/78 (Bekaot), judgment of 15 March 1979, Piskei Din 33(2) 113, at p. 119, repeating his view in the Rafiah (Hilu) case; English as in the ICRC Casebook (casebook.icrc.org).", "also": [{"claim": "THE LANDOWNERS, as the court sets out their case (English summary by F. Domb, reproduced in the ICRC Casebook).", "quote": "the requisition was not necessary for genuine military or security purpose and does not, in fact, serve any such purpose", "where": "Same judgment, p. 116, the petitioners' first ground; their second, that it ‘still constitutes a violation of rules of international law’. This is the summarizer's wording, not the petition's."}, {"claim": "Justice Witkon, rejecting the line drawn between military and security needs.", "quote": "the responsibility for maintaining order and security in the occupied territory is imposed upon the Occupying Power", "where": "Same judgment, p. 116."}], "more": ["The court says the Beth El petitioners ‘were not dispossessed of their places of residence’ (p. 117, Hebrew: «גם העותרים בפרשת בית-אל לא נושלו ממקומות מגוריהם»); the case is about land taken for use. Palestinian sources say Beit El was built on land of Beitin and neighbouring places (Land Research Center 2021: Ramallah and Beitin; a Dura al-Qarʿ engineer to B'Tselem, 2010: al-Bireh, Dura al-Qarʿ and ʿEin Yabrud). The landowners' own words outside the court are still to come."]};

PERIOD_ANCHORS[8] = {"site": "beit-el", "status": "draft", "contested": true, shows:"Each side in its own words: the Palestinian landowners' petitioners (Yesh Din) on whose land the buildings stood; the residents' leaders accepting the government's plan 'with a heavy heart'. The court's orders are summarised below. Who sold the land is disputed: a settlers' report says it was bought from a man of the same name.", "claim": "In June 2012 the 33 Israeli families of the five Ulpana buildings left their homes, under Supreme Court orders won by Palestinian landowners of Dura al-Qarʿ; the buildings were later demolished.", "quote": "In 2003, illegal construction began on five structures on land known as Jabel Artis (termed Ulpana Hill), which belongs to two residents of the Palestinian village of Dura al Qara.", "where": "Yesh Din, which petitioned the court for the landowners, 29 October 2008 (yesh-din.org). It adds: ‘In June 2012, the illegal structures were removed and demolished.’", "also": [{"claim": "THE RESIDENTS, accepting the government's plan.", "quote": "We, of course, stand behind the rabbi's decision that the 33 families will leave their homes in a way that obviates the need to see things that none of our people wish to see.", "where": "Statement of the Ulpana neighbourhood after Rabbi Melamed's consultation with community leaders, Israel National News, 20 June 2012: the plan was accepted ‘with a heavy heart’, with a government promise of 300 new homes in Beit El."}, {"claim": "THE SETTLERS' ACCOUNT OF THE LAND.", "quote": "The land was purchased from a second Arab man of the same name, who the new claimant argued was not the true owner.", "where": "Israel National News, 27 November 2012, as the buildings were being demolished."}], "more": ["The court: in H.C. 9060/08 (judgment of 21 September 2011) the state undertook to enforce the demolition orders within a year; on 7 May 2012 the court refused to reopen the case and set 1 July 2012 as the deadline for demolition and evacuation (decision, para. 12; court documents posted by Yesh Din; Hebrew wording not quoted here).", "B'Tselem (25 June 2012) and Peace Now (4 June 2012) say the buildings stood on private Palestinian land outside the military seizure order. By Hebrew Wikipedia, the families' move to temporary caravans was completed on 28 June 2012."]};
const SITES = [
  {id:"beitin", at:[35.2370, 31.9270], side:"left", phases:[
    ...perPeriod(-2000, 636, {name:"Bethel", state:"active", blurb:"The ancient town under the village of Beitin. Position approximate.", known:"consensus", basis:"Albright's identification, widely accepted (to cite)."}),
    ...perPeriod(636, 2027, {name:"Beitin", state:"active", blurb:"The village. Position approximate.", known:"general", basis:"To anchor."})
  ]},
  {id:"beit-el", at:[35.2220, 31.9440], side:"right", phases:[
    ...perPeriod(1977, 2027, {name:"Beit El (settlement)", state:"active", blurb:"Israeli settlement from 1977. Position approximate.", known:"general", basis:"To anchor."})
  ]}
];

const CITY_NAMES = [
  {from:-2000, to:636, name:"Bethel"},
  {from:636, to:2027, name:"Beitin"}
];

const EXTENTS = [];

const NAMES = [
  {form:"בית אל Bethel", lang:"Hebrew", when:"Iron Age", anchor:"1 Kings 12:29 (to cite)."},
  {form:"לוז Luz", lang:"Hebrew", when:"Earlier name, per Genesis 28:19", anchor:"To cite."},
  {form:"Βαιθηλ Baithel", lang:"Greek", when:"Hellenistic–Byzantine", anchor:"1 Macc 9:50; Eusebius (to cite)."},
  {form:"بيتين Bītīn", lang:"Arabic", when:"Islamic period to today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "bethel", name: "Bethel", title: "Bethel and Beitin through time",
  tri: [{t:"בית אל", lang:"he"}, {t:"بيتين", lang:"ar"}, {t:"Bethel"}],
  center: [35.230, 31.935], zoom: 14.0, start: 0.3,
  labelAt: [35.2370, 31.9255], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Luz · Bethel · Beitin"
});
})();
