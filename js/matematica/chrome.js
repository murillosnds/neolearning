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
  const mrows=QUESTS.map((q,i)=>{const v=Math.min(S.missions[q.key],q.goal);
    return `<div class="mrow"><span class="mi">${q.icon}</span><div class="mb"><small>${q.label}</small><div class="pbar"><i style="width:${v/q.goal*100}%"></i><em>${v}/${q.goal}</em></div></div></div>`}).join('');
  const letters=['D','S','T','Q','Q','S','S'];const today=new Date().getDay();
  const week=letters.map((l,i)=>{const back=(today-i+7)%7;const on=back<S.streak;
    return `<span class="wd${on?' on':''}${i===today?' today':''}">${l}</span>`}).join('');
  $('#rail').innerHTML=`
   <div class="rcard"><h4>Missões diárias <button data-nav="missions">VER TODAS</button></h4>${mrows}</div>
   <div class="rcard"><h4>Sequência</h4><div class="streakbig">🔥 <b>${S.streak}</b> <span>${S.streak===1?'dia seguido':'dias seguidos'}</span></div><div class="weekrow">${week}</div></div>
   <div class="rcard"><h4>Dica do Nelson</h4><div class="tiprow">${owlSVG(52,'happy',S.acc)}<p><b>${U.skill}:</b> ${U.tip}</p></div></div>`;
}
