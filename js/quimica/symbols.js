'use strict';

function gSymToName(){const el=pick(ELEMS);const same=ELEMS.filter(e=>e.s!==el.s&&e.n[0]===el.n[0]).map(e=>e.n);
  const others=shuffle(ELEMS.filter(e=>e.s!==el.s).map(e=>e.n));
  const d=shuffle([...same,...others]).slice(0,4);const o=optSet(el.n,d);
  return{kind:'choice',tag:'Símbolos químicos',tagC:'blue',title:`Qual elemento tem o símbolo ${el.s}?`,visual:tileSVG(el.s,el.z),options:o.options,correct:o.correct,explain:`${el.s} = ${el.n} (Z = ${el.z})`}
}

function gNameToSym(){const el=pick(ELEMS);const d=shuffle(ELEMS.filter(e=>e.s!==el.s).map(e=>e.s)).slice(0,4);const o=optSet(el.s,d);
  return{kind:'choice',tag:'Símbolos químicos',tagC:'blue',title:`Qual é o símbolo do ${el.n}?`,visual:tileSVG('?',el.z),options:o.options,correct:o.correct,explain:`${el.n} → ${el.s}`}
}

function gSymTricky(){const[n,sym,wrong]=pick(TRICKY);const o=optSet(sym,wrong);
  return{kind:'choice',tag:'Símbolo esperto',tagC:'amber',title:`Qual é o símbolo do ${n}?`,visual:'<div class="state-flow"><span>🏺</span></div>',options:o.options,correct:o.correct,explain:`${n} = ${sym} — muitos símbolos vêm do latim!`}
}

function gElemUse(){const[el,use,d]=pick(USES);const o=optSet(el,d);
  return{kind:'choice',tag:'Química no dia a dia',tagC:'green',title:`Qual elemento é usado assim: ${use.toLowerCase()}?`,visual:'<div class="state-flow"><span>🌍</span></div>',options:o.options,correct:o.correct,explain:`${el}: ${use.toLowerCase()}`}
}

function gSymMatch(){const els=shuffle(ELEMS).slice(0,4);
  return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte o símbolo ao elemento',visual:'',pairs:els.map(e=>({l:e.s,r:e.n})),explain:'Todos os pares conectados!'}
}

gSymMatch.isMatch=true;

function gElemLab(){const el=pick(ELEMS);const d=shuffle(ELEMS.filter(e=>e.s!==el.s).map(e=>e.n)).slice(0,4);const o=optSet(el.n,d);
  return{kind:'choice',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧪',`Nelson encontrou uma amostra com o símbolo ${el.s} gravado no frasco. Que elemento é esse?`),options:o.options,correct:o.correct,explain:`${el.s} = ${el.n}`}
}