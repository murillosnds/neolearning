'use strict';

let bootDone=false;

function nodeOffset(g){return Math.round(Math.sin(g*Math.PI/4)*70)}

function renderPath(){
  const cu=curUnit();const allDone=S.progress.every(p=>p>=6);
  const doneUnits=S.progress.filter(p=>p>=6).length;
  let h=`<div class="section-card"><span class="sc-ic">📘</span><div><small>SEÇÃO 1</small><h2>Matemática básica</h2></div>
    <div class="sc-prog">${doneUnits}/10 unidades<div class="pbar"><i style="width:${doneUnits*10}%"></i></div></div></div>`;
  for(let u=0;u<10;u++){
    const U=UNITS[u];const locked=unitLocked(u);const prog=S.progress[u];
    const H=6*112+42;
    const pts=[];for(let i=0;i<6;i++){pts.push({x:150+nodeOffset(u*6+i),y:i*112+8+38})}
    let d=`M ${pts[0].x} ${pts[0].y}`;
    for(let i=1;i<6;i++){const a=pts[i-1],b=pts[i],ym=(a.y+b.y)/2;d+=` C ${a.x} ${ym}, ${b.x} ${ym}, ${b.x} ${b.y}`}
    let nodes='';
    for(let i=0;i<6;i++){
      const type=NODE_TYPES[i];const off=nodeOffset(u*6+i);
      const state=locked||i>prog?'locked':i<prog?'done':'current';
      const tipTxt=type==='chest'?'ABRIR':type==='trophy'?'DESAFIO':'COMEÇAR';
      const tip=state==='current'?`<span class="tip">${tipTxt}</span>`:state==='done'&&type!=='chest'?`<span class="tip">PRATICAR</span>`:'';
      let face='';
      if(type==='star'){const col=state==='done'?'#fff':state==='current'?'#fff':'#B4C2D1';face=starSVG(col,34)}
      else if(type==='chest'){face=chestSVG(62,state==='done')}
      else if(type==='book'){face=bookSVG(58)}
      else{face=trophySVG(62)}
      nodes+=`<button class="node ${type==='star'?'star':'art'} ${state}" data-node="${u}:${i}" style="left:calc(50% + ${off}px);top:${i*112+8}px;--d:${(u*6+i)*28}ms" aria-label="Unidade ${u+1}, desafio ${i+1}">${tip}<span class="nface">${face}</span></button>`;
    }
    let mascot='';
    if(u===cu&&!locked){
      const ni=Math.min(prog,5);const off=nodeOffset(u*6+ni);
      const mx=off>0?-104:104;
      const bubble=(u===0&&prog===0)?'<span class="bubble">Vamos somar? 🍌</span>':allDone?'<span class="bubble">Você zerou! 👑</span>':'';
      mascot=`<div class="path-mascot" style="left:calc(50% + ${mx}px);top:${ni*112-4}px">${bubble}${owlSVG(86,'happy',allDone?'crown':S.acc)}</div>`;
    }
    h+=`<div class="unit" id="unit-${u}">
      <div class="unit-banner${locked?' locked':''}" style="--u1:${U.u1};--u2:${U.u2}">
        <button class="unit-back" data-back="${u}" style="${u===0?'visibility:hidden':''}" aria-label="Unidade anterior">${IC.back}</button>
        <div><small>${locked?IC.lock:''} SEÇÃO 1, UNIDADE ${u+1} · ${U.skill.toUpperCase()}</small><h3>${U.title}</h3></div>
        <button class="guide-btn" data-guide="${u}">${IC.guide} GUIA</button>
      </div>
      <div class="unit-path" style="height:${H}px">
        <svg class="trail" width="300" height="${H}" viewBox="0 0 300 ${H}"><path d="${d}" fill="none" stroke="#D9E7F6" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 13"/></svg>
        ${nodes}${mascot}
      </div></div>`;
  }
  if(allDone){h+=`<div class="endcard"><div style="font-size:44px">🏆</div><h3>Trilha concluída!</h3><p>Você dominou toda a matemática básica. Continue praticando para manter o ritmo!</p><button class="btn3d b-gold" data-prand="1">PRATICAR ALEATÓRIO</button></div>`}
  const vp=$('#view-path');vp.innerHTML=h;
  if(!bootDone){vp.classList.add('boot');bootDone=true;setTimeout(()=>vp.classList.remove('boot'),2200)}
}

function scrollToCurrent(behavior){
  const cu=curUnit();const ni=Math.min(S.progress[cu],5);
  const el=document.querySelector(`.node[data-node="${cu}:${ni}"]`)||$('#unit-'+cu);
  if(el)el.scrollIntoView({behavior:behavior||'smooth',block:'center'});
}
