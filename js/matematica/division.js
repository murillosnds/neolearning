'use strict';

function gDivShare(L){const it=pick(ITEMS);const d=ri(2,Math.min(3+L,5)),q=ri(2,Math.min(3+L,6)),t=d*q;
  const base={tag:'Reparta igualmente',tagC:'blue',title:`Divida ${t} ${it.n} em ${d} grupos iguais. Quantas em cada grupo?`,visual:eq(emojiRow(it.e,Math.min(t,12)),'÷',bn(d),'=',QM),explain:`${t} ÷ ${d} = ${q}`};
  if(L===0){const o=numOpts(q,[1,2]);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:q}
}

function gDivExact(L){const d=ri(2,Math.min(4+L,9)),q=ri(2,Math.min(5+L,9)),t=d*q;
  return{kind:'keypad',tag:'Conta rápida',tagC:'amber',title:`Quanto é ${t} ÷ ${d}?`,visual:eq(bn(t),'÷',bn(d),'=',QM),answer:q,explain:`${t} ÷ ${d} = ${q}, pois ${d} × ${q} = ${t}`}
}

function gDivMissing(L){const d=ri(2,5),q=ri(2,4+L),t=d*q;const o=numOpts(d,[1,2]);
  return{kind:'choice',tag:'Complete a conta',tagC:'blue',title:'Qual número completa a conta?',visual:eq(bn(t),'÷',QM,'=',bn(q)),options:o.options,correct:o.correct,explain:`${t} ÷ ${d} = ${q}`}
}

function gDivWord(L){const it=pick(ITEMS);const n1=pick(NAMES);const d=ri(2,3+L),q=ri(2,4+L),t=d*q;
  const txt=`${n1} vai dividir ${t} ${it.n} igualmente entre ${d} amigos. Quantas ${it.n} cada amigo recebe?`;
  const base={tag:'Probleminha',tagC:'green',title:'Resolva o probleminha',visual:storyCard(it.e,txt),explain:`${t} ÷ ${d} = ${q}`};
  if(L===0){const o=numOpts(q,[1,2]);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:q}
}

function gMatchDiv(){const seen=new Set(),pairs=[];let g=0;
  while(pairs.length<4&&g++<120){const d=ri(2,5),q=ri(2,6);if(!seen.has(q)){seen.add(q);pairs.push({l:`${d*q} ÷ ${d}`,r:String(q)})}}
  for(let f=2;pairs.length<4;f++){if(!seen.has(f)){seen.add(f);pairs.push({l:`${f*3} ÷ 3`,r:String(f)})}}
  return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte cada conta ao resultado',visual:'',pairs,explain:'Todos os pares conectados!'}
}

gMatchDiv.isMatch=true;
