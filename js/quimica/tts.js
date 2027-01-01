'use strict';

const TTS={voice:null,rate:.95,pitch:1,prefer:/ant[oô]nio/i};
let ttsSeq=0,ttsSpeaking=false,ttsBtn=null,ttsAnnounced=false;
let ttsLastLS=null,ttsLastQs=null,ttsLastI=-1,ttsLastPh='',ttsTimer=null;

function ttsPickVoice(){
  if(!('speechSynthesis' in window))return null;
  const vs=speechSynthesis.getVoices()||[];
  const br=v=>/^pt[-_]BR$/i.test(v.lang);
  TTS.voice=vs.find(v=>br(v)&&TTS.prefer.test(v.name))   
    ||vs.find(v=>TTS.prefer.test(v.name))
    ||vs.find(v=>br(v)&&/natural|online/i.test(v.name))
    ||vs.find(v=>br(v))
    ||vs.find(v=>/^pt/i.test(v.lang))||null;
  ttsPaint();
  return TTS.voice;
}
if('speechSynthesis' in window){ttsPickVoice();speechSynthesis.onvoiceschanged=ttsPickVoice}

function ttsText(html){const d=document.createElement('div');d.innerHTML=String(html||'');return d.textContent||''}
function ttsClean(s){
  return String(s||'')
    .replace(/\p{Extended_Pictographic}/gu,'')
    .replace(/[\uFE0F\u200D]/g,'')
    .replace(/\+/g,' mais ').replace(/=/g,' igual a ')
    .replace(/[−–-]/g,' menos ').replace(/\*/g,' vezes ')
    .replace(/\s+/g,' ').trim();
}

function optionSpeech(q){
  const els=[...document.querySelectorAll('#optBox .opt')]
    .sort((a,b)=>(+a.dataset.i)-(+b.dataset.i));
  const vals=els.length
    ?els.map(el=>{
        let t=ttsClean(el.textContent||'');
        const i=+el.dataset.i;
        if(!t&&q.options&&q.options[i]!=null)t=ttsClean(ttsText(String(q.options[i])));
        return t;
      })
    :(Array.isArray(q.options)?q.options.map(o=>ttsClean(ttsText(String(o)))):[]);
  const parts=vals.map((v,i)=>v?`Alternativa ${i+1}: ${v}`:'').filter(Boolean);
  return parts.length?parts.join('. ')+'.':'';
}

function questionSpeech(q){
  if(!q)return'';
  const parts=[q.title||''];
  const v=ttsText(q.visual);
  if(/[A-Za-zÀ-ÿ]{2,}/.test(v))parts.push(v);
  const alts=optionSpeech(q);
  if(alts)parts.push(alts);
  return parts.filter(Boolean).join(' ');
}

function ttsPaint(){
  if(!ttsBtn)return;
  ttsBtn.classList.toggle('speaking',ttsSpeaking);
  ttsBtn.setAttribute('aria-pressed',ttsSpeaking?'true':'false');
  ttsBtn.setAttribute('aria-label',ttsSpeaking?'Parar leitura da lição':'Ouvir lição em português');
  ttsBtn.innerHTML=ttsSpeaking
    ?'<span class="tts-eq"><i></i><i></i><i></i></span><span>Parar</span>'
    :'<span class="tts-ic">🗣️</span><span>Ouvir</span>';
  ttsBtn.title=TTS.voice?('Voz: '+TTS.voice.name):'Voz pt-BR do sistema';
}
function stopSpeak(){
  ttsSeq++;ttsSpeaking=false;ttsPaint();
  try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}
}
function speak(text){
  if(!('speechSynthesis' in window)){toast('⚠️ Este navegador não suporta leitura em voz');return}
  if(typeof S!=='undefined'&&!S.sound){toast('🔇 Ative o som para ouvir a lição');return}
  const t=ttsClean(text);if(!t)return;
  const u=new SpeechSynthesisUtterance(t);
  u.lang='pt-BR';u.rate=TTS.rate;u.pitch=TTS.pitch;u.volume=1;
  const v=TTS.voice||ttsPickVoice();if(v)u.voice=v;
  const id=++ttsSeq;
  u.onend=u.onerror=()=>{if(id===ttsSeq){ttsSpeaking=false;ttsPaint()}};
  try{speechSynthesis.cancel();speechSynthesis.resume()}catch(e){}
  ttsSpeaking=true;ttsPaint();
  setTimeout(()=>{if(id!==ttsSeq)return;try{speechSynthesis.speak(u)}catch(e){ttsSpeaking=false;ttsPaint()}},60);
}
/* ÚNICO caminho que dispara fala: o clique do usuário */
function ttsToggle(){
  if(ttsSpeaking){stopSpeak();return}
  if(typeof LS==='undefined'||!LS||!LS.qs)return;
  const q=LS.qs[LS.i];if(!q)return;
  if(typeof S!=='undefined'&&!S.sound){toast('🔇 Ative o som para ouvir a lição');return}
  if(!ttsAnnounced){ttsAnnounced=true;const v=TTS.voice||ttsPickVoice();
    toast(v?(TTS.prefer.test(v.name)?'🗣️ Voz do Antônio (pt-BR)':'🗣️ Voz: '+v.name.split(' - ')[0]):'🗣️ Voz pt-BR do sistema')}
  speak(LS.phase==='feedback'?(q.explain||''):questionSpeech(q));
}

