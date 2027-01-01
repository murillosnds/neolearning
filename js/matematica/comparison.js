'use strict';

const CMP_SYMS=['<','=','>'];

function cmpQ(aLabel,bLabel,aVal,bVal,visual){
  const correct=aVal<bVal?0:aVal===bVal?1:2;
  const words=['é menor que','é igual a','é maior que'];
  return{kind:'compare',tag:'Compare',tagC:'blue',title:'Qual sinal completa a comparação?',visual,options:[{t:'<'},{t:'='},{t:'>'}],correct,explain:`${aLabel} ${words[correct]} ${bLabel}`};
}

function gCmpNum(L){
  if(L>=1&&Math.random()<.5){const a=ri(2,9),b=ri(1,9),c=clamp(a+b+pick([-2,-1,0,0,1,2]),0,99);
    return cmpQ(`${a} + ${b}`,String(c),a+b,c,eq(bn(`${a} + ${b}`),'<span class="cmp-slot">?</span>',bn(c)))}
  const a=ri(1,10+L*20);const b=Math.random()<.25?a:ri(1,10+L*20);
  return cmpQ(String(a),String(b),a,b,eq(bn(a),'<span class="cmp-slot">?</span>',bn(b)));
}

function gCmpGroups(L){const i1=pick(ITEMS);let i2=pick(ITEMS);const cap=Math.min(6+L,8);
  const a=ri(1,cap);const b=Math.random()<.3?a:ri(1,cap);
  return cmpQ(`${a} ${i1.n}`,`${b} ${i2.n}`,a,b,eq(emojiRow(i1.e,a),'<span class="cmp-slot">?</span>',emojiRow(i2.e,b)));
}

function gCmpBig(L){const mx=12+L*20;const set=new Set();while(set.size<3)set.add(ri(2,mx));const vals=[...set];const ans=Math.max(...vals);const sh=shuffle(vals);
  return{kind:'choice',tag:'Compare',tagC:'blue',title:'Qual é o MAIOR número?',visual:'',options:sh.map(v=>({t:String(v)})),correct:sh.indexOf(ans),explain:`${ans} é o maior de todos`}
}

function gCmpSmall(L){const mx=12+L*20;const set=new Set();while(set.size<3)set.add(ri(2,mx));const vals=[...set];const ans=Math.min(...vals);const sh=shuffle(vals);
  return{kind:'choice',tag:'Compare',tagC:'blue',title:'Qual é o MENOR número?',visual:'',options:sh.map(v=>({t:String(v)})),correct:sh.indexOf(ans),explain:`${ans} é o menor de todos`}
}

function gCmpWord(L){const it=pick(ITEMS);const n1=pick(NAMES),n2=pick(NAMES.filter(x=>x!==n1));let a=ri(2,9+L*5),b=ri(2,9+L*5);if(a===b)b=a+1;
  const correct=a>b?0:1;
  return{kind:'choice',tag:'Probleminha',tagC:'green',title:'Resolva o probleminha',visual:storyCard(it.e,`${n1} tem ${a} ${it.n} e ${n2} tem ${b}. Quem tem mais?`),options:[{t:n1},{t:n2},{t:'Igual'}],correct,explain:`${Math.max(a,b)} > ${Math.min(a,b)}, então ${correct===0?n1:n2} tem mais`}
}
