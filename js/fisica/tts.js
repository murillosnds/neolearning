'use strict';

const TTS={voice:null,rate:.95,pitch:1,prefer:/ant[oô]nio/i,optionDelay:850,optionGap:350};
let ttsSeq=0,ttsSpeaking=false,ttsBtn=null,ttsAnnounced=false;
let ttsLastLS=null,ttsLastQs=null,ttsLastI=-1,ttsLastPh='',ttsTimer=null,ttsDelayTimer=null;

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
    .replace(/\p{Extended_Pictographic}/gu, '')
    .replace(/[\uFE0F\u200D]/g, '')

    .replace(/Ω/g, ' ohms ')
    .replace(/°C/g, ' graus Celsius ')
    .replace(/°F/g, ' graus Fahrenheit ')
    .replace(/°/g, ' graus ')
    .replace(/→|⟶/g, ' forma ')       
    .replace(/⇌|⇄/g, ' em equilíbrio com ') 

    .replace(/²/g, ' ao quadrado ')
    .replace(/³/g, ' ao cubo ')
    .replace(/⁴/g, ' elevado a quatro ')
    .replace(/√/g, ' raiz quadrada de ')
    .replace(/π/g, ' pi ')
    .replace(/Δ/g, ' delta ')

    .replace(/\+/g, ' mais ')
    .replace(/=/g, ' igual a ')
    .replace(/[×·*]/g, ' vezes ')
    .replace(/[÷/]/g, ' dividido por ')
    .replace(/≈/g, ' aproximadamente igual a ')
    .replace(/≠/g, ' diferente de ')
    .replace(/≤/g, ' menor ou igual a ')
    .replace(/≥/g, ' maior ou igual a ')
    .replace(/</g, ' menor que ')
    .replace(/>/g, ' maior que ')

    .replace(/(^|\s)[−–-](?=\s|\d|[a-zA-Z])/g, '$1 menos ')

    .replace(/\s+/g, ' ')
    .trim();
}

