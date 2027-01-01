'use strict';

function starSVG(fill,size){return `<svg width="${size}" height="${size}" viewBox="0 0 100 100"><path d="M50 10 L61 38 L92 38 L67 57 L76 88 L50 70 L24 88 L33 57 L8 38 L39 38 Z" fill="${fill}" stroke="${fill}" stroke-width="9" stroke-linejoin="round"/></svg>`}


function flaskSVG(size, mood, acc) {
  mood = mood || 'happy';
  acc = acc || 'none';

  const sad = mood === 'sad';

  const image = sad
    ? 'assets/nelson_sair_licao.gif'
    : './assets/nelson.png';

  const gog = acc === 'gog'
  ? `<image
       href="assets/mago.png"
       x="0"
       y="0"
       width="220"
       height="220"
       preserveAspectRatio="xMidYMid meet"
     />`
  : '';
  const crown = acc === 'crown'
    ? `<g transform="translate(110,16)">
        <path d="M-26 10 L-26 -8 L-12 2 L0 -14 L12 2 L26 -8 L26 10 Z"
          fill="#FFC800" stroke="#E6A800" stroke-width="3"/>
        <circle cx="-26" cy="-9" r="3.5" fill="#FF4FA3"/>
        <circle cx="0" cy="-15" r="3.5" fill="#00C9A7"/>
        <circle cx="26" cy="-9" r="3.5" fill="#8B5CF6"/>
      </g>`
    : '';

  return `
    <span class="flask" style="display:inline-block;line-height:0">
      <svg width="${size}" height="${size}" viewBox="0 0 220 220">

        <image
          href="${image}"
          x="8"
          y="15"
          width="220"
          height="220"
          preserveAspectRatio="xMidYMid meet"
        />

        ${gog}
        ${crown}

      </svg>
    </span>
  `;
}


function chestSVG(size,opened){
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
  <rect x="22" y="14" width="58" height="72" rx="9" fill="#A855F7" stroke="#7E22CE" stroke-width="3.5"/>
  <rect x="22" y="14" width="13" height="72" rx="6" fill="#7E22CE"/>
  <path d="M52 30 h12 M55 30 v10 l-8 16 q-2 5 3 5 h18 q5 0 3-5 l-8-16 v-10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M49 52 h20" stroke="#fff" stroke-width="3" opacity=".7"/>
  <circle cx="58" cy="72" r="6.5" fill="#FFC800" stroke="#E6A800" stroke-width="2"/></svg>`;
}

const CPK={H:['#EAF2F7','#3B5566'],O:['#FF4B4B','#fff'],C:['#3B4A5A','#fff'],N:['#4263EB','#fff'],S:['#FFC800','#7A5A00'],Cl:['#58CC02','#fff'],Na:['#8B5CF6','#fff'],K:['#A855F7','#fff'],Mg:['#0FB5A6','#fff'],Ca:['#FF8A00','#fff'],Fe:['#C98F4C','#fff'],Cu:['#E8590C','#fff'],Al:['#9AA7B5','#fff']};
const chipEl=s=>{const c=CPK[s]||['#9AA7B5','#fff'];return `<span class="achip" style="--ac:${c[0]};--af:${c[1]}">${s}</span>`};
const MOL={
 H2O:{a:[['O',75,40,20],['H',38,80,13],['H',112,80,13]],b:[[0,1,1],[0,2,1]]},
 CO2:{a:[['C',75,55,17],['O',27,55,19],['O',123,55,19]],b:[[0,1,2],[0,2,2]]},
 O2:{a:[['O',52,55,20],['O',98,55,20]],b:[[0,1,2]]},
 N2:{a:[['N',52,55,20],['N',98,55,20]],b:[[0,1,3]]},
 H2:{a:[['H',55,55,14],['H',95,55,14]],b:[[0,1,1]]},
 CH4:{a:[['C',75,55,17],['H',75,17,12],['H',75,93,12],['H',33,55,12],['H',117,55,12]],b:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]]},
 NH3:{a:[['N',75,38,18],['H',38,84,12],['H',75,92,12],['H',112,84,12]],b:[[0,1,1],[0,2,1],[0,3,1]]},
 HCl:{a:[['H',48,55,14],['Cl',100,55,20]],b:[[0,1,1]]},
 NaCl:{a:[['Na',48,55,19],['Cl',102,55,20]],b:[[0,1,1]],ionic:true}
};

function moleculeSVG(key,size){
  const m=MOL[key];if(!m)return '';size=size||150;
  let bonds='';
  for(const[i,j,order]of m.b){
    const A=m.a[i],B=m.a[j];const dx=B[1]-A[1],dy=B[2]-A[2];const len=Math.hypot(dx,dy);
    const px=-dy/len,py=dx/len;
    for(let k=0;k<order;k++){const off=(k-(order-1)/2)*5;
      bonds+=`<line x1="${A[1]+px*off}" y1="${A[2]+py*off}" x2="${B[1]+px*off}" y2="${B[2]+py*off}" stroke="#9DB8B0" stroke-width="3.5" ${m.ionic?'stroke-dasharray="5 5"':''}/>`}
  }
  let atoms='';
  for(const[s,x,y,r]of m.a){const c=CPK[s]||['#9AA7B5','#fff'];
    atoms+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c[0]}" stroke="rgba(18,51,58,.25)" stroke-width="2.5"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="${r*.85}" font-weight="900" fill="${c[1]}" font-family="Nunito,sans-serif">${s}</text>`}
  if(m.ionic)atoms+=`<text x="48" y="26" text-anchor="middle" font-size="15" font-weight="900" fill="#8B5CF6" font-family="Nunito,sans-serif">+</text><text x="102" y="26" text-anchor="middle" font-size="17" font-weight="900" fill="#58A700" font-family="Nunito,sans-serif">−</text>`;
  return `<svg width="${size}" height="${size*110/150}" viewBox="0 0 150 110">${bonds}${atoms}</svg>`;
}

