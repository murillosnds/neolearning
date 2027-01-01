'use strict';

function starSVG(fill,size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100"><path d="M50 10 L61 38 L92 38 L67 57 L76 88 L50 70 L24 88 L33 57 L8 38 L39 38 Z" fill="${fill}" stroke="${fill}" stroke-width="9" stroke-linejoin="round"/></svg>`
}


function magnetSVG(size, mood, acc) {
  mood = mood || 'happy';
  acc = acc || 'none';

  const sad = mood === 'sad';

  const image = sad
    ? 'assets/nelson_sair_licao.gif'
    : 'assets/nelson.png';

  const helmet = acc === 'astro'
    ? `<image
         href="assets/astronauta.png"
         x="-12"
         y="1"
         width="250"
         height="250"
         preserveAspectRatio="xMidYMid meet"
       />`
    : '';

  const crown = acc === 'crown'
    ? `<image
         href="assets/coroa.png"
         x="-30"
         y="-20"
         width="280"
         height="70"
         preserveAspectRatio="xMidYMid meet"
       />`
    : '';

  return `
    <span class="magnet" style="display:inline-block;line-height:0">
      <svg width="${size}" height="${size}" viewBox="0 0 220 220">

        <image
          href="${image}"
          x="0"
          y="0"
          width="220"
          height="220"
          preserveAspectRatio="xMidYMid meet"
        />

        ${helmet}
        ${crown}

      </svg>
    </span>
  `;
}

function chestSVG(size,opened) {
  return `<svg class="chestsvg${opened?' opened':''}" width="${size}" height="${size*0.87}" viewBox="0 0 120 104">
  <g class="loot"><ellipse cx="60" cy="42" rx="36" ry="15" fill="#FFF3BF"/>
  <polygon points="42,30 50,38 42,48 34,38" fill="#22D3EE" stroke="#0BA5C9" stroke-width="2"/>
  <polygon points="60,20 69,30 60,42 51,30" fill="#67E8F9" stroke="#0BA5C9" stroke-width="2"/>
  <polygon points="79,30 86,38 79,47 72,38" fill="#22D3EE" stroke="#0BA5C9" stroke-width="2"/>
  <path d="M25 22l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="#FFC800"/>
  <path d="M95 16l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#FF4FA3"/></g>
  <g class="lid"><path d="M16 48 L16 34 Q16 18 34 18 L86 18 Q104 18 104 34 L104 48 Z" fill="#C98F4C" stroke="#8A5A2B" stroke-width="3"/>
  <rect x="33" y="18" width="11" height="30" fill="#FFC800" stroke="#E6A800" stroke-width="2"/>
  <rect x="76" y="18" width="11" height="30" fill="#FFC800" stroke="#E6A800" stroke-width="2"/></g>
  <rect x="16" y="48" width="88" height="44" rx="8" fill="#B07C3F" stroke="#8A5A2B" stroke-width="3"/>
  <path d="M18 70 H102" stroke="#8A5A2B" stroke-width="2" opacity=".45"/>
  <rect x="33" y="48" width="11" height="44" fill="#FFC800" stroke="#E6A800" stroke-width="2"/>
  <rect x="76" y="48" width="11" height="44" fill="#FFC800" stroke="#E6A800" stroke-width="2"/>
  <rect x="51" y="42" width="18" height="22" rx="5" fill="#FFC800" stroke="#E6A800" stroke-width="2.5"/>
  <circle cx="60" cy="50" r="3.2" fill="#8A5A2B"/><rect x="58.4" y="51" width="3.2" height="7" rx="1.5" fill="#8A5A2B"/></svg>`;
}

