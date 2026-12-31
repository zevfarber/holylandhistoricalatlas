// Qalqilya: Arab town in the West Bank on the edge of the coastal plain, right on the 1949 line. Ottoman village; Mandate
// town of the Tulkarm district; in 1948–49 the line cuts it off from most of its lands; Jordanian rule; June 1967 (own exact
// removal stop, bare frame: people leave or are driven out and houses are demolished, then most return); Israeli rule;
// Palestinian Authority from December 1995 (Area A); the barrier around the town from 2003.
// Started 29 Dec 2026 (first lean pass, city pipeline). Claude research 30 Dec 2026: June 1967 LIVE with both governments, the mayor and the military governor (residents, Israeli decision-makers and soldiers still missing) through
// UN documents (S/8158, S/8004, S/8013); residents' Arabic testimony still to add. No quotes from memory.
(function(){

const STOPS = [
  {name:"Ottoman village", from:1517, to:1917, ruler:"The Ottoman Empire", tint:"#cdb8a2", note:"A Muslim village on the edge of the plain, on the old road along the hills; Ottoman registers and 19th-century travellers record it (to anchor)."},
  {name:"British", from:1917, to:1948, exactTo:true, ruler:"British military rule, then the British Mandate (Tulkarm district)", tint:"#d8b4b4", note:"A large village of the Tulkarm district, its lands stretching west into the plain (figures to anchor)."},
  {name:"On the line", from:1948, to:1949, exact:true, ruler:"War; Iraqi, then Jordanian forces hold the town", tint:"#d6c2a0", note:"In 1948 the front runs past Qalqilya; under the 1949 armistice the line passes at the edge of the town, and most of its lands lie on the Israeli side (to anchor). Refugees from villages of the plain come to the town (to anchor)."},
  {name:"Jordanian rule", from:1949, to:1967, ruler:"Jordan", tint:"#d6c2a0", note:"A border town under Jordan; in October 1956 Israeli forces raid its police fort (to anchor)."},
  {name:"June 1967", from:1967, to:1968, exact:true, ruler:"War, then Israeli military rule", tint:"#d6c2a0", note:"In June 1967 Israeli forces take Qalqilya (on 6 June by Israel's account, ‘as of 7 June’ by Jordan's); the Israeli military governor called it the first Jordanian town taken. By the mayor's account to the UN, most people had fled to the hills, and the quarter who stayed were told by the Israeli commander to leave; when they were let back some three weeks later, about 850 of some 2,000 dwellings had been demolished. Jordan told the UN they were driven out by force and the town demolished; Israel said they left of their own will and houses were damaged only in the battle. The Israeli military governor told the UN that houses were dynamited where sniping came from, or for safety and health."},
  {name:"Israeli rule", from:1968, to:1995, ruler:"Israel (military government, then Civil Administration)", tint:"#c9c0d8", note:"The town under Israeli military rule; the first intifada from 1987 (to anchor)."},
  {name:"Palestinian Authority", from:1995, to:2026, exactFrom:true, ruler:"The Palestinian Authority (Area A), with Israel around it", tint:"#b4c6e0", note:"Israeli forces leave the town in December 1995 under the Oslo II agreement (to anchor). From 2003 Israel's barrier encloses the town almost entirely, with one road out to the east; each side's words on the barrier are to be added (to anchor). A zoo opened in 1986 (to anchor). Popular culture and memory (to anchor)."}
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

PERIOD_ANCHORS[4] = {"site": "town", "status": "draft", "contested": true, shows:"Each side in its own words, as the UN recorded them: the town's mayor and the Israeli military governor speaking to the UN Secretary-General's envoy in summer 1967, and the letters of Jordan and Israel to the Security Council in June 1967. They differ on whether the people left of their own will and why the houses were destroyed. Residents' own testimony in Arabic is still to be added.", "claim": "In June 1967 Israeli forces take Qalqilya; most of its people leave, the rest are moved out, and on their return some three weeks later about 850 of some 2,000 dwellings have been demolished, by the mayor's count.", "quote": "After the occupation of the city by the Israel forces, the remaining population was advised by the Israel Military Commander to leave. The Mayor asserted that up to that moment, perhaps some fifteen to twenty houses had been destroyed or damaged through actual fighting.", "where": "Report of the Secretary-General under General Assembly resolution 2252 (ES-V) and Security Council resolution 237 (1967) (the Gussing report), UN document S/8158, 2 October 1967, para. 54, p. 15: the Arab mayor of Qalqiliya to the Assistant to the Special Representative. The same paragraph: about a quarter of the people had stayed; they were taken to ʿAzzun and then to Nablus; ‘three weeks after they left their city, the population was allowed to go back’, and ‘out of a total of some 2,000 dwellings approximately 850 had been demolished’. ‘The Mayor repeatedly stated that he did not know the reasons for this large-scale destruction.’", "also": [{"claim": "THE ISRAELI MILITARY GOVERNOR, AS THE UN RECORDED HIM.", "shows": "The Israeli military governor of the area, as recorded by the UN.", "quote": "He stressed that Qalqiliya \"fought\", by which it was meant that there was general resistance to the Israel military forces, and that it was the first Jordanian town taken. Houses from which sniping took place were dynamited. Others were destroyed for \"safety\" reasons, e.g. houses on the point of collapsing and possibly containing unexploded ammunition, or for sanitary reasons, e.g. because of the presence of dead bodies.", "where": "UN document S/8158, 2 October 1967, para. 55, p. 15. He also gave fear of collapsing houses as a reason the people were not let back for some time. Para. 57: ‘no signs of friendly contact between local inhabitants and the occupying forces were observed.’"}, {"claim": "JORDAN, 21 JUNE 1967.", "shows": "Jordan's ambassador to the UN, Muhammad El-Farra, to the Secretary-General, writing on his government's instructions.", "quote": "As of 7 June 1967, the Israeli authorities occupied the town of Qalquiliah, evacuated its inhabitants by force and moved them to Nablus Mosque and to the olive groves surrounding that town. Having thus removed them, they commenced to demolish all the houses in the town, which demolition was still in progress as of 20 June.", "where": "Letter of the Permanent Representative of Jordan, Muhammad H. El-Farra, dated 21 June 1967 (circulated 22 June), UN document S/8004 (also A/6725), p. 1. It adds that ‘No fewer than 12,000 people of the above-mentioned town are now living in the open air’ and calls this part of ‘a well-calculated plan’. The day of the month is unclear in the UN scan."}, {"claim": "ISRAEL, 23 JUNE 1967.", "shows": "Israel's reply to Jordan's letter, from its Permanent Representative to the UN.", "quote": "As part of this aggression, the inhabitants of Qalquilieh voluntarily evacuated the village before it was occupied by Israel forces - doubtless out of a sense of guilt for the prolonged shelling at which they had assisted.", "where": "Letter of the Permanent Representative of Israel, Gideon Rafael, 23 June 1967, UN document S/8013 (also A/6729), p. 1. It says Tel Aviv was shelled from Qalqilya, that houses were damaged in the battle of 6 June where Jordanian soldiers had established themselves, and that ‘Since the end of the battle, no further buildings have been destroyed.’"},{"claim": "UNRWA, JULY 1967.", "shows": "The head of the UN agency for Palestine refugees, reporting to the Secretary-General soon after the return.", "quote": "On 22 June, I received reports of some 12,000 inhabitants of Qualquilya having moved to the Nablus area. By 26 June, I had learnt that the Israel authorities were prepared to permit their return and this return has now taken place, but some 40 per cent of their homes were either damaged in the fighting or subsequently demolished, apparently because the Qualquilya area was the site of gun emplacements from which the outskirts of Tel Aviv and other targets in Israel were shelled by Jordanian artillery.", "where": "Second report of the Commissioner-General of UNRWA, UN document S/8001/Add.1 (also A/6723/Add.1), 4 July 1967, para. 10, p. 3."},{"claim": "A RESIDENT, LOOKING BACK.", "shows": "A brief later remark by a Qalqilya resident, in a Palestinian newspaper; it does not describe his own movements.", "quote": "عام 1967 تم هدم المنازل وتهجير أهلها إلى نابلس والقرى المجاورة", "rtl": true, "trans": "In 1967 the houses were demolished and its people were displaced to Nablus and the neighbouring villages.", "transNote": "AI translation (Claude)", "where": "Ahmed Mansour, 75, retired from the municipality's water department, quoted by Mustafa Sabri in al-Quds (alquds.com, web article). Arabic as published online, translated by AI; not yet checked by a native reader."}], "more": ["The envoy's assistant visited again on 12 August 1967: people whose houses were destroyed lived with relatives, in Nablus, or in their damaged houses covered with tents, about 200 from the Israeli government and 30 from UNRWA (S/8158, para. 82, pp. 22–23).", "The UN's own summary: ‘a maximum of some 4,000 persons might have remained and been ordered out by the Israel military authorities after actual fighting had ended’ (S/8158, para. 72(c), p. 19); the mayor's word, in para. 54, is ‘advised’.", "Still being researched: residents' fuller accounts (an oral-history archive of Qalqilya exists; a 2001 An-Najah thesis by Izdihar Rabi documents the war and names Mayor Hussein Sabri, Nablus mayor Hamdi Kanʿan and Sheikh Saeed Sabri among those who worked for the return); the Israeli cabinet's decision of 25 June 1967 on the return, and Moshe Dayan's and Uzi Narkiss's own words; soldiers' accounts."]};
const SITES = [
  {id:"town", at:[34.9679, 32.1881], side:"right", phases:[
    ...perPeriod(1517, 2027, {name:"Qalqilya", state:"active", blurb:"The town. Position: OpenStreetMap way 346277986.", known:"consensus", basis:"Ottoman, Mandate and later records (to cite)."})
  ]}
];

const CITY_NAMES = [
  {from:1517, to:2027, name:"Qalqilya"}
];

const EXTENTS = [];

const NAMES = [
  {form:"قلقيلية Qalqīlya", lang:"Arabic", when:"Ottoman period to today", anchor:"To cite."},
  {form:"קלקיליה Kalkilya", lang:"Hebrew", when:"Today", anchor:"To cite."}
];
const NAME_MORE = [];
const NAME_ALT = "";

ATLAS.addCity({
  id: "qalqilya", name: "Qalqilya", title: "Qalqilya through time",
  tri: [{t:"קלקיליה", lang:"he"}, {t:"قلقيلية", lang:"ar"}, {t:"Qalqilya"}],
  center: [34.968, 32.189], zoom: 13.5, start: 0.5,
  labelAt: [34.9679, 32.1920], stops: STOPS, anchors: PERIOD_ANCHORS, cityNames: CITY_NAMES,
  extents: EXTENTS, sites: SITES,
  names: NAMES, nameMore: NAME_MORE, nameAlt: NAME_ALT,
  namesLine: "Qalqilya · قلقيلية · קלקיליה"
});
})();
