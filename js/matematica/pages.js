'use strict';

function renderMissions(){
  const cards=QUESTS.map((q,i)=>{
    const v=Math.min(S.missions[q.key],q.goal);const done=S.missions[q.key]>=q.goal;const claimed=S.missions.claimed[i];
    const btn=claimed?`<span class="claimed-tag">✔ RESGATADO</span>`
      :done?`<button class="btn3d b-gold" data-claim="${i}">RESGATAR</button>`
      :`<button class="btn3d b-blue" disabled>EM ANDAMENTO</button>`;
    return `<div class="quest${claimed?' claimed':''}"><span class="qi">${q.icon}</span>
      <div class="qb"><b>${q.label}</b><div class="pbar"><i style="width:${v/q.goal*100}%"></i><em>${v}/${q.goal}</em></div></div>
      <div class="qr"><span class="reward">+${q.reward} 💎</span>${btn}</div></div>`}).join('');
  $('#view-missions').innerHTML=`<div class="page-head"><h1>Missões diárias 🎯</h1><p>Novos desafios todos os dias. Complete e ganhe gemas!</p></div>${cards}`;
}

function renderShop(){
  const heartsFull=S.hearts>=5;
  const card=(icon,name,desc,btn,extra)=>`<div class="shop-card"><span class="si">${icon}</span><b>${name}</b><p>${desc}</p>${btn}${extra||''}</div>`;
  const priceBtn=(id,cost,dis)=>`<button class="btn3d b-gold" data-buy="${id}" ${dis?'disabled':''}>💎 ${cost}</button>${dis&&S.gems<cost?'<span class="noaff">Gemas insuficientes</span>':''}`;
  const cosBtn=id=>S.owned.includes(id)
    ?(S.acc===id?`<button class="btn3d b-green" data-equip="${id}">EQUIPADO ✔</button>`:`<button class="btn3d b-outline" data-equip="${id}">USAR</button>`)
    :priceBtn(id,id==='cap'?250:500,S.gems<(id==='cap'?250:500));
  $('#view-shop').innerHTML=`<div class="page-head"><h1>Loja 🛍️</h1><p>Você tem <b style="color:var(--cyan-dk)">💎 ${fmt(S.gems)}</b> gemas. Ganhe mais em baús e missões!</p></div>
   <div class="shop-sec">Poderes</div><div class="shop-grid">
   ${card('❤️','Corações cheios','Recarregue seus 5 corações na hora e volte à lição.',heartsFull?'<button class="btn3d b-blue" disabled>CHEIO ✔</button>':priceBtn('hearts',100,S.gems<100))}
   ${card('⚡','XP em dobro','A próxima lição concluída vale o dobro de XP.',S.boost?'<button class="btn3d b-green" disabled>ATIVO ✔</button>':priceBtn('boost',150,S.gems<150))}
   </div><div class="shop-sec">Visual do Nelson</div><div class="shop-grid">
   ${card(owlSVG(74,'happy','cap'),'Chapéu do M... Nelson','Coincidência? Acho que não.',cosBtn('cap'))}
   ${card(owlSVG(74,'happy','crown'),'Coroa real','Para quem governa o reino da matemática.',cosBtn('crown'))}
   </div>`;
}

function renderProfile(){
  const acc=S.totalAns?Math.round(S.totalOk/S.totalAns*100)+'%':'—';
  const lvl=Math.floor(S.xp/100)+1;
  const badges=BADGES.map(b=>{const on=S.badges.includes(b.id);
    return `<div class="badge ${on?'on':'off'}"><span class="bi">${on?b.e:'🔒'}</span><b>${b.n}</b><small>${b.d}</small></div>`}).join('');
  $('#view-profile').innerHTML=`
   <div class="profile-card">${owlSVG(94,'happy',S.acc)}<div class="pinfo">
     <input id="nameInput" value="${esc(S.name)}" maxlength="20" aria-label="Seu nome">
     <small>Membro desde ${S.join}</small><span class="lvl-chip">NÍVEL ${lvl}</span></div></div>
   <div class="pstats">
     <div class="pstat"><span class="pi">🔥</span><div><b>${S.streak}</b><small>dias seguidos</small></div></div>
     <div class="pstat"><span class="pi">⚡</span><div><b>${fmt(S.xp)}</b><small>XP total</small></div></div>
     <div class="pstat"><span class="pi">🎯</span><div><b>${acc}</b><small>precisão</small></div></div>
     <div class="pstat"><span class="pi">📚</span><div><b>${S.lessons}</b><small>lições completas</small></div></div>
   </div>
   <div class="shop-sec">Conquistas · ${S.badges.length}/${BADGES.length}</div>
   <div class="badges">${badges}</div>
   <button class="btn3d b-danger-ghost" data-reset="1">REINICIAR PROGRESSO</button>`;
}

function renderAll(){renderStats();renderNav();renderPath();renderRail();renderMissions();renderShop();renderProfile()}

function switchView(v,behavior){
  S.view=v;
  ['path','missions','shop','profile'].forEach(id=>{$('#view-'+id).hidden=id!==v});
  renderNav();
  if(v==='path')scrollToCurrent(behavior||'smooth');
  else window.scrollTo({top:0,behavior:behavior==='auto'?'auto':'smooth'});
}
