'use strict';

function gPhClass(){const[n,v]=pick(PHS);const cls=v<7?'Ácido':v===7?'Neutro':'Básico';const o=optSet(cls,['Ácido','Neutro','Básico'].filter(x=>x!==cls));
  return{kind:'choice',tag:'Escala de pH',tagC:'pink',title:`${n} tem pH ${v}. Essa solução é...`,visual:phSVG(v),options:o.options,correct:o.correct,explain:`pH ${v}: ${v<7?'menor que 7 → ácido':v===7?'igual a 7 → neutro':'maior que 7 → básico'}`}
}

function gPhIndicator(){const qs=[
  ['O papel de tornassol azul, em ácido, fica...','Vermelho',['Azul','Verde'],'#FF4B4B'],
  ['O papel de tornassol vermelho, em base, fica...','Azul',['Vermelho','Amarelo'],'#3B82F6'],
  ['A fenolftaleína, em solução básica, fica...','Rosa',['Incolor','Verde'],'#FF4FA3'],
  ['A fenolftaleína, em solução ácida, fica...','Incolor',['Rosa','Roxa'],'#BFDBFE']];
  const[a,ans,d,col]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Indicadores',tagC:'purple',title:a,visual:miniFlask(col),options:o.options,correct:o.correct,explain:`Indicador: ${ans.toLowerCase()}`}
}

function gPhCompare(){let[a,b]=shuffle(PHS).slice(0,2);if(a[1]===b[1])b=PHS.find(p=>p[1]!==a[1]);
  const correct=a[1]<b[1]?0:a[1]===b[1]?1:2;const words=['é menor que','é igual a','é maior que'];
  return{kind:'compare',tag:'Compare o pH',tagC:'teal',title:'Compare os valores de pH',
    visual:eq(`<span style="text-align:center">${miniFlask(PH_COLORS[a[1]],'',72)}<br><span class="figcap">${a[0]}<br>pH ${a[1]}</span></span>`,'<span class="cmp-slot">?</span>',`<span style="text-align:center">${miniFlask(PH_COLORS[b[1]],'',72)}<br><span class="figcap">${b[0]}<br>pH ${b[1]}</span></span>`),
    options:[{t:'<'},{t:'='},{t:'>'}],correct,explain:`pH ${a[1]} ${words[correct]} pH ${b[1]}`}
}

function gPhNeutral(){const qs=[
  ['Ácido + base → sal + ?', 'Água',['Gás oxigênio','Metal']],
  ['Misturar ácido e base na medida certa chama-se...','Neutralização',['Sublimação','Filtração']],
  ['Qual é o pH da água pura?','7',['0','14']],
  ['Quanto MAIS ácido, o pH é...','Menor',['Maior','Sempre 7']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Ácidos e bases',tagC:'blue',title:a,visual:phSVG(a.includes('pH da água')?7:undefined),options:o.options,correct:o.correct,explain:ans}
}

function gPhMatch(){const ps=shuffle(PHS).slice(0,4);
  return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte a substância ao pH aproximado',visual:'',pairs:ps.map(p=>({l:p[0],r:'pH '+p[1]})),explain:'Todos os pares conectados!'}
}

gPhMatch.isMatch=true;

function gPhLab(){const[n,v]=pick(PHS);const cls=v<7?'Ácido':v===7?'Neutro':'Básico';const o=optSet(cls,['Ácido','Neutro','Básico'].filter(x=>x!==cls));
  return{kind:'choice',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧪',`Nelson mergulhou o pHmetro em um líquido misterioso e a leitura foi pH ${v}. O líquido é...`),options:o.options,correct:o.correct,explain:`pH ${v} → ${cls.toLowerCase()}`}
}