import {isForwardExit,onceEntrance} from './interactions.mjs?v=19';
import {Grabfold} from './vendor/grabfold-0.2.0/index.js';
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
document.documentElement.classList.add('js','landscape-album');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const main=document.querySelector('main'),cover=document.querySelector('.cover-presentation');
const credit=cover.querySelector('.artist-credit');
const overviewButton=document.querySelector('.overview-toggle'),returnButton=document.querySelector('.return-toggle');
const host=document.createElement('section');host.className='landscape-host';host.setAttribute('aria-label','Landscape photobook');
const mount=document.createElement('div');mount.className='landscape-mount';host.append(mount);
const gallery=document.createElement('section');gallery.className='album-gallery';gallery.hidden=true;gallery.setAttribute('aria-label','All photographs');
const controls=document.createElement('nav');controls.className='album-controls';controls.setAttribute('aria-label','Album navigation');controls.append(overviewButton,returnButton);
main.replaceChildren(host,gallery,controls);document.querySelector('#viewer')?.remove();
let galleryOpen=false,current=0,exitDrag=null;
const LAST=allPhotos.length-1;
function image(photo,full=false){const img=document.createElement('img');img.src=`assets/${photo.id}-${full?1600:800}.webp`;img.alt=photo.alt;img.width=photo.w;img.height=photo.h;img.decoding='async';if(full){img.srcset=[800,1600,2200].map(n=>`assets/${photo.id}-${n}.webp ${Math.min(photo.w,Math.round(n*photo.w/Math.max(photo.w,photo.h)))}w`).join(',');img.sizes='(max-width:700px) 88vw, min(86vw, 132vh)';}return img;}
// Keep the exact decoded elements: a fold must not create a new async image.
const pageImages=[cover.querySelector('img'),...sequence.map(photo=>image(photo,true))];
pageImages.forEach(img=>{img.loading='eager';img.decoding='sync';});
function cancelEnding(){host.classList.remove('is-finale');}
const entrance=onceEntrance(()=>{
 if(reduced.matches)return [];
 return [
  cover.querySelector('.cover-composition').animate([{opacity:0,clipPath:'inset(9% 5%)',transform:'translateY(22px) scale(.975)'},{opacity:1,clipPath:'inset(0)',transform:'none'}],{duration:1700,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'}),
  cover.querySelector('.title-motion').animate([{opacity:0,transform:'translate(0,38px) scale(1.075)'},{opacity:1,transform:'none'}],{duration:2200,delay:400,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'}),
  credit.animate([{opacity:0},{opacity:1}],{duration:1000,delay:1100,fill:'both'})
 ];
});
const book=new Grabfold(mount,{
 sheets:allPhotos.length,covers:'none',layout:'single',pageRatio:1.5,fit:'contain',position:-1,
 duration:720,commitAt:.4,dragThreshold:7,grabBlock:false,thickness:9,shadow:.35,gutter:.10,lift:25,
 reducedMotion:'auto',label:'Paningkamot photo album. Drag a page to peel and turn it.',
 render(slot,page){
  slot.classList.add('print-card');
  if(page.kind!=='front'){slot.classList.add('print-back');return;}
  const photo=allPhotos[page.sheet];slot.dataset.photo=String(page.sheet);
  if(page.sheet===0)slot.append(cover);else slot.append(pageImages[page.sheet]);
 },
 onTurnStart(){cancelEnding();entrance.settle();},
 onTurn(event){current=event.to+1;host.dataset.page=String(current);if(current===LAST&&!galleryOpen)host.classList.add('is-finale');}
});
host.append(credit);
function placeCredit(){const frame=host.querySelector('.grabfold');if(!frame)return;const a=frame.getBoundingClientRect(),b=host.getBoundingClientRect();credit.style.top=`${a.bottom-b.top+10}px`;credit.style.right=`${b.right-a.right}px`;credit.style.bottom='auto';}
book.on('resize',()=>requestAnimationFrame(placeCredit));requestAnimationFrame(placeCredit);
book.on('change',event=>{current=event.position+1;host.dataset.page=String(current);credit.classList.toggle('is-concealed',current!==0);credit.setAttribute('aria-hidden',String(current!==0));});
function openAt(index){entrance.settle();exitDrag=null;cancelEnding();galleryOpen=false;gallery.hidden=true;host.classList.remove('is-away');host.removeAttribute('aria-hidden');host.inert=false;returnButton.hidden=true;overviewButton.hidden=false;book.jumpTo(index-1);book.element.focus({preventScroll:true});}
function showGallery(){
 entrance.settle();exitDrag=null;cancelEnding();book.cancelDrag();galleryOpen=true;gallery.hidden=false;host.classList.add('is-away');host.setAttribute('aria-hidden','true');host.inert=true;returnButton.hidden=false;overviewButton.hidden=true;
 if(!reduced.matches)Array.from(gallery.children).forEach((card,i)=>card.animate([{opacity:0,transform:'translateY(22px) scale(.96)'},{opacity:1,transform:'none'}],{duration:650,delay:i*30,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));
}
allPhotos.forEach((photo,index)=>{const button=document.createElement('button');button.className='gallery-thumb';button.setAttribute('aria-label',`Open album at photograph: ${photo.alt}`);button.append(image(photo));button.addEventListener('click',()=>openAt(index));gallery.append(button);});
overviewButton.addEventListener('click',showGallery);returnButton.addEventListener('click',()=>openAt(0));returnButton.hidden=true;
// The last sheet has no next page: a deliberate forward gesture opens the overview.
host.addEventListener('pointerdown',event=>{
 cancelEnding();exitDrag=null;
 if(galleryOpen||current!==LAST||book.isTurning||event.isPrimary===false||(event.pointerType==='mouse'&&event.button!==0))return;
 const rect=host.querySelector('.grabfold').getBoundingClientRect();
 if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)return;
 exitDrag={id:event.pointerId,x:event.clientX,y:event.clientY,time:performance.now(),width:rect.width};
},{passive:true});
function finishExit(event,cancelled=false){
 const drag=exitDrag;exitDrag=null;if(!drag||drag.id!==event.pointerId||current!==LAST||galleryOpen)return;
 if(isForwardExit({dx:event.clientX-drag.x,dy:event.clientY-drag.y,width:drag.width,elapsed:performance.now()-drag.time,cancelled}))showGallery();
}
window.addEventListener('pointerup',event=>finishExit(event),{passive:true});
window.addEventListener('pointercancel',event=>finishExit(event,true),{passive:true});
window.addEventListener('blur',()=>exitDrag=null);
host.addEventListener('keydown',event=>{if(current===LAST&&!galleryOpen&&['ArrowRight','PageDown'].includes(event.key)){event.preventDefault();event.stopPropagation();showGallery();}},true);
const loader=document.querySelector('#loader');loader.hidden=false;document.body.classList.add('loading');
let complete=0;
const waits=pageImages.map(img=>new Promise(resolve=>{
 const done=()=>{complete++;loader.setAttribute('aria-valuenow',String(Math.round(complete/pageImages.length*100)));document.querySelector('.loading-fill').style.transform=`scaleX(${complete/pageImages.length})`;resolve();};
 const decode=()=>img.decode().catch(()=>{}).then(done);
 if(img.complete)decode();else{img.addEventListener('load',decode,{once:true});img.addEventListener('error',done,{once:true});}
}));
// Do not unlock on a timer while later sheets are still downloading.
Promise.all([...waits,document.fonts.load('700 16px Bodoni').catch(()=>{})]).then(()=>{loader.classList.add('finished');document.body.classList.remove('loading');document.body.classList.add('ready');entrance.start();setTimeout(()=>loader.hidden=true,700);});
import('./cursor.mjs?v=19').then(({initCursor})=>initCursor()).catch(()=>{});