function trophySVG(size){
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100">
  <path d="M30 24 Q13 24 16 36 Q19 48 33 47" fill="none" stroke="#E6A800" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M70 24 Q87 24 84 36 Q81 48 67 47" fill="none" stroke="#E6A800" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M29 18 H71 V38 Q71 58 50 61 Q29 58 29 38 Z" fill="#FFC800" stroke="#E6A800" stroke-width="3"/>
  <rect x="26" y="13" width="48" height="9" rx="4.5" fill="#FFD43B" stroke="#E6A800" stroke-width="2.5"/>
  <path d="M50 28 l3.4 7 7.6.9-5.6 5.2 1.5 7.6-6.9-3.9-6.9 3.9 1.5-7.6-5.6-5.2 7.6-.9z" fill="#fff" opacity=".9"/>
  <rect x="45" y="60" width="10" height="11" fill="#E6A800"/>
  <rect x="33" y="70" width="34" height="9" rx="3.5" fill="#B8860B"/>
  <rect x="28" y="79" width="44" height="8" rx="3.5" fill="#8A5A2B"/></svg>`;
}

function labBookSVG(size){
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100">
  <rect x="22" y="14" width="58" height="72" rx="9" fill="#5C7CFA" stroke="#2B4ACB" stroke-width="3.5"/>
  <rect x="22" y="14" width="13" height="72" rx="6" fill="#2B4ACB"/>
  <path d="M60 28 L52 46 h9 L54 66 L70 42 h-9 L68 28 Z" fill="#FFC800" stroke="#E6A800" stroke-width="2" stroke-linejoin="round"/>
  <rect x="43" y="72" width="27" height="4.5" rx="2.2" fill="#fff" opacity=".8"/>
  <circle cx="58" cy="84" r="5" fill="#22D3EE"/></svg>`;
}

function roadSVG(d,t,size){
  size=size||300;
  return `<svg width="${size}" height="${size*112/300}" viewBox="0 0 300 112">
  <text x="16" y="32" font-size="20">🏁</text><text x="264" y="32" font-size="20">🏁</text>
  <path d="M34 40 H266" stroke="#8FA0BC" stroke-width="2.5" stroke-dasharray="5 5"/>
  <path d="M34 34 v12M266 34 v12" stroke="#8FA0BC" stroke-width="2.5"/>
  <text x="150" y="32" text-anchor="middle" font-size="15" font-weight="900" fill="#1B2A4A" font-family="Nunito,sans-serif">${d} m</text>
  <rect x="10" y="64" width="280" height="26" rx="8" fill="#3E4C63"/>
  <path d="M22 77 H278" stroke="#fff" stroke-width="3" stroke-dasharray="14 11" opacity=".85"/>
  <text x="128" y="62" font-size="34">🚗</text>
  <text x="150" y="107" text-anchor="middle" font-size="14" font-weight="900" fill="#44557A" font-family="Nunito,sans-serif">⏱ ${t} s</text></svg>`;
}

function vectorSVG(m,a,size){
  size=size||240;
  return `<svg width="${size}" height="${size*0.5}" viewBox="0 0 240 120">
  <path d="M10 96 H230" stroke="#8FA0BC" stroke-width="3"/>
  <path d="M20 96 l-8 10M50 96 l-8 10M80 96 l-8 10M110 96 l-8 10M140 96 l-8 10M170 96 l-8 10M200 96 l-8 10M230 96 l-8 10" stroke="#8FA0BC" stroke-width="2"/>
  <rect x="52" y="52" width="64" height="44" rx="8" fill="#E0E7FF" stroke="#3B5BDB" stroke-width="4"/>
  <text x="84" y="80" text-anchor="middle" font-size="15" font-weight="900" fill="#2B4ACB" font-family="Nunito,sans-serif">${m} kg</text>
  <path d="M120 74 H196" stroke="#FF4B4B" stroke-width="6" stroke-linecap="round"/>
  <path d="M196 74 l-14 -9M196 74 l-14 9" stroke="#FF4B4B" stroke-width="6" stroke-linecap="round"/>
  <text x="160" y="58" text-anchor="middle" font-size="15" font-weight="900" fill="#EA2B2B" font-family="Nunito,sans-serif">F = ?</text>
  <text x="84" y="34" text-anchor="middle" font-size="13" font-weight="900" fill="#44557A" font-family="Nunito,sans-serif">a = ${a} m/s²</text></svg>`;
}

