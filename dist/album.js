import {clamp,mix,smooth,damp,cameraAt,gridLayout,planeAt,focusPosition,finaleAt,FINALE_DURATION,galleryPose} from './depth-math.mjs?v=13';
document.documentElement.classList.add('js');
const sequence = [
 {id:'sharpening',style:'intimate',w:2048,h:1365,alt:'Hands guiding a blade over a sharpening stone beside a bucket of water.'},
 {id:'preparing',style:'portrait',w:1536,h:2048,alt:'Hands preparing food beside a cleaver and scattered peelings.'},
 {id:'fish',style:'wide',w:2048,h:1365,alt:'A worker lifts fish by their tails from a basin surrounded by buckets.'},
 {id:'market',style:'intimate',w:2048,h:1337,alt:'Hands handling money and a bag over a tray of fish at a market stall.'},
 {id:'coins',style:'right',w:2048,h:1365,alt:'A person sorts coins and banknotes beside a numbered game board.'},
 {id:'exchange',style:'wide pause',w:2047,h:1440,alt:'Several hands exchange coins, with children standing nearby.'},
 {id:'vendor',style:'intimate',w:2048,h:1365,alt:'A close view of hands holding a plastic bag and a banknote beside bottled drinks.'},
 {id:'carrying',style:'right pause',w:1650,h:1100,alt:'A person holds a strap over their shoulder, seen from behind.'},
 {id:'painting',style:'intimate',w:2048,h:1365,alt:'A painter carefully applies lettering to a memorial with a thin brush.'},
 {id:'weaving',style:'final',w:1818,h:1212,alt:'Two hands weave thin strips into a basket on a textured floor.'}
];
const coverPhoto={id:'cover',w:2048,h:1365,alt:'A woman rests her arms on a window ledge, one hand hanging toward the viewer.'};
const allPhotos=[coverPhoto,...sequence];
const stage=document.querySelector('.depth-stage'),viewport=document.querySelector('.depth-viewport'),scene=document.querySelector('.depth-scene');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),supported=CSS.supports('perspective','1200px');
const indexButton=document.querySelector('.overview-toggle'),returnButton=document.querySelector('.return-toggle');
const coverPresentation=document.querySelector('.cover-presentation');
const title=document.querySelector('.title-motion'),composition=document.querySelector('.cover-composition'),credit=document.querySelector('.artist-credit'),cue=document.querySelector('.scroll-cue');
const progress=document.querySelector('.journey-progress span');
const GAP=1600,LAST=allPhotos.length-1,END_STEP=LAST;
const planes=[];
let pointerX=0,pointerY=0,pointerTargetX=0,pointerTargetY=0;
let coverEntrancePlayed=false,finaleArmed=true,finaleStart=-1,overviewRequested=false;
title.addEventListener('animationend',event=>{if(event.animationName==='title-depth')coverEntrancePlayed=true;});
let points=[],sizes=[],grid=[],galleryOrder=[],scrollUnit=1,targetStep=0,currentStep=0,raf=0,lastActive=-1,lastFrame=0,viewWidth=0,viewHeight=0;
const isStill=()=>reduced.matches||!supported;

