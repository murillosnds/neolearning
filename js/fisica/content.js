'use strict';

const firstQ=()=>({kind:'choice',tag:'Observe e calcule',tagC:'blue',title:'O carro andou 100 m em 10 s. Qual é a velocidade dele?',
  visual:roadSVG(100,10),options:[{t:'10 m/s'},{t:'20 m/s'},{t:'5 m/s'}],correct:0,explain:'v = d ÷ t = 100 ÷ 10 = 10 m/s'});
const UNITS=[
 {title:'Tudo se move',skill:'Movimento',u1:'#3B5BDB',u2:'#2B4ACB',gens:[gSpeed,gDist,gTime,gMoveConcept,gSpeedCompare,gMoveMatch],story:gMoveLab,
  tip:'v = d ÷ t. Mesma distância em menos tempo = mais rápido!',
  guide:{learn:'Velocidade média é a distância dividida pelo tempo. No movimento uniforme (MRU) ela não muda. Unidades: m/s ou km/h.',ex:()=>roadSVG(120,6)+`<span class="exnote">v = 120 ÷ 6 = 20 m/s</span>`,note:' '}},
 {title:'As leis de Newton',skill:'Forças',u1:'#EF4444',u2:'#B91C1C',gens:[gFma,gWeight,gNewtonLaw,gForceType,gForceMatch],story:gForceLab,
  tip:'F = m × a. Peso é força: P = m × g, com g = 10 m/s².',
  guide:{learn:'1ª lei: inércia. 2ª lei: F = m·a. 3ª lei: toda ação tem reação. O peso é a força da gravidade: P = m·g.',ex:()=>vectorSVG(4,3),note:'F = 4 × 3 = 12 N'}},
 {title:'Energia em ação',skill:'Energia e trabalho',u1:'#F59E0B',u2:'#B45309',gens:[gEp,gEnergyForm,gEnergyConv,gWork,gEc,gEnergyMatch],story:gEnergyLab,
  tip:'Energia não se cria nem se perde: só se transforma!',
  guide:{learn:'Energia potencial: Ep = m·g·h. Cinética: Ec = m·v²/2. Trabalho: W = F·d. Tudo em joules (J). A energia total se conserva.',ex:()=>hillSVG(2,5),note:'Ep = 2 × 10 × 5 = 100 J'}},
 {title:'Ondas e som',skill:'Ondas',u1:'#0EA5E9',u2:'#0369A1',gens:[gFreq,gWaveLen,gSoundConcept,gWaveImage,gWaveMatch],story:gWaveLab,
  tip:'v = λ × f. Som não viaja no vácuo: precisa de meio!',
  guide:{learn:'Frequência (Hz) é o número de oscilações por segundo. A velocidade da onda é v = λ·f. O som é uma onda mecânica: ~340 m/s no ar.',ex:()=>waveSVG(4,24,240,'#0BA5C9'),note:'Mais ciclos juntos = frequência maior'}},
 {title:'Luz e cores',skill:'Óptica',u1:'#8B5CF6',u2:'#6D28D9',spectrum:true,gens:[gLightSpeed,gReflection,gRefraction,gOpticsImage,gOpticsMatch],story:gOpticsLab,
  tip:'Na reflexão, o ângulo de entrada é igual ao de saída.',
  guide:{learn:'A luz viaja em linha reta a ~300 000 km/s. Reflexão: bate e volta. Refração: muda de direção ao trocar de meio. Dispersão: separa as cores.',ex:()=>prismSVG(220),note:'O prisma revela o espectro da luz branca'}},
 {title:'Quente e frio',skill:'Calor e temperatura',u1:'#FF7A00',u2:'#EA580C',gens:[gTempConvert,gHeatFlow,gHeatImage,gHeatMatch],story:gHeatLab,
  tip:'K = °C + 273. Calor sempre flui do quente para o frio.',
  guide:{learn:'Temperatura mede a agitação das partículas; calor é energia em trânsito. Ele viaja por condução, convecção ou irradiação.',ex:()=>thermoSVG(25),note:'25 °C = 298 K'}},
 {title:'Corrente e circuitos',skill:'Eletricidade',u1:'#EAB308',u2:'#A16207',gens:[gOhm,gOhmI,gCircuit,gConductor,gElecImage,gElecMatch],story:gElecLab,
  tip:'Lei de Ohm: U = R × i. Série: um caminho. Paralelo: vários.',
  guide:{learn:'Tensão (V) empurra a corrente (A) contra a resistência (Ω): U = R·i. Em série, uma lâmpada queimada apaga todas; em paralelo, não.',ex:()=>circuitSVG('parallel',200),note:'Paralelo: cada lâmpada tem seu caminho'}},
 {title:'O poder dos ímãs',skill:'Magnetismo',u1:'#FF4B4B',u2:'#3B5BDB',gens:[gPoles,gMagConcept,gMagMaterial,gMagMatch],story:gMagLab,
  tip:'Polos iguais se repelem; opostos se atraem. Sempre!',
  guide:{learn:'Todo ímã tem polo N e S. O campo sai do N e entra no S. A Terra é um ímã gigante, e a corrente elétrica pode criar eletroímãs.',ex:()=>barMagnetSVG('attract',220),note:'N com S → atração'}},
 {title:'Pressão e fluidos',skill:'Pressão e fluidos',u1:'#0D9488',u2:'#0F766E',gens:[gPressure,gDensity,gFloat,gPressureConcept,gFluidMatch],story:gFluidLab,
  tip:'P = F ÷ A. Menos denso que a água? Flutua!',
  guide:{learn:'Pressão é força por área: P = F/A (Pa). Densidade é massa por volume: ρ = m/V. O empuxo empurra para cima: menos denso flutua.',ex:()=>densitySVG(140),note:'Amarelo flutua · cinza afunda'}},
 {title:'O grande experimento',skill:'Revisão final',u1:'#3B5BDB',u2:'#FF4FA3',final:true,
  gens:[gFinalMix,gMultiStep,gSpeed,gFma,gOhm,gPressure,gPoles,gEnergyForm],story:gLabFinal,
  tip:'Leia com calma: ache os dados, escolha a fórmula, resolva por partes.',
  guide:{learn:'Agora vale tudo: movimento, forças, energia, ondas, luz, calor, circuitos, ímãs e fluidos. Dados → fórmula → resposta!',ex:()=>`<div class="pformula"><i>F</i> = <i>m</i> × <i>a</i> &nbsp;·&nbsp; <i>U</i> = <i>R</i> × <i>i</i> &nbsp;·&nbsp; <i>v</i> = <i>d</i> ÷ <i>t</i></div>`,note:'As três fórmulas que resolvem metade da física'}}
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
  if(u===0&&node===0&&S.lessons===0)qs[0]=firstQ();
  return qs;
}
