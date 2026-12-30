export function initCursor(){
 const fine=matchMedia('(hover: hover) and (pointer: fine)'),forced=matchMedia('(forced-colors: active)');
 const cursor=document.createElement('div');cursor.className='album-cursor';cursor.setAttribute('aria-hidden','true');
 for(const kind of ['ring','dot','plus']){const part=document.createElement('span');part.className=`cursor-${kind}`;cursor.append(part);}
 document.body.append(cursor);
 const hide=()=>{document.documentElement.classList.remove('custom-cursor');cursor.classList.remove('is-visible','is-pressed');};
 const move=event=>{
  if(event.pointerType!=='mouse'||!fine.matches||forced.matches||!document.body.classList.contains('ready')){hide();return;}
  const dialog=event.target.closest?.('dialog[open]'),parent=dialog||document.body;
  if(cursor.parentElement!==parent)parent.append(cursor);
  const photo=event.target.closest?.('.photo-button:not(:disabled)'),control=event.target.closest?.('button:not(:disabled),a');
  cursor.classList.toggle('is-photo',!!photo);cursor.classList.toggle('is-control',!!control&&!photo);
  cursor.style.transform=`translate3d(${event.clientX}px,${event.clientY}px,0)`;
  cursor.classList.add('is-visible');document.documentElement.classList.add('custom-cursor');
 };
 document.addEventListener('pointermove',move,{passive:true});
 document.addEventListener('pointerout',event=>{if(!event.relatedTarget)hide();},{passive:true});
 document.addEventListener('pointerdown',event=>{if(event.pointerType==='mouse')cursor.classList.add('is-pressed');},{passive:true});
 document.addEventListener('pointerup',()=>cursor.classList.remove('is-pressed'),{passive:true});
 document.addEventListener('keydown',event=>{if(event.key==='Tab'||event.key==='Escape')hide();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();});
 addEventListener('blur',hide);fine.addEventListener('change',hide);forced.addEventListener('change',hide);
}
