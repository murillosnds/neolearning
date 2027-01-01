'use strict';

const TTS={voice:null,rate:.95,pitch:1,prefer:/ant[oô]nio/i,optionDelay:900,optionGap:350};
const EMOJI_RE=/\p{Extended_Pictographic}(?:[\uFE0F\u200D]\p{Extended_Pictographic})*/gu;
const EMOJI_ONE=/^\p{Extended_Pictographic}/u;
const TOKEN_RE=/[✕✖×xX❌]|[+=?❓❔]|\p{Extended_Pictographic}(?:[\uFE0F\u200D]\p{Extended_Pictographic})*|\d+/gu;
const CROSS_CLASS=/(^|[\s_-])(x|xis|cross\w*|risc\w*|gone|miss\w*|off|hid\w*|mask\w*|blank|empty|unknown|qm|fade\w*|dim)([\s_-]|$)/i;
let ttsSeq=0,ttsSpeaking=false,ttsBtn=null,ttsAnnounced=false,ttsEmojiNames=null;
let ttsLastLS=null,ttsLastQs=null,ttsLastI=-1,ttsLastPh='',ttsTimer=null,ttsDelayTimer=null;

function ttsPickVoice(){
  if(!('speechSynthesis' in window))return null;
  const vs=speechSynthesis.getVoices()||[];
  const br=v=>/^pt[-_]BR$/i.test(v.lang);
  TTS.voice=vs.find(v=>br(v)&&TTS.prefer.test(v.name))   // Antônio pt-BR (Edge)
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
    .replace(EMOJI_RE,'')
    .replace(/[\uFE0F\u200D]/g,'')
    .replace(/\+/g,' mais ').replace(/=/g,' igual a ')
    .replace(/[−–-]/g,' menos ').replace(/\*/g,' vezes ')
    .replace(/\s+/g,' ').trim();
}

function emojiName(e){
  if(!ttsEmojiNames){
    ttsEmojiNames=new Map();
    if(typeof ITEMS!=='undefined')ITEMS.forEach(it=>{
      if(it&&it.e&&it.n)ttsEmojiNames.set(String(it.e).replace(/\uFE0F/g,''),it.n);
    });
  }
  return ttsEmojiNames.get(String(e).replace(/\uFE0F/g,''))||'figuras';
}
function sing(n){
  if(/ões$/.test(n))return n.replace(/ões$/,'ão');
  if(/ães$/.test(n))return n.replace(/ães$/,'ão');
  if(/ais$/.test(n))return n.replace(/ais$/,'al');
  if(/eis$/.test(n))return n.replace(/eis$/,'el');
  if(/res$/.test(n))return n.replace(/res$/,'r');
  if(/s$/.test(n))return n.slice(0,-1);
  return n;
}
function ttsGroup(tk){
  const es=String(tk).match(EMOJI_RE);
  if(!es||!es.length)return'';
  const n=es.length,nm=emojiName(es[0]);
  return n+' '+(n===1?sing(nm):nm);
}

function isCrossEl(el){
  const cn=el.className&&el.className.baseVal!==undefined?el.className.baseVal:(el.className||'');
  if(CROSS_CLASS.test(String(cn)+' '+(el.id||'')))return true;
  const t=(el.textContent||'').trim();
  if(/^[✕✖×xX❌]$/.test(t))return true;
  try{
    const cs=getComputedStyle(el);
    if(/line-through/.test(cs.textDecorationLine||cs.textDecoration||''))return true;
    for(const p of ['::before','::after']){
      const c=getComputedStyle(el,p).content;
      if(c&&c!=='none'&&c!=='normal'&&/[✕✖×xX❌]/.test(c))return true;
    }
  }catch(e){}
  return false;
}

function ttsWalk(node,crossed,out){
  if(node.nodeType===3){
    const txt=node.textContent||'';let m;TOKEN_RE.lastIndex=0;
    while((m=TOKEN_RE.exec(txt))){
      const tk=m[0];
      if(/^[✕✖×xX❌]$/.test(tk))out.push({t:'x'});
      else if(/^[+=?❓❔]$/.test(tk))out.push({t:tk==='+'?'+':tk==='='?'=':'?'});
      else if(EMOJI_ONE.test(tk))out.push({t:'e',e:tk,x:crossed});
      else out.push({t:'n',v:tk});
    }
    return;
  }
  if(node.nodeType!==1)return;
  const cr=crossed||isCrossEl(node);
  node.childNodes.forEach(ch=>ttsWalk(ch,cr,out));
}

