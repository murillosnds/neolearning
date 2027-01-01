'use strict';

function gFracIdentify(L){const n=pick(L<1?[2,3,4]:L<2?[3,4,6]:[4,6,8]);const k=ri(1,n-1);const type=pick(['pizza','bar']);const o=fracOpts(k,n);
  return{kind:'choice',tag:'Frações',tagC:'purple',title:'Que fração está pintada?',visual:`<div class="q-visual-inner">${fracSVG(n,k,type,150)}</div>`,options:o.options,correct:o.correct,explain:`De ${n} partes iguais, ${k} estão pintadas: ${k}/${n}`}
}

function gFracPick(){const pool=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,6],[5,6],[2,6]];
  const chosen=[];const seen=new Set();
  while(chosen.length<3){const f=pick(pool);const v=f[0]/f[1];if(!seen.has(v)){seen.add(v);chosen.push(f)}}
  const ti=ri(0,2);const tk=chosen[ti];const sh=shuffle(chosen);
  return{kind:'image',tag:'Frações',tagC:'purple',title:`Qual mostra ${tk[0]}/${tk[1]}?`,visual:'',options:sh.map(f=>({t:`${f[0]}/${f[1]}`,svg:fracSVG(f[1],f[0],pick(['pizza','bar']),104)})),correct:sh.findIndex(f=>f[0]===tk[0]&&f[1]===tk[1]),explain:`${tk[0]}/${tk[1]} = ${tk[0]} de ${tk[1]} partes iguais`}
}

function gFracOf(L){const it=pick(ITEMS);const n=pick([2,3,4]),q=ri(2,3+L),t=n*q;
  return{kind:'keypad',tag:'Fração de quantidade',tagC:'purple',title:`Quanto é 1/${n} de ${t}?`,visual:eq(emojiRow(it.e,Math.min(t,12)),'÷',bn(n),'=',QM),answer:q,explain:`1/${n} de ${t} = ${t} ÷ ${n} = ${q}`}
}

function gFracAdd(L){const n=pick([4,5,6]);const a=ri(1,n-2),b=ri(1,n-1-a);const s=a+b;const o=fracOpts(s,n);
  return{kind:'choice',tag:'Soma de frações',tagC:'purple',title:'Quanto é a soma?',visual:eq(fracTxt(a,n),'+',fracTxt(b,n),'=',QM),options:o.options,correct:o.correct,explain:`${a}/${n} + ${b}/${n} = ${s}/${n} (some só os numeradores)`}
}

gFracAdd.minL=2;

function gFracWord(){const n1=pick(NAMES);const n=pick([4,6,8]),k=ri(1,n-1);const o=fracOpts(k,n);
  return{kind:'choice',tag:'Probleminha',tagC:'green',title:'Resolva o probleminha',visual:storyCard('🍕',`Uma pizza foi cortada em ${n} fatias iguais. ${n1} comeu ${k}. Que fração da pizza foi comida?`),options:o.options,correct:o.correct,explain:`${k} de ${n} fatias = ${k}/${n}`}
}
