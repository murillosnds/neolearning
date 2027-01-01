'use strict';

function gMultiStep(){const m=pick([2,4,5]);const a=ri(2,5);const F=m*a;const t=pick([2,3,4]);const v=a*t;
  return{kind:'keypad',tag:'Desafio em 2 passos',tagC:'pink',title:'Resolva o desafio',
    visual:storyCard('🚀',`Um foguete de brinquedo de ${m} kg recebe força constante de ${F} N, partindo do repouso. Depois de ${t} s, qual é a velocidade, em m/s?`),
    answer:v,explain:`a = F ÷ m = ${F} ÷ ${m} = ${a} m/s²; v = a × t = ${a} × ${t} = ${v} m/s`}
}

function gFinalMix(){const gens=[gSpeed,gFma,gEp,gOhm,gPressure,gFreq,gPoles,gLightSpeed,gDensity,gTempConvert];return pick(gens)(3)}

function gLabFinal(){const qs=[
  ['No laboratório, ao medir corrente, o multímetro entra em...','Série com o circuito',['Paralelo com a pilha','Contato com a água']],
  ['Antes de montar um circuito, a fonte deve estar...','Desligada',['No máximo','Molhada']],
  ['Óculos de proteção no laboratório servem para...','Proteger os olhos de respingos',['Enxergar mais longe','Ficar estiloso']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Experimento final',tagC:'purple',title:'Diário do laboratório',visual:storyCard('⚡','Última aula do Nelson! '+a),options:o.options,correct:o.correct,explain:ans}
}