function bohrSVG(el,size){
  size=size||150;const sh=el.sh||[2,8];let rings='',dots='';
  sh.forEach((n,i)=>{const r=24+i*13;rings+=`<circle cx="75" cy="75" r="${r}" fill="none" stroke="#BFE8DE" stroke-width="2.5"/>`;
    for(let k=0;k<n;k++){const a=(k/n)*6.283+i*.5;dots+=`<circle cx="${(75+r*Math.cos(a)).toFixed(1)}" cy="${(75+r*Math.sin(a)).toFixed(1)}" r="4" fill="#00A389"/>`}});
  return `<svg width="${size}" height="${size}" viewBox="0 0 150 150">${rings}${dots}
  <circle cx="75" cy="75" r="16" fill="#FFC800" stroke="#E6A800" stroke-width="3"/>
  <text x="75" y="80" text-anchor="middle" font-size="12" font-weight="900" fill="#7A5A00" font-family="Nunito,sans-serif">${el.s}</text></svg>`;
}

function tileSVG(sym,z,name,size){
  size=size||118;
  return `<svg width="${size}" height="${size*1.08}" viewBox="0 0 110 120">
  <rect x="4" y="4" width="102" height="112" rx="14" fill="#E4F7F1" stroke="#00A389" stroke-width="4"/>
  <text x="16" y="28" font-size="15" font-weight="900" fill="#40605C" font-family="Nunito,sans-serif">${z}</text>
  <text x="55" y="76" text-anchor="middle" font-size="42" font-weight="900" fill="#12333A" font-family="Nunito,sans-serif">${sym}</text>
  ${name?`<text x="55" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#00907C" font-family="Nunito,sans-serif">${name}</text>`:''}</svg>`;
}

