/* Each project retains its own carousel position. Slides load only when requested. */
(() => {
'use strict';
const screenshots={
 afterlight:[
  ['assets/afterlight.webp','Suit and Tie runner approaching neon-lit Skyline Sprint rooftop obstacles'],
  ['assets/afterlight-forest.webp','Shinobi runner navigating the forest of Viridian Venture'],
  ['assets/afterlight-harbor.webp','Suit and Tie runner racing along the waterfront of Riptide Relay'],
  ['assets/afterlight-jetski.webp','Shinobi riding a jet ski in Riptide Relay']
 ],
 blackout:[
  ['assets/blackout.png','A candlelit corridor deep inside the haunted mansion'],
  ['assets/blackout-exterior.webp','The mansion exterior at night, viewed from the courtyard'],
  ['assets/blackout-library.webp','A dimly lit mansion library with wooden bookcases'],
  ['assets/blackout-ballroom.webp','Antique furniture and a statue inside a shadowy mansion room'],
  ['assets/blackout-creature.webp','The Hollow creature standing in a mansion hallway']
 ],
 halflight:[
  ['assets/halflight.png','A warrior battles sea creatures beside the Needle lantern in Drowned Coast'],
  ['assets/halflight-hollowwood.webp','A Warden in the lush forests of Hollowwood'],
  ['assets/halflight-coast.webp','The torchlit port town of Drowned Coast'],
  ['assets/halflight-widow.webp','A Warden confronting the Drowned Widow boss']
 ],
 dirt:[
  ['assets/dirt.jpg','Late model race cars line up on Copper Ridge Speedway at sunset'],
  ['assets/dirt-drift.webp','The yellow late model car drifts through a corner amid other racers'],
  ['assets/dirt-night.webp','Purple race car on the nighttime Mesa Valley Speedway grid'],
  ['assets/dirt-pine.webp','Daytime starting grid at Pine Hollow Speedway']
 ]
};
const button=(className,label,content)=>{const el=document.createElement('button');el.type='button';el.className=className;el.setAttribute('aria-label',label);if(content)el.textContent=content;return el;};
for(const card of document.querySelectorAll('.game-card')){
 const key=Object.keys(screenshots).find(name=>card.classList.contains(name)),slides=screenshots[key];
 if(!slides||slides.length<2)continue;
 const artwork=card.querySelector('.game-art'),image=artwork.querySelector('img'),title=card.querySelector('h3').textContent;
 const gallery=document.createElement('div');gallery.className='game-gallery';gallery.setAttribute('role','region');gallery.setAttribute('aria-roledescription','carousel');gallery.setAttribute('aria-label',title+' gameplay screenshots');
 artwork.before(gallery);gallery.append(artwork);
 const previous=button('gallery-arrow gallery-prev','Previous '+title+' screenshot','‹'),next=button('gallery-arrow gallery-next','Next '+title+' screenshot','›');
 const nav=document.createElement('div');nav.className='gallery-nav';
 const dots=slides.map((_,i)=>{const dot=button('gallery-dot','Screenshot '+(i+1)+' of '+slides.length);nav.append(dot);dot.addEventListener('click',()=>select(i));return dot;});
 const count=document.createElement('span');count.className='gallery-count';count.setAttribute('aria-live','polite');count.setAttribute('aria-atomic','true');nav.append(count);
 gallery.append(previous,next,nav);let index=0;
 function select(i,initial=false){index=(i+slides.length)%slides.length;const [src,alt]=slides[index];image.alt=alt;if(!initial){image.loading='eager';image.src=src;}gallery.dataset.slide=String(index+1);dots.forEach((dot,j)=>dot.setAttribute('aria-current',String(j===index)));count.textContent=(index+1)+' / '+slides.length;}
 previous.addEventListener('click',()=>select(index-1));next.addEventListener('click',()=>select(index+1));
 gallery.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;if(e.key==='ArrowLeft'){e.preventDefault();select(index-1);}else if(e.key==='ArrowRight'){e.preventDefault();select(index+1);}else if(e.key==='Home'){e.preventDefault();select(0);}else if(e.key==='End'){e.preventDefault();select(slides.length-1);}});
 let swipe=null,suppressClickUntil=0;
 artwork.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0)swipe={x:e.clientX,y:e.clientY,id:e.pointerId};});
 artwork.addEventListener('pointerup',e=>{if(!swipe||swipe.id!==e.pointerId)return;const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;if(Math.abs(dx)>=36&&Math.abs(dx)>Math.abs(dy)*1.3){e.preventDefault();suppressClickUntil=performance.now()+400;select(index+(dx<0?1:-1));}});
 artwork.addEventListener('pointercancel',()=>{swipe=null;});
 artwork.addEventListener('dragstart',e=>e.preventDefault());
 artwork.addEventListener('click',e=>{if(performance.now()<suppressClickUntil){e.preventDefault();e.stopPropagation();}});
 select(0,true);
}
})();
