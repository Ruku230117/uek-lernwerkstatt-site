// Depo illustrations use the same muted palette and rounded outlines as ÜK3.
const depoInk='#31574b', depoSteel='#b9c9c5', depoSage='#cfe2d1', depoSand='#eadbb2';
const depoBlue='#a6c9db', depoRed='#c76e6c', depoWhite='#fbfaf0', depoDark='#465b56';

function depoCloth(color){
  return `<path d="m9 33 32-12 13 15-32 13z" fill="${depoSteel}"/><path d="m9 28 32-12 13 15-32 13z" fill="${color}"/><path d="m15 29 25-9 8 9-25 10z" fill="none" opacity=".64"/><path d="m23 44 31-13v5L22 49z" fill="${color}"/>`;
}

function depoMop(color,head){
  return `<path d="M32 45 49 8" fill="none" stroke="${depoSteel}" stroke-width="4"/><path d="m45 17 4-9m-14 31-3 6" fill="none" stroke="${depoInk}" stroke-width="4"/><path d="m39 29 3-6" fill="none"/>${head||`<path d="m9 47 14-7 29 3-12 8z" fill="${color}"/><path d="m9 47 31 4 12-8v4l-12 9-31-5z" fill="${depoWhite}"/><path d="m19 46 10-5 13 2-10 6z" fill="${depoSteel}"/>`}`;
}

function depoDisc(spray){
  return `<ellipse cx="29" cy="54" rx="22" ry="4" fill="${depoSage}" stroke="none"/><path d="M34 43 48 10m-7 0h13" fill="none" stroke-width="3.5"/><path d="M31 42 43 15" fill="none" stroke="${depoSteel}"/><ellipse cx="29" cy="48" rx="20" ry="8" fill="${depoDark}"/><path d="M9 45c0-10 40-11 40 0v3c-4 8-37 8-40 0z" fill="${spray?depoRed:depoSage}"/><path d="M17 40v-4c1-7 22-7 24 0v5c-3 4-21 4-24-1z" fill="${spray?depoRed:depoSteel}"/><path d="M21 35h10" stroke="${depoWhite}"/>${spray?'<path d="M37 23h8v12h-8z" fill="#fbfaf0"/><path d="M39 21h5v2m-5 12c0 8-4 10-11 10" fill="none"/><path d="m11 53-3 2m9 1-2 3m7-2-1 3" stroke="#668e9d"/>':'<path d="m43 17 4 1-5 14-5-2z" fill="#bedde5"/>'}`;
}

function depoPadDisc(x,y,color,driver=false){
  return `<g transform="translate(${x} ${y})"><path d="M2 10c0-10 35-10 35 0v5c0 9-35 9-35 0z" fill="${color}"/><ellipse cx="19.5" cy="10" rx="17.5" ry="7.5" fill="${color}"/><ellipse cx="19.5" cy="10" rx="4.5" ry="2.7" fill="${driver?depoSteel:depoWhite}"/>${driver?'<path d="M8 10h2m18 0h2m-13-5h5m-5 10h5" fill="none"/><path d="M9 7h1m19 0h1M9 13h1m19 0h1"/>':'<path d="M8 8l2-1m3-1h2m8 0h2m4 2 2 1M7 12l2 1m4 1h2m9 0h2m4-2 2-1" fill="none" opacity=".5"/>'}</g>`;
}

function depoBucket(color){
  return `<path d="M15 28h35l-4 23c-1 6-26 6-27 0z" fill="${color}"/><ellipse cx="32.5" cy="28" rx="17.5" ry="6" fill="${depoWhite}"/><path d="M19 29c-2-24 29-24 28 0" fill="none" stroke-width="2.4"/><path d="m23 36 2 13" fill="none" opacity=".55"/>`;
}

function depoPress(double){
  return `<path d="M11 49h44l-4 4H15z" fill="${depoSteel}"/><circle cx="17" cy="55" r="3" fill="${depoDark}"/><circle cx="48" cy="55" r="3" fill="${depoDark}"/><path d="m12 33 5 16h31l6-16z" fill="${depoBlue}"/>${double?'<path d="M33 33h21l-6 16H32z" fill="#c76e6c"/>':''}<path d="m13 33 9-5h25l7 5-9 4H20z" fill="${depoSage}"/><path d="M27 24h20l-4 13H28z" fill="${depoSand}"/><path d="M31 27v5m4-5v5m4-5v5m4-5v5m0-8 8-15" fill="none" stroke-width="2.2"/>`;
}

