// A failed/cached animation module must leave a scrollable album, never a dead cover.
import('./album.js?v=19').catch(error=>{
 console.error('Album animation could not start; using the still gallery.',error);
 document.documentElement.classList.remove('js','landscape-album');
 document.body.classList.remove('loading');document.body.classList.add('ready','startup-fallback');
 document.querySelector('#loader').hidden=true;
 const main=document.querySelector('main'),cover=document.querySelector('.cover-presentation');
 const template=document.createElement('template');
 template.innerHTML=document.querySelector('noscript').textContent;
 const gallery=template.content.querySelector('.no-script-gallery');
 const fallback=document.createElement('div');fallback.className='startup-gallery';
 if(cover)fallback.append(cover);if(gallery)fallback.append(gallery);
 main.replaceChildren(fallback);
});