const EP={H:[1,1],He:[1,18],Li:[2,1],Be:[2,2],B:[2,13],C:[2,14],N:[2,15],O:[2,16],F:[2,17],Ne:[2,18],Na:[3,1],Mg:[3,2],Al:[3,13],Si:[3,14],P:[3,15],S:[3,16],Cl:[3,17],Ar:[3,18],K:[4,1],Ca:[4,2],Fe:[4,8],Cu:[4,11],Zn:[4,12],Br:[4,17],Ag:[5,11],I:[5,17],Au:[6,11],Hg:[6,12],Pb:[6,14]};
function tableSVG(hlSym){
  const rows=[[1,[1,18]],[2,[1,2,13,14,15,16,17,18]],[3,[1,2,13,14,15,16,17,18]]];
  for(let r=4;r<=7;r++)rows.push([r,Array.from({length:18},(_,i)=>i+1)]);
  const hl=hlSym&&EP[hlSym];let rects='';
  for(const[r,cols]of rows)for(const c of cols){
    const x=(c-1)*12+2,y=(r-1)*12+2;const isHl=hl&&hl[0]===r&&hl[1]===c;
    rects+=`<rect x="${x}" y="${y}" width="11" height="11" rx="2" fill="${isHl?'#FF4FA3':'#CFEAE2'}"/>`;
    if(isHl)rects+=`<text x="${x+5.5}" y="${y+8}" text-anchor="middle" font-size="6" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${hlSym}</text>`}
  return `<svg width="222" height="88" viewBox="0 0 222 88">${rects}</svg>`;
}

function particleSVG(state,size){
  size=size||150;let dots='';
  const P={solid:[[47,32],[63,32],[79,32],[95,32],[47,48],[63,48],[79,48],[95,48],[47,64],[63,64],[79,64],[95,64],[47,80],[63,80],[79,80],[95,80]],
    liquid:[[38,84],[56,80],[74,86],[92,79],[110,84],[46,68],[66,70],[86,66],[104,69],[58,56],[80,54],[98,57]],
    gas:[[30,26],[70,18],[112,30],[46,52],[92,48],[124,64],[34,80],[76,86],[110,88]]};
  for(const[x,y]of P[state])dots+=`<circle cx="${x}" cy="${y}" r="7" fill="#00C9A7" stroke="#00A389" stroke-width="2"/>`;
  if(state==='gas')dots+='<path d="M38 22l6-4M118 26l6-4M100 84l6 4" stroke="#9DB8B0" stroke-width="2" stroke-linecap="round"/>';
  return `<svg width="${size}" height="${size*104/150}" viewBox="0 0 150 104"><rect x="4" y="4" width="142" height="96" rx="12" fill="#F4FCF9" stroke="#0A9C8F" stroke-width="3.5"/>${dots}</svg>`;
}

const PH_COLORS=['#E11D48','#EA580C','#F59E0B','#FACC15','#A3E635','#4ADE80','#22C55E','#14B8A6','#0EA5E9','#3B82F6','#6366F1','#8B5CF6','#A855F7','#9333EA','#7E22CE'];
function phSVG(marker){
  let cells='';
  for(let i=0;i<15;i++){const x=i*20+2;
    cells+=`<rect x="${x}" y="16" width="18" height="22" rx="3" fill="${PH_COLORS[i]}"/><text x="${x+9}" y="50" text-anchor="middle" font-size="8.5" font-weight="900" fill="#40605C" font-family="Nunito,sans-serif">${i}</text>`;
    if(marker===i)cells+=`<path d="M${x+3} 12 L${x+15} 12 L${x+9} 4 Z" fill="#12333A"/><rect x="${x-1}" y="14" width="20" height="26" rx="4" fill="none" stroke="#12333A" stroke-width="2.5"/>`}
  return `<svg width="304" height="56" viewBox="0 0 304 56">${cells}</svg>`;
}

function miniFlask(color,label,size){
  size=size||92;
  return `<svg width="${size}" height="${size*1.15}" viewBox="0 0 90 104">
  <path d="M38 10 L38 34 L18 78 Q14 92 28 92 L62 92 Q76 92 72 78 L52 34 L52 10" fill="#F4FCF9" stroke="#0A9C8F" stroke-width="4" stroke-linejoin="round"/>
  <path d="M25 62 L65 62 L72 78 Q76 92 62 92 L28 92 Q14 92 18 78 Z" fill="${color}"/>
  <rect x="33" y="5" width="24" height="8" rx="4" fill="#CFF2EA" stroke="#0A9C8F" stroke-width="3"/>
  ${label?`<text x="45" y="82" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">${label}</text>`:''}</svg>`;
}