function markCross(tokens){
  for(let i=0;i<tokens.length;i++){
    if(tokens[i].t!=='x')continue;
    let j=i-1;while(j>=0&&tokens[j].t==='x')j--;
    if(j>=0&&tokens[j].t==='e'){tokens[j].x=true;continue}
    let k=i+1;while(k<tokens.length&&tokens[k].t==='x')k++;
    if(k<tokens.length&&tokens[k].t==='e')tokens[k].x=true;
  }
}
function liveVisual(q){
  const qa=document.getElementById('qArea');if(!qa)return null;
  const target=ttsText(q.visual).replace(/\s+/g,' ').trim();if(!target)return null;
  let best=null;
  qa.querySelectorAll('*').forEach(el=>{
    const t=(el.textContent||'').replace(/\s+/g,' ').trim();
    if(t===target&&(!best||best.contains(el)))best=el;
  });
  return best;
}

function visualSpeech(q){
  const txt=ttsText(q&&q.visual);
  if(!txt)return'';
  if(/[A-Za-zÀ-ÿ]{2,}/.test(txt))return txt;       
  if(!txt.match(EMOJI_RE))return'';
  let root=liveVisual(q);
  if(!root){root=document.createElement('div');root.innerHTML=q.visual}
  const tokens=[];ttsWalk(root,false,tokens);markCross(tokens);
  const parts=[];let cur=[];
  const flush=()=>{if(cur.length){parts.push(cur);cur=[]}};
  tokens.filter(t=>t.t!=='x').forEach(t=>{
    if(t.t==='+'||t.t==='='||t.t==='?'){flush();parts.push([t])}
    else cur.push(t);
  });
  flush();
  return parts.map(seg=>{
    const t0=seg[0];
    if(t0.t==='+')return'mais';
    if(t0.t==='=')return'igual a';
    if(t0.t==='?')return'quantas';
    const es=seg.filter(t=>t.t==='e');
    if(es.length){
      const total=es.length,x=es.filter(t=>t.x).length;
      const nm=emojiName(es[0].e);
      const base=total+' '+(total===1?sing(nm):nm);
      if(!x)return base;
      if(x===total)return base+' com xis';
      return base+', '+x+' com xis';
    }
    return seg.filter(t=>t.t==='n').map(t=>t.v).join('');
  }).join(' ');
}

function extractOptionText(o) {
  if (o == null) return '';
  if (typeof o !== 'object') return String(o);

  const known = o.text ?? o.texto ?? o.label ?? o.value ?? o.valor ?? o.answer ?? o.resposta ?? o.title ?? o.titulo ?? o.descricao ?? o.content ?? o.conteudo;
  if (known != null && typeof known !== 'object') return String(known);

  for (const [k, v] of Object.entries(o)) {
    if (typeof v === 'string' && v.trim() && !/^(id|idx|index|num|numero|letter|letra)$/i.test(k)) {
      return v;
    }
  }
  return '';
}

function optionListSpeech(q) {
  let vals = [];

  if (Array.isArray(q?.options) && q.options.length) {
    vals = q.options
      .map(o => {
        const s = extractOptionText(o);
        return ttsClean(ttsText(s)) || ttsGroup(ttsText(s));
      })
      .filter(Boolean);
  }

  if (!vals.length) {
    const els = [...document.querySelectorAll('#optBox .opt')]
      .sort((a, b) => (+a.dataset.i) - (+b.dataset.i));

    vals = els
      .map(el => {
        const clone = el.cloneNode(true);
        const children = [...clone.children];
        if (children.length > 1) {
          const first = children[0];
          const last = children[children.length - 1];
          if (/^\s*(?:\d+|[a-eA-E])[\)\.\-:]?\s*$/.test(first.textContent) && first.children.length === 0) {
            first.remove();
          } else if (/^\s*(?:\d+|[a-eA-E])[\)\.\-:]?\s*$/.test(last.textContent) && last.children.length === 0) {
            last.remove();
          }
        }
        const raw = clone.textContent || '';
        return ttsClean(raw) || ttsGroup(raw);
      })
      .filter(Boolean);
  }

  return vals;
}

function optionSpeech(q) {
  const vals = optionListSpeech(q);
  return vals.length ? vals.join('. ') + '.' : '';
}

function questionPartsSpeech(q) {
  if (!q) return { main: '', opts: [] };
  const mainParts = [q.title || ''];
  const v = visualSpeech(q);
  if (v) mainParts.push(v);
  return {
    main: mainParts.filter(Boolean).join(' '),
    opts: optionListSpeech(q)
  };
}

function questionSpeech(q) {
  const { main, opts } = questionPartsSpeech(q);
  return [main, opts.length ? opts.join('. ') + '.' : ''].filter(Boolean).join(' ');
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
  ttsSeq++;
  clearTimeout(ttsDelayTimer);
  ttsDelayTimer=null;
  ttsSpeaking=false;
  ttsPaint();
  try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}
}

