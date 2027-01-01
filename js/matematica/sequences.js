'use strict';
/* Unidade 5 · Sequências */
function seqVisual(terms,mi) {
  return `<div class="seq">${terms.map((v,i)=>i===mi?`<span class="qchip">${QM}</span>`:`<span class="chipn">${v}</span>`).join('<span class="seq-arrow">→</span>')}</div>`
}

function gSeqNum(L) {
  const step=pick(L<2?[2,3]:[3,4,5,10]);const start=ri(1,9);const terms=[0,1,2,3,4].map(i=>start+i*step);const mi=L>=2?ri(1,3):4;const ans=terms[mi];const o=numOpts(ans,[step,1,2*step]);
  return{kind:'choice',tag:'Descubra o padrão',tagC:'purple',title:'Complete a sequência',visual:seqVisual(terms,mi),options:o.options,correct:o.correct,explain:`A regra é +${step}: ${terms[mi-1]} + ${step} = ${ans}`}
}

function gSeqDouble() {
  const start=ri(1,3);const terms=[start,start*2,start*4,start*8];const o=numOpts(terms[3],[terms[2],2,4]);
  return{kind:'choice',tag:'Descubra o padrão',tagC:'purple',title:'Complete a sequência',visual:seqVisual(terms,3),options:o.options,correct:o.correct,explain:'A regra é ×2 (dobrar): '+terms[2]+' × 2 = '+terms[3]}
}

gSeqDouble.minL=3;

function gSeqEmoji(L){const it=pick(ITEMS);const step=pick([1,2]);
  const rows=`<div class="seqrows">${[1,2,3].map(k=>emojiRow(it.e,k*step)).join('')}<span class="qrow">${QM}</span></div>`;
  const ans=4*step;const o=numOpts(ans,[step,1]);
  return{kind:'choice',tag:'Complete o padrão',tagC:'purple',title:`Quantas ${it.n} vêm na próxima fileira?`,visual:rows,options:o.options,correct:o.correct,explain:`Cada fileira cresce +${step}: a próxima tem ${ans}`}
}

function gSeqWord(L){const n=pick(NAMES);const step=pick([2,3,5]);const s=ri(1,5);
  const txt=`${n} está pulando de ${step} em ${step}: ${s}, ${s+step}, ${s+2*step}... Qual é o próximo número?`;
  return{kind:'keypad',tag:'Probleminha',tagC:'green',title:'Resolva o probleminha',visual:storyCard('🦘',txt),answer:s+3*step,explain:`A regra é +${step}: ${s+2*step} + ${step} = ${s+3*step}`}
}
