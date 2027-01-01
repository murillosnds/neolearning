'use strict';

const FURIOUS_SRC="./assets/nelson_sair_licao.gif";
const CELEBRATE_SRC="./assets/celebrando.gif";
const MASCOT_SRC="./assets/nelson.png";

function owlSVG(size,mood,acc,face){
  mood=mood||'happy';acc=acc||'none';

  if(face===undefined)face=size<=56; 
  const sad=mood==='sad';
  const tears=sad?'<path d="M85 76 Q79 86 85 89 Q91 86 85 76 Z" fill="#4DC3FF" stroke="#1899D6" stroke-width="1.5"/><path d="M112 77 Q106 87 112 90 Q118 87 112 77 Z" fill="#4DC3FF" stroke="#1899D6" stroke-width="1.5"/>':'';
  const cap=acc==='cap'?'<g transform="translate(111,40) scale(.85)"><image href="assets/chapeu easter egg.png" x="-66" y="-50" width="150" height="80"/></g>':'';
  const crown=acc==='crown'?'<g transform="translate(111,30) scale(.85)"><path d="M-32 12 L-32 -10 L-15 3 L0 -17 L15 3 L32 -10 L32 12 Z" fill="#FFC800" stroke="#E6A800" stroke-width="3" stroke-linejoin="round"/><circle cx="-32" cy="-11" r="4" fill="#FF4B4B"/><circle cx="0" cy="-18" r="4" fill="#1CB0F6"/><circle cx="32" cy="-11" r="4" fill="#58CC02"/><rect x="-32" y="8" width="64" height="6" rx="2" fill="#E6A800"/></g>':'';
  const vb=face?'58 8 110 110':'0 0 220 220';
  return `<span class="owl" style="display:inline-block;line-height:0"><svg width="${size}" height="${size}" viewBox="${vb}">
  ${face?'':'<ellipse cx="113" cy="217" rx="52" ry="4.5" fill="rgba(15,40,80,.14)"/>'}
  <image href="${MASCOT_SRC}" x="8" y="15" width="220" height="220" preserveAspectRatio="xMidYMid meet"/>
  ${tears}${cap}${crown}</svg></span>`;
}

function chestSVG(size,opened){
  return `<svg class="chestsvg${opened?' opened':''}" width="${size}" height="${size*0.87}" viewBox="0 0 120 104">
  <g class="loot"><ellipse cx="60" cy="42" rx="36" ry="15" fill="#FFF3BF"/>
  <polygon points="42,30 50,38 42,48 34,38" fill="#22D3EE" stroke="#0BA5C9" stroke-width="2"/>
  <polygon points="60,20 69,30 60,42 51,30" fill="#67E8F9" stroke="#0BA5C9" stroke-width="2"/>
  <polygon points="79,30 86,38 79,47 72,38" fill="#22D3EE" stroke="#0BA5C9" stroke-width="2"/>
  <path d="M25 22l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="#FFC800"/>
  <path d="M95 16l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#FFC800"/></g>
  <g class="lid"><path d="M16 48 L16 34 Q16 18 34 18 L86 18 Q104 18 104 34 L104 48 Z" fill="#C98F4C" stroke="#8A5A2B" stroke-width="3"/>
  <rect x="33" y="18" width="11" height="30" fill="#FFC800" stroke="#E6A800" stroke-width="2"/>
  <rect x="76" y="18" width="11" height="30" fill="#FFC800" stroke="#E6A800" stroke-width="2"/></g>
  <rect x="16" y="48" width="88" height="44" rx="8" fill="#B07C3F" stroke="#8A5A2B" stroke-width="3"/>
  <path d="M18 70 H102" stroke="#8A5A2B" stroke-width="2" opacity=".45"/>
  <rect x="33" y="48" width="11" height="44" fill="#FFC800" stroke="#E6A800" stroke-width="2"/>
  <rect x="76" y="48" width="11" height="44" fill="#FFC800" stroke="#E6A800" stroke-width="2"/>
  <rect x="51" y="42" width="18" height="22" rx="5" fill="#FFC800" stroke="#E6A800" stroke-width="2.5"/>
  <circle cx="60" cy="50" r="3.2" fill="#8A5A2B"/><rect x="58.4" y="51" width="3.2" height="7" rx="1.5" fill="#8A5A2B"/>
  </svg>`;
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

function bookSVG(size){
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100">
  <rect x="22" y="14" width="58" height="72" rx="9" fill="#CE82FF" stroke="#9C36B5" stroke-width="3.5"/>
  <rect x="22" y="14" width="13" height="72" rx="6" fill="#9C36B5"/>
  <rect x="43" y="32" width="27" height="5" rx="2.5" fill="#fff" opacity=".9"/>
  <rect x="43" y="45" width="27" height="5" rx="2.5" fill="#fff" opacity=".75"/>
  <rect x="43" y="58" width="18" height="5" rx="2.5" fill="#fff" opacity=".6"/>
  <circle cx="57" cy="74" r="6.5" fill="#FFC800" stroke="#E6A800" stroke-width="2"/></svg>`;
}
