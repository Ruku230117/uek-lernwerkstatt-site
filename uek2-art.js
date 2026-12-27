// Schematic silhouettes drawn for the course cards and Depo.
const uk2Shapes = {
  mop:'<path d="M43 9 31 45"/><rect x="13" y="44" width="35" height="9" rx="3"/>',
  squeegee:'<path d="M32 31v22"/><rect x="13" y="23" width="38" height="8" rx="2"/>',
  bucket:'<path d="M14 27h36l-5 25H19z"/><path d="M21 28a11 11 0 0 1 22 0M22 38h20"/>',
  dustpan:'<path d="M31 26 44 11M14 47l7-18 21 4 7 14zM26 53l24-14"/>',
  cloth:'<path d="m12 23 29-8 11 23-25 12zM18 27l23-7M27 43l20-8"/>',
  measure:'<path d="M19 16h27l-4 36H23zM46 22h7v12h-8M26 26h9m-8 8h8m-7 8h7"/>',
  disc:'<ellipse cx="29" cy="48" rx="19" ry="7"/><rect x="20" y="34" width="19" height="12" rx="4"/><path d="m36 35 11-23h9"/>',
  scrub:'<path d="M11 45h42v6H11zM16 44V28h25l8 16M28 27V15h14"/><circle cx="20" cy="52" r="4"/><circle cx="45" cy="52" r="4"/>',
  pad:'<ellipse cx="32" cy="34" rx="22" ry="10"/><path d="M10 34v7c0 12 44 12 44 0v-7"/><ellipse cx="32" cy="34" rx="8" ry="3"/>',
  vac:'<path d="M15 30h22l3 20H12zM22 29v-6h9v6m7 13c18 0 18-23 10-23h-6m6 0 8 22m-5 0h10"/><circle cx="18" cy="53" r="3"/><circle cx="34" cy="53" r="3"/>',
  hose:'<path d="M14 22c-12 32 39 39 39 8 0-22-33-20-33 0 0 15 23 15 23 1 0-6-6-8-11-6m-17-3 5-10"/>',
  scraper:'<path d="m28 41 9-13 15 2-7-15-19 12 3 6-9 15z"/>',
  bottle:'<path d="M26 17h12v10l7 8v17H19V35l7-8zm0 0v-6h12v6M22 38h20v9H22z"/>',
  spray:'<path d="M26 23h13v11l6 7v12H19V40l7-8zm0-1v-9h21v6H35v4m6-4 5 8M51 14h4m-3 6 4 2"/>',
  bag:'<path d="m24 23 4-7h8l4 7c8 8 12 19 9 28H15c-3-9 1-20 9-28zm0 0h16m-12-7-5-5m13 5 5-5"/>',
  ladder:'<path d="m14 54 13-42h10l13 42M22 29h20m-23 9h26M16 47h32m-19-34L19 54m16-41 10 41"/>',
  carpet:'<path d="m11 24 36-7 8 23-37 8zm9 25 1 4m7-6 1 4m8-6 1 4m8-6 1 4"/>',
  window:'<rect x="13" y="12" width="38" height="40" rx="2"/><path d="M32 12v40M13 32h38m-30-8 6-6m13 26 6-6"/>',
  blinds:'<path d="M14 13h36v39H14zM18 22h28m-28 7h28m-28 7h28m-28 7h28"/>',
  shower:'<path d="M15 54V23a12 12 0 0 1 24 0m-9 2c0-11 18-11 18 0zM33 30v6m6-6v9m6-9v6"/>',
  toilet:'<path d="M15 35V15h13v20m-13 0h36c0 12-9 16-17 16l-2 5H21l3-8c-6-3-9-8-9-13zm13 0v-6h23v6"/>',
  room:'<path d="M12 51V14h40v37zM30 51V23h14v28M39 39h1M17 23h8v12h-8z"/>',
  spot:'<path d="m11 28 37-7 7 22-37 7zm8-15 19-4 6 15-19 4z"/><path d="M31 35c7-7 14 2 6 5-6 2-9-1-6-5z"/>'
};

function uk2TopicArt(t) {
  return `<img src="assets/topics/uek2-${t.n}.jpg" alt="" loading="lazy" decoding="async">`;
}
