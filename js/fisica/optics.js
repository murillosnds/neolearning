'use strict';

function gLightSpeed(){const qs=[
  ['A velocidade da luz no vácuo é de cerca de...','300 000 km/s',['340 m/s','1 000 km/h']],
  ['Vemos o relâmpago antes do trovão porque...','A luz é mais rápida que o som',['O som é mais rápido','A luz faz curva']],
  ['A sombra se forma porque a luz...','Viaja em linha reta',['Faz curvas sempre','É mais lenta que o som']],
  ['Um objeto vermelho, sob luz branca...','Reflete o vermelho e absorve o resto',['Absorve o vermelho','Reflete todas as cores']],
  ['A luz branca é...','A soma de todas as cores',['Só vermelha','Ausência de cor']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'A luz',tagC:'purple',title:a,visual:prismSVG(220),options:o.options,correct:o.correct,explain:ans}
}

function gReflection(L){const ang=pick([20,30,40,45,60]);
  const base={tag:'Lei da reflexão',tagC:'amber',title:`A luz chega ao espelho com ângulo de ${ang}° (em relação à normal). Com que ângulo ela sai?`,visual:mirrorSVG(ang)+fml('ângulo de saída = ?')+'<span class="figcap">resposta em graus</span>',explain:`Na reflexão, o ângulo de saída é igual ao de entrada: ${ang}°`};
  if(L<=1){const o=numOpts(ang,[10,15],5);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:ang}
}

function gRefraction(){const qs=[
  ['O lápis parece torto dentro do copo de água por causa da...','Refração',['Reflexão','Dispersão']],
  ['A luz muda de direção ao trocar de meio. Isso é...','Refração',['Dispersão','Absorção']],
  ['O arco-íris aparece porque a gota de água...','Separa a luz branca em cores (dispersão)',['Reflete só o azul','Absorve o Sol']],
  ['O instrumento que separa a luz branca em um espectro é o...','Prisma',['Espelho plano','Ímã']],
  ['A imagem no espelho plano é...','Virtual e do mesmo tamanho',['Real e menor','Invertida e maior']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Refração e cores',tagC:'pink',title:a,visual:prismSVG(220),options:o.options,correct:o.correct,explain:ans}
}

function gOpticsImage(){const scenes=[['🪞','Reflexão'],['🌈','Dispersão'],['✏️','Refração']];const sh=shuffle(scenes);const ti=ri(0,2);
  return{kind:'image',tag:'Fenômenos da luz',tagC:'cyan',title:`Qual cena mostra a ${sh[ti][1].toUpperCase()} da luz?`,visual:'',
    options:sh.map(s=>({t:s[1]==='Refração'?'Lápis na água':s[1]==='Reflexão'?'Espelho':'Arco-íris',svg:emojiArt(s[0],96)})),correct:ti,
    explain:`${sh[ti][1]}: ${sh[ti][0]==='🪞'?'a luz bate e volta':sh[ti][0]==='🌈'?'a água separa as cores':'a luz muda de direção na água'}`}
}

function gOpticsMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte o fenômeno ao exemplo',visual:'',
  pairs:[{l:'Reflexão',r:'Ver-se no espelho'},{l:'Refração',r:'Lápis torto na água'},{l:'Dispersão',r:'Arco-íris'},{l:'Luz em linha reta',r:'Sombra nítida'}],explain:'Todos os pares conectados!'}
}

gOpticsMatch.isMatch=true;

function gOpticsLab(){const ang=pick([25,35,45,50]);
  return{kind:'keypad',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🔦',`Nelson apontou o laser para o espelho com ângulo de ${ang}° em relação à normal. Para o detector pegar o reflexo, em que ângulo (graus) ele deve ficar do outro lado?`),answer:ang,explain:`Reflexão: entrada ${ang}° = saída ${ang}°`}
}
