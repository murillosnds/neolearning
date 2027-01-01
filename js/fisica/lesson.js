'use strict';

let LS=null;


function startLesson(u,node,practice){
  if(!practice&&S.hearts<=0){openHearts({u,node});return}
  LS={
    u,node,
    practice:!!practice,
    qs:buildLesson(u,node),
    i:0,
    phase:'answer',
    sel:null,
    input:'',
    combo:0,
    maxCombo:0,
    okFirst:0,
    mistakes:0,

    // Contadores de precisão
    attempts:0,
    correctAttempts:0,

    start:Date.now(),
    mSel:{l:null,r:null},
    mDone:new Set(),
    mWrong:0,
    mLock:false,
    dead:false
  };

  $('#lesson').hidden=false;
  document.body.classList.add('no-scroll');
  renderLessonHearts();
  updateCombo();
  renderQuestion();
  sfx('pop');
}


function renderLessonHearts(){
  const el=$('#lessonHearts');
  el.innerHTML=LS&&LS.practice?'<span class="inf">∞</span> PRÁTICA':`❤️ <b>${S.hearts}</b>`;
  el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');
}

function updateCombo(){const el=$('#lessonCombo');
  if(LS&&LS.combo>=2){el.hidden=false;el.textContent='🔥 x'+LS.combo;el.style.animation='none';void el.offsetWidth;el.style.animation=''}
  else el.hidden=true
}

function setProgress(){const f=$('#lessonFill');if(LS)f.style.width=(LS.i/LS.qs.length*100)+'%'}

function renderQuestion(){
  const q=LS.qs[LS.i];LS.phase='answer';LS.sel=null;LS.input='';LS.mSel={l:null,r:null};LS.mDone=new Set();LS.mWrong=0;LS.mLock=false;
  setProgress();
  let body='';
  if(q.kind==='choice'||q.kind==='image'){
    body=`<div class="opts${q.kind==='image'?' img':''}" id="optBox">${q.options.map((o,i)=>
      `<button class="opt" data-i="${i}">${o.svg?`<span class="oart">${o.svg}</span><span class="ocap">${o.t}</span>`:`<span class="otext">${o.t}</span>`}<span class="obadge">${i+1}</span></button>`).join('')}</div>`;
  }else if(q.kind==='compare'){
    body=`<div class="cmps" id="optBox">${['<','=','>'].map((s,i)=>
      `<button class="opt cmp" data-i="${i}"><b>${s}</b><small>${['menor','igual','maior'][i]}</small><span class="obadge">${i+1}</span></button>`).join('')}</div>`;
  }else if(q.kind==='keypad'){
    body=`<div class="keywrap"><div class="ansbox" id="ansBox"><span id="ansVal" class="empty">?</span></div>
      <div class="keys">${['1','2','3','4','5','6','7','8','9'].map(k=>`<button class="key" data-k="${k}">${k}</button>`).join('')}
      <button class="key k-act" data-k="del" aria-label="Apagar">⌫</button><button class="key" data-k="0">0</button><button class="key k-act" data-k="ok" aria-label="Verificar">↵</button></div></div>`;
  }else if(q.kind==='match'){
    const rights=shuffle(q.pairs.map((p,i)=>({r:p.r,i})));
    body=`<div class="match"><div class="mcol">${q.pairs.map((p,i)=>`<button class="mcard" data-side="l" data-p="${i}">${p.l}</button>`).join('')}</div>
      <div class="mcol">${rights.map(o=>`<button class="mcard" data-side="r" data-p="${o.i}">${o.r}</button>`).join('')}</div></div>`;
  }
  const qa=$('#qArea');
  qa.innerHTML=`<div class="q-enter"><div class="q-tag" style="color:${TAGC[q.tagC]}">✦ ${q.tag}</div>
    <h2 class="q-title">${q.title}</h2>${q.visual?`<div class="q-visual">${q.visual}</div>`:''}${body}</div>`;
  $('.l-mid').scrollTop=0;
  renderFooter();
}

function renderFooter(mode,explain){
  const f=$('#footArea');f.className='l-foot';
  const q=LS?LS.qs[LS.i]:null;
  if(mode==='good'){f.classList.add('fb-good');
    f.innerHTML=`<div class="fin"><div class="fb"><span class="fb-ic" style="color:#2B4ACB">✔</span><div><b style="color:#000000">${pick(PRAISE)}</b><small style="color:#000000">${explain||''}</small></div></div><button id="btnContinue" class="btn3d b-blue">CONTINUAR</button></div>`;
  }else if(mode==='bad'){f.classList.add('fb-bad');
    f.innerHTML=`<div class="fin"><div class="fb"><span class="fb-ic" style="color:var(--red)">✕</span><div><b>Resposta correta:</b><small>${explain||''}</small></div></div><button id="btnContinue" class="btn3d b-red">CONTINUAR</button></div>`;
  }else if(mode==='done'){
    f.innerHTML=`<div class="fin" style="justify-content:center"><button id="btnContinue" class="btn3d b-blue" style="width:min(420px,100%)">CONTINUAR</button></div>`;
  }else if(q&&q.kind==='match'){
    f.innerHTML=`<div class="fin"><span class="foot-hint">🧩 Toque em um item e no par correspondente</span></div>`;
  }else{
    f.innerHTML=`<div class="fin"><button id="btnSkip" class="btn3d b-ghost">PULAR</button><button id="btnCheck" class="btn3d b-blue" disabled>VERIFICAR</button></div>`;
    updateCheck();
  }
}

