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
  const costs={hearts:100,boost:150,cap:250,crown:500};
  const cost=costs[id];if(S.gems<cost){toast('💎 Gemas insuficientes');return}
  if(id==='hearts'){if(S.hearts>=5)return;S.hearts=5;S.heartTs=Date.now();toast('❤️ Corações recarregados!')}
  else if(id==='boost'){if(S.boost)return;S.boost=true;toast('⚡ XP em dobro na próxima lição!')}
  else{if(S.owned.includes(id))return;S.owned.push(id);S.acc=id;toast(id==='cap'?'🎓 Nelson de chapéu novo!':'👑 Nelson virou realeza!')}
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
