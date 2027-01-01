'use strict';

const UNITS=[
 {title:'Junte as frutas',skill:'Adição',u1:'#1CB0F6',u2:'#0A84D0',gens:[gAddMissing,gAddEmoji,gAddWord,gAddNum,gMatchAdd],story:gAddWord,
  tip:'Comece pelo número maior e conte para frente: 5... 6, 7!',
  guide:{learn:'Adição é juntar duas quantidades em uma só. O sinal + mostra que estamos juntando.',ex:()=>eq(emojiRow('🍎',3),'+',emojiRow('🍎',2),'=',emojiRow('🍎',5)),note:'3 + 2 = 5'}},
 {title:'Quanto sobrou?',skill:'Subtração',u1:'#4263EB',u2:'#2B4ACB',gens:[gSubEmoji,gSubMissing,gSubWord,gSubNum,gMatchSub],story:gSubWord,
  tip:'Pense em quanto falta para voltar ao número maior.',
  guide:{learn:'Subtrair é tirar uma quantidade. O sinal − mostra o que foi embora.',ex:()=>eq(emojiRow('🍪',5,2),'=',emojiRow('🍪',3)),note:'5 − 2 = 3'}},
 {title:'Vezes mais rápido',skill:'Multiplicação',u1:'#0BA5C9',u2:'#0883A3',gens:[gMulGroups,gMulTable,gMulMissing,gMulWord,gMatchMul],story:gMulWord,
  tip:'Troque a ordem: 3 × 4 = 4 × 3. Isso ajuda muito!',
  guide:{learn:'Multiplicar é somar grupos iguais. 3 × 4 significa 3 grupos de 4.',ex:()=>eq(bn(4),'+',bn(4),'+',bn(4),'=',bn(12)),note:'3 × 4 = 12'}},
 {title:'Divida a conta',skill:'Divisão',u1:'#6741D9',u2:'#5230B8',gens:[gDivShare,gDivExact,gDivMissing,gDivWord,gMatchDiv],story:gDivWord,
  tip:'Pergunte: “que número vezes o divisor dá o total?”',
  guide:{learn:'Dividir é repartir em partes iguais. 12 ÷ 3 é 12 balas em 3 potes: 4 em cada.',ex:()=>eq(bn(12),'÷',bn(3),'=',bn(4)),note:'12 ÷ 3 = 4'}},
 {title:'Complete o padrão',skill:'Sequências',u1:'#0B7285',u2:'#095C6B',gens:[gSeqNum,gSeqEmoji,gSeqNum,gSeqDouble],story:gSeqWord,
  tip:'Olhe a diferença entre dois números vizinhos.',
  guide:{learn:'Sequências seguem uma regra escondida: +2, +5, ×2... Descubra a regra!',ex:()=>seqVisual([2,4,6,8,10],4),note:'A regra é +2 → 10'}},
 {title:'Maior, menor ou igual',skill:'Comparação',u1:'#1971C2',u2:'#135A9E',gens:[gCmpNum,gCmpGroups,gCmpBig,gCmpSmall],story:gCmpWord,
  tip:'A boca aberta do jacaré 🐊 sempre come o número maior!',
  guide:{learn:'Os sinais > e < apontam a abertura para o número MAIOR, como a boca de um jacaré.',ex:()=>eq(bn(7),bn('>'),bn(3)),note:'7 > 3 · a boca come o 7'}},
 {title:'Fatias de pizza',skill:'Frações',u1:'#9C36B5',u2:'#7E2A93',gens:[gFracIdentify,gFracPick,gFracOf,gFracAdd],story:gFracWord,
  tip:'Numerador em cima, denominador embaixo.',
  guide:{learn:'Fração é parte de um inteiro. Em 3/4, o 4 diz quantas partes iguais existem e o 3 quantas foram pintadas.',ex:()=>fracSVG(4,3,'pizza',120),note:'3 de 4 fatias = 3/4'}},
 {title:'Formas ao redor',skill:'Geometria',u1:'#3B5BDB',u2:'#2F4BB8',gens:[gGeoSides,gGeoName,gGeoCount,gGeoPerim],story:gGeoWord,
  tip:'Tri = 3, quadra = 4, penta = 5, hexa = 6 lados.',
  guide:{learn:'Polígonos são figuras de lados retos. O nome de cada figura conta quantos lados ela tem.',ex:()=>polySVG(5,110),note:'Pentágono = 5 lados'}},
 {title:'Horas e dinheiro',skill:'Medidas e tempo',u1:'#099268',u2:'#077451',gens:[gTimeClock,gTimeMoney,gTimeUnits],story:gTimeMoney,
  tip:'1 hora = 60 minutos. Troco = valor pago − preço.',
  guide:{learn:'Medidas conectam a matemática ao mundo: relógio, dinheiro e comprimento.',ex:()=>clockSVG(3,30,110),note:'3:30 · meia para as quatro'}},
 {title:'O grande desafio',skill:'Revisão final',u1:'#1CB0F6',u2:'#C2255C',mix:true,gens:[gAddNum,gSubNum,gMulTable,gDivExact,gSeqNum,gCmpNum,gFracOf,gGeoSides,gTimeMoney,gFinalMulti],story:gFinalMulti,
  tip:'Resolva por partes: primeiro ×, depois + e −.',
  guide:{learn:'Agora vale tudo! Leia com calma, descubra a operação e resolva por partes.',ex:()=>eq(bn(3),'×',bn(4),'−',bn(5),'=',bn(7)),note:'3 × 4 = 12; 12 − 5 = 7'}}
];

const NODE_TYPES=['star','star','chest','book','star','trophy'];
const PRAISE=['Excelente!','Mandou muito bem!','Perfeito!','Incrível!','Você é um gênio!','Continue assim!','Espetacular!'];
const TAGC={blue:'#1899D6',purple:'#A855F7',green:'#58A700',amber:'#E8850C'};

function buildLesson(u,node){
  const U=UNITS[u];const type=NODE_TYPES[node];
  const L=type==='trophy'?3:node===0?0:node===1?1:node===4?2:1;
  const count=type==='trophy'?8:type==='book'?4:6;
  let pool=type==='book'?[U.story]:U.gens.filter(g=>!g.minL||L>=g.minL);
  pool=shuffle(pool);
  const qs=[];let usedMatch=false;
  for(let i=0;i<count;i++){
    let g=pool[i%pool.length];
    if(g.isMatch&&usedMatch){g=pool.find(x=>!x.isMatch)||g}
    if(g.isMatch)usedMatch=true;
    qs.push(g(L));
  }
  if(u===0&&node===0&&S.lessons===0)qs[0]=bananaQ();
  return qs;
}
