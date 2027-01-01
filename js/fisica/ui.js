'use strict';

function toast(msg){const root=$('#toastRoot');while(root.children.length>=3)root.firstChild.remove();
  const d=document.createElement('div');d.className='toast';d.innerHTML=msg;root.appendChild(d);
  setTimeout(()=>{if(d.isConnected)d.remove()},3100)
}

function openModal(html){const r=$('#modalRoot');r.hidden=false;
  r.innerHTML=`<div class="scrim"></div><div class="mcard">${html}</div>`;return r.querySelector('.mcard')
}

function closeModal(){const r=$('#modalRoot');r.hidden=true;r.innerHTML=''}