function circuitSpeechFromHtml(html) {
  const s = String(html || '');
  if (!s) return '';

  const ohmMatch = s.match(/ohmSVG\s*\(\s*['"]?([^,'")\s]+)['"]?\s*,\s*['"]?([^,'")\s]+)['"]?\s*,\s*['"]?([^,'")\s]+)['"]?\s*\)/i);
  if (ohmMatch) {
    const [, u, r, i] = ohmMatch;
    return montarDescricaoOhm(u, r, i);
  }

  if (s.includes('<svg') && (s.includes('Ω') || s.includes('U ='))) {
    const uMatch = s.match(/U\s*=\s*([^<]+)/);
    const rMatch = s.match(/R\s*=\s*([^<Ω]+)/);
    const iMatch = s.match(/i\s*=\s*([^<A]+)/);
    return montarDescricaoOhm(
      uMatch ? uMatch[1].trim() : '?',
      rMatch ? rMatch[1].trim() : '?',
      iMatch ? iMatch[1].trim() : '?'
    );
  }

  const circMatch = s.match(/circuitSVG\s*\(\s*['"](series|parallel|open)['"]/i);
  const plain = ttsText(s).toLowerCase();
  let tipo = circMatch ? circMatch[1].toLowerCase() : '';

  if (!tipo && s.includes('<svg')) {
    const numLampadas = (s.match(/<circle[^>]*r="1[0-5]"/g) || []).length;
    if (s.includes('#EA2B2B') || s.includes('L120 12')) {
      tipo = 'open';
    } else if (numLampadas >= 2) {
      const cys = [...s.matchAll(/<circle[^>]*cy="(\d+)"[^>]*r="1[0-5]"/g)].map(m => m[1]);
      tipo = (cys.length >= 2 && cys[0] !== cys[1]) ? 'parallel' : 'series';
    }
  }

  if (!tipo) {
    if (/paralelo|parallel/.test(plain)) tipo = 'parallel';
    else if (/série|serie|series/.test(plain)) tipo = 'series';
    else if (/aberto|open|desligado/.test(plain)) tipo = 'open';
  }

  if (tipo === 'open') {
    return 'Circuito de caminho único com uma bateria, uma lâmpada e uma chave interruptora levantada, deixando o fio desconectado.';
  }
  if (tipo === 'series') {
    return 'Circuito fechado com um único caminho contínuo, ligando a bateria e duas lâmpadas uma em seguida da outra.';
  }
  if (tipo === 'parallel') {
    return 'Circuito fechado onde o fio sai da bateria e se divide em dois caminhos paralelos, com uma lâmpada em cada ramo.';
  }

  return '';
}

function montarDescricaoOhm(u, r, i) {
  const partes = [];
  partes.push(u && u !== '?' ? `bateria à esquerda com tensão de ${u} volts` : 'bateria à esquerda com tensão desconhecida');
  partes.push(r && r !== '?' ? `resistor no topo de ${r} ohms` : 'resistor no topo de valor desconhecido');
  partes.push(i && i !== '?' ? `lâmpada embaixo com corrente de ${i} amperes` : 'lâmpada embaixo com corrente a descobrir');
  return `Diagrama de circuito fechado: ${partes.join(', ')}.`;
}

function extractOptionText(o) {
  if (o == null) return '';

  if (typeof o === 'string') {
    const circ = circuitSpeechFromHtml(o);
    return circ || ttsText(o);
  }
  if (typeof o !== 'object') return String(o);

  const letra = o.t ? `Opção ${o.t}` : '';

  const possivelSvg = o.svg || o.art || o.html || o.visual || '';
  if (possivelSvg) {
    const desc = circuitSpeechFromHtml(possivelSvg);
    if (letra && desc) return `${letra}: ${desc}`;
    return desc || letra;
  }

  const known = o.text ?? o.texto ?? o.label ?? o.value ?? o.valor ?? o.answer ?? o.resposta ?? o.title ?? o.titulo ?? o.t ?? o.descricao ?? o.content ?? o.conteudo;
  if (known != null && typeof known !== 'object') {
    const desc = circuitSpeechFromHtml(String(known));
    return desc || String(known);
  }

  for (const [k, v] of Object.entries(o)) {
    if (typeof v === 'string' && v.trim() && !/^(id|idx|index|num|numero|letter|letra)$/i.test(k)) {
      return circuitSpeechFromHtml(v) || v;
    }
  }
  return '';
}

function optionListSpeech(q){
  if(!q||!Array.isArray(q.options)||!q.options.length)return[];
  if(q.kind==='choice'&&q.options.every(o=>/^\d+$/.test(String(extractOptionText(o)).trim()))){
    return q.options.map(o=>String(extractOptionText(o)).trim()).filter(Boolean);
  }
  return q.options
    .map(o=>{
      const s=extractOptionText(o);
      return ttsClean(ttsText(s));
    })
    .filter(Boolean);
}

function questionPartsSpeech(q){
  if(!q)return{main:'',opts:[]};
  const mainParts=[q.title||''];
  const circ=circuitSpeechFromHtml(q.visual);
  if(circ){
    mainParts.push(circ);
  }else{
    const v=ttsText(q.visual);
    if(/[A-Za-zÀ-ÿ]{2,}/.test(v))mainParts.push(v);
  }
  return{
    main:mainParts.filter(Boolean).join(' '),
    opts:optionListSpeech(q)
  };
}

function questionSpeech(q){
  const{main,opts}=questionPartsSpeech(q);
  const optText=opts.length?('Opções: '+opts.join(', ')):'' ;
  return[main,optText].filter(Boolean).join(' ');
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

function makeUtterance(text,seqId,onFinish){
  const u=new SpeechSynthesisUtterance(text);
  u.lang='pt-BR';u.rate=TTS.rate;u.pitch=TTS.pitch;u.volume=1;
  const v=TTS.voice||ttsPickVoice();if(v)u.voice=v;
  u.onend=u.onerror=()=>{if(seqId===ttsSeq&&typeof onFinish==='function')onFinish()};
  return u;
}

function speakSequence(chunks,seqId,betweenDelayMs=0){
  const cleanChunks=chunks.map(c=>ttsClean(c)).filter(Boolean);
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

    const u=makeUtterance(cleanChunks[index],seqId,()=>{
      if(seqId!==ttsSeq)return;
      if(index+1>=cleanChunks.length){
        ttsSpeaking=false;
        ttsPaint();
        return;
      }
      if(betweenDelayMs>0){
        ttsDelayTimer=setTimeout(()=>runAt(index+1),betweenDelayMs);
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
    speakSequence([t],id,0);
  },60);
}

function speakQuestion(q){
  if(!('speechSynthesis' in window)){toast('⚠️ Este navegador não suporta leitura em voz');return}
  if(typeof S!=='undefined'&&!S.sound){toast('🔇 Ative o som para ouvir a lição');return}
  const{main,opts}=questionPartsSpeech(q);
  const cleanMain=ttsClean(main);
  const cleanOpts=opts.map(o=>ttsClean(o)).filter(Boolean);
  if(!cleanMain&&!cleanOpts.length)return;

  const id=++ttsSeq;
  clearTimeout(ttsDelayTimer);
  ttsDelayTimer=null;
  try{speechSynthesis.cancel();speechSynthesis.resume()}catch(e){}
  ttsSpeaking=true;ttsPaint();

  ttsDelayTimer=setTimeout(()=>{
    if(id!==ttsSeq)return;

    if(!cleanMain){
      speakSequence(cleanOpts,id,TTS.optionGap);
      return;
    }

    const uMain=makeUtterance(cleanMain,id,()=>{
      if(id!==ttsSeq)return;
      if(!cleanOpts.length){
        ttsSpeaking=false;
        ttsPaint();
        return;
      }
      ttsDelayTimer=setTimeout(()=>{
        speakSequence(cleanOpts,id,TTS.optionGap);
      },TTS.optionDelay);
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
