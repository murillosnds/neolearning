'use strict';

function updateCheck(){const b=$('#btnCheck');if(!b||!LS)return;const q=LS.qs[LS.i];
  b.disabled=!(q.kind==='keypad'?LS.input.length>0:LS.sel!==null)}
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