function updateCheck(){const b=$('#btnCheck');if(!b||!LS)return;const q=LS.qs[LS.i];
  b.disabled=!(q.kind==='keypad'?LS.input.length>0:LS.sel!==null)
}

function selectOpt(i){
  if(!LS||LS.phase!=='answer')return;const q=LS.qs[LS.i];
  if(!q.options||i<0||i>=q.options.length)return;
  LS.sel=i;sfx('select');
  $$('#optBox .opt').forEach(el=>el.classList.toggle('sel',+el.dataset.i===i));
  updateCheck();
}

function keyPress(k){
  if(!LS||LS.phase!=='answer')return;const q=LS.qs[LS.i];if(q.kind!=='keypad')return;
  if(k==='ok'){tryCheck();return}
  if(k==='del')LS.input=LS.input.slice(0,-1);
  else if(LS.input.length<4)LS.input+=k;
  sfx('tap');
  const v=$('#ansVal');if(v){v.textContent=LS.input||'?';v.classList.toggle('empty',!LS.input)}
  updateCheck();
}

function matchPick(btn){
  if(!LS||LS.phase!=='answer'||LS.mLock)return;
  const side=btn.dataset.side,p=+btn.dataset.p;
  if(LS.mDone.has(p))return;
  if(LS.mSel[side]===p){LS.mSel[side]=null;btn.classList.remove('sel');sfx('tap');return}
  const prev=document.querySelector(`.mcard.sel[data-side="${side}"]`);if(prev)prev.classList.remove('sel');
  LS.mSel[side]=p;btn.classList.add('sel');sfx('select');
  if(LS.mSel.l!==null&&LS.mSel.r!==null){
    const l=LS.mSel.l,r=LS.mSel.r;
    const le=document.querySelector(`.mcard[data-side="l"][data-p="${l}"]`);
    const re=document.querySelector(`.mcard[data-side="r"][data-p="${r}"]`);
    if(l===r){
      LS.mDone.add(p);LS.mSel={l:null,r:null};
      le.classList.remove('sel');re.classList.remove('sel');le.classList.add('ok');re.classList.add('ok');
      LS.combo++;LS.maxCombo=Math.max(LS.maxCombo,LS.combo);updateCombo();sfx('match',LS.mDone.size);
      setTimeout(()=>{le.classList.add('done');re.classList.add('done')},280);
      if(LS.mDone.size===LS.qs[LS.i].pairs.length){

  // Cada tentativa de associação conta como uma tentativa
        const totalPairs = LS.qs[LS.i].pairs.length;
        const wrongPairs = LS.mWrong;

        LS.attempts = (LS.attempts || 0) + totalPairs + wrongPairs;
        LS.correctAttempts = (LS.correctAttempts || 0) + totalPairs;

    if(LS.mWrong===0)LS.okFirst++;else LS.mistakes+=LS.mWrong;
        LS.phase='feedback';$('#lessonFill').style.width=((LS.i+1)/LS.qs.length*100)+'%';
        setTimeout(()=>{sfx('correct');renderFooter('good',LS.qs[LS.i].explain)},320);
      }
    }else{
      LS.mLock=true;LS.mWrong++;LS.combo=0;updateCombo();sfx('miss');
      le.classList.add('bad');re.classList.add('bad');
      setTimeout(()=>{le.classList.remove('bad','sel');re.classList.remove('bad','sel');LS.mSel={l:null,r:null};LS.mLock=false},430);
    }
  }
}

function tryCheck(){
  if(!LS||LS.phase!=='answer')return;const q=LS.qs[LS.i];
  if(q.kind==='match')return;
  const ready=q.kind==='keypad'?LS.input.length>0:LS.sel!==null;
  if(!ready)return;
  const ok=q.kind==='keypad'?parseInt(LS.input,10)===q.answer:LS.sel===q.correct;
  resolve(ok);
}

function doSkip(){
  if(!LS||LS.phase!=='answer')return;const q=LS.qs[LS.i];
  if(q.kind==='match')return;
  LS.sel=null;resolve(false);
}