function imageFor(photo,eager=false){
 const img=document.createElement('img');img.src=`assets/${photo.id}-1600.webp`;
 img.srcset=[800,1600,2200].map(limit=>`assets/${photo.id}-${limit}.webp ${Math.min(photo.w,Math.round(limit*photo.w/Math.max(photo.w,photo.h)))}w`).join(', ');
 img.sizes='(max-width:700px) 92vw, 82vw';img.width=photo.w;img.height=photo.h;img.alt=photo.alt;img.loading=eager?'eager':'lazy';img.decoding='async';return img;
}
allPhotos.forEach((photo,index)=>{
 const figure=document.createElement('figure');figure.className=`plane ${photo.h>photo.w?'portrait':''} ${index===0?'cover-plane':''}`;
 const button=document.createElement('button');button.className='photo-button';button.setAttribute('aria-label',`Enlarge photograph: ${photo.alt}`);
 button.append(index===0?coverPresentation:imageFor(photo,index<3));figure.append(button);scene.append(figure);
 button.addEventListener('click',()=>openViewer(index));
 let marker=null,flash=null;
 if(index===LAST){marker=document.createElement('span');marker.className='final-frame';marker.setAttribute('aria-hidden','true');figure.append(marker);flash=document.createElement('span');flash.className='final-flash';flash.setAttribute('aria-hidden','true');button.append(flash);}
 planes.push({figure,button,img:button.querySelector('img'),photo,index,marker,flash});
});
function layout(){
 viewWidth=innerWidth;viewHeight=innerHeight;
 scrollUnit=viewHeight*(viewWidth<700?1.10:1.15);
 stage.classList.toggle('still',isStill());
 if(isStill())stage.style.removeProperty('height');else stage.style.height=`${viewHeight+END_STEP*scrollUnit}px`;
 const pathX=[0,.45,-.35,.42,-.40,.38,-.42,.40,-.32,.38,-.32];
 const pathY=[0,-.04,.05,-.04,.06,-.03,.04,-.05,.03,-.04,.02];
 points=allPhotos.map((photo,index)=>({x:pathX[index]*viewWidth,y:pathY[index]*viewHeight}));
 grid=gridLayout(allPhotos.length,viewWidth,viewHeight);
 const anchor=grid[LAST];
 const ordered=grid.map((slot,index)=>({index,distance:Math.hypot(slot.x-anchor.x,slot.y-anchor.y)})).filter(item=>item.index!==LAST).sort((a,b)=>a.distance-b.distance);
 galleryOrder=[];ordered.forEach((item,order)=>galleryOrder[item.index]=order);
 sizes=planes.map(plane=>{
  const isCover=plane.index===0;
  const maxWidth=viewWidth*(viewWidth<700?.92:isCover?.935:.74),maxHeight=viewHeight*(isCover?.88:viewWidth<700?.64:.68);
  const scale=Math.min(maxWidth/plane.photo.w,maxHeight/plane.photo.h);
  const size={width:plane.photo.w*scale,height:plane.photo.h*scale};
  plane.button.style.width=`${size.width}px`;plane.button.style.height=`${size.height}px`;
  if(plane.marker){plane.marker.style.width=`${size.width+30}px`;plane.marker.style.height=`${size.height+30}px`;}
  return size;
 });
 targetStep=targetFromScroll();currentStep=targetStep;lastActive=-1;render();
}
// Geometry is read only at layout time. The animation loop performs no layout measurements.
function targetFromScroll(){return clamp(scrollY/scrollUnit,0,END_STEP);}
function updateCover(){
 const p=clamp(focusPosition(currentStep,LAST)/.70);
 if(isStill()){
  title.style.animation='none';title.style.opacity='1';title.style.transform='none';
  composition.style.animation='none';composition.style.opacity='1';composition.style.clipPath='inset(0)';composition.style.transform='none';
  credit.style.animation='none';credit.style.opacity='1';return;
 }
 if(p>.001)coverEntrancePlayed=true;
 // Leave the first entrance alone; every later return uses the settled composition.
 if(!coverEntrancePlayed)return;
 title.style.animation='none';title.style.opacity=String(1-smooth(p));
 title.style.transform=`translate(${pointerX*6}px,${-p*68+pointerY*4}px) scale(${1+p*.025})`;
 composition.style.animation='none';composition.style.opacity='1';composition.style.clipPath='inset(0)';composition.style.transform='none';
 credit.style.animation='none';credit.style.opacity=String(1-smooth(p));cue.style.opacity=String(1-smooth(p));cue.style.animation='none';
}
function setInteractive(plane,enabled){if(plane.button.disabled===enabled){plane.button.disabled=!enabled;plane.button.tabIndex=enabled?0:-1;}}
function render(){
 viewport.classList.toggle('in-view',!isStill());updateCover();
 if(isStill()){
  planes.forEach(plane=>{plane.figure.style.removeProperty('transform');plane.figure.style.removeProperty('opacity');plane.figure.style.removeProperty('visibility');setInteractive(plane,true);});return;
 }
 const focusStep=focusPosition(currentStep,LAST);
 const camera=cameraAt(focusStep,points,GAP);
 const active=Math.min(LAST,Math.round(focusStep));
 const atFinal=focusStep>=LAST-.055&&targetStep>=LAST-.16&&currentStep<LAST+.65;
 const now=performance.now();
 if(targetStep<LAST-.16){finaleArmed=true;finaleStart=-1;overviewRequested=false;}
 if(atFinal&&finaleArmed&&!overviewRequested){finaleStart=now;finaleArmed=false;}
 const finale=finaleAt(finaleStart<0?-1:now-finaleStart);
 const overview=overviewRequested?1:finale.overview;
 const bump=finale.bump;
 viewport.classList.toggle('at-finale',atFinal&&overview<.98);
 scene.dataset.cameraPosition=focusStep.toFixed(4);
 scene.dataset.finalePhase=finaleStart<0?'waiting':now-finaleStart<560?'bump-flash':now-finaleStart<2500?'hold':overview<.98?'assemble':'complete';
 if(active!==lastActive){for(let i=active;i<=Math.min(LAST,active+3);i++)planes[i].img.loading='eager';lastActive=active;scene.dataset.focused=String(active);}
 viewport.classList.toggle('at-overview',overview>.98);
 progress.style.transform=`scaleX(${Math.max(clamp(currentStep/END_STEP),overview)})`;
 planes.forEach((plane,index)=>{
  if(overview===0&&(index<camera.index-1||index>camera.index+3)){
   plane.figure.style.visibility='hidden';setInteractive(plane,false);return;
  }
  const slot=grid[index],size=sizes[index];
  if(plane.flash)plane.flash.style.opacity=String(finale.flash);
  plane.figure.classList.toggle('is-final-focus',index===LAST&&atFinal&&overview<.05);
  const pose=planeAt(index,camera,points,GAP);
  const adjusted={...pose,x:pose.x-pointerX*20,y:pose.y-pointerY*15};
  const mapped=overview>0?galleryPose(index,LAST,slot,size,adjusted,overview,galleryOrder[index]):{...adjusted,scale:1+(index===LAST?bump:0)};
  const {x,y,z,opacity,scale,rotation}=mapped;
  plane.figure.style.transform=`translate3d(${x.toFixed(3)}px,${y.toFixed(3)}px,${z.toFixed(3)}px) rotateY(${rotation.toFixed(3)}deg) scale(${scale.toFixed(5)})`;
  plane.figure.style.opacity=String(opacity);plane.figure.style.visibility=opacity<.002?'hidden':'visible';
  setInteractive(plane,overview>.98||(index===active&&overview<.05&&Math.abs(pose.z)<430));
 });
}
function animate(timestamp){
 raf=0;const elapsed=lastFrame?Math.min(64,timestamp-lastFrame):16.67;lastFrame=timestamp;
 const difference=targetStep-currentStep;
 currentStep=Math.abs(difference)<.0001?targetStep:damp(currentStep,targetStep,elapsed);
 pointerX=damp(pointerX,pointerTargetX,elapsed*.66);pointerY=damp(pointerY,pointerTargetY,elapsed*.66);
 render();
 const moving=Math.abs(targetStep-currentStep)>.0001||Math.abs(pointerX-pointerTargetX)>.0005||Math.abs(pointerY-pointerTargetY)>.0005;
 const bumping=finaleStart>=0&&timestamp-finaleStart<FINALE_DURATION;
 if((moving||bumping)&&!isStill())raf=requestAnimationFrame(animate);else lastFrame=0;
}
function wake(){if(!raf){lastFrame=0;raf=requestAnimationFrame(animate);}}
function schedule(){targetStep=targetFromScroll();wake();}
viewport.addEventListener('pointermove',event=>{
 if(event.pointerType!=='mouse'||isStill()||document.querySelector('#viewer').open)return;
 pointerTargetX=clamp(event.clientX/viewWidth*2-1,-1,1);pointerTargetY=clamp(event.clientY/viewHeight*2-1,-1,1);wake();
});
viewport.addEventListener('pointerleave',()=>{pointerTargetX=0;pointerTargetY=0;wake();});
function goToStep(step,immediate=false){
 targetStep=clamp(step,0,END_STEP);window.scrollTo({top:targetStep*scrollUnit,behavior:'instant'});
 if(immediate||isStill()){currentStep=targetStep;render();}else if(!raf){lastFrame=0;raf=requestAnimationFrame(animate);}
}
indexButton.addEventListener('click',()=>{overviewRequested=true;planes.forEach(plane=>plane.img.loading='eager');goToStep(END_STEP,true);requestAnimationFrame(()=>returnButton.focus({preventScroll:true}));});
returnButton.addEventListener('click',()=>{overviewRequested=false;goToStep(0,true);const heading=document.querySelector('h1');heading.tabIndex=-1;heading.focus({preventScroll:true});});
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',layout);
reduced.addEventListener('change',layout);
const viewer=document.querySelector('#viewer'),viewerImage=document.querySelector('#viewer-image');let activeViewer=0;
function showPhoto(index){activeViewer=(index+allPhotos.length)%allPhotos.length;const photo=allPhotos[activeViewer];viewerImage.src=`assets/${photo.id}-2200.webp`;viewerImage.alt=photo.alt;}
function openViewer(index){pointerTargetX=0;pointerTargetY=0;showPhoto(index);viewer.showModal();document.body.style.overflow='hidden';wake();}
function closeViewer(){viewer.close();}
viewer.querySelector('.viewer-close').addEventListener('click',closeViewer);
viewer.querySelector('.viewer-prev').addEventListener('click',()=>showPhoto(activeViewer-1));
viewer.querySelector('.viewer-next').addEventListener('click',()=>showPhoto(activeViewer+1));
viewer.addEventListener('close',()=>document.body.style.removeProperty('overflow'));
viewer.addEventListener('click',event=>{if(event.target===viewer)closeViewer();});
viewer.addEventListener('keydown',event=>{
 if(event.key==='ArrowLeft'){event.preventDefault();showPhoto(activeViewer-1);}
 if(event.key==='ArrowRight'){event.preventDefault();showPhoto(activeViewer+1);}
});
addEventListener('keydown',event=>{
 if(viewer.open||isStill()||event.altKey||event.ctrlKey||event.metaKey)return;
 if(['ArrowRight','ArrowDown'].includes(event.key)){event.preventDefault();goToStep(Math.min(END_STEP,Math.floor(targetStep+.05)+1));}
 if(['ArrowLeft','ArrowUp'].includes(event.key)){event.preventDefault();goToStep(Math.max(0,Math.ceil(targetStep-.05)-1));}
});
layout();
const loader=document.querySelector('#loader');loader.hidden=false;document.body.classList.add('loading');
const critical=planes.slice(0,3).map(plane=>plane.img);let completed=0;
const waits=critical.map(img=>new Promise(resolve=>{
 const finish=()=>{completed++;loader.setAttribute('aria-valuenow',String(Math.round(completed/critical.length*100)));document.querySelector('.loading-fill').style.transform=`scaleX(${completed/critical.length})`;resolve();};
 if(img.complete){img.decode().catch(()=>{}).then(finish);}else{img.addEventListener('load',()=>img.decode().catch(()=>{}).then(finish),{once:true});img.addEventListener('error',finish,{once:true});}
}));
Promise.race([Promise.all([...waits,document.fonts.load('700 16px Bodoni').catch(()=>{})]),new Promise(resolve=>setTimeout(resolve,8000))]).then(()=>{
 loader.setAttribute('aria-valuenow','100');document.querySelector('.loading-fill').style.transform='scaleX(1)';loader.classList.add('finished');document.body.classList.remove('loading');document.body.classList.add('ready');setTimeout(()=>loader.hidden=true,700);
 // Decode the small, finite album in the background so upcoming photos never arrive empty.
 planes.slice(3).forEach(plane=>{plane.img.loading='eager';});schedule();
});

// Pointer enhancement is optional and cannot interrupt loading or scrolling.
import('./cursor.mjs?v=13').then(({initCursor})=>initCursor()).catch(()=>{});