function ttsEnsureBtn(){
  if(ttsBtn&&ttsBtn.isConnected)return;
  const host=document.getElementById('lessonSound')||document.getElementById('qArea');
  if(!host||!host.parentNode)return;
  ttsBtn=document.createElement('button');
  ttsBtn.type='button';ttsBtn.id='ttsBtn';
  ttsBtn.addEventListener('click',ttsToggle);
  host.parentNode.insertBefore(ttsBtn,host);
  ttsPaint();
}
/* Observa apenas para posicionar o botão e calar ao trocar de questão/sair — nunca fala */
function ttsWatch(){
  clearTimeout(ttsTimer);
  ttsTimer=setTimeout(()=>{
    const on=typeof LS!=='undefined'&&LS&&LS.qs&&(LS.phase==='answer'||LS.phase==='feedback');
    if(!on){if(ttsBtn){ttsBtn.remove();ttsBtn=null}if(ttsSpeaking)stopSpeak();ttsLastLS=null;return}
    if(LS!==ttsLastLS||LS.qs!==ttsLastQs||LS.i!==ttsLastI||LS.phase!==ttsLastPh){
      ttsLastLS=LS;ttsLastQs=LS.qs;ttsLastI=LS.i;ttsLastPh=LS.phase;
      if(ttsSpeaking)stopSpeak();
    }
    ttsEnsureBtn();
  },100);
}

(function(){
  const st=document.createElement('style');
  st.textContent=`
#ttsBtn{display:inline-flex;align-items:center;gap:7px;padding:7px 14px;margin-inline-end:8px;
border:1px solid rgba(255,255,255,.4);border-radius:999px;cursor:pointer;vertical-align:middle;
font:700 12px/1 system-ui,-apple-system,'Segoe UI',sans-serif;letter-spacing:.02em;color:#fff;
background:linear-gradient(135deg,#7c3aed 0%,#4f46e5 55%,#2563eb 100%);
box-shadow:0 2px 10px rgba(79,70,229,.45),inset 0 1px 0 rgba(255,255,255,.25);
transition:transform .15s ease,box-shadow .15s ease,filter .15s ease}
#ttsBtn:hover{transform:translateY(-1px);filter:brightness(1.08);box-shadow:0 4px 14px rgba(79,70,229,.55),inset 0 1px 0 rgba(255,255,255,.25)}
#ttsBtn:active{transform:translateY(0) scale(.96)}
#ttsBtn:focus-visible{outline:3px solid #93c5fd;outline-offset:2px}
#ttsBtn .tts-ic{font-size:14px;line-height:1}
#ttsBtn.speaking{background:linear-gradient(135deg,#ef4444,#f59e0b);animation:ttsPulse 1.2s ease-in-out infinite}
.tts-eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px}
.tts-eq i{width:3px;height:12px;border-radius:2px;background:#fff;transform-origin:bottom;animation:ttsEq .7s ease-in-out infinite}
.tts-eq i:nth-child(2){animation-delay:.15s}.tts-eq i:nth-child(3){animation-delay:.3s}
@keyframes ttsEq{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
@keyframes ttsPulse{0%,100%{box-shadow:0 2px 12px rgba(239,68,68,.5)}50%{box-shadow:0 2px 18px rgba(245,158,11,.75)}}
@media (prefers-reduced-motion:reduce){#ttsBtn,.tts-eq i{animation:none;transition:none}}`;
  document.head.appendChild(st);
})();
new MutationObserver(ttsWatch).observe(document.body,{childList:true,subtree:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSpeak()});
window.addEventListener('pagehide',stopSpeak);