// Nebi Musa (al-Nabī Mūsā): Muslim shrine of Moses in the Judean desert, south of the Jericho road. Mamluk building
// (Baybars, 13th c.); Ottoman enlargements; the Nebi Musa festival (procession from Jerusalem); 1920 riots in Jerusalem
// during the festival (attributed note, the events were in Jerusalem, not here); Jordan 1948–67; Israel from 1967 (Area C).
// Started 30 Dec 2026 (first lean pass, city pipeline). PERIOD_ANCHORS all null. No quotes from memory.
(function(){

const STOPS = [
  {name:"Mamluk shrine", from:1269, to:1517, ruler:"The Mamluk sultanate", tint:"#cdb8a2", note:"The Mamluk sultan Baybars builds a shrine here over the tomb that Muslim tradition gives to Moses (Arabic inscription, to anchor)."},
  {name:"Ottoman shrine and festival", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"The shrine is enlarged with rooms for pilgrims (to anchor). Each spring a procession goes out from Jerusalem to the shrine for the festival of Nabī Mūsā (to anchor)."},
  {name:"British", from:1917, to:1948, ruler:"British military rule, then the British Mandate", tint:"#d8b4b4", note:"The festival becomes a large Palestinian Arab gathering, with political speeches in 1920 (Palin report, to anchor). In April 1920, during the festival in Jerusalem, riots break out in the city, anti-Jewish riots by the British government's first account. How they began and who was to blame is told differently; the British accounts are on the card, the Jewish and Arab accounts are being gathered."},
  {name:"Jordan", from:1948, to:1967, ruler:"Jordan", tint:"#d6c2a0", note:"The shrine is under Jordanian rule (to anchor)."},
  {name:"Israel (West Bank)", from:1967, to:2026, exactFrom:true, ruler:"Israel (the West Bank, Area C; its status is contested)", tint:"#b4c6e0", note:"From 1967 the shrine lies in the West Bank under Israeli rule (to anchor). The Palestinian Authority's Waqf restores it (to anchor). Popular culture and memory, on every side (to anchor)."}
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

PERIOD_ANCHORS[2] = {"site": "shrine", "status": "draft", "claim": "By the British government's first account, riots break out in Jerusalem on 4 April 1920, as the Nebi Musa pilgrimage gathers, and go on for several days, with about 250 hurt or killed, nine-tenths of them Jews. An Arab delegation later blamed a Jew's stone for starting them; a Jewish witness called them a pogrom.", shows:"The War Office's first account to Parliament, the army's own court of inquiry (the Palin report, never published), a Jewish witness as that court quoted him, and the Palestine Arab Delegation's account of 1922. The Hebrew and Arab press of the time and the speakers' own words are still to come.", "quote": "it appears that disturbances commenced in Jerusalem on the 4th April, on the occasion of the annual Moslem pilgrimage to Nebi Musa, and quickly developed into anti-Jewish riots.", "where": "Winston Churchill, Secretary of State for War and Air, House of Commons, 29 April 1920, Hansard vol. 128, cols 1398–1399 (historic Hansard), from ‘abridged reports’. He adds (col. 1399): ‘about 250 casualties occurred, of which nine-tenths were Jewish’; that ‘both Moslems and Jews represented to the British Administration that the other was at fault’; and that Vladimir Jabotinsky was sentenced to 15 years for possessing firearms, instigation to disobedience by arming the populace, conspiracy and preparing riot. On 4 May he told the House the sentence had been cut to ‘one year's imprisonment without hard labour’ (col. 1878). The Palin court later counted 251 casualties, 9 of them dead, 216 of them Jews (para. 66).", "also": [{"claim": "THE BRITISH ARMY'S COURT OF INQUIRY (PALIN REPORT), 1920.", "shows": "The court's own conclusions, kept secret at the time.", "quote": "That the Military Governorate of Jerusalem failed to make adequate preparations for a possible disturbance at the Nebi Musa Pilgrimage in spite of the receipt of warnings and ample knowledge of the situation", "where": "Report of the Court of Inquiry into the riots in Jerusalem (Palin Commission), 1920, Conclusions, para. 69(7), typescript p. 81 (UK National Archives FO 371/5121, scan checked; transcription on an Australian National University staff site, users.cecs.anu.edu.au/~bdm, read). Among its conclusions: that the Zionist Commission and the official Zionists, ‘by their impatience, indiscretion and attempts to force the hands of the Administration, are largely responsible for the present crisis’ (69(2), p. 81); that the people felt ‘a sense of betrayal’ over the Balfour Declaration (69(1), p. 80); and that the withdrawal of troops from the city on 5 April, ‘whoever was responsible for it’, was ‘an error of judgment’ (69(9), p. 82). The court signed at Port Said, 1 July 1920."},{"claim": "A JEWISH WITNESS, AS THE COURT QUOTED HIM.", "shows": "Dr. de Sola Pool's definition of the word the Zionists used for the events, as recorded by the British court; not his own document.", "quote": "an attack on the Jews of the city carried out by the lower lawless elements who were given free play by the non-interference of the police and those charged with the keeping of order. Not necessarily with the connivance of the Government, but almost invariably of the lower police officials.", "where": "Palin report, ‘The Jewish Case’, para. 35, typescript p. 40 (FO 371/5121, scan checked). The court notes that the Zionists ‘persist in describing the events as a “pogrom”’; this is the witness's definition of that word."},{"claim": "THE PALESTINE ARAB DELEGATION, 1922.", "shows": "The Arab delegation's own published account, written in London nearly two years later; not the Arab press or speeches of the time.", "quote": "The riots at Jerusalem (April, 1920) were started by a Jew throwing a stone at the sacred flag of the Hebron Mosque when this was being carried in the streets by a large crowd of Arabs on their way to the Haram es-Sherif on the occasion of the annual national festival of Nebi Mousa.", "where": "Palestine Arab Delegation, The Holy Land: The Moslem-Christian Case Against Zionist Aggression (London, February 1922), p. 7, under the heading ‘Jews Begin Jerusalem Riot.’ (Wikimedia Commons scan)."}], "more": ["Before the festival, on 2 April 1920, Jabotinsky ordered his defence groups to go out ‘only in the extreme case – if acts of killing occur’ (his order, as transcribed by Daniel Rosen, 2025, p. 5; Jabotinsky Institute Archive).", "Still to come, each in its own words: the Zionist Commission, Jabotinsky's defence at his trial, the Hebrew press; the festival speakers (the court names ʿĀrif al-ʿĀrif and the mayor, Mūsā Kāẓim al-Ḥusaynī), the Arab press.", "Whether any Jews fled the Old City in these days is still being researched."]};
const SITES = [
  {id:"shrine", at:[35.4318, 31.7866], side:"left", phases:[
    ...perPeriod(1269, 2027, {name:"al-Nabī Mūsā", state:"active", blurb:"The shrine. Position: OpenStreetMap way 280964821.", known:"consensus", basis:"The building and its inscriptions (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1269, to:2027, name:"Nebi Musa"}
];

const EXTENTS = [];

const NAMES = [
  {form:"النبي موسى al-Nabī Mūsā", lang:"Arabic", when:"Mamluk to today", anchor:"To cite."},
  {form:"נבי מוסא Nebi Musa", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "nebi-musa", name: "Nebi Musa", title: "Nebi Musa through time",
  tri: [{t:"נבי מוסא", lang:"he"}, {t:"النبي موسى", lang:"ar"}, {t:"Nebi Musa"}],
  center: [35.432, 31.788], zoom: 14.5, start: 0.5,
  labelAt: [35.4318, 31.7885], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Nebi Musa · al-Nabī Mūsā · נבי מוסא · النبي موسى"
});
})();
