'use strict';

function handleNode(u,i,el){
  const locked=unitLocked(u);const prog=S.progress[u];
  if(locked||i>prog){el.classList.add('deny');setTimeout(()=>el.classList.remove('deny'),450);
    sfx('miss');toast('🔒 Complete os desafios anteriores para desbloquear!');return}
  const type=NODE_TYPES[i];
  if(i<prog){
    if(type==='chest'){sfx('tap');toast('🗝️ Baú já coletado!');return}
    sfx('select');toast('💪 Prática: +5 XP e sem perder corações');startLesson(u,i,true);return}
  if(type==='chest'){openChest(u);return}
  sfx('select');startLesson(u,i,false);
}

function shopBuy(id){
  const costs={hearts:100,boost:150,gog:250,crown:500};
  const cost=costs[id];if(S.gems<cost){toast('💎 Cristais insuficientes');return}
  if(id==='hearts'){if(S.hearts>=5)return;S.hearts=5;S.heartTs=Date.now();toast('❤️ Corações recarregados!')}
  else if(id==='boost'){if(S.boost)return;S.boost=true;toast('⚡ XP em dobro na próxima lição!')}
  else{if(S.owned.includes(id))return;S.owned.push(id);S.acc=id;toast(id==='gog'?'🥽 Nelson de óculos novos!':'👑 Nelson virou realeza!')}
  S.gems-=cost;checkBadges();save();sfx('coin');renderAll();
}

function equip(id){if(!S.owned.includes(id))return;
  S.acc=S.acc===id?'none':id;save();sfx('select');renderAll()
}

function claim(i){
  const q=QUESTS[i];if(S.missions[q.key]<q.goal||S.missions.claimed[i])return;
  S.missions.claimed[i]=true;S.gems+=q.reward;save();sfx('coin');
  toast(`${q.icon} Missão completa! +${q.reward} 💎`);renderAll();
}

function askReset(){
  const m=openModal(`<div style="text-align:center"><h2>Reiniciar tudo? ⚠️</h2>
    <p class="msub">Todo o XP, cristais, conquistas e progresso da trilha serão apagados. Essa ação não pode ser desfeita.</p>
    <div class="mrow-btns"><button id="resetNo" class="btn3d b-blue">MANTER MEU PROGRESSO</button>
    <button id="resetYes" class="btn3d b-red">APAGAR TUDO</button></div></div>`);
  m.querySelector('#resetNo').addEventListener('click',closeModal);
  m.querySelector('#resetYes').addEventListener('click',()=>{
    try{localStorage.removeItem(SAVE_KEY)}catch(e){}
    S=fresh();S.view='path';save();closeModal();renderAll();switchView('path','auto');
    window.scrollTo({top:0});toast('🍀 Progresso reiniciado. Boa sorte!');sfx('pop');
  });
}
function initDeco(){
  const chars=[];
  $('#syms').innerHTML=chars.map((c,i)=>{
    const l=(i*7.3+3)%96,t=(i*13.7+5)%92,s=22+(i*11)%34,d=14+(i*5)%16,dl=-(i*2.3);
    return `<span style="left:${l}%;top:${t}%;font-size:${s}px;animation-duration:${d}s;animation-delay:${dl}s">${c}</span>`}).join('');
  let bb='';for(let i=0;i<9;i++){const s=14+(i*9)%34,l=(i*11.7+4)%97,d=16+(i*4)%14,dl=-(i*3.1);
    bb+=`<span style="left:${l}%;width:${s}px;height:${s}px;animation-duration:${d}s;animation-delay:${dl}s"></span>`}
  $('#bubbles').innerHTML=bb;
}