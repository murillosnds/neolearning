'use strict';

const UNITS=[
 {title:'Dentro do átomo',skill:'Átomos e partículas',u1:'#00C9A7',u2:'#009E85',gens:[gAtomProtons,gAtomPart,gAtomNeutrons,gAtomIon,gAtomMatch],story:gAtomLab,
  tip:'Z = prótons. Átomo neutro: prótons = elétrons!',
  guide:{learn:'O átomo tem um núcleo com prótons (+) e nêutrons (0), cercado por elétrons (−). O número atômico Z conta os prótons e define o elemento.',ex:()=>bohrSVG(ELEMS.find(e=>e.s==='O'),130),note:'Oxigênio: Z = 8 → 8 prótons e 8 elétrons'}},
 {title:'O alfabeto da química',skill:'Elementos e símbolos',u1:'#1CB0F6',u2:'#0A84D0',gens:[gSymToName,gNameToSym,gSymTricky,gElemUse,gSymMatch],story:gElemLab,
  tip:'Muitos símbolos vêm do latim: Na (natrium), Fe (ferrum), Au (aurum).',
  guide:{learn:'Cada elemento tem um símbolo de 1 ou 2 letras. A primeira é sempre maiúscula. Alguns símbolos vêm do nome em latim.',ex:()=>tileSVG('Na',11,'Sódio',110),note:'Na = Sódio, do latim natrium'}},
 {title:'O mapa dos elementos',skill:'Tabela periódica',u1:'#8B5CF6',u2:'#6D28D9',gens:[gFamily,gNoble,gMetalClass,gTableLocate,gTableCompare,gFamilyMatch],story:gTableLab,
  tip:'Mesma coluna = mesma família = propriedades parecidas.',
  guide:{learn:'A tabela organiza os elementos por número atômico. Colunas são famílias (grupo) e linhas são períodos. Metais à esquerda, não metais à direita.',ex:()=>tableSVG('Na'),note:'Na: metais alcalinos, 3º período'}},
 {title:'Átomos de mãos dadas',skill:'Ligações químicas',u1:'#4F46E5',u2:'#3730A3',gens:[gBondType,gBondShare,gBondTransfer,gBondDefMatch],story:gBondLab,
  tip:'Metal + não metal = iônica. Não metal + não metal = covalente.',
  guide:{learn:'Átomos se ligam para ficar estáveis. Na iônica há transferência de elétrons; na covalente, compartilhamento; na metálica, um mar de elétrons.',ex:()=>bondSVG('ionic'),note:'NaCl: o Na doa 1 elétron ao Cl → ligação iônica'}},
 {title:'Receitas de moléculas',skill:'Fórmulas químicas',u1:'#F59E0B',u2:'#B45309',gens:[gCountAtom,gMoleculeMissing,gBuildFormula,gCountTotal,gFormulaMatch],story:gFormulaLab,
  tip:'O índice pequeno diz quantos átomos daquele elemento há na molécula.',
  guide:{learn:'A fórmula mostra quais elementos e quantos átomos formam a molécula. O número pequeno (índice) conta os átomos do símbolo anterior.',ex:()=>moleculeSVG('H2O',140),note:'H₂O: 2 H + 1 O = 3 átomos'}},
 {title:'Nada se perde',skill:'Balanceamento',u1:'#FF7A00',u2:'#EA580C',gens:[gBalance,gBalanceCount,gBalanceWhy,gBalanceMatch],story:gBalanceLab,
  tip:'Conte cada elemento dos dois lados. Coeficiente multiplica a molécula toda!',
  guide:{learn:'Numa reação, os átomos só se reorganizam — nada some. Balancear é ajustar coeficientes para ter o mesmo número de cada átomo nos dois lados.',ex:()=>rxnHTML(RXNS[0],{s:'l',i:0}),note:'2 H₂ + O₂ → 2 H₂O: 4 H e 2 O de cada lado'}},
 {title:'Gelo, água e vapor',skill:'Estados da matéria',u1:'#0EA5E9',u2:'#0369A1',gens:[gStateImage,gStateName,gStateTemp,gStateEnergy,gStateMatch],story:gStateLab,
  tip:'Aquecer afasta as partículas; esfriar aproxima.',
  guide:{learn:'A matéria muda de estado com temperatura: sólido, líquido e gasoso. Cada mudança tem nome: fusão, evaporação, condensação, solidificação e sublimação.',ex:()=>particleSVG('gas',140),note:'No gás, as partículas ficam bem afastadas'}},
 {title:'A escala do pH',skill:'Ácidos e bases',u1:'#F43F5E',u2:'#BE123C',gens:[gPhClass,gPhIndicator,gPhNeutral,gPhCompare,gPhMatch],story:gPhLab,
  tip:'pH < 7 ácido · pH = 7 neutro · pH > 7 básico.',
  guide:{learn:'O pH mede a acidez de 0 a 14. Indicadores mudam de cor: tornassol fica vermelho em ácido; fenolftaleína fica rosa em base. Ácido + base → sal + água.',ex:()=>phSVG(2),note:'pH 2 = ácido · pH 7 = neutro · pH 13 = básico'}},
 {title:'Misturou, separou',skill:'Misturas e separação',u1:'#16A34A',u2:'#15803D',gens:[gMixType,gMixSepar,gMixPure,gMixMatch],story:gMixLab,
  tip:'Uma fase = homogênea. Várias fases = heterogênea.',
  guide:{learn:'Misturas homogêneas têm uma fase só; heterogêneas têm fases visíveis. Cada mistura pede um método: filtração, destilação, decantação, catação...',ex:()=>mixSVG('hetero',120),note:'Água + óleo: duas fases = heterogênea'}},
 {title:'O grande experimento',skill:'Reações e laboratório',u1:'#00C9A7',u2:'#C2255C',final:true,
  gens:[gLabSafety,gReactionKind,gLabGearName,gLabGearPick,gMultiMol,gBalance,gPhClass,gMixType,gCountAtom],story:gLabFinal,
  tip:'Reação química forma novas substâncias: bolhas, cor, calor, precipitado.',
  guide:{learn:'Reações químicas criam novas substâncias; mudanças físicas não. No laboratório, segurança sempre: óculos, jaleco, roteiro lido e descarte correto.',ex:()=>gearSVG('erlenmeyer',110),note:'Erlenmeyer: mistura sem respingar'}}
];

const NODE_TYPES=['star','star','chest','book','star','trophy'];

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
  if(u===0&&node===0&&S.lessons===0)qs[0]=waterQ();
  return qs;
}