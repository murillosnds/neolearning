'use strict';

function gBalance(L){const pool=RXNS.filter(r=>r.lv<=L);const rx=pick(pool.length?pool:RXNS.slice(0,1));
  const sides=['l','r'];const s=pick(sides.filter(x=>rx[x].length));const i=ri(0,rx[s].length-1);
  const ans=rx[s][i][0];const o=numOpts(ans,[1,2],1);
  return{kind:'choice',tag:'Balanceie a reação',tagC:'amber',title:'Qual coeficiente balanceia a equação?',visual:rxnHTML(rx,{s,i}),options:o.options,correct:o.correct,explain:`Coeficiente ${ans}: ${rx.why}`}
}

function gBalanceCount(L){const mols=[{f:'H2O',el:'H',n:2},{f:'CO2',el:'O',n:2},{f:'CH4',el:'H',n:4},{f:'NH3',el:'H',n:3},{f:'H2SO4',el:'O',n:4}];
  const m=pick(mols);const c=ri(2,3+Math.min(L,1));const ans=c*m.n;
  const base={tag:'Coeficiente × índice',tagC:'teal',title:`Em ${c} ${fSub(m.f)}, quantos átomos de ${m.el} há ao todo?`,visual:`<div class="rxn"><span class="species"><span class="coef">${c}</span><span class="formula">${fSub(m.f)}</span></span></div>`,explain:`${c} × ${m.n} = ${ans}`};
  if(L===0){const o=numOpts(ans,[m.n,1,2],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:ans}
}

function gBalanceWhy(){const qs=[
  ['Por que precisamos balancear as equações?','Conservação da massa',['Para ficar bonito','Os átomos somem']],
  ['Numa reação balanceada, o que é igual nos dois lados?','O número de cada átomo',['O número de moléculas','A cor das substâncias']],
  ['O que o coeficiente 2 em 2 H₂O indica?','2 moléculas de água',['2 átomos de oxigênio','Água em dobro de temperatura']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Conceito novo',tagC:'purple',title:a,visual:rxnHTML(RXNS[0]),options:o.options,correct:o.correct,explain:ans+' — nada se perde, nada se cria!'}
}

function gBalanceMatch(){const BM=[
  {rx:RXNS[0],s:'l',i:0,a:2},{rx:RXNS[1],s:'l',i:1,a:3},{rx:RXNS[5],s:'l',i:0,a:4},
  {rx:RXNS[7],s:'r',i:1,a:1},{rx:RXNS[8],s:'l',i:1,a:5},{rx:RXNS[9],s:'l',i:1,a:6}];
  const chosen=shuffle(BM).slice(0,4);
  const txt=rx=>{const side=(arr,s)=>arr.map((p,i)=>{const miss=rx.s===s&&rx.i===i;return (miss?'❓':(p[0]>1?p[0]:''))+fUni(p[1])}).join(' + ');
    return side(rx.rx.l,'l')+' → '+side(rx.rx.r,'r')};
  return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte a equação ao coeficiente que falta',visual:'',pairs:chosen.map(c=>({l:txt(c),r:String(c.a)})),explain:'Todos os pares conectados!'}
}

gBalanceMatch.isMatch=true;

function gBalanceLab(){const qs=[
  ['Nelson queimou metano: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Quantas moléculas de água saem para cada CH₄?',2,'O coeficiente do H₂O é 2'],
  ['Na síntese da amônia (N₂ + 3 H₂ → 2 NH₃), quantas moléculas de NH₃ se formam por N₂?',2,'O coeficiente do NH₃ é 2'],
  ['Nelson decompos água oxigenada: 2 H₂O₂ → 2 H₂O + O₂. Quantas moléculas de H₂O saem para cada 2 H₂O₂?',2,'O coeficiente da H₂O é 2'],
  ['Na ferrugem (4 Fe + 3 O₂ → 2 Fe₂O₃), quantas moléculas de Fe₂O₃ saem para cada 4 Fe?',2,'O coeficiente do Fe₂O₃ é 2']];
  const[q,a,x]=pick(qs);
  return{kind:'keypad',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧪',q),answer:a,explain:x}
}