'use strict';

function gFamily(){const fam=pick(FAMS);
  if(Math.random()<.5){const ans=pick(fam.ex);const d=shuffle(FAMS.filter(f=>f!==fam).flatMap(f=>f.ex)).slice(0,4);const o=optSet(ans,d);
    return{kind:'choice',tag:'Famílias da tabela',tagC:'teal',title:`Qual destes é um ${fam.n.toLowerCase().replace(/s$/,'')}?`,visual:tableSVG(),options:o.options,correct:o.correct,explain:`${ans} pertence aos ${fam.n.toLowerCase()}`}}
  const el=pick(fam.ex);const sym=fam.syms[fam.ex.indexOf(el)];const d=shuffle(FAMS.filter(f=>f!==fam).map(f=>f.n));const o=optSet(fam.n,d);
  return{kind:'choice',tag:'Famílias da tabela',tagC:'teal',title:`O ${el} (${sym}) pertence a qual família?`,visual:tableSVG(sym),options:o.options,correct:o.correct,explain:`${el} fica na coluna dos ${fam.n.toLowerCase()}`}
}

function gNoble(){const qs=[
  ['Por que os gases nobres quase não reagem?','Camada externa completa',['São muito pesados','Não têm elétrons']],
  ['Qual destes é um gás nobre?','Neônio',['Cloro','Sódio']],
  ['Os halogênios ficam em qual grupo?','Grupo 17',['Grupo 1','Grupo 18']],
  ['Os metais alcalinos reagem violentamente com...','Água',['Gases nobres','Vidro seco']],
  ['O que os elementos de um mesmo grupo têm em comum?','Elétrons na camada externa',['O mesmo número de nêutrons','A mesma cor']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Conceito novo',tagC:'purple',title:a,visual:tableSVG(pick(['He','Na','Cl','Ne'])),options:o.options,correct:o.correct,explain:ans}
}

function gMetalClass(){const nonmetals=['Carbono','Enxofre','Oxigênio','Nitrogênio','Cloro'];const metals=['Ferro','Cobre','Sódio','Cálcio','Ouro','Prata'];
  const askMetal=Math.random()<.5;const ans=pick(askMetal?metals:nonmetals);const d=shuffle(askMetal?nonmetals:metals).slice(0,4);const o=optSet(ans,d);
  return{kind:'choice',tag:'Metais e não metais',tagC:'blue',title:`Qual destes é um ${askMetal?'metal':'não metal'}?`,visual:tableSVG(pick(['Fe','C','Na','S','Cu','O'])),options:o.options,correct:o.correct,explain:`${ans} é ${askMetal?'um metal':'um não metal'}`}
}

function gTableLocate(){const fam=pick(FAMS);const i=ri(0,fam.ex.length-1);const sym=fam.syms[i];
  const d=shuffle(FAMS.filter(f=>f!==fam).map(f=>f.n));const o=optSet(fam.n,d);
  return{kind:'choice',tag:'Encontre na tabela',tagC:'pink',title:'O elemento destacado pertence a qual família?',visual:tableSVG(sym),options:o.options,correct:o.correct,explain:`${sym} (${fam.ex[i]}) → ${fam.n}`}
}

function gTableCompare(){const[a,b]=shuffle(ELEMS.filter(e=>EP[e.s])).slice(0,2);
  const correct=a.z<b.z?0:a.z===b.z?1:2;const words=['é menor que','é igual a','é maior que'];
  return{kind:'compare',tag:'Compare',tagC:'teal',title:'Compare os números atômicos (Z)',visual:eq(tileSVG(a.s,a.z,null,86),'<span class="cmp-slot">?</span>',tileSVG(b.s,b.z,null,86)),
    options:[{t:'<'},{t:'='},{t:'>'}],correct,explain:`Z(${a.s}) = ${a.z} ${words[correct]} Z(${b.s}) = ${b.z}`}
}

function gFamilyMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte a família a um exemplo',visual:'',
  pairs:FAMS.map(f=>({l:f.n,r:f.ex[0]})),explain:'Todos os pares conectados!'}
}

gFamilyMatch.isMatch=true;

function gTableLab(){const fam=pick(FAMS);const ans=pick(fam.ex);const d=shuffle(FAMS.filter(f=>f!==fam).flatMap(f=>f.ex)).slice(0,4);const o=optSet(ans,d);
  return{kind:'choice',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧪',`Nelson precisa de um elemento da família dos ${fam.n.toLowerCase()} para o experimento de hoje. Qual ele deve pegar na prateleira?`),options:o.options,correct:o.correct,explain:`${ans} é da família: ${fam.n}`}
}