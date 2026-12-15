// Merged map: the main cities of each borders stop, chosen for that period (not once for all time).
// Only these show at the opening zoom; the rest of the cities with a stop in that period appear as you zoom in.
// A city whose own stop in that year is a removal or other one-off event (e.g. Akko 1291) is always shown too.
// Keys are borders.js era ids. An era not listed borrows the list of the nearest earlier listed era.
// era.main: [ids] in borders.js, if it is ever set there, wins over this table.
window.MAIN_CITIES = {
  lb:        ["jerusalem", "megiddo", "hazor", "gaza", "akko", "nablus", "lachish", "beth-shean", "ashkelon", "tyre", "sidon", "damascus"],
  um:        ["jerusalem", "hazor", "megiddo", "gaza", "tyre", "damascus"],
  iron:      ["jerusalem", "lachish", "hazor", "megiddo", "gaza", "ashdod", "tyre", "damascus"],
  dep732:    ["hazor", "megiddo", "damascus", "jerusalem", "gaza", "tyre"],
  dep720:    ["jerusalem", "megiddo", "lachish", "gaza", "ashdod", "damascus", "dor"],
  sen701:    ["lachish", "jerusalem", "ashkelon", "ashdod", "gaza"],
  bab586:    ["jerusalem", "lachish", "bethlehem", "ashkelon", "gaza", "tyre"],
  persian:   ["jerusalem", "gaza", "akko", "jaffa", "tyre", "sidon", "damascus"],
  ptol:      ["akko", "gaza", "jerusalem", "jaffa", "beth-shean", "tyre", "sidon", "damascus"],
  has140:    ["jerusalem", "jaffa", "gaza", "akko", "nablus", "hebron", "damascus"],
  pompey:    ["jerusalem", "gaza", "akko", "jaffa", "beth-shean", "sepphoris", "damascus"],
  herod:     ["jerusalem", "caesarea", "jericho", "sepphoris", "gaza", "akko", "damascus"],
  roman:     ["jerusalem", "caesarea", "tiberias", "sepphoris", "beth-shean", "gaza", "akko", "damascus", "beirut", "petra"],
  dep70:     ["jerusalem", "caesarea", "sepphoris", "tiberias", "jaffa", "lod"],
  dep135:    ["jerusalem", "caesarea", "bethlehem", "sepphoris", "tiberias", "lod", "beth-shean"],
  byz:       ["jerusalem", "caesarea", "bethlehem", "gaza", "beth-shean", "tiberias", "akko", "damascus"],
  dep614:    ["jerusalem", "caesarea", "gaza", "tiberias", "damascus"],
  junds:     ["ramla", "jerusalem", "tiberias", "damascus", "amman", "gaza", "caesarea"],
  crusader:  ["jerusalem", "akko", "tyre", "jaffa", "ashkelon", "caesarea", "tiberias", "damascus"],
  mam1260:   ["akko", "safed", "jerusalem", "gaza", "hebron", "caesarea", "jaffa", "damascus"],
  ott1516:   ["jerusalem", "damascus", "gaza", "safed", "hebron", "nablus", "ramla", "akko"],
  ottoman:   ["jerusalem", "jaffa", "haifa", "akko", "nablus", "hebron", "gaza", "safed", "damascus", "beirut"],
  pp1947:    ["jerusalem", "tel-aviv", "haifa", "jaffa", "gaza", "akko", "nablus", "hebron", "beersheba", "lod", "ramla"],
  y1949:     ["jerusalem", "tel-aviv", "haifa", "gaza", "nablus", "hebron", "beersheba", "akko", "amman", "damascus"],
  dep1967:   ["jerusalem", "tel-aviv", "haifa", "gaza", "nablus", "hebron", "jericho", "beersheba", "eilat", "amman", "damascus"]
};
