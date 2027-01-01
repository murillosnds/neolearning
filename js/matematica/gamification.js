'use strict';

const QUESTS=[
  {key:'xp',goal:50,reward:25,icon:'⚡',label:'Ganhe 50 XP'},
  {key:'correct',goal:15,reward:20,icon:'🎯',label:'Acerte 15 questões'},
  {key:'lessons',goal:2,reward:30,icon:'📚',label:'Complete 2 lições'}];

const BADGES=[
  {id:'first',e:'🌟',n:'Primeiro Passo',d:'Complete 1 lição',c:s=>s.lessons>=1},
  {id:'perfect',e:'💯',n:'Perfeição',d:'Lição sem erros',c:s=>s.perfect>=1},
  {id:'combo',e:'🔥',n:'Combo x5',d:'5 acertos seguidos',c:s=>s.maxCombo>=5},
  {id:'chest',e:'🗝️',n:'Caça-Baús',d:'Abra 3 baús',c:s=>s.chests>=3},
  {id:'u1',e:'➕',n:'Rei da Soma',d:'Complete a unidade 1',c:s=>s.progress[0]>=6},
  {id:'u3',e:'✖️',n:'Multiplicador',d:'Complete a unidade 3',c:s=>s.progress[2]>=6},
  {id:'half',e:'🚀',n:'Meia Trilha',d:'Complete 5 unidades',c:s=>s.progress.filter(p=>p>=6).length>=5},
  {id:'master',e:'👑',n:'Mestre da Matemática',d:'Complete as 10 unidades',c:s=>s.progress.every(p=>p>=6)}
];