function mixSVG(type,size){
  size=size||120;
  let inner='';
  if(type==='hetero')inner='<path d="M22 50 H98 V88 Q98 96 90 96 H30 Q22 96 22 88 Z" fill="#7DD3FC"/><path d="M22 36 H98 V50 H22 Z" fill="#FFC800"/><path d="M22 50 H98" stroke="#E6A800" stroke-width="2" stroke-dasharray="4 4"/>';
  else if(type==='homo'){inner='<path d="M22 36 H98 V88 Q98 96 90 96 H30 Q22 96 22 88 Z" fill="#00C9A7" opacity=".85"/>';for(let i=0;i<10;i++)inner+=`<circle cx="${30+(i*17)%62}" cy="${46+(i*13)%42}" r="2.2" fill="#fff" opacity=".8"/>`}
  else inner='<path d="M22 36 H98 V88 Q98 96 90 96 H30 Q22 96 22 88 Z" fill="#BFDBFE" opacity=".7"/><circle cx="40" cy="88" r="4" fill="#B07C3F"/><circle cx="55" cy="90" r="4" fill="#B07C3F"/><circle cx="70" cy="87" r="4" fill="#B07C3F"/><circle cx="84" cy="90" r="4" fill="#B07C3F"/><circle cx="48" cy="80" r="3.5" fill="#B07C3F"/><circle cx="76" cy="80" r="3.5" fill="#B07C3F"/>';
  return `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><path d="M22 16 L22 88 Q22 96 30 96 H90 Q98 96 98 88 L98 16" fill="#F4FCF9" stroke="#0A9C8F" stroke-width="4" stroke-linejoin="round"/><path d="M22 16 L14 10" stroke="#0A9C8F" stroke-width="4" stroke-linecap="round"/>${inner}<path d="M30 24 V40" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></svg>`;
}

function gearSVG(kind,size){
  size=size||110;const L='#00C9A7';
  const shapes={
    bequer:`<path d="M25 14 L25 86 Q25 96 35 96 H85 Q95 96 95 86 L95 14" fill="#F4FCF9" stroke="#0A9C8F" stroke-width="4" stroke-linejoin="round"/><path d="M25 14 L17 8" stroke="#0A9C8F" stroke-width="4" stroke-linecap="round"/><path d="M27 56 H93 V86 Q93 94 85 94 H35 Q27 94 27 86 Z" fill="${L}" opacity=".85"/><path d="M80 30 h10M80 44 h10M80 58 h10" stroke="#0A9C8F" stroke-width="2.5"/>`,
    erlenmeyer:`<path d="M46 12 L46 38 L24 82 Q19 94 32 94 H88 Q101 94 96 82 L74 38 L74 12" fill="#F4FCF9" stroke="#0A9C8F" stroke-width="4" stroke-linejoin="round"/><rect x="41" y="7" width="38" height="9" rx="4.5" fill="#CFF2EA" stroke="#0A9C8F" stroke-width="3"/><path d="M31 66 L89 66 L96 82 Q101 94 88 94 H32 Q19 94 24 82 Z" fill="${L}" opacity=".85"/>`,
    proveta:`<rect x="46" y="10" width="28" height="80" rx="4" fill="#F4FCF9" stroke="#0A9C8F" stroke-width="4"/><path d="M48 52 H72 V86 H48 Z" fill="${L}" opacity=".85"/><path d="M50 24 h10M50 34 h10M50 44 h10M50 54 h10M50 64 h10M50 74 h10" stroke="#0A9C8F" stroke-width="2"/><path d="M34 94 H86" stroke="#0A9C8F" stroke-width="5" stroke-linecap="round"/><path d="M46 90 L38 94M74 90 L82 94" stroke="#0A9C8F" stroke-width="4"/>`,
    tubo:`<path d="M48 10 L48 80 Q48 94 60 94 Q72 94 72 80 L72 10" fill="#F4FCF9" stroke="#0A9C8F" stroke-width="4" stroke-linejoin="round"/><path d="M50 48 H70 V80 Q70 92 60 92 Q50 92 50 80 Z" fill="${L}" opacity=".85"/><rect x="43" y="6" width="34" height="8" rx="4" fill="#CFF2EA" stroke="#0A9C8F" stroke-width="3"/>`,
    funil:`<path d="M22 16 H98 L68 56 L68 90 L52 90 L52 56 Z" fill="#F4FCF9" stroke="#0A9C8F" stroke-width="4" stroke-linejoin="round"/><path d="M32 24 H88 L66 52 H54 Z" fill="${L}" opacity=".6"/><circle cx="52" cy="34" r="3" fill="#B07C3F"/><circle cx="64" cy="30" r="3" fill="#B07C3F"/><circle cx="72" cy="38" r="3" fill="#B07C3F"/>`};
  return `<svg width="${size}" height="${size}" viewBox="0 0 120 104">${shapes[kind]}</svg>`;
}