function depoCanister(color){
  return `<path d="M17 20h7l5-5h16l7 9v27H13V26z" fill="${color}"/><path d="M33 15v-5h10v5m-23 8h10v5H19z" fill="${depoWhite}"/><rect x="20" y="32" width="23" height="12" rx="2" fill="${depoWhite}"/><path d="M24 36h13m-13 4h8" fill="none" opacity=".7"/>`;
}

function depoBottle(color,spray=false){
  return `<path d="M25 23h13v9l6 6v15H18V38l7-6z" fill="${color}"/><path d="M23 40h16v8H23z" fill="${depoWhite}"/>${spray?'<path d="M25 23v-9h22v5H36v4m4-4 4 7M51 15h5m-5 6 4 2" fill="#fbfaf0"/>':'<path d="M25 23v-8h13v8zM28 17h7" fill="#b9c9c5"/>'}`;
}

function depoVac(color,kind){
  const front=kind==='extractor'
    ? '<path d="M38 33c15-18 21-6 14 4l-4 9" fill="none" stroke-width="2.6"/><path d="m48 46 9 6h-15z" fill="#bedde5"/><path d="M19 36h13v10H19z" fill="#bedde5"/>'
    : '<path d="M37 34c17 2 17-19 10-19h-7m8 1 8 33" fill="none" stroke-width="2.6"/><path d="M48 48h12v4H47z" fill="#465b56"/>';
  return `<path d="M15 32h21l4 18H11z" fill="${color}"/><path d="M12 48h27v4H12z" fill="${depoDark}"/><path d="M15 32v-4h21v4m-15-4v-5h9v5" fill="${depoSteel}"/><circle cx="16" cy="53" r="3" fill="${depoDark}"/><circle cx="33" cy="53" r="3" fill="${depoDark}"/>${front}`;
}

function depoBrush(color,long=false){
  return `<path d="m${long?'28 37 18-26':'29 36 18-13'}" fill="none" stroke-width="${long?3:5}"/><path d="m12 36 23-2 13 8-23 4z" fill="${color}"/><path d="m12 36 13 10 23-4-1 7-22 4-12-8z" fill="${depoSand}"/><path d="M18 42v5m5-2v5m7-5v6m5-7v6m5-7v5" fill="none" opacity=".75"/>`;
}

function depoSponge(color,pad){
  return `<path d="m10 33 31-8 13 8-30 9z" fill="${pad}"/><path d="m10 33 14 9 30-9v9l-30 10-14-9z" fill="${color}"/><path d="m14 35 10 6 26-7" fill="none" opacity=".5"/><path d="M16 41h1m4 3h1m9 2h1m5-2h1m6-2h1m5-2h1" fill="none"/>`;
}

