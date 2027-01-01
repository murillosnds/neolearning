'use strict';

function gLabSafety(){const[q,ans,w1,w2]=pick(SAFETY);const o=optSet(ans,[w1,w2]);
  return{kind:'choice',tag:'Segurança no laboratório',tagC:'green',title:q,visual:'<div class="state-flow"><span>🥽</span><span>🧤</span></div>',options:o.options,correct:o.correct,explain:'Segurança primeiro: '+ans.toLowerCase()}
}

function gReactionKind(){const[n,kind]=pick(RX_KIND);const ans=kind===0?'Reação química':'Mudança física';const o=optSet(ans,['Reação química','Mudança física','Mistura homogênea'].filter(x=>x!==ans));
  return{kind:'choice',tag:'Química ou física?',tagC:'pink',title:`"${n}" é um exemplo de...`,visual:'<div class="state-flow"><span>'+(kind===0?'🔥':'📄')+'</span></div>',options:o.options,correct:o.correct,explain:kind===0?'Forma novas substâncias → reação química':'Só muda forma ou estado → mudança física'}
}

function gLabGearName(){const[kind,name,use]=pick(GEARS);const d=shuffle(GEARS.filter(g=>g[1]!==name).map(g=>g[1])).slice(0,4);const o=optSet(name,d);
  return{kind:'choice',tag:'Vidraria',tagC:'blue',title:'Qual é o nome deste instrumento?',visual:gearSVG(kind),options:o.options,correct:o.correct,explain:`${name}: ${use.toLowerCase()}`}
}

function gLabGearPick(){const gs=shuffle(GEARS).slice(0,3);const ti=ri(0,2);
  return{kind:'image',tag:'Vidraria',tagC:'blue',title:`Qual instrumento é ${gs[ti][1]==='Proveta'?'a proveta':gs[ti][1]==='Funil'?'o funil':'o '+gs[ti][1].toLowerCase()}?`,visual:'',
    options:gs.map(g=>({t:g[1],svg:gearSVG(g[0],92)})),correct:ti,explain:`${gs[ti][1]}: ${gs[ti][2].toLowerCase()}`}
}

function gMultiMol(){const mols=[{f:'H2O',el:'H',n:2},{f:'CO2',el:'O',n:2},{f:'CH4',el:'H',n:4},{f:'NH3',el:'N',n:1}];
  const m=pick(mols);const c=ri(2,4);const ans=c*m.n;
  return{kind:'keypad',tag:'Desafio em 2 passos',tagC:'purple',title:'Resolva o desafio',visual:storyCard('⚗️',`Nelson tem ${c} moléculas de ${fUni(m.f)}. Quantos átomos de ${m.el} há ao todo?`),answer:ans,explain:`${c} moléculas × ${m.n} ${m.el} = ${ans}`}
}

function gLabFinal(){const[q,ans,w1,w2]=pick(SAFETY);const o=optSet(ans,[w1,w2]);
  return{kind:'choice',tag:'Experimento final',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧪','Última aula do Nelson! Antes de fechar o laboratório: '+q.charAt(0).toLowerCase()+q.slice(1)),options:o.options,correct:o.correct,explain:ans}
}