function bondSVG(type,size){
  size=size||190;
  if(type==='ionic')return `<svg width="${size}" height="${size*0.55}" viewBox="0 0 190 104">
   <circle cx="45" cy="58" r="24" fill="#8B5CF6"/><text x="45" y="64" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">Na</text>
   <circle cx="145" cy="58" r="26" fill="#58CC02"/><text x="145" y="64" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">Cl</text>
   <path d="M72 44 Q95 26 118 44" fill="none" stroke="#FF8A00" stroke-width="3.5" stroke-dasharray="6 5" stroke-linecap="round"/><path d="M114 38 l6 6-8 2" fill="none" stroke="#FF8A00" stroke-width="3.5" stroke-linecap="round"/>
   <circle cx="95" cy="30" r="7" fill="#FFC800" stroke="#E6A800" stroke-width="2"/><text x="95" y="34" text-anchor="middle" font-size="9" font-weight="900" fill="#7A5A00" font-family="Nunito,sans-serif">e⁻</text>
   <text x="45" y="20" text-anchor="middle" font-size="15" font-weight="900" fill="#8B5CF6" font-family="Nunito,sans-serif">vira +</text>
   <text x="145" y="20" text-anchor="middle" font-size="15" font-weight="900" fill="#58A700" font-family="Nunito,sans-serif">vira −</text></svg>`;
  if(type==='covalent')return `<svg width="${size}" height="${size*0.55}" viewBox="0 0 190 104">
   <circle cx="70" cy="55" r="30" fill="#EAF2F7" stroke="#3B5566" stroke-width="3"/><circle cx="120" cy="55" r="30" fill="#FF4B4B" opacity=".9"/>
   <path d="M95 30 A30 30 0 0 1 95 80 A30 30 0 0 1 95 30Z" fill="#FFC800" opacity=".55"/>
   <text x="52" y="61" text-anchor="middle" font-size="16" font-weight="900" fill="#3B5566" font-family="Nunito,sans-serif">H</text>
   <text x="138" y="61" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">O</text>
   <circle cx="91" cy="50" r="4" fill="#12333A"/><circle cx="99" cy="60" r="4" fill="#12333A"/>
   <text x="95" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="#40605C" font-family="Nunito,sans-serif">elétrons compartilhados</text></svg>`;
  let grid='';for(let r=0;r<2;r++)for(let c=0;c<4;c++){grid+=`<circle cx="${35+c*40}" cy="${38+r*36}" r="14" fill="#00C9A7"/><text x="${35+c*40}" y="${44+r*36}" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">+</text>`}
  let es='';for(let i=0;i<7;i++)es+=`<circle cx="${22+i*24}" cy="${i%2?56:24}" r="4.5" fill="#FFC800" stroke="#E6A800" stroke-width="1.5"/>`;
  return `<svg width="${size}" height="${size*0.5}" viewBox="0 0 190 96">${grid}${es}<text x="95" y="92" text-anchor="middle" font-size="11" font-weight="900" fill="#40605C" font-family="Nunito,sans-serif">“mar” de elétrons livres</text></svg>`;
}

