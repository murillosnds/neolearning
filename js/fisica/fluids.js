'use strict';

function gPressure(L){const A=ri(2,5);const P=ri(10,40+L*10);const F=P*A;
  const base={tag:'Pressão',tagC:'cyan',title:`Uma força de ${F} N atua sobre ${A} m². Qual é a pressão?`,visual:givens(['F',F+' N'],['A',A+' m²'])+fml('P = F ÷ A = ?')+'<span class="figcap">resposta em pascals (Pa)</span>',explain:`P = ${F} ÷ ${A} = ${P} Pa`};
  if(L===0){const o=numOpts(P,[A,10],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:P}
}

function gDensity(L){const V=ri(2,5);const d=ri(2,8+L*2);const m=d*V;
  const base={tag:'Densidade',tagC:'blue',title:`Um bloco tem ${m} g e ocupa ${V} cm³. Qual a densidade?`,visual:densitySVG()+givens(['m',m+' g'],['V',V+' cm³'])+fml('ρ = m ÷ V = ?')+'<span class="figcap">resposta em g/cm³</span>',explain:`ρ = ${m} ÷ ${V} = ${d} g/cm³`};
  if(L<=1){const o=numOpts(d,[1,2,V],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:d}
}

function gFloat(){const qs=[
  ['Um objeto MENOS denso que a água...','Flutua',['Afunda','Gira']],
  ['Um objeto MAIS denso que a água...','Afunda',['Flutua','Evapora']],
  ['A força que a água faz para cima no objeto é o...','Empuxo',['Atrito','Peso']],
  ['O navio de aço flutua porque...','Desloca muita água: empuxo enorme',['O aço é leve','O mar é raso']],
  ['O óleo fica sobre a água porque...','É menos denso',['É mais denso','É magnético']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Empuxo e flutuação',tagC:'purple',title:a,visual:densitySVG(),options:o.options,correct:o.correct,explain:ans}
}

function gPressureConcept(){const qs=[
  ['A faca afiada corta melhor porque...','Menor área = maior pressão',['Maior área = menor pressão','É mais pesada']],
  ['A pressão da água aumenta com...','A profundidade',['A temperatura só','A cor da água']],
  ['Bebemos com canudo graças à...','Pressão atmosférica',['Gravidade zero','Força magnética']],
  ['A unidade de pressão no SI é o...','Pascal (Pa)',['Newton (N)','Joule (J)']],
  ['Esquis largos não afundam na neve porque...','Espalham o peso: menor pressão',['São mais leves','A neve é magnética']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Pressão no dia a dia',tagC:'amber',title:a,visual:'<div class="state-flow"><span>🔪</span><span class="sf-arrow">→</span><span>🧀</span></div>',options:o.options,correct:o.correct,explain:ans}
}

function gFluidMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte o conceito ao exemplo',visual:'',
  pairs:[{l:'Empuxo',r:'Navio flutua'},{l:'Pressão atmosférica',r:'Beber de canudo'},{l:'P = F ÷ A',r:'Faca afiada corta'},{l:'Densidade',r:'Óleo sobre a água'}],explain:'Todos os pares conectados!'}
}

gFluidMatch.isMatch=true;

function gFluidLab(){const V=ri(2,5);const d=ri(2,8);const m=d*V;
  return{kind:'keypad',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧊',`Nelson mediu o bloco misterioso: ${m} g de massa e ${V} cm³ de volume. Qual é a densidade, em g/cm³, para saber se flutua?`),answer:d,explain:`ρ = ${m} ÷ ${V} = ${d} g/cm³ ${d>1?'→ afunda na água':'→ flutua na água'}`}
}
