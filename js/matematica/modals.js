'use strict';

function openChest(u){
  const amt=ri(40,60);let opened=false;
  const m=openModal(`<button class="mclose" data-mclose="1">✕</button>
    <div style="text-align:center"><h2>Baú de recompensas! 🗝️</h2><p class="msub">Toque em abrir e descubra o tesouro.</p>
    <div class="chest-stage"><span id="chestBox">${chestSVG(170,false)}</span><span id="chestAmt"></span></div>
    <div class="mrow-btns"><button id="chestBtn" class="btn3d b-gold">ABRIR BAÚ</button></div></div>`);
  const btn=m.querySelector('#chestBtn');
  btn.addEventListener('click',()=>{
    if(!opened){
      opened=true;
      m.querySelector('#chestBox svg').classList.add('opened');
      S.gems+=amt;S.chests++;
      if(S.node===undefined){}
      if(S.progress[u]===2)S.progress[u]=3;
      let extra='';
      if(S.hearts<5){S.hearts++;extra=' · +1 ❤️'}
      const nb=checkBadges();save();renderStats();
      m.querySelector('#chestAmt').textContent=`+${amt} 💎${extra}`;
      const r=m.querySelector('#chestBox').getBoundingClientRect();
      burst(r.left+r.width/2,r.top+r.height/2,['#FFC800','#22D3EE','#67E8F9']);
      sfx('coin');
      nb.forEach(b=>toast(`🏅 Nova conquista: ${b.n}`));
      btn.textContent='CONTINUAR';btn.className='btn3d b-blue';
    }else{closeModal();renderAll();scrollToCurrent('smooth')}
  });
}

function openGuide(u){
  const U=UNITS[u];const locked=unitLocked(u);const prog=S.progress[u];
  let startLabel='VAMOS PRATICAR',startDis=locked;
  if(locked)startLabel='🔒 BLOQUEADA';
  else if(prog>=6)startLabel='PRATICAR (+5 XP)';
  else if(prog===2)startLabel='ABRIR BAÚ 🗝️';
  const m=openModal(`<button class="mclose" data-mclose="1">✕</button>
    <div class="guide-head" style="--u1:${U.u1};--u2:${U.u2}"><small>SEÇÃO 1, UNIDADE ${u+1} · ${U.skill.toUpperCase()}</small><h2>${U.title}</h2></div>
    <p class="g-learn">${U.guide.learn}</p>
    <div class="g-example">${U.guide.ex()}<span class="exnote">${U.guide.note}</span></div>
    <div class="g-tip">${owlSVG(44,'happy',S.acc)}<span><b>Dica do Nelson:</b> ${U.tip}</span></div>
    <div class="mrow-btns"><button id="guideStart" class="btn3d b-blue" ${startDis?'disabled':''}>${startLabel}</button></div>`);
  m.querySelector('#guideStart').addEventListener('click',()=>{
    closeModal();
    if(prog===2&&!locked){openChest(u);return}
    const node=prog<6?prog:0;
    startLesson(u,node,prog>=6);
  });
}

function openHearts(target){
  const step=30*60*1000;
  const nextIn=S.hearts>=5?0:Math.max(0,step-(Date.now()-S.heartTs));
  const mm=Math.ceil(nextIn/60000);
  const hearts=Array.from({length:5},(_,i)=>`<span class="${i<S.hearts?'':'off'}">❤️</span>`).join('');
  const m=openModal(`<button class="mclose" data-mclose="1">✕</button>
    <div style="text-align:center"><h2>Seus corações</h2><div class="hearts-row">${hearts}</div>
    <p class="msub">Cada erro custa 1 coração. Eles se recuperam com o tempo: <b>1 a cada 30 minutos</b>.</p>
    ${S.hearts<5?`<p class="regen-note">Próximo ❤️ em ~${mm} min</p>`:'<p class="regen-note">Você está com a vida cheia! ✨</p>'}
    <div class="mrow-btns">
      <button id="hmRefill" class="btn3d b-gold" ${(S.gems<100||S.hearts>=5)?'disabled':''}>RECARREGAR · 💎 100</button>
      <button id="hmPractice" class="btn3d b-blue">PRATICAR (+5 XP, SEM ❤️)</button>
    </div></div>`);
  m.querySelector('#hmRefill').addEventListener('click',()=>{
    if(S.gems<100||S.hearts>=5)return;
    S.gems-=100;S.hearts=5;S.heartTs=Date.now();save();renderStats();sfx('coin');toast('❤️ Corações recarregados!');
    closeModal();if(target)startLesson(target.u,target.node,false);
  });
  m.querySelector('#hmPractice').addEventListener('click',()=>{
    closeModal();
    const t=target||{u:curUnit(),node:Math.min(S.progress[curUnit()],5)};
    const node=NODE_TYPES[t.node]==='chest'?0:t.node;
    startLesson(t.u,node>=6?0:node,true);
  });
}

function openStreak(){
  const letters=['D','S','T','Q','Q','S','S'];const today=new Date().getDay();
  const week=letters.map((l,i)=>{const back=(today-i+7)%7;const on=back<S.streak;
    return `<span class="wd${on?' on':''}${i===today?' today':''}">${l}</span>`}).join('');
  openModal(`<button class="mclose" data-mclose="1">✕</button>
    <div style="text-align:center"><div style="font-size:52px">🔥</div><h2>${S.streak} ${S.streak===1?'dia seguido':'dias seguidos'}!</h2>
    <p class="msub">Complete uma lição por dia para manter a chama acesa.</p>
    <div class="weekrow" style="max-width:280px;margin:0 auto 8px">${week}</div>
    <div class="mrow-btns"><button class="btn3d b-blue" data-mclose="1">VAMOS LÁ</button></div></div>`);
}

function askReset(){
  const m=openModal(`<div style="text-align:center"><h2>Reiniciar tudo? ⚠️</h2>
    <p class="msub">Todo o XP, gemas, conquistas e progresso da trilha serão apagados. Essa ação não pode ser desfeita.</p>
    <div class="mrow-btns"><button id="resetNo" class="btn3d b-blue">MANTER MEU PROGRESSO</button>
    <button id="resetYes" class="btn3d b-red">APAGAR TUDO</button></div></div>`);
  m.querySelector('#resetNo').addEventListener('click',closeModal);
  m.querySelector('#resetYes').addEventListener('click',()=>{
    try{localStorage.removeItem(SAVE_KEY)}catch(e){}
    S=fresh();S.view='path';save();closeModal();renderAll();switchView('path','auto');
    window.scrollTo({top:0});toast('🍀 Progresso reiniciado. Boa sorte!');sfx('pop');
  });
}
