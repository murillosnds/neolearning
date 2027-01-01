'use strict';

function gOhm(L){const R=ri(2,8+L*4);const i=ri(1,5);const U=R*i;
  const base={tag:'Lei de Ohm',tagC:'amber',title:`R = ${R} Ω e i = ${i} A. Qual é a tensão U?`,visual:ohmSVG('?',R,i)+fml('U = R × i = ?')+'<span class="figcap">resposta em volts (V)</span>',explain:`U = ${R} × ${i} = ${U} V`};
  if(L===0){const o=numOpts(U,[R,i],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:U}
}

function gOhmI(L){const R=pick([2,4,5,10]);const i=ri(2,6);const U=R*i;
  const base={tag:'Corrente elétrica',tagC:'cyan',title:`U = ${U} V e R = ${R} Ω. Qual a corrente i?`,visual:ohmSVG(U,R,'?')+fml('i = U ÷ R = ?')+'<span class="figcap">resposta em amperes (A)</span>',explain:`i = ${U} ÷ ${R} = ${i} A`};
  if(L<=1){const o=numOpts(i,[1,2],1);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:i}
}

function gCircuit(){const qs=[
  ['No circuito em SÉRIE, se uma lâmpada queima, as outras...','Apagam',['Continuam acesas','Brilham mais']],
  ['No circuito em PARALELO, se uma lâmpada queima, as outras...','Continuam acesas',['Apagam','Explodem']],
  ['Com o interruptor desligado, o circuito fica...','Aberto: sem corrente',['Fechado: com corrente','Mais rápido']],
  ['A corrente elétrica é o fluxo de...','Cargas (elétrons)',['Prótons livres','Átomos inteiros']],
  ['A pilha fornece...','Tensão (voltagem)',['Resistência','Massa']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Circuitos',tagC:'purple',title:a,visual:circuitSVG(pick(['series','parallel','open']),200),options:o.options,correct:o.correct,explain:ans}
}

function gConductor(){const qs=[
  ['Qual material é bom CONDUTOR de eletricidade?','Cobre',['Borracha','Plástico']],
  ['Qual material é bom ISOLANTE?','Borracha',['Cobre','Alumínio']],
  ['Por que os fios têm capa de plástico?','Para isolar e proteger',['Para conduzir melhor','Para pesar mais']],
  ['A unidade de resistência elétrica é o...','Ohm (Ω)',['Volt (V)','Ampere (A)']],
  ['A unidade de tensão é o...','Volt (V)',['Ohm (Ω)','Watt (W)']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Condutores e isolantes',tagC:'green',title:a,visual:circuitSVG('series',190),options:o.options,correct:o.correct,explain:ans}
}

function gElecImage(){const kinds=shuffle(['series','parallel','open']);
  return{kind:'image',tag:'Leia o circuito',tagC:'blue',title:'Em qual circuito as lâmpadas NÃO acendem?',visual:'',
    options:kinds.map((k,i)=>({t:['A','B','C'][i],svg:circuitSVG(k,104)})),correct:kinds.indexOf('open'),
    explain:`O circuito ${['A','B','C'][kinds.indexOf('open')]} está aberto (interruptor desligado): não há corrente`}
}

function gElecMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte a grandeza à unidade',visual:'',
  pairs:[{l:'Corrente',r:'A (ampere)'},{l:'Tensão',r:'V (volt)'},{l:'Resistência',r:'Ω (ohm)'},{l:'Potência',r:'W (watt)'}],explain:'Todos os pares conectados!'}
}

gElecMatch.isMatch=true;

function gElecLab(){const R=pick([2,4,5,10]);const i=ri(2,6);
  return{kind:'keypad',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🔋',`Nelson montou o circuito: resistor de ${R} Ω percorrido por ${i} A. Qual tensão, em volts, a fonte precisa fornecer?`),answer:R*i,explain:`U = R × i = ${R} × ${i} = ${R*i} V`}
}
