'use strict';

function gMixType(){const[n,t]=pick(MIXES);const o=optSet(t,['Homogênea','Heterogênea','Substância pura'].filter(x=>x!==t));
  return{kind:'choice',tag:'Tipos de mistura',tagC:'teal',title:`"${n}" é uma mistura...`,visual:mixSVG(t==='Homogênea'?'homo':'hetero'),options:o.options,correct:o.correct,explain:t==='Homogênea'?'Uma fase só: aspecto uniforme → homogênea':'Duas ou mais fases visíveis → heterogênea'}
}

function gMixSepar(){const[mix,method]=pick(SEPS);const d=shuffle(SEPS.filter(s=>s[1]!==method).map(s=>s[1])).slice(0,4);const o=optSet(method,d);
  const vis=method==='Filtração'?funnelSVG():method==='Decantação'?mixSVG('hetero'):method==='Separação magnética'?'<div class="state-flow"><span>🧲</span></div>':method==='Destilação'?'<div class="state-flow"><span>⚗️</span><span class="sf-arrow">→</span><span>💧</span></div>':method==='Evaporação'?'<div class="state-flow"><span>☀️</span><span>🧂</span></div>':'<div class="state-flow"><span>🫘</span><span>🪨</span></div>';
  return{kind:'choice',tag:'Separação de misturas',tagC:'blue',title:`Qual método separa "${mix}"?`,visual:vis,options:o.options,correct:o.correct,explain:`${mix} → ${method.toLowerCase()}`}
}

function gMixPure(){const qs=[
  ['Qual é uma substância PURA?','Água destilada',['Ar','Água do mar']],
  ['Qual é uma substância PURA?','Ouro 24 quilates',['Bronze','Soro caseiro']],
  ['Qual é uma MISTURA?','Ar',['Água destilada','Gás oxigênio puro']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Puro ou mistura?',tagC:'amber',title:a,visual:mixSVG('homo'),options:o.options,correct:o.correct,explain:ans}
}

function gMixMatch(){const ss=shuffle(SEPS).slice(0,4);
  return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte o método à mistura que ele separa',visual:'',pairs:ss.map(s=>({l:s[1],r:s[0]})),explain:'Todos os pares conectados!'}
}

gMixMatch.isMatch=true;

function gMixLab(){const ss=pick(SEPS.slice(0,3));const d=shuffle(SEPS.filter(s=>s[1]!==ss[1]).map(s=>s[1])).slice(0,4);const o=optSet(ss[1],d);
  return{kind:'choice',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧪',`Nelson preparou "${ss[0]}" no béquer e agora precisa separar os componentes. Qual método ele deve usar?`),options:o.options,correct:o.correct,explain:`${ss[0]} → ${ss[1].toLowerCase()}`}
}