function hillSVG(m,h,size){
  size=size||250;
  return `<svg width="${size}" height="${size*0.52}" viewBox="0 0 250 130">
  <path d="M10 112 H240" stroke="#8FA0BC" stroke-width="3"/>
  <path d="M22 112 Q60 112 84 74 Q104 42 130 34" fill="none" stroke="#3B5BDB" stroke-width="5" stroke-linecap="round"/>
  <circle cx="130" cy="22" r="14" fill="#FFC800" stroke="#E6A800" stroke-width="3"/>
  <text x="130" y="27" text-anchor="middle" font-size="10" font-weight="900" fill="#7A5A00" font-family="Nunito,sans-serif">${m}kg</text>
  <path d="M160 22 V112" stroke="#0BA5C9" stroke-width="2.5" stroke-dasharray="5 5"/>
  <path d="M154 22 h12M154 112 h12" stroke="#0BA5C9" stroke-width="2.5"/>
  <text x="186" y="70" font-size="14" font-weight="900" fill="#0BA5C9" font-family="Nunito,sans-serif">h = ${h} m</text>
  <text x="222" y="106" font-size="16">🌍</text></svg>`;
}

function appleSVG(h,size){
  size=size||220;
  return `<svg width="${size}" height="${size*0.62}" viewBox="0 0 220 136">
  <path d="M10 120 H210" stroke="#8FA0BC" stroke-width="3"/>
  <rect x="52" y="66" width="14" height="54" rx="5" fill="#8A5A2B"/>
  <circle cx="59" cy="46" r="34" fill="#58CC02"/><circle cx="34" cy="58" r="22" fill="#4CAF02"/><circle cx="86" cy="58" r="22" fill="#4CAF02"/>
  <text x="112" y="46" font-size="26">🍎</text>
  <path d="M126 54 V108" stroke="#FF4B4B" stroke-width="4" stroke-dasharray="7 6" stroke-linecap="round"/>
  <path d="M126 108 l-8 -12M126 108 l8 -12" stroke="#FF4B4B" stroke-width="4" stroke-linecap="round"/>
  <path d="M156 40 V118" stroke="#0BA5C9" stroke-width="2.5" stroke-dasharray="5 5"/>
  <path d="M150 40 h12M150 118 h12" stroke="#0BA5C9" stroke-width="2.5"/>
  <text x="168" y="84" font-size="14" font-weight="900" fill="#0BA5C9" font-family="Nunito,sans-serif">h = ${h} m</text></svg>`;
}

function waveSVG(cycles,amp,size,color){
  size=size||240;amp=amp||26;color=color||'#3B5BDB';
  let pts='';for(let x=0;x<=240;x+=4){const y=55-amp*Math.sin(x/240*cycles*6.283);pts+=`${x},${y.toFixed(1)} `}
  return `<svg width="${size}" height="${size*110/240}" viewBox="0 0 240 110">
  <path d="M0 55 H240" stroke="#C4CEE0" stroke-width="2" stroke-dasharray="4 5"/>
  <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M6 100 H234" stroke="#8FA0BC" stroke-width="2"/>
  <path d="M6 95 v10M234 95 v10" stroke="#8FA0BC" stroke-width="2"/></svg>`;
}

function circuitSVG(kind,size){
  size=size||210;
  const bulb=(x,y,on)=>`<circle cx="${x}" cy="${y}" r="13" fill="${on?'#FFF3BF':'#EEF2FE'}" stroke="#1B2A4A" stroke-width="3.5"/><path d="M${x-8} ${y-8} L${x+8} ${y+8}M${x+8} ${y-8} L${x-8} ${y+8}" stroke="#1B2A4A" stroke-width="2.5"/>${on?`<circle cx="${x}" cy="${y}" r="20" fill="#FFC800" opacity=".25"/>`:''}`;
  const bat=`<path d="M28 62 V88" stroke="#1B2A4A" stroke-width="4"/><path d="M20 70 h16M24 80 h8" stroke="#1B2A4A" stroke-width="4"/><text x="12" y="56" font-size="11" font-weight="900" fill="#44557A" font-family="Nunito,sans-serif">+</text>`;
  let inner='';
  if(kind==='series')inner=`<path d="M28 62 V30 H182 V110 H28 V88" fill="none" stroke="#1B2A4A" stroke-width="3.5"/>${bulb(80,30,true)}${bulb(132,30,true)}${bat}`;
  else if(kind==='parallel')inner=`<path d="M28 62 V30 H182 V110 H28 V88" fill="none" stroke="#1B2A4A" stroke-width="3.5"/><path d="M70 30 V62 H142 V30" fill="none" stroke="#1B2A4A" stroke-width="3.5"/><path d="M70 62 V86 H142 V62" fill="none" stroke="#1B2A4A" stroke-width="3.5"/>${bulb(106,62,true)}${bulb(106,86,true)}${bat}`;
  else inner=`<path d="M28 62 V30 H86 M124 30 H182 V110 H28 V88" fill="none" stroke="#1B2A4A" stroke-width="3.5"/><path d="M86 30 L120 12" stroke="#EA2B2B" stroke-width="4" stroke-linecap="round"/><circle cx="86" cy="30" r="4" fill="#1B2A4A"/><circle cx="124" cy="30" r="4" fill="#1B2A4A"/>${bulb(150,30,false)}${bat}`;
  return `<svg width="${size}" height="${size*140/210}" viewBox="0 0 210 140">${inner}</svg>`;
}