function resolve(ok){
  const q=LS.qs[LS.i];

  // Contabiliza todas as tentativas e acertos
  LS.attempts = (LS.attempts || 0) + 1;
  if(ok) LS.correctAttempts = (LS.correctAttempts || 0) + 1;

  LS.phase='feedback';
  $('#lessonFill').style.width=((LS.i+1)/LS.qs.length*100)+'%';
  const box=$('#optBox');if(box)box.classList.add('locked-opts');
  if(q.kind==='choice'||q.kind==='image'||q.kind==='compare'){
    $$('#optBox .opt').forEach(el=>{const i=+el.dataset.i;
      if(i===q.correct)el.classList.add('right');
      else if(i===LS.sel)el.classList.add('wrong')});
  }else if(q.kind==='keypad'){
    const ab=$('#ansBox');if(ab)ab.classList.add(ok?'right':'wrong');
  }
  if(ok){
    LS.okFirst++;LS.combo++;LS.maxCombo=Math.max(LS.maxCombo,LS.combo);updateCombo();
    if(LS.combo===3||LS.combo===5||LS.combo===8){toast(`🔥 Combo x${LS.combo}! Bônus de XP no final`);sfx('combo')}
    else sfx('correct');
    renderFooter('good',q.explain);
  }else{
    LS.mistakes++;LS.combo=0;updateCombo();
    if(!LS.practice){loseHeart();renderLessonHearts();renderStats();sfx('heart');
      if(S.hearts<=0)LS.dead=true}
    sfx('wrong');
    const qa=$('#qArea');qa.classList.add('shake');setTimeout(()=>qa.classList.remove('shake'),480);
    renderFooter('bad',q.explain);
  }
}

function continueNext(){
  if(!LS)return;
  if(LS.phase==='done'){closeLesson(true);return}
  if(LS.phase!=='feedback')return;
  if(LS.dead){showFail();return}

  // Verifica se o usuário errou a questão atual (baseado no footer ou armazenando o status de erro)
  // Se quiser que questões erradas sejam repetidas:
  const q = LS.qs[LS.i];
  // Se houve erro nesta questão e você quer repeti-la, podemos checar se o último feedback foi 'bad'
  const isBadFeedback = $('#footArea').classList.contains('fb-bad');

  if (isBadFeedback) {
    // Opção A: Joga a questão para o fim da fila para refazer depois
    const currentQ = LS.qs.splice(LS.i, 1)[0];
    LS.qs.push(currentQ);
    // Não incrementa LS.i para processar a nova questão que veio para esta posição
    renderQuestion();
    return;
  }

  // Comportamento normal se acertou
  LS.i++;
  if(LS.i>=LS.qs.length)finishLesson();
  else renderQuestion();
}

function finishLesson(){
  const total=LS.qs.length;const elapsed=Math.round((Date.now()-LS.start)/1000);
  const acc = LS.attempts > 0
  ? Math.round(LS.correctAttempts / LS.attempts * 100)
  : 0;
  const perfect=LS.mistakes===0;
  const type=NODE_TYPES[LS.node];
  let base=LS.practice?5:type==='trophy'?20:10;
  const comboBonus=Math.floor(LS.maxCombo/5)*2;
  let xp=base+(perfect&&!LS.practice?5:0)+comboBonus;
  let boostUsed=false;
  if(S.boost){xp*=2;S.boost=false;boostUsed=true}
  S.xp+=xp;S.totalOk += LS.correctAttempts;S.totalAns += LS.attempts;S.lessons++;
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
    :`<div class="unlock-banner">🏆 INCRÍVEL!<b>Você concluiu TODA a trilha de física!</b></div>`):'';
  const badgeHtml=newBadges.length?`<div class="badge-chips">${newBadges.map(b=>`<span>🏅 ${b.n}</span>`).join('')}</div>`:'';
  $('#qArea').innerHTML=`<div class="done-wrap q-enter">
    <span class="owl-bounce" style="display:inline-block">${magnetSVG(140,'happy',S.acc)}</span>
    <h1>${LS.practice?'Prática concluída!':type==='trophy'?'Unidade dominada!':'Lição concluída!'}</h1>
    <p class="sub">${perfect&&!LS.practice?'Lição perfeita! +5 💎 de bônus':boostUsed?'⚡ XP em dobro aplicado!':pick(PRAISE)}</p>
    ${unlock}${badgeHtml}
    <div class="stats-row">
      ${statCard('XP total','#E6A800','⚡','<span data-count="'+xp+'" data-pre="+">+0</span>',0)}
      ${statCard('Precisão','#58A700','🎯','<span data-count="'+acc+'" data-suf="%">0%</span>',90)}
      ${statCard('Tempo','#2B4ACB','⏱️',mm+':'+ss,180)}
      ${statCard('Combo','#DB2777','🔥','<span data-count="'+LS.maxCombo+'" data-pre="x">x0</span>',270)}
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
  $('#qArea').innerHTML=`<div class="fail-wrap q-enter">${magnetSVG(130,'sad',S.acc)}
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
  const m=openModal(`<div style="text-align:center">${magnetSVG(100,'sad',S.acc)}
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
    if(el){const r=el.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,['#FFC800','#3B5BDB','#fff'])}
    scrollToCurrent('smooth');
    if(info.unitDone){sfx('unlock');toast(info.u<9?`🔓 Unidade ${info.u+2} desbloqueada!`:'👑 Você dominou a física básica!')}
  }
}
