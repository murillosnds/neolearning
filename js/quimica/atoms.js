'use strict';

function gAtomProtons(L){const el=pick(ELEMS.filter(e=>e.sh));const what=pick(['prótons','elétrons']);
  const base={tag:'Partículas do átomo',tagC:'teal',title:`Um átomo neutro de ${el.n} tem número atômico Z = ${el.z}. Quantos ${what} ele tem?`,visual:bohrSVG(el),explain:`Z = ${el.z} → ${el.z} prótons${what==='elétrons'?' e, sendo neutro, '+el.z+' elétrons':''}`};
  if(L===0){const o=numOpts(el.z,[1,2]);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:el.z}
}

function gAtomNeutrons(L){const el=pick(ELEMS.filter(e=>e.sh&&e.a-e.z<=20));const n=el.a-el.z;
  const base={tag:'Núcleo atômico',tagC:'teal',title:`${el.n}: número de massa A = ${el.a} e Z = ${el.z}. Quantos nêutrons há no núcleo?`,visual:bohrSVG(el),explain:`Nêutrons = A − Z = ${el.a} − ${el.z} = ${n}`};
  if(L<=1){const o=numOpts(n,[1,2]);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:n}
}

function gAtomPart(){const qs=[
  ['Qual partícula tem carga negativa?','Elétron',['Próton','Nêutron']],
  ['Qual partícula tem carga positiva?','Próton',['Elétron','Nêutron']],
  ['Qual partícula não tem carga?','Nêutron',['Próton','Elétron']],
  ['Onde ficam os prótons e nêutrons?','No núcleo',['Na eletrosfera','Fora do átomo']],
  ['Onde ficam os elétrons?','Na eletrosfera',['No núcleo','Dentro dos prótons']],
  ['O que define qual é o elemento?','O número de prótons',['O número de nêutrons','A cor do átomo']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Conceito novo',tagC:'purple',title:a,visual:'<div class="state-flow"><span>⚛️</span></div>',options:o.options,correct:o.correct,explain:ans+' — guarde bem esse conceito!'}
}

function gAtomIon(){const el=pick(ELEMS.filter(e=>['Na','Mg','Al','Cl','O','Ca'].includes(e.s)));
  const metal=['Na','Mg','Al','Ca'].includes(el.s);const n=metal?(el.s==='Mg'||el.s==='Ca'?2:el.s==='Al'?3:1):(el.s==='O'?2:1);
  const charge=metal?'+'+n:'−'+n;
  const o=optSet(charge,[metal?'−'+n:'+'+n,'0']);
  return{kind:'choice',tag:'Íons',tagC:'pink',title:`O átomo de ${el.n} ${metal?'perde':'ganha'} ${n} elétron${n>1?'s':''}. Com que carga ele fica?`,visual:bohrSVG(el),options:o.options,correct:o.correct,explain:`${metal?'Perder':'Ganhar'} elétrons (carga −) deixa o átomo ${metal?'positivo':'negativo'}: ${charge}`}
}

function gAtomMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte cada partícula à sua característica',visual:'',
  pairs:[{l:'Próton',r:'Carga +'},{l:'Elétron',r:'Carga −'},{l:'Nêutron',r:'Carga 0'},{l:'Núcleo',r:'Prótons + nêutrons'}],explain:'Todos os pares conectados!'}
}

gAtomMatch.isMatch=true;

function gAtomLab(L){const el=pick(ELEMS.filter(e=>e.sh));const ask=pick(['elétrons','prótons']);
  return{kind:'keypad',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧪',`Nelson analisou um átomo neutro de ${el.n} no espectrômetro. O número atômico medido foi ${el.z}. Quantos ${ask} esse átomo tem?`),answer:el.z,explain:`Em átomo neutro: prótons = elétrons = Z = ${el.z}`}
}

const waterQ=()=>({kind:'choice',tag:'Complete a molécula',tagC:'teal',title:'O que está faltando para formar a água (H₂O)?',
  visual:eq(`<span class="achips">${chipEl('H')}${chipEl('H')}</span>`,'+',QM,'=',moleculeSVG('H2O',140)),
  options:[{t:'Oxigênio (O)'},{t:'Hidrogênio (H)'},{t:'Carbono (C)'}],correct:0,explain:'H₂O = 2 hidrogênios + 1 oxigênio 💧'});