function funnelSVG(size){
  size=size||130;
  return `<svg width="${size}" height="${size}" viewBox="0 0 130 130">
  <path d="M25 12 H105 L75 52 L75 74 L55 74 L55 52 Z" fill="#F4FCF9" stroke="#0A9C8F" stroke-width="4" stroke-linejoin="round"/>
  <path d="M38 20 H92 L70 46 H60 Z" fill="#BFDBFE" opacity=".8"/>
  <circle cx="58" cy="30" r="3.5" fill="#B07C3F"/><circle cx="70" cy="26" r="3.5" fill="#B07C3F"/><circle cx="78" cy="34" r="3.5" fill="#B07C3F"/>
  <path d="M40 82 L40 112 Q40 120 48 120 H82 Q90 120 90 112 L90 82" fill="#F4FCF9" stroke="#0A9C8F" stroke-width="4"/>
  <path d="M42 96 H88 V112 Q88 118 82 118 H48 Q42 118 42 112 Z" fill="#7DD3FC"/>
  <path d="M65 76 v6" stroke="#7DD3FC" stroke-width="4" stroke-linecap="round"/></svg>`;
}

function rxnHTML(rx,mi){
  const side=(arr,s)=>arr.map((p,i)=>{
    const miss=mi&&mi.s===s&&mi.i===i;
    const c=miss?'<span class="coef-q">❓</span>':(p[0]>1?`<span class="coef">${p[0]}</span>`:'');
    return `<span class="species">${c}<span class="formula">${fSub(p[1])}</span></span>`}).join('<span class="rx-plus">+</span>');
  return `<div class="rxn">${side(rx.l,'l')}<span class="rx-arrow">→</span>${side(rx.r,'r')}</div>`;
}

const ELEMS=[
 {s:'H',n:'Hidrogênio',z:1,a:1,sh:[1]},{s:'He',n:'Hélio',z:2,a:4,sh:[2]},{s:'Li',n:'Lítio',z:3,a:7,sh:[2,1]},
 {s:'C',n:'Carbono',z:6,a:12,sh:[2,4]},{s:'N',n:'Nitrogênio',z:7,a:14,sh:[2,5]},{s:'O',n:'Oxigênio',z:8,a:16,sh:[2,6]},
 {s:'F',n:'Flúor',z:9,a:19,sh:[2,7]},{s:'Ne',n:'Neônio',z:10,a:20,sh:[2,8]},{s:'Na',n:'Sódio',z:11,a:23,sh:[2,8,1]},
 {s:'Mg',n:'Magnésio',z:12,a:24,sh:[2,8,2]},{s:'Al',n:'Alumínio',z:13,a:27,sh:[2,8,3]},{s:'Si',n:'Silício',z:14,a:28,sh:[2,8,4]},
 {s:'P',n:'Fósforo',z:15,a:31,sh:[2,8,5]},{s:'S',n:'Enxofre',z:16,a:32,sh:[2,8,6]},{s:'Cl',n:'Cloro',z:17,a:35,sh:[2,8,7]},
 {s:'Ar',n:'Argônio',z:18,a:40,sh:[2,8,8]},{s:'K',n:'Potássio',z:19,a:39,sh:[2,8,8,1]},{s:'Ca',n:'Cálcio',z:20,a:40,sh:[2,8,8,2]},
 {s:'Fe',n:'Ferro',z:26,a:56},{s:'Cu',n:'Cobre',z:29,a:64},{s:'Zn',n:'Zinco',z:30,a:65},{s:'Br',n:'Bromo',z:35,a:80},
 {s:'Ag',n:'Prata',z:47,a:108},{s:'I',n:'Iodo',z:53,a:127},{s:'Au',n:'Ouro',z:79,a:197},{s:'Hg',n:'Mercúrio',z:80,a:201},{s:'Pb',n:'Chumbo',z:82,a:207}];
