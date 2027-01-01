'use strict';

function gTimeClock(L){const h=ri(1,12);const m=pick(L<1?[0]:L<2?[0,30]:[0,15,30,45]);
  const fmtT=(hh,mm)=>hh+':'+String(mm).padStart(2,'0');
  const correct=fmtT(h,m);const h2=(h%12)+1;let h3=(h+3-1)%12+1;if(h3===h||h3===h2)h3=(h+5-1)%12+1;
  const vals=shuffle([correct,fmtT(h2,m),fmtT(h3,m)]);
  return{kind:'choice',tag:'Que horas são?',tagC:'blue',title:'Que horas o relógio mostra?',visual:clockSVG(h,m),options:vals.map(v=>({t:v})),correct:vals.indexOf(correct),explain:`Ponteiro curto no ${h}, ponteiro longo no ${m===0?12:m/5} → ${correct}`}
}

function gTimeMoney(L){const price=ri(2,4+L*3);const pay=price+ri(1,3+L*2);
  return{kind:'keypad',tag:'Dinheiro',tagC:'green',title:`Você pagou R$ ${pay} por um lanche de R$ ${price}. Quanto recebe de troco?`,visual:L<2?eq(bn(pay),'−',bn(price),'=',QM):'<div class="scene"><span>💵</span><span>🪙</span><span>🧾</span></div>',answer:pay-price,explain:`Troco = ${pay} − ${price} = R$ ${pay-price}`}
}

function gTimeUnits(L){const facts=[
  {q:'Quantos minutos há em 1 hora?',a:60,x:'1 hora = 60 minutos',e:'⏰'},
  {q:'Quantos dias há em 2 semanas?',a:14,x:'2 × 7 dias = 14 dias',e:'📅'},
  {q:'Quantos centímetros há em 1 metro?',a:100,x:'1 metro = 100 centímetros',e:'📏'},
  {q:'Quantos minutos há em 2 horas?',a:120,x:'2 × 60 = 120 minutos',e:'⏰'},
  {q:'Quantos segundos há em 1 minuto?',a:60,x:'1 minuto = 60 segundos',e:'⏱️'},
  {q:'Quantas unidades há em 1 dúzia?',a:12,x:'1 dúzia = 12 unidades',e:'🥚'}];
  const f=pick(facts);
  const base={tag:'Medidas',tagC:'blue',title:f.q,visual:`<div class="scene"><span>${f.e}</span></div>`,explain:f.x};
  if(L===0){const o=numOpts(f.a,[10,5,1]);return{...base,kind:'choice',options:o.options,correct:o.correct}}
  return{...base,kind:'keypad',answer:f.a}
}
