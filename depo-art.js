// Original schematic vector illustrations. Each entry follows the source Depo list.
const depoArt={
entsorgen:['goggles','boots','gloves','bins','signal','absorbent','cleaning','extinguisher','eyewash'],
lagern:['boots','chemicalgloves','goggles','shelf','boxes'],
verbundsteine:['goggles','gloves','boots','foldingrule','foldingsignal','shovel','rake','trowel','bucket','wateringcan','mallet','screed','pipes','brush','gravel','concrete','water','level'],
parkdienst:['chemicalgloves','goggles','boots','earmuffs','mask','signal','manual','tray','rcd','fuel','lubricant','cleaning','toolbox','charger','parts']
};
const uek2RenderedDepo = new Set(["spraydisc","spraydriver","spraypads","dust","dryvac","textile","sweep","edge","blue","cloth","signal","bag","dose","mat","emulsion","gloves","goggles","boots","scrub","pads","double","wet","flat","scraper","fill","floorproduct","rcd","press","mop","wetvac","single","coat","coating","cart","supplies"]);
// Only share keys whose equipment is equivalent across courses.
const sharedRenderedDepo = new Set(["goggles","boots","rcd"]);

const renderedDepoIcons = new Set(['chemicalgloves','shelf','boxes','foldingrule','foldingsignal','bins', 'absorbent', 'cleaning', 'extinguisher', 'eyewash']);

const course4Icons = new Set(["lubricant","parts","vacuum-compressor","washer-vacuum","workgloves","shovel","manual","charger","toolbox","fuel","anchor","arrester","blower","broom","bucket","cablereel","carabiners","compressor","detergent","earmuffs","grabber","harness","helmet","hose","ladder","maintenance","mask","ppe","pressurewasher","rescue","ropes","spraybottle","sweeper","traumastrap","watersqueegee"]);
const sharedEquipment = new Map([
  ['Schaufel', 'shovel'],
  ['Bedienungsanleitungen', 'manual'],
  ['Ladegeräte', 'charger'],
  ['Werkzeugkoffer und Spezialschlüssel', 'toolbox'],
  ['Ökobrennstoffe', 'fuel'],
  ['Schmierstoffe', 'lubricant'],
  ['Maschinenzubehör und Verschleissteile', 'parts'],
  ['Eimer', 'bucket'],
  ['Wasserschieber', 'watersqueegee'],
  ['Handsprühflasche', 'spraybottle'],
  ['Oberflächenreiniger', 'spraybottle'],
  ['Geeignete Leiter, bei Bedarf Rollgerüst oder Hubarbeitsbühne', 'ladder'],
  ['Gehörschutz', 'earmuffs'],
  ['Staubmaske', 'mask']
]);

const pavingIcons = new Set(['rake','trowel','paverbucket','wateringcan','mallet','screed','pipes','brush','concrete','water','level']);
const cleaningIcons = new Map([
  "wetproduct",
  "pad",
  "driverpad",
  "basic",
  "yellow",
  "glass",
  "sanitary",
  "stepladder",
  "overflow",
  "aerator",
  "colorsponge",
  "washer",
  "squeegee",
  "alkali",
  "sanbasic",
  "rubber",
  "yellowbucket",
  "whitesponge",
  "showerkey",
  "foam",
  "driverbit",
  "foamprod",
  "handpad",
  "driver",
  "red",
  "wc",
  "cover",
  "windowbucket",
  "windowcloth",
  "glassscraper",
  "pole",
  "washbrush",
  "brushvac",
  "whitecloth",
  "spatula",
  "stainkit",
  "handbrush",
  "pilebrush",
  "carpetproduct",
  "shampoobrush",
  "testcarpet",
  "shampoo",
  "extractor",
  "lance"
].map(id=>[uk2Materials[id].de,id==='pad'?'edgepad':id]));

function depotIllustration(t,i){
  if(t.course===5){
    const icon=t.icons[i];
    if(icon==='-')return '';
    return `<img class="depo-thumb" src="assets/depo/${icon}${icon.endsWith('.webp')?'':'.png'}" alt="" width="68" height="68" loading="lazy">`;
  }
  const key=t.depotArt?.[i] ?? depoArt[t.id][i];
  const custom = t.course === 2 ? cleaningIcons.get(t.depot[i][0])
    : t.id === 'verbundsteine' ? (key === 'bucket' ? 'paverbucket' : pavingIcons.has(key) && key)
    : t.id === 'parkdienst' && key === 'tray' && key;
  if (custom) return `<img class="depo-thumb" src="assets/depo/${custom}.png" alt="" width="68" height="68" loading="lazy">`;
  if (t.course !== 2 && renderedDepoIcons.has(key)) {
    return `<img class="depo-thumb" src="assets/depo/${key}.png" alt="" width="68" height="68" loading="lazy">`;
  }
  const icon = t.id === 'verbundsteine' && key === 'gloves'
    ? 'workgloves'
    : t.course === 4 ? key : sharedEquipment.get(t.depot[i][0]);
  if (course4Icons.has(icon)) {
    return `<img class="depo-thumb" src="assets/depo/uek4/${icon}.png" alt="" width="68" height="68" loading="lazy">`;
  }
  const useCourseIcon = (t.course === 4 && uek2RenderedDepo.has(key));
  const previousCourseIcon = (t.id === 'entsorgen' && ['gloves', 'signal'].includes(key))
    || (t.id === 'parkdienst' && key === 'signal');
  if (useCourseIcon || previousCourseIcon || sharedRenderedDepo.has(key) || (t.course===2 && uek2RenderedDepo.has(key))) {
    return `<img class="depo-thumb" src="assets/depo/uek2/${key}.webp" alt="" width="68" height="68" loading="lazy">`;
  }
  const inline=t.course===2 ? uk2DepoArt(key) : "";
  if(inline) return inline;
  const src=key==='gravel'?'assets/depo/splitt-realistic.webp':`assets/depo/${key}.svg?v=3`;
  return `<img class="depo-thumb${key==='gravel'?' depo-photo':''}" src="${src}" alt="" width="68" height="68" loading="lazy">`;
}
