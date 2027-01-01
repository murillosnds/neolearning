'use strict';

function gPoles(){const attract=Math.random()<.5;
  const o=optSet(attract?'Se atraem':'Se repelem',[attract?'Se repelem':'Se atraem','Não interagem']);
  return{kind:'choice',tag:'Polos magnéticos',tagC:'blue',title:attract?'Aproximamos N de S. O que acontece?':'Aproximamos N de N. O que acontece?',
    visual:barMagnetSVG(attract?'attract':'repel'),options:o.options,correct:o.correct,explain:attract?'Polos opostos se atraem':'Polos iguais se repelem'}
}

function gMagConcept(){const qs=[
  ['A agulha da bússola aponta para o...','Norte magnético',['Sul geográfico exato','Leste']],
  ['A Terra se comporta como...','Um grande ímã',['Uma pilha gigante','Um espelho']],
  ['Enrolar fio com corrente em um prego cria...','Um eletroímã',['Uma pilha','Um isolante']],
  ['Desligar a corrente do eletroímã faz o magnetismo...','Sumir',['Dobrar','Ficar permanente']],
  ['Para fortalecer um eletroímã, você pode...','Aumentar as espiras do fio',['Usar fio mais fino','Tirar o núcleo de ferro']],
  ['O campo magnético sai do polo...','Norte e entra no Sul',['Sul e entra no Norte','Centro do ímã']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Magnetismo',tagC:'purple',title:a,visual:barMagnetSVG('attract',210),options:o.options,correct:o.correct,explain:ans}
}

function gMagMaterial(){const qs=[
  ['Qual material o ímã atrai?','Ferro',['Alumínio','Plástico']],
  ['Qual material o ímã NÃO atrai?','Madeira',['Ferro','Aço']],
  ['O ímã atrai o clipe de aço porque o aço contém...','Ferro',['Cobre','Zinco']],
  ['Cortar um ímã ao meio produz...','Dois ímãs completos',['Um polo N e um polo S separados','Dois pedaços sem magnetismo']]];
  const[a,ans,d]=pick(qs);const o=optSet(ans,d);
  return{kind:'choice',tag:'Materiais magnéticos',tagC:'amber',title:a,visual:'<div class="state-flow"><span>🧲</span><span class="sf-arrow">→</span><span>📎</span></div>',options:o.options,correct:o.correct,explain:ans}
}

function gMagMatch(){return{kind:'match',tag:'Ligue os pares',tagC:'purple',title:'Conecte o conceito ao comportamento',visual:'',
  pairs:[{l:'Polos opostos',r:'Atração'},{l:'Polos iguais',r:'Repulsão'},{l:'Eletroímã',r:'Ímã ligado à corrente'},{l:'Bússola',r:'Aponta o norte'}],explain:'Todos os pares conectados!'}
}

gMagMatch.isMatch=true;

function gMagLab(){const attract=Math.random()<.5;
  const o=optSet(attract?'Atração':'Repulsão',[attract?'Repulsão':'Atração','Nenhuma força']);
  return{kind:'choice',tag:'Experimento',tagC:'purple',title:'Diário do laboratório',visual:storyCard('🧲',`Nelson aproximou dois ímãs na bancada: ${attract?'polo N de um contra polo S do outro':'polo N de um contra polo N do outro'}. O que ele observou?`),options:o.options,correct:o.correct,explain:attract?'N com S: polos opostos → atração':'N com N: polos iguais → repulsão`'.replace('`','')}
}
