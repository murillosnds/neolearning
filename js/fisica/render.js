'use strict';

function renderStats(){
  $('#statStreak').textContent=S.streak;$('#statGems').textContent=fmt(S.gems);
  $('#statHearts').textContent=S.hearts;$('#statXP').textContent=fmt(S.xp);
  $('#boostChip').hidden=!S.boost;renderSound()
}

function navHTML(mobile){
  const items=[['path','Trilha',IC.trail],['missions','Missões',IC.quest],['shop','Loja',IC.shop],['profile','Perfil',IC.user]];
  const claimable=QUESTS.some((q,i)=>S.missions[q.key]>=q.goal&&!S.missions.claimed[i]);
  return items.map(([id,label,ic])=>{
    const dot=id==='missions'&&claimable?'<span class="dot"></span>':'';
    const act=S.view===id?' active':'';
    return mobile?`<button data-nav="${id}" class="${act.trim()}">${ic}${label}${dot}</button>`
      :`<button class="nav-it${act}" data-nav="${id}">${ic}<span>${label}</span>${dot}</button>`}).join('')
}

function renderNav(){$('#sideNav').innerHTML=navHTML(false);$('#bnav').innerHTML=navHTML(true)}

function renderRail(){
  const cu=curUnit();const U=UNITS[cu];
  const mrows=QUESTS.map(q=>{const v=Math.min(S.missions[q.key],q.goal);
    return `<div class="mrow"><span class="mi">${q.icon}</span><div class="mb"><small>${q.label}</small><div class="pbar"><i style="width:${v/q.goal*100}%"></i><em>${v}/${q.goal}</em></div></div></div>`}).join('');
  const letters=['D','S','T','Q','Q','S','S'];const today=new Date().getDay();
  const week=letters.map((l,i)=>{const back=(today-i+7)%7;const on=back<S.streak;
    return `<span class="wd${on?' on':''}${i===today?' today':''}">${l}</span>`}).join('');
  $('#rail').innerHTML=`
   <div class="rcard"><h4>Missões diárias <button data-nav="missions">VER TODAS</button></h4>${mrows}</div>
   <div class="rcard"><h4>Sequência</h4><div class="streakbig">🔥 <b>${S.streak}</b> <span>${S.streak===1?'dia seguido':'dias seguidos'}</span></div><div class="weekrow">${week}</div></div>
   <div class="rcard"><h4>Dica do Nelson</h4><div class="tiprow">${magnetSVG(52,'happy',S.acc)}<p><b>${U.skill}:</b> ${U.tip}</p></div></div>`;
}

let bootDone=false;

function nodeOffset(g){return Math.round(Math.sin(g*Math.PI/4)*70)}

function renderPath(){
  const cu=curUnit();const allDone=S.progress.every(p=>p>=6);
  const doneUnits=S.progress.filter(p=>p>=6).length;
  let h=`<div class="section-card"><span class="sc-ic">🧲</span><div><small>SEÇÃO 1</small><h2>Física básica</h2></div>
    <div class="sc-prog">${doneUnits}/10 unidades<div class="pbar"><i style="width:${doneUnits*10}%"></i></div></div></div>`;
  for(let u=0;u<10;u++){
    const U=UNITS[u];const locked=unitLocked(u);const prog=S.progress[u];
    const H=6*112+42;
    const pts=[];for(let i=0;i<6;i++)pts.push({x:150+nodeOffset(u*6+i),y:i*112+8+38});
    let d=`M ${pts[0].x} ${pts[0].y}`;
    for(let i=1;i<6;i++){const a=pts[i-1],b=pts[i],ym=(a.y+b.y)/2;d+=` C ${a.x} ${ym}, ${b.x} ${ym}, ${b.x} ${b.y}`}
    let nodes='';
    for(let i=0;i<6;i++){
      const type=NODE_TYPES[i];const off=nodeOffset(u*6+i);
      const state=locked||i>prog?'locked':i<prog?'done':'current';
      const tipTxt=type==='chest'?'ABRIR':type==='trophy'?'DESAFIO':type==='book'?'EXPERIMENTO':'COMEÇAR';
      const tip=state==='current'?`<span class="tip">${tipTxt}</span>`:state==='done'&&type!=='chest'?`<span class="tip">PRATICAR</span>`:'';
      let face='';
      if(type==='star'){const col=state==='locked'?'#AAB6CC':'#fff';face=starSVG(col,34)}
      else if(type==='chest')face=chestSVG(62,state==='done');
      else if(type==='book')face=labBookSVG(58);
      else face=trophySVG(62);
      nodes+=`<button class="node ${type==='star'?'star':'art'} ${state}" data-node="${u}:${i}" style="left:calc(50% + ${off}px);top:${i*112+8}px;--d:${(u*6+i)*28}ms" aria-label="Unidade ${u+1}, desafio ${i+1}">${tip}<span class="nface">${face}</span></button>`;
    }
    let mascot='';
    if(u===cu&&!locked){
      const ni=Math.min(prog,5);const off=nodeOffset(u*6+ni);
      const mx=off>0?-104:104;
      const bubble=(u===0&&prog===0)?'<span class="bubble">Vamos acelerar? 🚀</span>':allDone?'<span class="bubble">Você zerou! 👑</span>':'';
      mascot=`<div class="path-mascot" style="left:calc(50% + ${mx}px);top:${ni*112-4}px">${bubble}${magnetSVG(86,'happy',allDone?'crown':S.acc)}</div>`;
    }
    h+=`<div class="unit" id="unit-${u}">
      <div class="unit-banner${locked?' locked':''}${U.final?' final':''}" style="--u1:${U.u1};--u2:${U.u2}">
        <button class="unit-back" data-back="${u}" style="${u===0?'visibility:hidden':''}" aria-label="Unidade anterior">${IC.back}</button>
        <div><small>${locked?IC.lock:''} SEÇÃO 1, UNIDADE ${u+1} · ${U.skill.toUpperCase()}</small><h3>${U.title}</h3></div>
        <button class="guide-btn" data-guide="${u}">${IC.guide} GUIA</button>
        ${U.spectrum?'<span class="spectrum"></span>':''}
      </div>
      <div class="unit-path" style="height:${H}px">
        <svg class="trail" width="300" height="${H}" viewBox="0 0 300 ${H}"><path d="${d}" fill="none" stroke="#D6DEF0" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 13"/></svg>
        ${nodes}${mascot}
      </div></div>`;
  }
  if(allDone)h+=`<div class="endcard"><div style="font-size:44px">🏆</div><h3>Trilha concluída!</h3><p>Você dominou toda a física básica. Continue praticando para manter o ritmo!</p><button class="btn3d b-gold" data-prand="1">PRATICAR ALEATÓRIO</button></div>`;
  const vp=$('#view-path');vp.innerHTML=h;
  if(!bootDone){vp.classList.add('boot');bootDone=true;setTimeout(()=>vp.classList.remove('boot'),2200)}
}

