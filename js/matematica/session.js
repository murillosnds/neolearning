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
  else el.hidden=true}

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
  qa.scrollTop=0;$('.l-mid').scrollTop=0;
  renderFooter();
}

function renderFooter(mode,explain){
  const f=$('#footArea');f.className='l-foot';
  const q=LS?LS.qs[LS.i]:null;
  if(mode==='good'){f.classList.add('fb-good');
    f.innerHTML=`<div class="fin"><div class="fb"><span class="fb-ic" style="color:#1899D6">✔</span><div><b style="color: #000000">${pick(PRAISE)}</b><small style="color: #000000">${explain||''}</small></div></div><button id="btnContinue" class="btn3d b-blue">CONTINUAR</button></div>`;
  }else if(mode==='bad'){f.classList.add('fb-bad');
    f.innerHTML=`<div class="fin"><div class="fb"><span class="fb-ic" style="color:var(--red)">✕</span><div><b>Resposta correta:</b><small>${explain||''}</small></div></div><button id="btnContinue" class="btn3d b-red">CONTINUAR</button></div>`;
  }else if(mode==='done'){
    f.innerHTML=`<div class="fin" style="justify-content:center;"><button id="btnContinue" class="btn3d b-blue" style="width:min(420px,100%);background-color: #0A84D0">CONTINUAR</button></div>`;
  }else if(q&&q.kind==='match'){
    f.innerHTML=`<div class="fin"><span class="foot-hint">🧩 Toque em uma conta e no resultado correspondente</span></div>`;
  }else{
    f.innerHTML=`<div class="fin"><button id="btnSkip" class="btn3d b-ghost">PULAR</button><button id="btnCheck" class="btn3d b-blue" disabled>VERIFICAR</button></div>`;
    updateCheck();
  }
}
