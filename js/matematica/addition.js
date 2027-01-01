'use strict';

function gAddMissing(L){const it=pick(ITEMS);const a=ri(1,Math.min(3+L,5)),b=ri(1,Math.min(3+L,5));const s=a+b;const o=numOpts(b,[1,2]);
  return{kind:'choice',tag:'Complete a sequência',tagC:'blue',title:`Quantas ${it.n} estão faltando?`,visual:eq(emojiRow(it.e,a),'+',QM,'=',emojiRow(it.e,s)),options:o.options,correct:o.correct,explain:`${a} + ${b} = ${s}, então faltam ${b}`}
}

function gAddEmoji(L){const it=pick(ITEMS);const a=ri(1,Math.min(2+L,5)),b=ri(1,Math.min(3+L,5));const s=a+b;const o=numOpts(s,[1,2]);
  return{kind:'choice',tag:'Junte tudo',tagC:'blue',title:`Quantas ${it.n} ao todo?`,visual:eq(emojiRow(it.e,a),'+',emojiRow(it.e,b),'=',QM),options:o.options,correct:o.correct,explain:`${a} + ${b} = ${s}`}
}

function gAddNum(L){const a=ri(3+L*5,9+L*12),b=ri(2,9+L*10);
  return{kind:'keypad',tag:'Conta rápida',tagC:'amber',title:`Quanto é ${a} + ${b}?`,visual:eq(bn(a),'+',bn(b),'=',QM),answer:a+b,explain:`${a} + ${b} = ${a+b}`}
}

function gAddWord(L){const it=pick(ITEMS);const n1=pick(NAMES),n2=pick(NAMES.filter(x=>x!==n1));const a=ri(2,5+L*4),b=ri(1,4+L*4);const s=a+b;
  const t=pick([`${n1} tinha ${a} ${it.n} e ganhou mais ${b} de ${n2}. Com quantas ${it.n} ficou?`,`Na cesta havia ${a} ${it.n}. ${n1} colocou mais ${b}. Quantas ${it.n} há agora?`]);
  const base={tag:'Probleminha',tagC:'green',title:'Resolva o probleminha',visual:storyCard(it.e,t),explain:`${a} + ${b} = ${s}`};
  if(L===0){const o=numOpts(s,[1,2]);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:s}
}

function gMatchAdd(L){const sums=new Set();let g=0;while(sums.size<4&&g++<80)sums.add(ri(4,9+L*4));for(let v=5;sums.size<4;v+=3)sums.add(v);
  const pairs=[...sums].map(s=>{const a=ri(1,s-1);return{l:`${a} + ${s-a}`,r:String(s)}});
  return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte cada conta ao resultado',visual:'',pairs,explain:'Todos os pares conectados!'}
}

gMatchAdd.isMatch=true;