function scrollToCurrent(behavior){
  const cu=curUnit();const ni=Math.min(S.progress[cu],5);
  const el=document.querySelector(`.node[data-node="${cu}:${ni}"]`)||$('#unit-'+cu);
  if(el)el.scrollIntoView({behavior:behavior||'smooth',block:'center'});
}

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
    :priceBtn(id,id==='astro'?250:500,S.gems<(id==='astro'?250:500));
  $('#view-shop').innerHTML=`<div class="page-head"><h1>Loja 🛍️</h1><p>Você tem <b style="color:var(--cyan-dk)">💎 ${fmt(S.gems)}</b> gemas. Ganhe mais em baús e missões!</p></div>
   <div class="shop-sec">Poderes</div><div class="shop-grid">
   ${card('❤️','Corações cheios','Recarregue seus 5 corações na hora e volte à lição.',heartsFull?'<button class="btn3d b-blue" disabled>CHEIO ✔</button>':priceBtn('hearts',100,S.gems<100))}
   ${card('⚡','XP em dobro','A próxima lição concluída vale o dobro de XP.',S.boost?'<button class="btn3d b-green" disabled>ATIVO ✔</button>':priceBtn('boost',150,S.gems<150))}
   </div><div class="shop-sec">Visual do Nelson</div><div class="shop-grid">
   ${card(magnetSVG(74,'happy','astro'),'Traje de astronauta','Pronto para a órbita: Nelson no espaço!',cosBtn('astro'))}
   ${card(magnetSVG(74,'happy','crown'),'Coroa real','Para quem governa as forças do universo.',cosBtn('crown'))}
   </div>`;
}

function renderProfile(){
  const acc=S.totalAns?Math.round(S.totalOk/S.totalAns*100)+'%':'—';
  const lvl=Math.floor(S.xp/100)+1;
  const badges=BADGES.map(b=>{const on=S.badges.includes(b.id);
    return `<div class="badge ${on?'on':'off'}"><span class="bi">${on?b.e:'🔒'}</span><b>${b.n}</b><small>${b.d}</small></div>`}).join('');
  $('#view-profile').innerHTML=`
   <div class="profile-card">${magnetSVG(94,'happy',S.acc)}<div class="pinfo">
     <input id="nameInput" value="${esc(S.name)}" maxlength="20" aria-label="Seu nome">
     <small>Membro desde ${S.join}</small><span class="lvl-chip">NÍVEL ${lvl}</span></div></div>
   <div class="pstats">
     <div class="pstat"><span class="pi">🔥</span><div><b>${S.streak}</b><small>dias seguidos</small></div></div>
     <div class="pstat"><span class="pi">⚡</span><div><b>${fmt(S.xp)}</b><small>XP total</small></div></div>
     <div class="pstat"><span class="pi">🎯</span><div><b>${acc}</b><small>precisão</small></div></div>
     <div class="pstat"><span class="pi">🚀</span><div><b>${S.lessons}</b><small>lições completas</small></div></div>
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