function makeUtterance(text, seqId, onFinish){
  const u=new SpeechSynthesisUtterance(text);
  u.lang='pt-BR';u.rate=TTS.rate;u.pitch=TTS.pitch;u.volume=1;
  const v=TTS.voice||ttsPickVoice();if(v)u.voice=v;
  u.onend=u.onerror=()=>{if(seqId===ttsSeq&&typeof onFinish==='function')onFinish()};
  return u;
}

function speakSequence(chunks, seqId, betweenDelayMs = 0){
  const cleanChunks = chunks.map(c => ttsClean(c)).filter(Boolean);
  if(!cleanChunks.length){
    if(seqId===ttsSeq){ttsSpeaking=false;ttsPaint()}
    return;
  }

  function runAt(index){
    if(seqId!==ttsSeq)return;
    if(index>=cleanChunks.length){
      ttsSpeaking=false;
      ttsPaint();
      return;
    }

    const u = makeUtterance(cleanChunks[index], seqId, () => {
      if(seqId!==ttsSeq)return;
      if(index+1>=cleanChunks.length){
        ttsSpeaking=false;
        ttsPaint();
        return;
      }
      if(betweenDelayMs>0){
        ttsDelayTimer=setTimeout(()=>runAt(index+1), betweenDelayMs);
      }else{
        runAt(index+1);
      }
    });

    try{speechSynthesis.speak(u)}catch(e){
      if(seqId===ttsSeq){ttsSpeaking=false;ttsPaint()}
    }
  }

  runAt(0);
}

function speak(text){
  if(!('speechSynthesis' in window)){toast('⚠️ Este navegador não suporta leitura em voz');return}
  if(typeof S!=='undefined'&&!S.sound){toast('🔇 Ative o som para ouvir a lição');return}
  const t=ttsClean(text);if(!t)return;
  const id=++ttsSeq;
  clearTimeout(ttsDelayTimer);
  ttsDelayTimer=null;
  try{speechSynthesis.cancel();speechSynthesis.resume()}catch(e){}
  ttsSpeaking=true;ttsPaint();
  ttsDelayTimer=setTimeout(()=>{
    if(id!==ttsSeq)return;
    speakSequence([t], id, 0);
  },60);
}

function speakQuestion(q){
  if(!('speechSynthesis' in window)){toast('⚠️ Este navegador não suporta leitura em voz');return}
  if(typeof S!=='undefined'&&!S.sound){toast('🔇 Ative o som para ouvir a lição');return}
  const { main, opts } = questionPartsSpeech(q);
  const cleanMain = ttsClean(main);
  const cleanOpts = opts.map(o => ttsClean(o)).filter(Boolean);
  if(!cleanMain && !cleanOpts.length)return;

  const id=++ttsSeq;
  clearTimeout(ttsDelayTimer);
  ttsDelayTimer=null;
  try{speechSynthesis.cancel();speechSynthesis.resume()}catch(e){}
  ttsSpeaking=true;ttsPaint();

  ttsDelayTimer=setTimeout(()=>{
    if(id!==ttsSeq)return;

    if(!cleanMain){
      speakSequence(cleanOpts, id, TTS.optionGap);
      return;
    }

    const uMain = makeUtterance(cleanMain, id, () => {
      if(id!==ttsSeq)return;
      if(!cleanOpts.length){
        ttsSpeaking=false;
        ttsPaint();
        return;
      }
      ttsDelayTimer=setTimeout(()=>{
        speakSequence(cleanOpts, id, TTS.optionGap);
      }, TTS.optionDelay);
    });

    try{speechSynthesis.speak(uMain)}catch(e){
      if(id===ttsSeq){ttsSpeaking=false;ttsPaint()}
    }
  },60);
}

function ttsToggle(){
  if(ttsSpeaking){stopSpeak();return}
  if(typeof LS==='undefined'||!LS||!LS.qs)return;
  const q=LS.qs[LS.i];if(!q)return;
  if(typeof S!=='undefined'&&!S.sound){toast('🔇 Ative o som para ouvir a lição');return}
  if(!ttsAnnounced){ttsAnnounced=true;const v=TTS.voice||ttsPickVoice();
    toast(v?(TTS.prefer.test(v.name)?'🗣️ Voz do Antônio (pt-BR)':'🗣️ Voz: '+v.name.split(' - ')[0]):'🗣️ Voz pt-BR do sistema')}
  if(LS.phase==='feedback'){
    speak(q.explain||'');
  }else{
    speakQuestion(q);
  }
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