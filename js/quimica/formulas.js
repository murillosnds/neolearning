'use strict';

function gCountAtom(L){const f=pick(L===0?FORMS.slice(0,7):FORMS);const el=pick(Object.keys(f.at));const n=f.at[el];
  const base={tag:'Leia a fórmula',tagC:'teal',title:`Quantos átomos de ${el} há em uma molécula de ${fSub(f.f)} (${f.n.toLowerCase()})?`,
    visual:`<span class="formula">${fSub(f.f)}</span>`+(MOL[f.f]?moleculeSVG(f.f,130):''),explain:`Em ${fUni(f.f)}: ${el} aparece ${n} vez${n>1?'es':''}`};
  if(L===0){const o=numOpts(n,[1,2],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:n}
}

function gCountTotal(L){const f=pick(L<2?FORMS.slice(0,9):FORMS);const total=Object.values(f.at).reduce((a,b)=>a+b,0);
  const base={tag:'Contagem total',tagC:'amber',title:`Quantos átomos NO TOTAL tem uma molécula de ${f.n.toLowerCase()} (${fSub(f.f)})?`,visual:`<span class="formula">${fSub(f.f)}</span>`,explain:`Some todos: ${Object.entries(f.at).map(([k,v])=>v+' '+k).join(' + ')} = ${total}`};
  if(L<=1){const o=numOpts(total,[1,2],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:total}
}

gCountTotal.minL=1;

function gBuildFormula(){const f=pick(FORMS);const d=shuffle(FORMS.filter(x=>x.f!==f.f).map(x=>fSub(x.f))).slice(0,4);const o=optSet(fSub(f.f),d);
  return{kind:'choice',tag:'Monte a fórmula',tagC:'blue',title:`Qual é a fórmula química de ${f.n.toLowerCase()}?`,visual:'<div class="state-flow"><span>🏷️</span></div>',options:o.options,correct:o.correct,explain:`${f.n} = ${fUni(f.f)}`}
}

function gMoleculeMissing(){const qs=[
  {have:['H','H'],mol:'H2O',name:'água',ans:'Oxigênio (O)',d:['Hidrogênio (H)','Nitrogênio (N)']},
  {have:['O','O'],mol:'CO2',name:'gás carbônico',ans:'Carbono (C)',d:['Cálcio (Ca)','Cloro (Cl)']},
  {have:['H','H','H'],mol:'NH3',name:'amônia',ans:'Nitrogênio (N)',d:['Sódio (Na)','Nêutron']},
  {have:['H'],mol:'HCl',name:'ácido clorídrico',ans:'Cloro (Cl)',d:['Carbono (C)','Cobre (Cu)']}];
  const q=pick(qs);const o=optSet(q.ans,q.d);
  return{kind:'choice',tag:'Complete a molécula',tagC:'teal',title:`O que está faltando para formar ${q.name} (${fUni(q.mol)})?`,
    visual:eq(`<span class="achips">${q.have.map(chipEl).join('')}</span>`,'+',QM,'=',moleculeSVG(q.mol,132)),options:o.options,correct:o.correct,explain:`${fUni(q.mol)} precisa de ${q.ans}`}
}

function gFormulaMatch(){const fs=shuffle(FORMS).slice(0,4);
  return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte o nome à fórmula',visual:'',pairs:fs.map(f=>({l:f.n,r:fUni(f.f)})),explain:'Todos os pares conectados!'}
}

gFormulaMatch.isMatch=true;

function gFormulaLab(L){const f=pick(FORMS);const el=pick(Object.keys(f.at));
  return{kind:'keypad',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧪',`Nelson leu o rótulo de um reagente: ${fUni(f.f)} (${f.n.toLowerCase()}). Quantos átomos de ${el} existem em cada molécula?`),answer:f.at[el],explain:`${fUni(f.f)} → ${el}: ${f.at[el]}`}
}