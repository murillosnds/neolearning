'use strict';

function continueNext(){
  if(!LS)return;
  if(LS.phase==='done'){closeLesson(true);return}
  if(LS.phase!=='feedback')return;
  if(LS.dead){showFail();return}

  // Verifica se o rodapé atual é de erro (bad feedback)
  const isBadFeedback = $('#footArea').classList.contains('fb-bad');

  if (isBadFeedback) {
    // Remove a questão atual da posição e joga ela para o final da lista (`LS.qs`)
    const currentQ = LS.qs.splice(LS.i, 1)[0];
    LS.qs.push(currentQ);
    
    // Como tiramos a questão atual e o array andou, o índice `LS.i` 
    // agora aponta exatamente para a nova questão que ocupou o lugar dela.
    // Portanto, não incrementamos o `LS.i`, apenas re-renderizamos!
    renderQuestion();
    return;
  }

  // Comportamento normal (se acertou, avança normalmente)
  LS.i++;
  if(LS.i>=LS.qs.length)finishLesson();
  else renderQuestion();
}

function finishLesson(){
  const total=LS.qs.length;const elapsed=Math.round((Date.now()-LS.start)/1000);
  const acc = LS.attempts > 0
  ? Math.round((LS.correctAttempts / LS.attempts) * 100)
  : 0;
  const perfect=LS.mistakes===0;
  const type=NODE_TYPES[LS.node];
  let base=LS.practice?5:type==='trophy'?20:10;
  const comboBonus=Math.floor(LS.maxCombo/5)*2;
  let xp=base+(perfect&&!LS.practice?5:0)+comboBonus;
  let boostUsed=false;
  if(S.boost){xp*=2;S.boost=false;boostUsed=true}
  S.xp+=xp;S.totalOk+=LS.correctAttempts;S.totalAns+=LS.attempts;S.lessons++;
  if(perfect&&!LS.practice){S.perfect++;S.gems+=5}
  S.maxCombo=Math.max(S.maxCombo,LS.maxCombo);
  missionReset();S.missions.xp+=xp;S.missions.correct+=LS.okFirst;S.missions.lessons++;
  streakTick();
  let unitDone=false;
  if(!LS.practice&&LS.node===S.progress[LS.u]){S.progress[LS.u]++;unitDone=type==='trophy'}
  const newBadges=checkBadges();save();
  LS.phase='done';LS.result={xp,acc,elapsed,perfect,unitDone,newBadges,boostUsed};
  const mm=Math.floor(elapsed/60),ss=String(elapsed%60).padStart(2,'0');
  const statCard=(label,color,icon,val,d)=>`<div class="stat-card" style="--sc:${color};--d:${d}ms"><header>${label}</header><div class="sv">${icon} <span>${val}</span></div></div>`;
  const u=LS.u;
  const unlock=unitDone?(u<9?`<div class="unlock-banner">🎉 Unidade ${u+1} concluída!<b>Unidade ${u+2} desbloqueada 🔓</b></div>`
    :`<div class="unlock-banner">🏆 INCRÍVEL!<b>Você concluiu TODA a trilha de matemática!</b></div>`):'';
  const badgeHtml=newBadges.length?`<div class="badge-chips">${newBadges.map(b=>`<span>🏅 ${b.n}</span>`).join('')}</div>`:'';
  $('#qArea').innerHTML=`<div class="done-wrap q-enter">
    <img src="${CELEBRATE_SRC}" alt="Professor comemorando com a régua" width="220" style="display:block;margin:0 auto;max-width:100%;height:auto">
    <h1>${LS.practice?'Prática concluída!':type==='trophy'?'Unidade dominada!':'Lição concluída!'}</h1>
    <p class="sub">${perfect&&!LS.practice?'Lição perfeita! +5 💎 de bônus':boostUsed?'⚡ XP em dobro aplicado!':pick(PRAISE)}</p>
    ${unlock}${badgeHtml}
    <div class="stats-row">
      ${statCard('XP total','#E6A800','⚡','<span data-count="'+xp+'" data-pre="+">+0</span>',0)}
      ${statCard('Precisão','#58A700','🎯','<span data-count="'+acc+'" data-suf="%">0%</span>',90)}
      ${statCard('Tempo','#1899D6','⏱️',mm+':'+ss,180)}
      ${statCard('Combo','#A855F7','🔥','<span data-count="'+LS.maxCombo+'" data-pre="x">x0</span>',270)}
    </div></div>`;
  renderFooter('done');
  countUps($('#qArea'));
  confetti();sfx('fanfare');
}

