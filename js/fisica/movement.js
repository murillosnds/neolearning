'use strict';

function gSpeed(L){const t=pick([2,4,5,10]);const v=ri(2,8+L*4);const d=v*t;
  const base={tag:'Velocidade média',tagC:'blue',title:`Um carro percorre ${d} m em ${t} s. Qual é a velocidade média?`,visual:roadSVG(d,t)+fml('v = d ÷ t = ?')+'<span class="figcap">resposta em m/s</span>',explain:`v = ${d} ÷ ${t} = ${v} m/s`};
  if(L===0){const o=numOpts(v,[2,5],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:v}
}

function gDist(L){const v=ri(2,10+L*5);const t=pick([2,3,4,5,10]);const d=v*t;
  const base={tag:'Distância percorrida',tagC:'cyan',title:`Um trem a ${v} m/s viaja por ${t} s. Que distância percorre?`,visual:givens(['v',v+' m/s'],['t',t+' s'])+fml('d = v × t = ?')+'<span class="figcap">resposta em metros</span>',explain:`d = ${v} × ${t} = ${d} m`};
  if(L===0){const o=numOpts(d,[v,t],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:d}
}

function gTime(L){const v=ri(2,8+L*3);const t=pick([2,3,4,5,6,10]);const d=v*t;
  const base={tag:'Tempo de viagem',tagC:'amber',title:`A ${v} m/s, quanto tempo para percorrer ${d} m?`,visual:givens(['d',d+' m'],['v',v+' m/s'])+fml('t = d ÷ v = ?')+'<span class="figcap">resposta em segundos</span>',explain:`t = ${d} ÷ ${v} = ${t} s`};
  if(L<=1){const o=numOpts(t,[1,2],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:t}
}

function gMoveConcept(){const qs=[
  ['No movimento uniforme (MRU), a velocidade...','É constante',['Aumenta sempre','É zero']],
  ['Qual destas é uma unidade de velocidade?','m/s',['N','J']],
  ['A velocidade mede...','Distância por tempo',['Força por área','Massa por volume']],
  ['Um carro parado tem velocidade...','Zero',['10 m/s','Infinita']],
  ['Aceleração é a mudança de...','Velocidade no tempo',['Massa no espaço','Cor do objeto']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Conceito novo',tagC:'purple',title:a,visual:'<div class="state-flow"><span>🚗</span><span class="sf-arrow">→</span><span>💨</span></div>',options:o.options,correct:o.correct,explain:ans}
}

function gSpeedCompare(){const t1=pick([2,4,5,10]),v1=ri(3,12);const v2=Math.random()<.3?v1:v1+pick([-3,-2,2,3]);const vv2=Math.max(1,v2);
  const d1=v1*t1,t2=pick([2,5]);const d2=vv2*t2;
  const correct=v1<vv2?0:v1===vv2?1:2;const words=['é menor que','é igual a','é maior que'];
  return{kind:'compare',tag:'Corrida de velocidades',tagC:'pink',title:'Qual carro é mais rápido? Compare as velocidades',
    visual:eq(`<span style="text-align:center">${roadSVG(d1,t1,150)}<br><span class="figcap">Carro A</span></span>`,'<span class="cmp-slot">?</span>',`<span style="text-align:center">${roadSVG(d2,t2,150)}<br><span class="figcap">Carro B</span></span>`),
    options:[{t:'<'},{t:'='},{t:'>'}],correct,explain:`A: ${d1}÷${t1} = ${v1} m/s ${words[correct]} B: ${d2}÷${t2} = ${vv2} m/s`}
}

function gMoveMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte a grandeza à unidade',visual:'',
  pairs:[{l:'Velocidade',r:'m/s'},{l:'Distância',r:'m'},{l:'Tempo',r:'s'},{l:'Aceleração',r:'m/s²'}],explain:'Todos os pares conectados!'}
}

gMoveMatch.isMatch=true;

function gMoveLab(){const t=pick([2,4,5,10]);const v=ri(3,10);const d=v*t;
  return{kind:'keypad',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🛹',`Nelson cronometrou o skate de Lia: ${d} m em ${t} s, em linha reta e ritmo constante. Qual foi a velocidade média, em m/s?`),answer:v,explain:`v = ${d} ÷ ${t} = ${v} m/s`}
}
