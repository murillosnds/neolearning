'use strict';

document.addEventListener('pointerdown',()=>ac(),{passive:true});
$('#modalRoot').addEventListener('click',e=>{
  if(e.target.classList.contains('scrim')||e.target.closest('[data-mclose]')){closeModal();sfx('tap')}});
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-nav],[data-guide],[data-back],[data-node],[data-buy],[data-claim],[data-equip],[data-reset],[data-prand],[data-chip]');
  if(!el)return;
  if(el.dataset.nav){sfx('tap');switchView(el.dataset.nav);return}
  if(el.dataset.chip){sfx('tap');
    const c=el.dataset.chip;
    if(c==='hearts')openHearts();else if(c==='streak')openStreak();
    else if(c==='gems')switchView('shop');else switchView('profile');return}
  if(el.dataset.guide!==undefined){sfx('tap');openGuide(+el.dataset.guide);return}
  if(el.dataset.back!==undefined){sfx('tap');const u=+el.dataset.back;
    if(u>0){const t=$('#unit-'+(u-1));if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}return}
  if(el.dataset.node){const[u,i]=el.dataset.node.split(':').map(Number);handleNode(u,i,el);return}
  if(el.dataset.buy){shopBuy(el.dataset.buy);return}
  if(el.dataset.claim!==undefined){claim(+el.dataset.claim);return}
  if(el.dataset.equip){equip(el.dataset.equip);return}
  if(el.dataset.reset){askReset();return}
  if(el.dataset.prand){const u=ri(0,9);const node=pick([0,1,4]);sfx('select');startLesson(u,node,true);return}
});
document.addEventListener('change',e=>{
  if(e.target.id==='nameInput'){S.name=e.target.value.trim()||'Estudante';e.target.value=S.name;save();toast('✏️ Nome salvo!')}
});
$('#soundBtn').addEventListener('click',toggleSound);
$('#lesson').addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.id==='lessonExit'){askQuit();return}
  if(t.id==='lessonSound'){toggleSound();return}
  if(t.id==='btnSkip'){doSkip();return}
  if(t.id==='btnCheck'){tryCheck();return}
  if(t.id==='btnContinue'){continueNext();return}
  if(t.dataset.fail){failAction(t.dataset.fail);return}
  if(!LS||LS.phase!=='answer')return;
  if(t.classList.contains('opt')){selectOpt(+t.dataset.i);return}
  if(t.classList.contains('key')){keyPress(t.dataset.k);return}
  if(t.classList.contains('mcard')){matchPick(t);return}
});
document.addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT')return;
  if(!$('#modalRoot').hidden){if(e.key==='Escape')closeModal();return}
  if($('#lesson').hidden||!LS)return;
  if(e.key==='Enter'){e.preventDefault();
    if(LS.phase==='feedback'||LS.phase==='done')continueNext();
    else if(LS.phase==='answer')tryCheck();return}
  if(e.key==='Escape'&&LS.phase==='answer'){askQuit();return}
  if(LS.phase!=='answer')return;
  const q=LS.qs[LS.i];
  if(q.kind==='keypad'){
    if(/^[0-9]$/.test(e.key))keyPress(e.key);
    else if(e.key==='Backspace'){e.preventDefault();keyPress('del')}
  }else if((q.kind==='choice'||q.kind==='image'||q.kind==='compare')&&/^[1-3]$/.test(e.key)){
    selectOpt(+e.key-1);
  }
});
function init(){
  $('#logoBox').innerHTML=magnetSVG(36,'happy','none')+'<span>Neo</span>';
  $('#lessonExit').innerHTML=IC.x;
  S.view='path';
  missionReset();regen();
  initDeco();
  FX.cv=$('#fxCanvas');fxResize();
  renderAll();
  switchView('path','auto');
  renderSound();
  if(!S.welcomed){S.welcomed=true;save();
    setTimeout(()=>toast('👋 Oi! Eu sou o Nelson. Toque em COMEÇAR para sua primeira lição!'),700)}
  setInterval(()=>{regen();const d=S.missions.date;missionReset();if(d!==S.missions.date)renderAll()},30000);
  window.addEventListener('resize',fxResize);
}

init();
