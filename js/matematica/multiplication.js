'use strict';

function gMulGroups(L){const it=pick(ITEMS);const g=ri(2,Math.min(3+L,5)),e=ri(2,Math.min(3+L,6));const t=g*e;
  const groups=`<div class="groups">${Array.from({length:g},()=>`<span class="group">${emojiRow(it.e,e)}</span>`).join('')}</div>`;
  const base={tag:'Grupos iguais',tagC:'blue',title:`Quantas ${it.n} ao todo?`,visual:groups+eq(bn(g),'×',bn(e),'=',QM),explain:`${g} × ${e} = ${t}`};
  if(L===0){const o=numOpts(t,[e,1,2]);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:t}
}

function gMulTable(L){const tables=[[2,3],[4,5],[6,7],[8,9,10]];const a=pick(tables[Math.min(L,3)]),b=ri(2,9);
  return{kind:'keypad',tag:'Tabuada',tagC:'amber',title:`Quanto é ${a} × ${b}?`,visual:eq(bn(a),'×',bn(b),'=',QM),answer:a*b,explain:`${a} × ${b} = ${a*b}`}
}

function gMulMissing(L){const a=ri(2,Math.min(5+L,9)),b=ri(2,6);const o=numOpts(b,[1,2]);
  return{kind:'choice',tag:'Complete a conta',tagC:'blue',title:'Qual número completa a conta?',visual:eq(bn(a),'×',QM,'=',bn(a*b)),options:o.options,correct:o.correct,explain:`${a} × ${b} = ${a*b}`}
}

function gMulWord(L){const it=pick(ITEMS);const n1=pick(NAMES);const g=ri(2,3+L),e=ri(2,4+L);const t=g*e;
  const q=`Cada caixa tem ${e} ${it.n}. ${n1} comprou ${g} caixas. Quantas ${it.n} ao todo?`;
  const base={tag:'Probleminha',tagC:'green',title:'Resolva o probleminha',visual:storyCard('📦',q),explain:`${g} × ${e} = ${t}`};
  if(L===0){const o=numOpts(t,[e,2]);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:t}
}

function gMatchMul(){const seen=new Set(),pairs=[];let g=0;
  while(pairs.length<4&&g++<150){const a=ri(2,5),b=ri(2,9),p=a*b;if(!seen.has(p)){seen.add(p);pairs.push({l:`${a} × ${b}`,r:String(p)})}}
  for(let f=12;pairs.length<4;f+=3){if(!seen.has(f)){seen.add(f);pairs.push({l:`3 × ${f/3}`,r:String(f)})}}
  return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte cada conta ao resultado',visual:'',pairs,explain:'Todos os pares conectados!'}
}

gMatchMul.isMatch=true;
