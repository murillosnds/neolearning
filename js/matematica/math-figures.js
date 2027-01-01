'use strict';

function polySVG(n,size){
  size=size||132;
  if(n===0)return `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><circle cx="60" cy="60" r="46" fill="#E7F5FF" stroke="#4263EB" stroke-width="6"/></svg>`;
  const rot=n===4?-45:-90;let pts=[];
  for(let i=0;i<n;i++){const a=(rot+i*360/n)*Math.PI/180;pts.push((60+46*Math.cos(a)).toFixed(1)+','+(60+46*Math.sin(a)).toFixed(1))}
  return `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><polygon points="${pts.join(' ')}" fill="#E7F5FF" stroke="#4263EB" stroke-width="6" stroke-linejoin="round"/></svg>`;
}

function rectFig(a,b,size){
  const u=Math.min(20,110/Math.max(a,b));const w=a*u,h=b*u;const W=w+44,H=h+40;const sc=(size||150)/Math.max(W,H);
  const sq=a===b;
  return `<svg width="${W*sc}" height="${H*sc}" viewBox="0 0 ${W} ${H}">
  <rect x="22" y="20" width="${w}" height="${h}" rx="5" fill="#E7F5FF" stroke="#1CB0F6" stroke-width="5"/>
  <text x="${22+w/2}" y="14" text-anchor="middle" font-size="14" font-weight="900" fill="#1F3350" font-family="Nunito,sans-serif">${a}</text>
  <text x="${22+w+13}" y="${20+h/2+5}" text-anchor="middle" font-size="14" font-weight="900" fill="#1F3350" font-family="Nunito,sans-serif">${sq?a:b}</text></svg>`;
}

function fracSVG(n,k,type,size){
  size=size||136;
  if(type==='bar'){
    const W=146,H=58,cw=134/n;let cells='';
    for(let i=0;i<n;i++){if(i<k)cells+=`<rect x="${6+i*cw+2}" y="10" width="${cw-4}" height="38" rx="4" fill="#1CB0F6" opacity=".9"/>`;
      if(i>0)cells+=`<line x1="${6+i*cw}" y1="7" x2="${6+i*cw}" y2="51" stroke="#1899D6" stroke-width="2.5"/>`}
    return `<svg width="${size}" height="${size*H/W}" viewBox="0 0 ${W} ${H}"><rect x="6" y="7" width="134" height="44" rx="9" fill="#E7F5FF"/>${cells}<rect x="6" y="7" width="134" height="44" rx="9" fill="none" stroke="#1CB0F6" stroke-width="4"/></svg>`;
  }
  let wedges='',lines='',pep='';
  for(let i=0;i<n;i++){
    const a0=(-90+i*360/n)*Math.PI/180,a1=(-90+(i+1)*360/n)*Math.PI/180;
    const x0=60+46*Math.cos(a0),y0=60+46*Math.sin(a0),x1=60+46*Math.cos(a1),y1=60+46*Math.sin(a1);
    if(i<k){wedges+=`<path d="M60 60 L${x0.toFixed(1)} ${y0.toFixed(1)} A46 46 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="#FFB703"/>`;
      const am=(a0+a1)/2;pep+=`<circle cx="${(60+27*Math.cos(am)).toFixed(1)}" cy="${(60+27*Math.sin(am)).toFixed(1)}" r="5.2" fill="#E8590C"/>`}
    lines+=`<line x1="60" y1="60" x2="${x0.toFixed(1)}" y2="${y0.toFixed(1)}" stroke="#E9B458" stroke-width="2.5"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="#E9B458"/><circle cx="60" cy="60" r="46" fill="#FBE3B6"/>${wedges}${lines}${pep}<circle cx="60" cy="60" r="46" fill="none" stroke="#E9B458" stroke-width="2.5"/></svg>`;
}

function clockSVG(h,m,size){
  size=size||140;let ticks='';
  for(let i=0;i<12;i++){const a=i*30*Math.PI/180,maj=i%3===0;const r1=maj?42:46,r2=50;
    ticks+=`<line x1="${(60+r1*Math.sin(a)).toFixed(1)}" y1="${(60-r1*Math.cos(a)).toFixed(1)}" x2="${(60+r2*Math.sin(a)).toFixed(1)}" y2="${(60-r2*Math.cos(a)).toFixed(1)}" stroke="${maj?'#1F3350':'#B9D9F2'}" stroke-width="${maj?3.5:2.5}" stroke-linecap="round"/>`}
  const ha=((h%12)+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180;
  return `<svg width="${size}" height="${size}" viewBox="0 0 120 120">
  <circle cx="60" cy="60" r="54" fill="#fff" stroke="#1CB0F6" stroke-width="6"/>${ticks}
  <text x="60" y="26" text-anchor="middle" font-size="12" font-weight="900" fill="#1F3350" font-family="Nunito,sans-serif">12</text>
  <text x="98" y="64" text-anchor="middle" font-size="12" font-weight="900" fill="#1F3350" font-family="Nunito,sans-serif">3</text>
  <text x="60" y="103" text-anchor="middle" font-size="12" font-weight="900" fill="#1F3350" font-family="Nunito,sans-serif">6</text>
  <text x="22" y="64" text-anchor="middle" font-size="12" font-weight="900" fill="#1F3350" font-family="Nunito,sans-serif">9</text>
  <line x1="60" y1="60" x2="${(60+24*Math.sin(ha)).toFixed(1)}" y2="${(60-24*Math.cos(ha)).toFixed(1)}" stroke="#1F3350" stroke-width="6" stroke-linecap="round"/>
  <line x1="60" y1="60" x2="${(60+37*Math.sin(ma)).toFixed(1)}" y2="${(60-37*Math.cos(ma)).toFixed(1)}" stroke="#4263EB" stroke-width="4" stroke-linecap="round"/>
  <circle cx="60" cy="60" r="5" fill="#FFC800" stroke="#E6A800" stroke-width="2"/></svg>`;
}
