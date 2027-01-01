'use strict';

const SAVE_KEY='neo_matematica_v1';

function fresh(){return{v:1,name:'Estudante',xp:0,gems:120,hearts:5,heartTs:Date.now(),streak:0,lastPlay:'',
  progress:[0,0,0,0,0,0,0,0,0,0],chests:0,lessons:0,perfect:0,totalOk:0,totalAns:0,maxCombo:0,
  badges:[],owned:[],acc:'none',boost:false,sound:true,welcomed:false,join:new Date().toLocaleDateString('pt-BR'),
  missions:{date:todayKey(),xp:0,correct:0,lessons:0,claimed:[false,false,false]}}
}

let S=fresh();

try{const raw=localStorage.getItem(SAVE_KEY);if(raw){const p=JSON.parse(raw);S=Object.assign(fresh(),p);
  if(!Array.isArray(S.progress)||S.progress.length!==10)S.progress=[0,0,0,0,0,0,0,0,0,0];
  if(!S.missions||!Array.isArray(S.missions.claimed))S.missions=fresh().missions;}}catch(e){}

function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}}

function missionReset(){if(S.missions.date!==todayKey()){S.missions={date:todayKey(),xp:0,correct:0,lessons:0,claimed:[false,false,false]};save()}}

function regen(){
  const step=30*60*1000,now=Date.now();let changed=false;
  if(S.hearts<5){while(S.hearts<5&&now-S.heartTs>=step){S.hearts++;S.heartTs+=step;changed=true}
    if(S.hearts>=5){S.heartTs=now;changed=true}}
  else S.heartTs=now;
  if(changed){save();renderStats();if(LS)renderLessonHearts()}
}

function loseHeart(){if(S.hearts===5)S.heartTs=Date.now();S.hearts=Math.max(0,S.hearts-1);save()}

function streakTick(){const tk=todayKey();
  if(S.lastPlay!==tk){const y=new Date(Date.now()-864e5);const yk=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();
    S.streak=(S.lastPlay===yk)?S.streak+1:1;S.lastPlay=tk}}

function checkBadges(){const nw=[];for(const b of BADGES){if(!S.badges.includes(b.id)&&b.c(S)){S.badges.push(b.id);nw.push(b)}}return nw}
function curUnit(){const i=S.progress.findIndex(p=>p<6);return i===-1?9:i}
const unitLocked=u=>u>0&&S.progress[u-1]<6;
