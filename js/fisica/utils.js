'use strict';

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const fmt=n=>Number(n).toLocaleString('pt-BR');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const bn=v=>`<span class="bignum">${v}</span>`;
const eq=(...parts)=>`<div class="equation">${parts.map(p=>p.startsWith('<')?p:`<span class="op">${p}</span>`).join('')}</div>`;
const storyCard=(e,t)=>`<div class="story"><span class="semo">${e}</span><p>${t}</p></div>`;
const givens=(...pairs)=>`<div class="givens">${pairs.map(p=>`<span class="gchip"><b>${p[0]}</b>= ${p[1]}</span>`).join('')}</div>`;
const fml=s=>`<div class="pformula">${s.replace(/\?/g,'<span class="coef-q">❓</span>').replace(/\b([vdtFmaPhUirWTEfλρ])\b/g,'<i>$1</i>')}</div>`;

function numOpts(ans,spread,min){
  min=min===undefined?0:min;spread=spread||[1,2,3];const vals=[ans];let g=0;
  while(vals.length<3&&g++<60){const d=ans+pick(spread)*(Math.random()<.5?-1:1);if(d>=min&&!vals.includes(d))vals.push(d)}
  let f=ans+1;while(vals.length<3){if(f>=min&&!vals.includes(f))vals.push(f);f++}
  const sh=shuffle(vals);return{options:sh.map(v=>({t:String(v)})),correct:sh.indexOf(ans)};
}

function optSet(ans,distr){
  const vals=[ans];for(const d of distr){if(vals.length>=3)break;if(d!==ans&&!vals.includes(d))vals.push(d)}
  let i=2;while(vals.length<3){const d=ans+' ·'+i;if(!vals.includes(d))vals.push(d);i++}
  const sh=shuffle(vals);return{options:sh.map(t=>({t})),correct:sh.indexOf(ans)};
}
const PRAISE=['Excelente!','Cálculo perfeito!','Mandou muito bem!','Incrível!','Você é um gênio da física!','Continue assim!','Espetacular!'];
const TAGC={blue:'#2B4ACB',purple:'#A855F7',green:'#58A700',amber:'#E8850C',pink:'#DB2777',cyan:'#0BA5C9',red:'#EA2B2B'};
const QM='<span class="qmark">❓</span>';