function ohmSVG(U,R,i,size){
  size=size||220;
  return `<svg width="${size}" height="${size*0.62}" viewBox="0 0 220 136">
  <path d="M30 40 H190 V106 H30 Z" fill="none" stroke="#1B2A4A" stroke-width="3.5"/>
  <path d="M30 62 V84" stroke="#fff" stroke-width="6"/><path d="M30 58 V88" stroke="#1B2A4A" stroke-width="4"/><path d="M22 66 h16M26 80 h8" stroke="#1B2A4A" stroke-width="4"/>
  <path d="M84 40 l8 -10 12 20 12 -20 12 20 12 -20 8 10" fill="none" stroke="#1B2A4A" stroke-width="3.5" stroke-linejoin="round"/>
  <text x="118" y="18" text-anchor="middle" font-size="13" font-weight="900" fill="#2B4ACB" font-family="Nunito,sans-serif">R = ${R} Ω</text>
  <circle cx="160" cy="106" r="12" fill="#FFF3BF" stroke="#1B2A4A" stroke-width="3"/><path d="M153 99 l14 14M167 99 l-14 14" stroke="#1B2A4A" stroke-width="2.2"/>
  <path d="M60 106 h30" stroke="#0BA5C9" stroke-width="4" stroke-linecap="round"/><path d="M90 106 l-9 -6M90 106 l-9 6" stroke="#0BA5C9" stroke-width="4" stroke-linecap="round"/>
  <text x="76" y="126" text-anchor="middle" font-size="12" font-weight="900" fill="#0BA5C9" font-family="Nunito,sans-serif">i = ${i} A</text>
  <text x="14" y="52" font-size="12" font-weight="900" fill="#44557A" font-family="Nunito,sans-serif">U = ?</text></svg>`;
}

function barMagnetSVG(mode,size){
  size=size||230;
  const arrows=mode==='attract'
    ?'<path d="M96 60 h22" stroke="#58A700" stroke-width="4" stroke-linecap="round"/><path d="M118 60 l-8 -6M118 60 l-8 6" stroke="#58A700" stroke-width="4" stroke-linecap="round"/><path d="M134 60 h-22" stroke="#58A700" stroke-width="4" stroke-linecap="round"/><path d="M112 60 l8 -6M112 60 l8 6" stroke="#58A700" stroke-width="4" stroke-linecap="round"/>'
    :'<path d="M104 60 h-24" stroke="#EA2B2B" stroke-width="4" stroke-linecap="round"/><path d="M80 60 l8 -6M80 60 l8 6" stroke="#EA2B2B" stroke-width="4" stroke-linecap="round"/><path d="M126 60 h24" stroke="#EA2B2B" stroke-width="4" stroke-linecap="round"/><path d="M150 60 l-8 -6M150 60 l-8 6" stroke="#EA2B2B" stroke-width="4" stroke-linecap="round"/>';
  const right=mode==='attract'?['#3B5BDB','S','#FF4B4B','N']:['#FF4B4B','N','#3B5BDB','S'];
  return `<svg width="${size}" height="${size*0.52}" viewBox="0 0 230 120">
  <path class="field" d="M40 34 Q115 -8 190 34" fill="none" stroke="#22D3EE" stroke-width="3" stroke-dasharray="6 8"/>
  <rect x="20" y="44" width="48" height="34" rx="5" fill="#FF4B4B"/><rect x="68" y="44" width="28" height="34" rx="5" fill="#3B5BDB"/>
  <text x="44" y="67" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">N</text>
  <text x="82" y="67" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">S</text>
  <rect x="134" y="44" width="28" height="34" rx="5" fill="${right[0]}"/><rect x="162" y="44" width="48" height="34" rx="5" fill="${right[2]}"/>
  <text x="148" y="67" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${right[1]}</text>
  <text x="186" y="67" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${right[3]}</text>
  ${arrows}
  <text x="115" y="104" text-anchor="middle" font-size="13" font-weight="900" fill="#44557A" font-family="Nunito,sans-serif">${mode==='attract'?'polos opostos se aproximando':'polos iguais se aproximando'}</text></svg>`;
}