const TRICKY=[['Potássio','K',['P','Po']],['Sódio','Na',['S','N']],['Ferro','Fe',['F','Fr']],['Cobre','Cu',['C','Co']],['Prata','Ag',['Au','Al']],['Ouro','Au',['Ag','O']],['Mercúrio','Hg',['Mg','Mn']],['Chumbo','Pb',['P','Co']]];
const USES=[['Hélio','Balões de festa: é leve e não pega fogo',['Hidrogênio','Oxigênio']],
 ['Cobre','Fios elétricos: ótimo condutor',['Ferro','Enxofre']],
 ['Ouro','Joias: brilhante e não enferruja',['Ferro','Chumbo']],
 ['Oxigênio','Essencial para a respiração',['Nitrogênio','Hélio']],
 ['Cloro','Desinfetar a água da piscina',['Flúor','Neônio']],
 ['Cálcio','Fortalecer ossos e dentes',['Ferro','Sódio']],
 ['Carbono','Forma o diamante e o grafite',['Silício','Enxofre']],
 ['Mercúrio','Termômetros antigos: metal líquido',['Chumbo','Zinco']],
 ['Hidrogênio','Combustível dos foguetes',['Hélio','Argônio']],
 ['Nitrogênio','Forma 78% do ar que respiramos',['Oxigênio','Carbono']]];
const FAMS=[
 {n:'Metais alcalinos',ex:['Lítio','Sódio','Potássio'],syms:['Li','Na','K']},
 {n:'Alcalinoterrosos',ex:['Magnésio','Cálcio'],syms:['Mg','Ca']},
 {n:'Halogênios',ex:['Flúor','Cloro','Bromo','Iodo'],syms:['F','Cl','Br','I']},
 {n:'Gases nobres',ex:['Hélio','Neônio','Argônio'],syms:['He','Ne','Ar']}];
const BONDS=[{f:'NaCl',t:'Iônica'},{f:'KBr',t:'Iônica'},{f:'MgO',t:'Iônica'},{f:'CaCl2',t:'Iônica'},
 {f:'H2O',t:'Covalente'},{f:'CO2',t:'Covalente'},{f:'CH4',t:'Covalente'},{f:'NH3',t:'Covalente'},{f:'O2',t:'Covalente'},{f:'HCl',t:'Covalente'},
 {f:'Fe',t:'Metálica'},{f:'Cu',t:'Metálica'},{f:'Au',t:'Metálica'}];
const BOND_WHY={'Iônica':'Metal + não metal: há transferência de elétrons','Covalente':'Não metais compartilham pares de elétrons','Metálica':'Metal puro: cátions em um mar de elétrons'};
const FORMS=[
 {f:'H2O',n:'Água',at:{H:2,O:1}},{f:'CO2',n:'Gás carbônico',at:{C:1,O:2}},{f:'O2',n:'Gás oxigênio',at:{O:2}},
 {f:'H2',n:'Gás hidrogênio',at:{H:2}},{f:'N2',n:'Gás nitrogênio',at:{N:2}},{f:'NaCl',n:'Sal de cozinha',at:{Na:1,Cl:1}},
 {f:'HCl',n:'Ácido clorídrico',at:{H:1,Cl:1}},{f:'CH4',n:'Metano',at:{C:1,H:4}},{f:'NH3',n:'Amônia',at:{N:1,H:3}},
 {f:'CaCO3',n:'Calcário',at:{Ca:1,C:1,O:3}},{f:'H2SO4',n:'Ácido sulfúrico',at:{H:2,S:1,O:4}},{f:'C6H12O6',n:'Glicose',at:{C:6,H:12,O:6}}];
