'use strict';

function gFma(L){const m=ri(2,4+L*2);const a=ri(2,5+L);const F=m*a;
  const base={tag:'2ª Lei de Newton',tagC:'red',title:`Qual força acelera ${m} kg a ${a} m/s²?`,visual:vectorSVG(m,a)+fml('F = m × a = ?')+'<span class="figcap">resposta em newtons (N)</span>',explain:`F = ${m} × ${a} = ${F} N`};
  if(L===0){const o=numOpts(F,[m,a],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:F}
}

function gWeight(L){const m=ri(2,8+L*6);const P=m*10;
  const base={tag:'Força peso',tagC:'blue',title:`Na Terra, g = 10 m/s². Qual é o peso de ${m} kg?`,visual:appleSVG(5)+fml('P = m × g = ?')+'<span class="figcap">resposta em newtons (N)</span>',explain:`P = ${m} × 10 = ${P} N (peso é força, medida em N!)`};
  if(L<=1){const o=numOpts(P,[10,m],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:P}
}

function gNewtonLaw(){const qs=[
  ['O ônibus freia e o passageiro vai à frente. Isso é...','Inércia (1ª lei)',['Ação e reação','Gravidade']],
  ['O foguete sobe porque expele gás para baixo. Isso é...','Ação e reação (3ª lei)',['Inércia','Atrito']],
  ['Mesma força, massa dobrada: a aceleração fica...','Pela metade',['Dobrada','Igual']],
  ['Massa é medida em...','Quilogramas (kg)',['Newtons (N)','Metros (m)']],
  ['Força é medida em...','Newtons (N)',['Quilogramas (kg)','Watts (W)']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Leis de Newton',tagC:'purple',title:a,visual:'<div class="state-flow"><span>🍎</span><span class="sf-arrow">↓</span><span>🧠</span></div>',options:o.options,correct:o.correct,explain:ans}
}

function gForceType(){const qs=[
  ['Qual força freia a bicicleta quando você aperta o freio?','Atrito',['Gravidade','Empuxo']],
  ['Qual força puxa tudo para o centro da Terra?','Gravidade (peso)',['Magnetismo','Atrito']],
  ['A força que o ar faz contra quem se move é...','Resistência do ar',['Empuxo','Normal']],
  ['A mesa segura o livro com a força...','Normal',['De atrito','Magnética']],
  ['A corda puxa o balde do poço com a força de...','Tração',['Empuxo','Peso']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Tipos de força',tagC:'amber',title:a,visual:vectorSVG(3,2,200),options:o.options,correct:o.correct,explain:ans}
}

function gForceMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte a cena à física por trás dela',visual:'',
  pairs:[{l:'Passageiro vai à frente ao frear',r:'Inércia'},{l:'Foguete expele gás e sobe',r:'Ação e reação'},{l:'Carrinho cheio acelera menos',r:'F = m × a'},{l:'Maçã cai da árvore',r:'Gravidade'}],explain:'Todos os pares conectados!'}
}

gForceMatch.isMatch=true;

function gForceLab(){const m=ri(2,6);const a=ri(2,5);const F=m*a;
  return{kind:'keypad',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧪',`Nelson empurra uma caixa de ${m} kg no piso sem atrito. Ele quer que ela acelere a ${a} m/s². Que força, em newtons, ele precisa aplicar?`),answer:F,explain:`F = m × a = ${m} × ${a} = ${F} N`}}