function prismSVG(size){
  size=size||230;
  const cols=['#FF4B4B','#FF8A00','#FFC800','#58CC02','#22D3EE','#8B5CF6'];
  let rays='';cols.forEach((c,i)=>{rays+=`<path d="M138 62 L216 ${34+i*11}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`});
  return `<svg width="${size}" height="${size*0.56}" viewBox="0 0 230 128">
  <path d="M14 62 H92" stroke="#F1F5FF" stroke-width="7" stroke-linecap="round"/><path d="M14 62 H92" stroke="#C4CEE0" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="M112 22 L146 96 L78 96 Z" fill="rgba(165,184,255,.35)" stroke="#3B5BDB" stroke-width="4" stroke-linejoin="round"/>
  ${rays}<text x="30" y="46" font-size="12" font-weight="900" fill="#44557A" font-family="Nunito,sans-serif">luz branca</text></svg>`;
}

function mirrorSVG(ang,size){
  size=size||220;const a=ang*Math.PI/180;
  const ix=110-70*Math.sin(a),iy=64-70*Math.cos(a)*0+64-70*Math.cos(a);
  const incX=110-80*Math.sin(a),incY=64+0;
  return `<svg width="${size}" height="${size*0.58}" viewBox="0 0 220 128">
  <path d="M110 14 V114" stroke="#3B5BDB" stroke-width="6" stroke-linecap="round"/>
  <path d="M116 20 l8 -6M116 40 l8 -6M116 60 l8 -6M116 80 l8 -6M116 100 l8 -6" stroke="#A5B8FF" stroke-width="3"/>
  <path d="M110 64 H30" stroke="#8FA0BC" stroke-width="2" stroke-dasharray="5 5"/>
  <path d="M${(110-78*Math.cos(a)).toFixed(1)} ${(64-78*Math.sin(a)).toFixed(1)} L110 64" stroke="#FF8A00" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M110 64 L${(110+78*Math.cos(a)).toFixed(1)} ${(64-78*Math.sin(a)).toFixed(1)}" stroke="#FFC800" stroke-width="4.5" stroke-linecap="round"/>
  <text x="52" y="106" font-size="13" font-weight="900" fill="#FF8A00" font-family="Nunito,sans-serif">entrada ${ang}°</text>
  <text x="132" y="106" font-size="13" font-weight="900" fill="#B8860B" font-family="Nunito,sans-serif">saída ?</text></svg>`;
}