const RXNS=[
 {l:[[2,'H2'],[1,'O2']],r:[[2,'H2O']],lv:0,why:'4 H e 2 O de cada lado'},
 {l:[[1,'N2'],[3,'H2']],r:[[2,'NH3']],lv:1,why:'2 N e 6 H de cada lado'},
 {l:[[1,'CH4'],[2,'O2']],r:[[1,'CO2'],[2,'H2O']],lv:1,why:'1 C, 4 H e 4 O de cada lado'},
 {l:[[2,'Na'],[1,'Cl2']],r:[[2,'NaCl']],lv:0,why:'2 Na e 2 Cl de cada lado'},
 {l:[[2,'Mg'],[1,'O2']],r:[[2,'MgO']],lv:0,why:'2 Mg e 2 O de cada lado'},
 {l:[[4,'Fe'],[3,'O2']],r:[[2,'Fe2O3']],lv:2,why:'4 Fe e 6 O de cada lado'},
 {l:[[2,'KClO3']],r:[[2,'KCl'],[3,'O2']],lv:2,why:'2 K, 2 Cl e 6 O de cada lado'},
 {l:[[2,'H2O2']],r:[[2,'H2O'],[1,'O2']],lv:1,why:'4 H e 4 O de cada lado'},
 {l:[[1,'C3H8'],[5,'O2']],r:[[3,'CO2'],[4,'H2O']],lv:3,why:'3 C, 8 H e 10 O de cada lado'},
 {l:[[2,'Al'],[6,'HCl']],r:[[2,'AlCl3'],[3,'H2']],lv:3,why:'2 Al, 6 H e 6 Cl de cada lado'}];
const CHANGES=[
 {n:'Fusão',d:'sólido → líquido',ex:'Gelo derretendo',e:['❄️','💧']},
 {n:'Evaporação',d:'líquido → gás',ex:'Roupa secando no varal',e:['💧','☁️']},
 {n:'Condensação',d:'gás → líquido',ex:'Gotas no copo gelado',e:['☁️','💧']},
 {n:'Solidificação',d:'líquido → sólido',ex:'Água virando gelo',e:['💧','❄️']},
 {n:'Sublimação',d:'sólido → gás',ex:'Gelo seco virando névoa',e:['❄️','☁️']}];
const PHS=[['Suco de limão',2],['Vinagre',3],['Café',5],['Água pura',7],['Água do mar',8],['Bicarbonato',9],['Sabão',10],['Soda cáustica',14]];
const MIXES=[['Água + sal dissolvido','Homogênea'],['Água + açúcar dissolvido','Homogênea'],['Ar sem poluição','Homogênea'],['Bronze (cobre + estanho)','Homogênea'],
 ['Água + óleo','Heterogênea'],['Água + areia','Heterogênea'],['Granito','Heterogênea'],['Salada de frutas','Heterogênea']];
const SEPS=[['Água + areia','Filtração'],['Água + sal (recuperar a água)','Destilação'],['Água + óleo','Decantação'],['Feijão + pedrinhas','Catação'],['Limalha de ferro + areia','Separação magnética'],['Água do mar (obter o sal)','Evaporação']];
const SAFETY=[
 ['O que fazer se cair ácido na sua mão?','Lavar com água corrente','Passar um pano seco','Esperar secar sozinho'],
 ['Como cheirar um produto no laboratório?','Abanar o vapor com a mão','Cheirar bem de perto','Provar um pouquinho'],
 ['O que protege seus olhos no laboratório?','Óculos de proteção','Boné','Luvas de lã'],
 ['Antes de experimentar, você deve...','Ler o roteiro com atenção','Misturar tudo bem rápido','Apagar as luzes'],
 ['Onde descartar restos de reagentes?','No frasco de descarte indicado','Sempre na pia','No lixo comum'],
 ['Cabelo comprido no laboratório deve ficar...','Preso','Solto','Molhado']];
const RX_KIND=[['Ferrugem no portão',0],['Queimar papel',0],['Leite azedar',0],['Assar um bolo',0],['Fogo de artifício',0],
 ['Gelo derretendo',1],['Rasgar papel',1],['Quebrar um copo',1],['Dissolver açúcar na água',1],['Amassar uma latinha',1]];
const GEARS=[['bequer','Béquer','Aquecer e misturar líquidos'],['erlenmeyer','Erlenmeyer','Misturar sem respingar'],['proveta','Proveta','Medir volumes com precisão'],['tubo','Tubo de ensaio','Reações em pequena escala'],['funil','Funil','Ajudar na filtração']];