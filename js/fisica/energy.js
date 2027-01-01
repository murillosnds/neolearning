'use strict';

function gEp(L){const m=ri(1,4+L);const h=ri(2,8+L*2);const Ep=m*10*h;
  const base={tag:'Energia potencial',tagC:'amber',title:`g = 10 m/s². Qual a energia potencial de ${m} kg a ${h} m de altura?`,visual:hillSVG(m,h)+fml('E = m × g × h = ?')+'<span class="figcap">resposta em joules (J)</span>',explain:`Ep = ${m} × 10 × ${h} = ${Ep} J`};
  if(L<=1){const o=numOpts(Ep,[10,m*h],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:Ep}
}

function gEc(L){const m=pick([2,4,6,8]);const v=ri(2,5);const Ec=m*v*v/2;
  const base={tag:'Energia cinética',tagC:'cyan',title:`Qual a energia cinética de ${m} kg a ${v} m/s?`,visual:givens(['m',m+' kg'],['v',v+' m/s'])+fml('E = m × v² ÷ 2 = ?')+'<span class="figcap">resposta em joules (J)</span>',explain:`Ec = ${m} × ${v}² ÷ 2 = ${m} × ${v*v} ÷ 2 = ${Ec} J`};
  if(L<=1){const o=numOpts(Ec,[v,m],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:Ec}
}

gEc.minL=1;

function gWork(L){const F=ri(2,10+L*5);const d=ri(2,8);const W=F*d;
  const base={tag:'Trabalho de uma força',tagC:'blue',title:`Uma força de ${F} N empurra a caixa por ${d} m na mesma direção. Qual o trabalho?`,visual:vectorSVG(4,2,200)+givens(['F',F+' N'],['d',d+' m'])+fml('W = F × d = ?')+'<span class="figcap">resposta em joules (J)</span>',explain:`W = ${F} × ${d} = ${W} J`};
  if(L===0){const o=numOpts(W,[F,d],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:W}
}

function gEnergyForm(){const qs=[
  ['A água parada no alto da represa tem energia...','Potencial gravitacional',['Cinética','Sonora']],
  ['A energia do movimento chama-se...','Cinética',['Potencial','Química']],
  ['A comida e a pilha guardam energia...','Química',['Nuclear','Eólica']],
  ['Na queda sem atrito, a energia potencial vira...','Cinética',['Sonora','Química']],
  ['A energia total de um sistema isolado...','Se conserva',['Some','Dobra sozinha']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Formas de energia',tagC:'purple',title:a,visual:hillSVG(2,6,210),options:o.options,correct:o.correct,explain:ans}
}

function gEnergyConv(){const qs=[
  ['A lâmpada transforma energia elétrica em...','Luminosa (e térmica)',['Cinética','Nuclear'],'💡'],
  ['O ventilador transforma elétrica em...','Cinética (movimento)',['Luminosa','Química'],'🌀'],
  ['O chuveiro elétrico transforma elétrica em...','Térmica (calor)',['Sonora','Eólica'],'🚿'],
  ['O painel solar transforma luminosa em...','Elétrica',['Química','Cinética'],'☀️'],
  ['A usina eólica usa a energia do vento, que é...','Cinética',['Química','Nuclear'],'🌬️']];
  const[a,ans,d,e]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Conversão de energia',tagC:'green',title:a,visual:`<div class="state-flow"><span>${e}</span><span class="sf-arrow">→</span><span>⚡</span></div>`,options:o.options,correct:o.correct,explain:ans}
}

function gEnergyMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte o aparelho à conversão principal',visual:'',
  pairs:[{l:'Lâmpada',r:'Elétrica → luminosa'},{l:'Ventilador',r:'Elétrica → cinética'},{l:'Chuveiro',r:'Elétrica → térmica'},{l:'Painel solar',r:'Luminosa → elétrica'}],explain:'Todos os pares conectados!'}
}

gEnergyMatch.isMatch=true;

function gEnergyLab(){const m=ri(1,4);const h=ri(3,8);const Ep=m*10*h;
  return{kind:'keypad',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🎢',`Nelson ergueu uma esfera de ${m} kg até ${h} m de altura no trilho da montanha-russa (g = 10 m/s²). Quanta energia potencial, em joules, ela guardou?`),answer:Ep,explain:`Ep = m·g·h = ${m} × 10 × ${h} = ${Ep} J`}
}
