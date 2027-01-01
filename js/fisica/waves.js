'use strict';

function gFreq(L){const f=ri(2,6+L*2);const t=pick([2,4,5,10]);const n=f*t;
  const base={tag:'Frequência',tagC:'cyan',title:`Uma onda faz ${n} oscilações em ${t} s. Qual é a frequência?`,visual:waveSVG(4,24,240,'#0BA5C9')+fml('f = oscilações ÷ t = ?')+'<span class="figcap">resposta em hertz (Hz)</span>',explain:`f = ${n} ÷ ${t} = ${f} Hz`};
  if(L===0){const o=numOpts(f,[1,2],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:f}
}

function gWaveLen(L){const lam=ri(2,5);const f=ri(2,8+L*2);const v=lam*f;
  const base={tag:'Velocidade da onda',tagC:'blue',title:`Uma onda tem λ = ${lam} m e f = ${f} Hz. Qual a velocidade?`,visual:waveSVG(3,24,240)+givens(['λ',lam+' m'],['f',f+' Hz'])+fml('v = λ × f = ?')+'<span class="figcap">resposta em m/s</span>',explain:`v = ${lam} × ${f} = ${v} m/s`};
  if(L<=1){const o=numOpts(v,[lam,f],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:v}
}

function gSoundConcept(){const qs=[
  ['No vácuo, o som...','Não se propaga',['Viaja mais rápido','Fica mais grave']],
  ['O som viaja MAIS rápido em...','Sólidos como o ferro',['Ar','Vácuo']],
  ['Um som mais agudo tem...','Frequência maior',['Frequência menor','Mais massa']],
  ['O eco acontece quando o som...','Reflete e volta',['É absorvido','Vira luz']],
  ['As ondas transportam...','Energia, sem levar matéria',['Matéria de um lugar a outro','Apenas cor']],
  ['A velocidade do som no ar é de cerca de...','340 m/s',['300 000 km/s','10 m/s']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Ondas e som',tagC:'purple',title:a,visual:'<div class="state-flow"><span>🔊</span><span class="sf-arrow">∿</span><span>👂</span></div>',options:o.options,correct:o.correct,explain:ans}
}

function gWaveImage(){const askHigh=Math.random()<.5;const cyc=shuffle([2,4,7]);const target=askHigh?7:2;
  return{kind:'image',tag:'Leia a onda',tagC:'cyan',title:`Qual onda tem a ${askHigh?'MAIOR':'MENOR'} frequência?`,visual:'',
    options:cyc.map((c,i)=>({t:['A','B','C'][i],svg:waveSVG(c,22,110,'#0BA5C9')})),correct:cyc.indexOf(target),
    explain:`Mais ciclos no mesmo espaço = frequência ${askHigh?'maior':'menor'} (onda ${['A','B','C'][cyc.indexOf(target)]})`}
}

function gWaveMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte o conceito à definição',visual:'',
  pairs:[{l:'Eco',r:'Reflexão do som'},{l:'Som grave',r:'Frequência baixa'},{l:'Som agudo',r:'Frequência alta'},{l:'Vácuo',r:'Som não se propaga'}],explain:'Todos os pares conectados!'}
}

gWaveMatch.isMatch=true;

function gWaveLab(){const f=ri(2,6);const t=pick([2,5,10]);const n=f*t;
  return{kind:'keypad',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🎸',`Nelson filmou a corda do violão em câmera lenta: ${n} oscilações completas em ${t} s. Qual é a frequência da nota, em hertz?`),answer:f,explain:`f = ${n} ÷ ${t} = ${f} Hz`}
}
