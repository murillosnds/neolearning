'use strict';

const QM='<span class="qmark">❓</span>';
const emojiRow=(e,n,gone)=>{gone=gone||0;let h='<span class="erow">';for(let i=0;i<n;i++){const g=i>=n-gone;h+=`<span class="emo${g?' gone':''}"><b>${e}</b>${g?'<i>✕</i>':''}</span>`}return h+'</span>'};
const eq=(...parts)=>`<div class="equation">${parts.map(p=>p.startsWith('<')?p:`<span class="op">${p}</span>`).join('')}</div>`;
const bn=v=>`<span class="bignum">${v}</span>`;
const fracTxt=(a,n)=>`<span class="frac"><b>${a}</b><i></i><b>${n}</b></span>`;
const storyCard=(e,t)=>`<div class="story"><span class="semo">${e}</span><p>${t}</p></div>`;

function numOpts(ans,spread){
  spread=spread||[1,2,3];const vals=[ans];let g=0;
  while(vals.length<3&&g++<60){const d=ans+pick(spread)*(Math.random()<.5?-1:1);if(d>=0&&!vals.includes(d))vals.push(d)}
  let f=ans+1;while(vals.length<3){if(!vals.includes(f))vals.push(f);f++}
  const sh=shuffle(vals);
  return{options:sh.map(v=>({t:String(v)})),correct:sh.indexOf(ans)};
}

function fracOpts(k,n){
  const key=(a,b)=>a+'/'+b;const ans=key(k,n);
  const cand=[ans,key(n-k,n),key(Math.max(1,k-1),n),key(Math.min(n-1,k+1),n),key(k,n+1),key(1,n)];
  const vals=[ans];for(const c of cand){if(vals.length>=3)break;if(!vals.includes(c))vals.push(c)}
  let i=2;while(vals.length<3){const c=key(Math.min(n-1,k+i),n+i);if(!vals.includes(c))vals.push(c);i++}
  const sh=shuffle(vals);return{options:sh.map(v=>({t:v})),correct:sh.indexOf(ans)};
}

const ITEMS = [
  { e: '🍌', n: 'bananas',    g: 'f' },
  { e: '🍎', n: 'maçãs',      g: 'f' },
  { e: '🍓', n: 'morangos',   g: 'm' },
  { e: '🍪', n: 'biscoitos',  g: 'm' },
  { e: '🍬', n: 'balas',      g: 'f' },
  { e: '🧁', n: 'cupcakes',   g: 'm' },
  { e: '🍩', n: 'rosquinhas', g: 'f' },
  { e: '⭐', n: 'estrelas',   g: 'f' },
  { e: '🎈', n: 'balões',     g: 'm' },
  { e: '🐟', n: 'peixinhos',  g: 'm' }
];
const NAMES=['Nelson','Lia','Theo','Maya','Bia','Caio'];
