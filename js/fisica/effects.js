'use strict';

const FX={cv:null,cx:null,P:[],raf:0};

const FX_COLORS=['#3B5BDB','#22D3EE','#FFC800','#FF4FA3','#8B5CF6','#58CC02','#FF8A00'];

function fxResize(){const d=Math.min(2,window.devicePixelRatio||1);
  FX.cv.width=innerWidth*d;FX.cv.height=innerHeight*d;FX.cx=FX.cv.getContext('2d');FX.cx.setTransform(d,0,0,d,0,0)
}

function fxLoop(){
  if(!FX.P.length){FX.raf=0;FX.cx.clearRect(0,0,innerWidth,innerHeight);return}
  FX.cx.clearRect(0,0,innerWidth,innerHeight);
  FX.P=FX.P.filter(p=>p.y<innerHeight+40&&p.life>0);
  for(const p of FX.P){p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.life--;
    FX.cx.save();FX.cx.translate(p.x,p.y);FX.cx.rotate(p.rot);FX.cx.globalAlpha=clamp(p.life/30,0,1);FX.cx.fillStyle=p.c;
    if(p.shape==='c'){FX.cx.beginPath();FX.cx.arc(0,0,p.w/2,0,6.29);FX.cx.fill()}else FX.cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
    FX.cx.restore()}
  FX.raf=requestAnimationFrame(fxLoop)
}

function fxStart(){if(!FX.raf)FX.raf=requestAnimationFrame(fxLoop)}

function confetti(){for(let i=0;i<150;i++){const r=Math.random();
  FX.P.push({x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.4,vx:(r-.5)*2.4,vy:1+Math.random()*3,g:.045,
    rot:Math.random()*6.28,vr:(Math.random()-.5)*.28,w:6+Math.random()*6,h:8+Math.random()*8,c:pick(FX_COLORS),life:250+Math.random()*60,shape:Math.random()<.3?'c':'r'})}fxStart()
}

function burst(x,y,colors){for(let i=0;i<20;i++){const a=i/20*6.283,sp=2+Math.random()*3.4;
  FX.P.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-2.2,g:.13,rot:Math.random()*6.28,vr:(Math.random()-.5)*.4,w:6,h:6,c:pick(colors||FX_COLORS),life:55+Math.random()*20,shape:'c'})}fxStart()
}