function countUps(scope){
  const els=[...scope.querySelectorAll('[data-count]')];if(!els.length)return;
  const t0=performance.now();
  function step(t){const k=Math.min(1,(t-t0)/850);const e=1-Math.pow(1-k,3);let alive=false;
    els.forEach(el=>{if(!el.isConnected)return;alive=true;
      el.textContent=(el.dataset.pre||'')+Math.round(+el.dataset.count*e)+(el.dataset.suf||'')});
    if(k<1&&alive)requestAnimationFrame(step)}
  requestAnimationFrame(step);
}

function showFail(){
  LS.phase='fail';sfx('fail');
  $('#qArea').innerHTML=`<div class="fail-wrap q-enter">${owlSVG(130,'sad',S.acc)}
    <h1>Você ficou sem corações! 💔</h1>
    <p>Não desista! Recarregue com gemas e continue de onde parou, ou pratique sem perder corações.</p>
    <button class="btn3d b-gold" data-fail="refill" ${S.gems<100?'disabled':''}>RECARREGAR · 💎 100</button>
    <button class="btn3d b-blue" data-fail="practice">PRATICAR SEM CORAÇÕES</button>
    <button class="btn3d b-ghost" data-fail="exit">VOLTAR À TRILHA</button></div>`;
  $('#footArea').innerHTML='';$('#footArea').className='l-foot';
}

function failAction(a){
  if(!LS)return;
  if(a==='refill'){
    if(S.gems<100){toast('💎 Gemas insuficientes');return}
    S.gems-=100;S.hearts=5;S.heartTs=Date.now();save();renderStats();renderLessonHearts();
    LS.dead=false;sfx('coin');toast('❤️ Corações recarregados!');renderQuestion();
  }else if(a==='practice'){startLesson(LS.u,LS.node,true)}
  else closeLesson(false);
}

function askQuit(){
  if(!LS)return;
  const m=openModal(`<div style="text-align:center"><img src="${FURIOUS_SRC}" alt="Professor furioso balançando a régua" width="200" style="display:block;margin:-6px auto 0;max-width:100%;height:auto">
    <h2>Espere, não vá! 😢</h2><p class="msub">Você vai perder o progresso desta lição. Tem certeza?</p>
    <div class="mrow-btns"><button id="mqStay" class="btn3d b-blue">CONTINUAR APRENDENDO</button>
    <button id="mqQuit" class="btn3d b-danger-ghost">SAIR DA LIÇÃO</button></div></div>`);
  m.querySelector('#mqStay').addEventListener('click',()=>{closeModal();sfx('tap')});
  m.querySelector('#mqQuit').addEventListener('click',()=>{closeModal();closeLesson(false)});
}

function closeLesson(completed){
  const info=LS?{u:LS.u,node:LS.node,unitDone:LS.result&&LS.result.unitDone}:null;
  $('#lesson').hidden=true;document.body.classList.remove('no-scroll');LS=null;
  renderAll();
  if(completed&&info){
    const el=document.querySelector(`.node[data-node="${info.u}:${info.node}"]`);
    if(el){const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,['#FFC800','#1CB0F6','#fff'])}
    scrollToCurrent('smooth');
    if(info.unitDone){sfx('unlock');toast(info.u<9?`🔓 Unidade ${info.u+2} desbloqueada!`:'👑 Você dominou a matemática básica!')}
  }
}
