'use strict';

function initDeco(){
  const chars=['＋','−','×','÷','＝','π','√','∞','%','△','＋','÷','＝','×'];
  $('#syms').innerHTML=chars.map((c,i)=>{
    const l=(i*7.3+3)%96,t=(i*13.7+5)%92,s=26+(i*11)%40,d=14+(i*5)%16,dl=-(i*2.3);
    return `<span style="left:${l}%;top:${t}%;font-size:${s}px;animation-duration:${d}s;animation-delay:${dl}s">${c}</span>`}).join('');
}

function init(){
  $('#logoBox').innerHTML=owlSVG(36,'happy','none')+'<span>Neo</span>';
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