function heatSVG(mode,size){
  size=size||120;
  if(mode==='conducao')return `<svg width="${size}" height="${size}" viewBox="0 0 120 120">
   <path d="M24 62 H84 V96 Q84 104 76 104 H32 Q24 104 24 96 Z" fill="#EEF2FE" stroke="#1B2A4A" stroke-width="3.5"/>
   <path d="M26 74 H82 V96 Q82 102 76 102 H32 Q26 102 26 96 Z" fill="#FF8A00" opacity=".7"/>
   <path d="M64 78 L98 26" stroke="#8FA0BC" stroke-width="6" stroke-linecap="round"/>
   <path d="M70 66 l6 4M78 54 l6 4M86 42 l6 4" stroke="#EA2B2B" stroke-width="3" stroke-linecap="round"/>
   <text x="98" y="20" font-size="14">🥄</text>
   <path d="M36 112 q4 -6 0 -10M52 112 q4 -6 0 -10M68 112 q4 -6 0 -10" stroke="#FF8A00" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  if(mode==='conveccao')return `<svg width="${size}" height="${size}" viewBox="0 0 120 120">
   <path d="M24 40 H96 V92 Q96 102 86 102 H34 Q24 102 24 92 Z" fill="#EEF2FE" stroke="#1B2A4A" stroke-width="3.5"/>
   <path d="M26 52 H94 V92 Q94 100 86 100 H34 Q26 100 26 92 Z" fill="#7DD3FC" opacity=".8"/>
   <path d="M44 88 Q40 66 52 58" fill="none" stroke="#EA2B2B" stroke-width="3.5" stroke-linecap="round"/><path d="M52 58 l-8 1M52 58 l-1 8" stroke="#EA2B2B" stroke-width="3.5" stroke-linecap="round"/>
   <path d="M76 58 Q80 80 68 88" fill="none" stroke="#0BA5C9" stroke-width="3.5" stroke-linecap="round"/><path d="M68 88 l8 -1M68 88 l1 -8" stroke="#0BA5C9" stroke-width="3.5" stroke-linecap="round"/>
   <path d="M40 112 q4 -6 0 -10M60 112 q4 -6 0 -10M80 112 q4 -6 0 -10" stroke="#FF8A00" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 120 120">
   <circle cx="60" cy="34" r="18" fill="#FFC800" stroke="#E6A800" stroke-width="3"/>
   <path d="M60 6 v-4M60 62 v6M32 34 h-6M88 34 h6M40 14 l-5 -5M80 14 l5 -5M40 54 l-5 5M80 54 l5 5" stroke="#FF8A00" stroke-width="3.5" stroke-linecap="round"/>
   <path d="M46 66 L38 92M60 68 L60 94M74 66 L82 92" stroke="#FF8A00" stroke-width="3.5" stroke-dasharray="6 5" stroke-linecap="round"/>
   <text x="46" y="114" font-size="20">🤲</text></svg>`;
}

function densitySVG(size){
  size=size||150;
  return `<svg width="${size}" height="${size*0.85}" viewBox="0 0 150 128">
  <path d="M30 20 V100 Q30 110 40 110 H110 Q120 110 120 100 V20" fill="#F4F7FF" stroke="#0A9C8F" stroke-width="4"/>
  <path d="M32 44 H118 V100 Q118 108 110 108 H40 Q32 108 32 100 Z" fill="#7DD3FC" opacity=".8"/>
  <rect x="46" y="34" width="26" height="18" rx="4" fill="#FFC800" stroke="#E6A800" stroke-width="2.5"/>
  <rect x="84" y="88" width="24" height="18" rx="4" fill="#8FA0BC" stroke="#5A6B8C" stroke-width="2.5"/>
  <text x="59" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#B8860B" font-family="Nunito,sans-serif">flutua</text>
  <text x="96" y="84" text-anchor="middle" font-size="11" font-weight="900" fill="#44557A" font-family="Nunito,sans-serif">afunda</text></svg>`;
}

function thermoSVG(c,size){
  size=size||110;const y=88-(c/100)*64;
  return `<svg width="${size}" height="${size*1.2}" viewBox="0 0 110 132">
  <rect x="44" y="12" width="22" height="84" rx="11" fill="#F4F7FF" stroke="#1B2A4A" stroke-width="3.5"/>
  <circle cx="55" cy="106" r="16" fill="#FF4B4B" stroke="#C93030" stroke-width="3"/>
  <rect x="50" y="${y.toFixed(1)}" width="10" height="${(96-y).toFixed(1)}" fill="#FF4B4B"/>
  <path d="M70 24 h10M70 40 h10M70 56 h10M70 72 h10M70 88 h10" stroke="#8FA0BC" stroke-width="2.5"/>
  <text x="86" y="28" font-size="10" font-weight="900" fill="#44557A" font-family="Nunito,sans-serif">100</text>
  <text x="86" y="92" font-size="10" font-weight="900" fill="#44557A" font-family="Nunito,sans-serif">0</text>
  <path d="M36 ${y.toFixed(1)} h-12" stroke="#2B4ACB" stroke-width="3" stroke-linecap="round"/>
  <text x="12" y="${(y+4).toFixed(1)}" font-size="11" font-weight="900" fill="#2B4ACB" font-family="Nunito,sans-serif">${c}°C</text></svg>`;
}

const emojiArt=(e,s)=>`<svg width="${s||104}" height="${s||104}" viewBox="0 0 100 100"><text x="50" y="68" text-anchor="middle" font-size="56">${e}</text></svg>`;
