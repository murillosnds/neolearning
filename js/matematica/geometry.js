'use strict';

const GEO_NAMES={3:'Triângulo',4:'Quadrado',5:'Pentágono',6:'Hexágono',8:'Octógono'};

function gGeoSides(L){
  if(L>=1&&Math.random()<.18){const o=numOpts(0,[1,2]);
    return{kind:'choice',tag:'Geometria',tagC:'blue',title:'Quantos lados retos tem esta figura?',visual:polySVG(0),options:o.options,correct:o.correct,explain:'O círculo é curvo: tem 0 lados retos!'}}
  const n=pick(L<1?[3,4,5]:L<2?[3,4,5,6]:[5,6,8]);const o=numOpts(n,[1,2]);
  return{kind:'choice',tag:'Geometria',tagC:'blue',title:'Quantos lados tem esta figura?',visual:polySVG(n),options:o.options,correct:o.correct,explain:`${GEO_NAMES[n]} tem ${n} lados`}
}

function gGeoName(L){const n=pick(L<1?[3,4,5]:[3,4,5,6]);const others=shuffle(Object.keys(GEO_NAMES).map(Number).filter(x=>x!==n)).slice(0,2);
  const vals=shuffle([n,...others]);
  return{kind:'choice',tag:'Geometria',tagC:'blue',title:'Qual é o nome desta figura?',visual:polySVG(n),options:vals.map(v=>({t:GEO_NAMES[v]})),correct:vals.indexOf(n),explain:`${GEO_NAMES[n]} tem ${n} lados`}
}

function gGeoCount(L){const shapes=[['🔺','triângulos'],['🟦','quadrados'],['🟡','círculos'],['⭐','estrelas']];
  const ti=ri(0,3);const k=ri(2,4+L);const total=ri(8,10+L*2);const arr=[];
  for(let i=0;i<k;i++)arr.push(shapes[ti][0]);
  while(arr.length<total)arr.push(shapes[pick([0,1,2,3].filter(x=>x!==ti))][0]);
  const sh=shuffle(arr);
  const o=numOpts(k,[1,2]);
  return{kind:'choice',tag:'Conte as formas',tagC:'blue',title:`Quantos ${shapes[ti][1]} você vê?`,visual:`<div class="scene">${sh.map(s=>`<span>${s}</span>`).join('')}</div>`,options:o.options,correct:o.correct,explain:`Contei ${k} ${shapes[ti][1]}`}
}

function gGeoPerim(L){const sq=Math.random()<.5;const a=ri(3,6+L);const b=sq?a:ri(2,a-1);const p=sq?4*a:2*(a+b);
  return{kind:'keypad',tag:'Perímetro',tagC:'purple',title:'Qual é o perímetro da figura?',visual:rectFig(a,b)+`<span class="figcap">${sq?'quadrado':'retângulo'} · lados em metros</span>`,answer:p,explain:sq?`Perímetro = ${a} × 4 = ${p}`:`Perímetro = ${a} + ${b} + ${a} + ${b} = ${p}`}
}

gGeoPerim.minL=2;

function gGeoWord(){const n=pick(NAMES);const s=ri(2,6);
  return{kind:'keypad',tag:'Probleminha',tagC:'green',title:'Resolva o probleminha',visual:storyCard('🏞️',`Uma praça quadrada tem lado de ${s} metros. ${n} caminhou uma volta completa. Quantos metros andou?`),answer:4*s,explain:`Perímetro do quadrado = ${s} × 4 = ${4*s} metros`}
}
