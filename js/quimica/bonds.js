'use strict';

function gBondType(){const b=pick(BONDS);const o=optSet(b.t,['Iônica','Covalente','Metálica'].filter(t=>t!==b.t));
  return{kind:'choice',tag:'Ligações químicas',tagC:'teal',title:`Que tipo de ligação existe em ${fSub(b.f)}?`,visual:MOL[b.f]?moleculeSVG(b.f,140):`<span class="formula">${fSub(b.f)}</span>`,options:o.options,correct:o.correct,explain:`${b.t}: ${BOND_WHY[b.t].toLowerCase()}`}
}

function gBondShare(){const qs=[
  ['Na ligação covalente, os átomos...','Compartilham elétrons',['Transferem prótons','Destroem nêutrons'],'covalent'],
  ['Na ligação iônica, o metal ___ elétrons.','Perde',['Ganha','Compartilha'],'ionic'],
  ['Na ligação iônica, o não metal ___ elétrons.','Ganha',['Perde','Dobra'],'ionic'],
  ['A ligação metálica acontece em...','Metais puros como o ferro',['Água','Gás oxigênio'],'metallic']];
  const[a,ans,d,vis]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Conceito novo',tagC:'purple',title:a,visual:bondSVG(vis),options:o.options,correct:o.correct,explain:ans}
}

function gBondTransfer(){const pairs=[['NaCl','sódio','cloro'],['KBr','potássio','bromo'],['MgO','magnésio','oxigênio'],['CaCl2','cálcio','cloro']];
  const[f,m,nm]=pick(pairs);const o=optSet('Iônica',['Covalente','Metálica']);
  return{kind:'choice',tag:'Metal + não metal',tagC:'amber',title:`${m[0].toUpperCase()+m.slice(1)} (metal) se une ao ${nm} (não metal) em ${fSub(f)}. Que ligação se forma?`,visual:bondSVG('ionic'),options:o.options,correct:o.correct,explain:'Metal doa elétrons ao não metal → ligação iônica'}
}

function gBondDefMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte o conceito à definição',visual:'',
  pairs:[{l:'Iônica',r:'Transfere elétrons'},{l:'Covalente',r:'Compartilha elétrons'},{l:'Metálica',r:'Mar de elétrons'},{l:'Íon',r:'Átomo com carga'}],explain:'Todos os pares conectados!'}
}

gBondDefMatch.isMatch=true;

function gBondLab(){const pairs=[['sódio','cloro'],['potássio','bromo'],['magnésio','oxigênio'],['cálcio','cloro']];
  const[m,nm]=pick(pairs);const o=optSet('Iônica',['Covalente','Metálica']);
  return{kind:'choice',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧪',`Nelson juntou ${m} (um metal) com ${nm} (um não metal) na bancada. Houve transferência de elétrons! Que ligação se formou?`),options:o.options,correct:o.correct,explain:'Metal + não metal com transferência → iônica'}
}