'use strict';

function gTempConvert(L){const c=pick([0,10,20,25,30,50,100]);const k=c+273;
  const base={tag:'Escalas de temperatura',tagC:'red',title:`Converta ${c} °C para kelvin (K). Use K = °C + 273.`,visual:thermoSVG(c)+fml('K = °C + 273 = ?'),explain:`K = ${c} + 273 = ${k} K`};
  if(L<=1){const o=numOpts(k,[273,100],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:k}
}

function gHeatFlow(){const qs=[
  ['O calor flui naturalmente de...','Quente para frio',['Frio para quente','Sempre para cima']],
  ['Ao tocar metal gelado, o calor sai...','Da sua mão para o metal',['Do metal para a mão','De nenhum lugar']],
  ['Temperatura mede...','A agitação das partículas',['A quantidade de calor','O peso do objeto']],
  ['Aquecer um metal faz ele...','Expandir (dilatação)',['Encolher','Congelar']],
  ['O casaco de lã nos aquece porque...','É isolante e retém o calor',['Produz calor próprio','Reflete a luz']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Calor e temperatura',tagC:'purple',title:a,visual:'<div class="state-flow"><span>🔥</span><span class="sf-arrow">→</span><span>🧊</span></div>',options:o.options,correct:o.correct,explain:ans}
}

function gHeatImage(){const modes=[['conducao','Condução'],['conveccao','Convecção'],['radiacao','Irradiação']];const sh=shuffle(modes);const ti=ri(0,2);
  return{kind:'image',tag:'Como o calor viaja',tagC:'amber',title:`Qual desenho mostra a ${sh[ti][1].toUpperCase()}?`,visual:'',
    options:sh.map((m,i)=>({t:['A','B','C'][i],svg:heatSVG(m[0],100)})),correct:ti,
    explain:`${sh[ti][1]}: ${sh[ti][0]==='conducao'?'calor passa pelo contato (colher)':sh[ti][0]==='conveccao'?'correntes: quente sobe, frio desce':'calor viaja como onda, sem contato (Sol)'}`}
}

function gHeatMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte o processo ao exemplo',visual:'',
  pairs:[{l:'Condução',r:'Colher esquenta na sopa'},{l:'Convecção',r:'Ar quente sobe'},{l:'Irradiação',r:'Calor do Sol na pele'},{l:'Evaporação',r:'Suor esfria o corpo'}],explain:'Todos os pares conectados!'}
}

gHeatMatch.isMatch=true;

function gHeatLab(){const c=pick([15,25,40,80]);
  return{kind:'keypad',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🌡️',`O termômetro de Nelson marcou ${c} °C na água morna. Para o relatório internacional, ele precisa do valor em kelvin. Quanto é?`),answer:c+273,explain:`K = ${c} + 273 = ${c+273} K`}
}