const uk2Equipment = {
  dust:depoMop(depoBlue),
  wet:depoMop(depoSage,'<path d="m11 45 12-5 28 3-9 8-30 2z" fill="#bedde5"/><path d="m13 51 29-2 8-5-2 8-7 5-29 1z" fill="#fbfaf0"/><path d="M17 52v4m6-4v4m6-4v4m6-5v4m6-6v5" opacity=".65"/>'),
  edge:depoMop(depoSage,'<path d="m14 46 20-7 17 7-21 9z" fill="#7caa8f"/><path d="m14 46 16 9 21-9v4l-21 9-16-9z" fill="#fbfaf0"/>'),
  coat:depoMop(depoSand,'<path d="m9 46 16-7 28 4-16 9z" fill="#eadbb2"/><path d="m9 46 28 6 16-9v5l-16 9-28-6z" fill="#fbfaf0"/>'),
  washer:'<path d="M30 34v19h6V34" fill="#b9c9c5"/><rect x="10" y="25" width="44" height="13" rx="5" fill="#fbfaf0"/><path d="M16 30h31m-27 4h23" opacity=".6"/>',
  sweep:'<path d="m15 38 6-11 23 6 7 14-26 8-15-7z" fill="#a6c9db"/><path d="m11 47 14 8 26-8m-29-20 1-13h7l1 15" fill="#a6c9db"/><path d="m30 37 18-19 5 4-15 21" fill="#eadbb2"/><path d="m28 36 14 6-7 8-14-6z" fill="#eadbb2"/><path d="m23 44 4-5m1 7 4-5m1 7 4-5" fill="none"/>',
  textile:'<path d="m8 30 32-12 15 5-33 13z" fill="#fbfaf0"/><path d="m9 42 33-12 13 5-33 13z" fill="#fbfaf0"/><path d="m14 30 27-10m-26 22 28-10" stroke="#b9c9c5"/>',
  cloth:depoCloth(depoBlue),
  blue:depoCloth(depoBlue),
  yellow:depoCloth('#ead488'),
  red:depoCloth('#dfa39a'),
  whitecloth:depoCloth(depoWhite),
  windowcloth:depoCloth('#dce6ec'),
  mat:depoCloth('#a5b7a7'),
  cover:depoCloth('#d3ddd7'),
  flat:'<path d="m8 31 19-8 29 8-16 13z" fill="#b9c9c5"/><path d="m8 31 32 13 16-13-1 7-15 13-32-13z" fill="#fbfaf0"/><path d="m13 37 24 10m-19-11 23 9m-14-12 16 7" fill="none" opacity=".6"/>',
  mop:'<path d="m7 36 18-7 18 7-18 12z" fill="#fbfaf0"/><path d="m7 39 18 12 18-12" fill="none"/><path d="M46 17v13m-4 1h8l7 18h-23z" fill="#eadbb2"/><path d="m43 36-3 12m7-12v12m3-12 3 12" fill="none"/>',
  double:depoPress(true), press:depoPress(false),
  bucket:depoBucket(depoBlue), yellowbucket:depoBucket('#e7cc73'),
  windowbucket:'<path d="M12 27h40l-5 24H17z" fill="#a6c9db"/><path d="m12 27 7-6h27l6 6-7 7H19z" fill="#dce9e4"/><path d="m22 26 24 1m-19-4-5 8m12-8-5 8m12-8-5 8m-17-7c2-15 27-16 31 1" fill="none"/>',
  dose:'<path d="M18 17h27l-3 35H22z" fill="#dceef1"/><path d="M45 23h6v12h-7M21 37h22v15H22z" fill="#bedde5"/><path d="M25 24h10m-9 6h7m-7 7h9m-8 6h6" fill="none"/>',
  single:depoDisc(false), spraydisc:depoDisc(true),
  driver:depoPadDisc(12,23,depoDark,true),
  pad:depoPadDisc(12,23,depoSteel),
  spraydriver:depoPadDisc(5,15,depoDark,true)+depoPadDisc(20,32,depoRed,true)+'<path d="M33 40v-6l2-2-2-2 4-2-2-2 2-2h5l-2 2 2 2-4 2 2 2-3 2v6z" fill="#b9c9c5"/>',
  spraypads:depoPadDisc(5,14,depoWhite)+depoPadDisc(21,31,depoRed),
  pads:depoPadDisc(5,14,depoBlue)+depoPadDisc(20,30,depoDark,true)+'<path d="M24 44v7m5-6v7m5-6v7m5-6v7m5-6v7m5-7v7m5-8v6" stroke="#eadbb2" stroke-width="2"/>',
  shampoobrush:depoPadDisc(12,18,depoDark,true)+'<path d="M16 35v8m5-7v9m5-8v9m5-8v10m5-10v10m5-10v9m5-11v9" stroke="#ae9560" stroke-width="3"/>',
  colorsponge:'<g transform="translate(2 -11) scale(.83)">'+depoSponge('#ead488','#83ab91')+'</g>'+depoSponge('#dfa39a','#a6c9db'),
  whitesponge:depoSponge('#ead488',depoWhite),
  dryvac:depoVac(depoSteel,'dry'),
  wetvac:'<path d="M12 32h26l-2 19H14z" fill="#a6c9db"/><ellipse cx="25" cy="32" rx="13" ry="5" fill="#465b56"/><path d="M22 27v-6h8v6m-8 14v5m16-7c16 0 15-19 8-19m4 2 8 29h-9" fill="none" stroke-width="2.4"/><path d="M12 51h25v4H12z" fill="#465b56"/><circle cx="17" cy="56" r="2.5" fill="#465b56"/><circle cx="33" cy="56" r="2.5" fill="#465b56"/>',
  extractor:depoVac(depoRed,'extractor'),
  brushvac:'<path d="M28 18h11v29H25V26zm4 0V8h10m-4 14c12 0 12 19 3 24" fill="#e1b67a" stroke-width="2.3"/><path d="M25 46h16l8 7v4H14v-5z" fill="#465b56"/><path d="M29 29h7v13h-7z" fill="#fbfaf0"/><path d="M19 53h24" stroke="#b9c9c5"/>',
  scrub:'<path d="M24 48h25l8 5v4H13v-6z" fill="#465b56"/><path d="M20 47V32l6-7 21 1 5 8v15H20z" fill="#a5b7a7"/><path d="M38 26V16l12-7h7m-7 0h8" fill="none" stroke-width="3"/><path d="M22 38h26v9H22z" fill="#ead488"/><circle cx="20" cy="53" r="4" fill="#465b56"/><circle cx="45" cy="53" r="4" fill="#465b56"/>',
  cart:'<path d="M10 46h46v7H10zm5 0V19h31l8-8" fill="#b9c9c5"/><path d="M15 29h32v3H15z" fill="#a5b7a7"/><path d="M18 20h11v9H18z" fill="#a6c9db"/><path d="M31 20h11v9H31z" fill="#c76e6c"/><path d="M20 33h15v13H20z" fill="#ead488"/><path d="M44 21h11l-3 25H41z" fill="#465b56"/><circle cx="17" cy="55" r="3" fill="#465b56"/><circle cx="47" cy="55" r="3" fill="#465b56"/>',
  fill:'<path d="M11 33c-1 21 40 23 43 3 2-17-27-23-34-9-6 12 11 17 19 12 6-4 0-12-8-8m-20 2 1-15h5" fill="none" stroke="#47776b" stroke-width="4"/><path d="M13 15h7v6h-7zm17 13h7v6h-7z" fill="#b9c9c5"/>',
  scraper:'<path d="m9 44 20-16 5 7-21 16z" fill="#c76e6c"/><path d="m26 29 9-8 8 8-10 8z" fill="#b9c9c5"/><path d="M43 24h10v25H43zm1-4h8v4h-8z" fill="#bedde5"/><path d="M45 33h6m-6 4h6"/>',
  glassscraper:'<path d="m22 48 12-20 7 4-12 21z" fill="#a6c9db"/><path d="m27 27 15-14 12 11-15 14z" fill="#b9c9c5"/><path d="m41 15 11 10" stroke="#fbfaf0" stroke-width="2.3"/>',
  spatula:'<path d="m16 24 28-6-3 14-6 5-4 17-7-2 4-17-8-3z" fill="#ead488"/><path d="m20 26 20-4" fill="none"/>',
  wetproduct:depoCanister('#a6c9db'), basic:depoCanister(depoSage),
  floorproduct:depoCanister('#c9d6ab'), emulsion:depoCanister(depoWhite),
  coating:depoCanister('#eadbb2'), alkali:depoCanister('#dbbd9a'),
  carpetproduct:depoCanister('#d6cadf'), shampoo:depoCanister('#cedbe0'),
  glass:depoBottle(depoBlue,true), surface:depoBottle(depoSage),
  sanitary:depoBottle('#ead488'), sanbasic:depoBottle('#dca39a'),
  foamprod:depoBottle('#ded5e5'), sprayer:depoBottle(depoWhite,true),
  wc:'<path d="M21 35c0-4 8-8 8-13v-6l12-5 4 6-10 5v7l6 7v16H21z" fill="#dfa39a"/><path d="m38 12 5-3 4 7-5 2" fill="#465b56"/><path d="M25 39h12v9H25z" fill="#fbfaf0"/>',
  bag:'<path d="m22 26 4-9h10l4 9 10 15-2 11H14l-2-10z" fill="#465b56"/><path d="m25 17-5-8 11 4 11-4-6 8m-14 9h18m-17 5-6 13m20-14 7 15" fill="none" stroke="#829790"/>',
  ladder:'<path d="m17 54 12-41h7l12 41m-27-12h23m-20-10h17m-14-10h11" fill="none" stroke="#76908a" stroke-width="3.2"/><path d="M16 54h7m19 0h7m-21-42h10" fill="none" stroke="#465b56" stroke-width="3"/>',
  stepladder:'<path d="m15 55 12-39h12l11 39m-23-39 5 39m-12-13h10m-8-10h7m-4-10h3" fill="none" stroke="#76908a" stroke-width="3.1"/><path d="M25 13h17v5H25z" fill="#ead488"/>',
  overflow:depoBrush(depoBlue),
  handbrush:depoBrush(depoSage),
  pilebrush:depoBrush(depoDark,true),
  washbrush:depoBrush(depoBlue,true)+'<path d="M45 11c15-3 14 24 6 34" fill="none" stroke="#668e9d" stroke-width="2.8"/>',
  aerator:'<path d="M20 47V32l10-7V13h11v12l8 7v15l-9 6H30z" fill="#a6c9db"/><ellipse cx="34.5" cy="41" rx="9" ry="6" fill="#fbfaf0"/><path d="M27 41h15m-10-5v10m5-10v10"/>',
  showerkey:'<path d="M12 37 36 24l2-9 11-5 6 6-8 5 4 6-9 3-26 15z" fill="#b9c9c5"/><circle cx="18" cy="39" r="2" fill="#fbfaf0"/>',
  driverbit:'<path d="m31 34 20-21 3 3-21 21z" fill="#b9c9c5"/><path d="m12 45 15-15 9 8-14 15c-4 3-12-4-10-8z" fill="#c76e6c"/><path d="m17 47 12-13" stroke="#fbfaf0"/>',
  watersqueegee:'<path d="m32 44 17-35" fill="none" stroke="#76908a" stroke-width="3"/><path d="m10 43 42 3v7l-42-3z" fill="#465b56"/><path d="m14 45 34 3" stroke="#bedde5"/>',
  squeegee:'<path d="m28 34 1 18h7l1-18" fill="#eadbb2"/><path d="m11 26 42-4v8l-42 4z" fill="#b9c9c5"/><path d="m11 25 42-4" stroke="#465b56" stroke-width="3"/>',
  foam:'<path d="M18 33h17l5 6v15H14V39zm4 0v-8h10v8m-9-8v-7h15l6-5h10v5l-12 5H31" fill="#a6c9db"/><path d="M37 23v7h-7m-11 13h15" fill="none"/><circle cx="55" cy="23" r="3" fill="#fbfaf0"/><circle cx="51" cy="30" r="2" fill="#fbfaf0"/>',
  lance:'<path d="M11 32h20l5 21H8zm5 0v-7h12v7" fill="#fbfaf0"/><path d="M28 26c12-9 11 17 14 18m-4-13 13-18h8m-21 18-2 6" fill="none" stroke-width="2.4"/><path d="M14 39h6m-6 6h6m-6 5h6"/>',
  pole:'<path d="M12 50 51 11" stroke="#b9c9c5" stroke-width="5"/><path d="m12 50 13-13m12-12 4-4m8-8 3-3" stroke="#47776b" stroke-width="5"/>',
  stainkit:'<path d="M9 25h46v26H9zm16 0v-8h14v8" fill="#eadbb2"/><path d="M9 33h46m-34 1v5h5v-5m12 0v5h5v-5" fill="none"/><path d="M16 43h32v5H16z" fill="#fbfaf0"/>',
  testcarpet:'<path d="m10 33 34-12 10 18-33 12zm11 18 2 4m4-6 2 4m4-6 2 4m4-6 2 4m4-6 2 4" fill="#d6cadf"/><path d="m15 35 29-10m-26 15 29-10m-26 15 29-10" fill="none" opacity=".6"/>',
  rubber:'<path d="M11 12h15l-1 24 9 7v9H9v-9zm24 4h13l-1 21 10 7v8H34V42z" fill="#465b56"/><path d="M9 48h25m0 0h23M12 16h12m12 4h11" stroke="#b9c9c5"/>'
};

function uk2DepoArt(key){
  const art=uk2Equipment[key];
  return art?`<svg xmlns="http://www.w3.org/2000/svg" class="depo-thumb" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="${depoInk}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`:'';
}

