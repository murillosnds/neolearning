'use strict';

const AU={ctx:null};

function ac(){try{if(!AU.ctx)AU.ctx=new (window.AudioContext||window.webkitAudioContext)();
  if(AU.ctx&&AU.ctx.state==='suspended')AU.ctx.resume();}catch(e){}return AU.ctx
}

function tone(f,at,dur,type,vol,f2){const c=AU.ctx;const o=c.createOscillator(),g=c.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f,at);if(f2)o.frequency.exponentialRampToValueAtTime(f2,at+dur);
  g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(vol||.15,at+.012);g.gain.exponentialRampToValueAtTime(.0001,at+dur);
  o.connect(g);g.connect(c.destination);o.start(at);o.stop(at+dur+.05)
}

function sfx(name,n){
  if(!S.sound)return;const c=ac();if(!c)return;
  try{const t=c.currentTime+.01;
  switch(name){
    case 'tap':tone(700,t,.05,'sine',.09);break;
    case 'select':tone(340,t,.09,'sawtooth',.06,1200);tone(880,t+.05,.06,'sine',.08);break;
    case 'correct':[523.25,659.25,783.99].forEach((f,i)=>tone(f,t+i*.07,.16,'triangle',.16));tone(1568,t+.24,.18,'sine',.06);tone(400,t+.22,.09,'sine',.06,1400);break;
    case 'wrong':tone(196,t,.18,'sawtooth',.09);tone(147,t+.12,.24,'sawtooth',.09);break;
    case 'miss':tone(220,t,.12,'sawtooth',.07);break;
    case 'match':{const f=500+(n||1)*110;tone(f,t,.09,'triangle',.14);tone(f*1.5,t+.06,.1,'sine',.08);break}
    case 'combo':tone(880,t,.07,'triangle',.13);tone(1174,t+.06,.1,'triangle',.13);break;
    case 'heart':tone(330,t,.3,'sine',.12,170);break;
    case 'coin':[988,1319,1568].forEach((f,i)=>tone(f,t+i*.06,.12,'square',.06));break;
    case 'unlock':[523,587,659,784,880,1046].forEach((f,i)=>tone(f,t+i*.05,.14,'triangle',.11));break;
    case 'fanfare':[392,523,659,784].forEach((f,i)=>tone(f,t+i*.12,.26,'triangle',.15));[523,659,784,1046].forEach(f=>tone(f,t+.55,.55,'triangle',.08));break;
    case 'fail':[330,262,196].forEach((f,i)=>tone(f,t+i*.2,.3,'sine',.12));break;
    case 'pop':tone(300,t,.05,'sine',.1,650);tone(600,t+.04,.06,'sine',.09);break;
  }}catch(e){}
}

function toggleSound(){S.sound=!S.sound;if(!S.sound&&typeof stopSpeak==='function')stopSpeak();save();renderSound();if(S.sound)sfx('select');toast(S.sound?'🔊 Som ativado':'🔇 Som desativado')}

function renderSound(){const ic=S.sound?'🔊':'🔇';$('#soundBtn').textContent=ic;$('#lessonSound').textContent=ic}
