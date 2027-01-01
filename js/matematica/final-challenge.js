'use strict';

function gFinalMulti(){const n1=pick(NAMES),n2=pick(NAMES.filter(x=>x!==n1));const g=ri(2,4),e=ri(3,6),k=ri(2,g*e-2);const ans=g*e-k;
  return{kind:'keypad',tag:'Desafio em 2 passos',tagC:'purple',title:'Resolva o probleminha',visual:storyCard('⭐',`${n1} comprou ${g} pacotes com ${e} figurinhas cada e deu ${k} para ${n2}. Quantas figurinhas sobraram?`),answer:ans,explain:`${g} × ${e} = ${g*e}; depois ${g*e} − ${k} = ${ans}`}
}

const bananaQ=()=>({kind:'choice',tag:'Complete a sequência',tagC:'blue',title:'Quantas bananas estão faltando?',visual:eq(emojiRow('🍌',3),'+',QM,'=',emojiRow('🍌',6)),options:[{t:'2'},{t:'3'},{t:'4'}],correct:1,explain:'3 + 3 = 6, então faltam 3 bananas 🍌'});
