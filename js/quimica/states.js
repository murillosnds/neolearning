'use strict';

function gStateImage(){const states=[['solid','Sólido'],['liquid','Líquido'],['gas','Gasoso']];const ti=ri(0,2);const sh=shuffle(states);
  return{kind:'image',tag:'Estados da matéria',tagC:'teal',title:`Qual caixa representa o estado ${sh[ti][1].toLowerCase()}?`,visual:'',
    options:sh.map(s=>({t:s[1],svg:particleSVG(s[0],104)})),correct:ti,
    explain:'Sólido: partículas juntas e ordenadas · Líquido: juntas, mas soltas · Gasoso: bem afastadas'}
}

function gStateName(){const c=pick(CHANGES);const d=shuffle(CHANGES.filter(x=>x.n!==c.n).map(x=>x.n)).slice(0,4);const o=optSet(c.n,d);
  return{kind:'choice',tag:'Mudanças de estado',tagC:'blue',title:`Como se chama a passagem de ${c.d}?`,visual:`<div class="state-flow"><span>${c.e[0]}</span><span class="sf-arrow">→</span><span>${c.e[1]}</span></div>`,options:o.options,correct:o.correct,explain:`${c.d} = ${c.n.toLowerCase()} (ex.: ${c.ex.toLowerCase()})`}
}

function gStateTemp(L){const boil=Math.random()<.5;const ans=boil?100:0;
  const base={tag:'Temperaturas da água',tagC:'amber',title:`A que temperatura (em °C) a água ${boil?'ferve':'congela'} ao nível do mar?`,visual:`<div class="state-flow"><span>${boil?'♨️':'❄️'}</span><span>🌡️</span></div>`,explain:`Ao nível do mar: água congela a 0 °C e ferve a 100 °C`};
  if(L===0){const o=numOpts(ans,[10,20],0);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:ans}
}

function gStateEnergy(){const qs=[
  ['Para a água evaporar, ela precisa...','Receber calor',['Liberar calor','Perder massa']],
  ['Na condensação, o vapor...','Libera calor',['Absorve calor','Vira sólido direto']],
  ['Na fusão, o gelo...','Absorve calor',['Libera calor','Ganha massa']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Energia e calor',tagC:'pink',title:a,visual:'<div class="state-flow"><span>🔥</span><span class="sf-arrow">⇄</span><span>🧊</span></div>',options:o.options,correct:o.correct,explain:ans}
}

function gStateMatch(){const cs=shuffle(CHANGES).slice(0,4);
  return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte a mudança ao exemplo',visual:'',pairs:cs.map(c=>({l:c.n,r:c.ex})),explain:'Todos os pares conectados!'}
}

gStateMatch.isMatch=true;

function gStateLab(){const c=pick(CHANGES);const d=shuffle(CHANGES.filter(x=>x.n!==c.n).map(x=>x.n)).slice(0,4);const o=optSet(c.n,d);
  return{kind:'choice',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧪',`Nelson observou na bancada: ${c.ex.toLowerCase()}. Que mudança de estado é essa?`),options:o.options,correct:o.correct,explain:`${c.ex} = ${c.n.toLowerCase()} (${c.d})`}
}