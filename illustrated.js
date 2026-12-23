(() => {
'use strict';
const motion=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width: 761px)');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
let initial=performance.now(),scheduled=false;
function frame(now){scheduled=false;const load=motion.matches?1:clamp((now-initial)/1050);paintThread(load);if(load<1)request()}
function request(){if(!scheduled){scheduled=true;requestAnimationFrame(frame)}}
addEventListener('scroll',request,{passive:true});
addEventListener('resize',()=>{layoutThread();request()});
const cards=[...document.querySelectorAll('.work-card')],table=document.getElementById('work-table');let z=10,arranging=true;
cards.forEach(card=>{
 card.style.setProperty('--rot',card.dataset.turn+'deg');
 const offset={x:0,y:0};card._offset=offset;let start=null,dragged=false;
 card.addEventListener('pointerdown',e=>{if(!arranging||!desktop.matches||e.pointerType==='touch'||e.button!==0)return;start={x:e.clientX,y:e.clientY,ox:offset.x,oy:offset.y};dragged=false;card.setPointerCapture(e.pointerId)});
 card.addEventListener('pointermove',e=>{if(!start)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!dragged&&Math.hypot(dx,dy)<7)return;if(!dragged){dragged=true;card.classList.add('dragging');card.style.zIndex=++z}const boundary=table.getBoundingClientRect(),rect=card.getBoundingClientRect();const baseX=rect.left-offset.x,baseY=rect.top-offset.y;offset.x=clamp(start.ox+dx,boundary.left-baseX+2,boundary.right-baseX-rect.width-2);offset.y=clamp(start.oy+dy,boundary.top-baseY+2,boundary.bottom-baseY-rect.height-2);card.style.setProperty('--dx',offset.x+'px');card.style.setProperty('--dy',offset.y+'px')});
 const finish=()=>{start=null;card.classList.remove('dragging')};card.addEventListener('pointerup',finish);card.addEventListener('pointercancel',finish);card.addEventListener('click',e=>{if(dragged){e.preventDefault();dragged=false}});
 card.addEventListener('dragstart',e=>e.preventDefault());
});
function reset(){z=10;cards.forEach(card=>{card._offset.x=0;card._offset.y=0;card.style.removeProperty('--dx');card.style.removeProperty('--dy');card.style.removeProperty('z-index')})}const arrangeButton=document.getElementById('arrange-table'),resetButton=document.getElementById('reset-table');
function setArrange(next){arranging=next;table.classList.toggle('arrange',next);arrangeButton.setAttribute('aria-pressed',String(next));arrangeButton.textContent=next?'Return to grid':'Play with the cards ✳';resetButton.hidden=!next;reset();request()}
arrangeButton.addEventListener('click',()=>setArrange(!arranging));resetButton.addEventListener('click',reset);
// Connect exactly to the sampled pixels where the terracotta line intersects each crop.
// Paths are only drawn in the negative space between scenes; never on top of the artwork.
const svg=document.getElementById('story-thread'),lineLayer=document.getElementById('thread-connections'),leafLayer=document.getElementById('thread-leaves');
const ns='http://www.w3.org/2000/svg';
const element=(name,attrs,parent)=>{const el=document.createElementNS(ns,name);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));parent.append(el);return el};
const rect=sel=>{let r=document.querySelector(sel).getBoundingClientRect();return {l:r.left,t:r.top+scrollY,r:r.right,b:r.bottom+scrollY,w:r.width,h:r.height}};
const xy=(x,y)=>[x,y].map(v=>v.toFixed(2)).join(' ');
let links=[],leaves=[],lastLayout='';
function layoutThread(){
 const W=document.documentElement.clientWidth,H=document.documentElement.scrollHeight,mobile=W<=760;
 const hero=rect('[data-art="hero"]'),process=rect('[data-art="process"]'),lab=rect('[data-art="lab"]'),contact=rect('[data-art="contact"]'),work=rect('.work-section'),grid=rect('.work-table');
 const key=[W,H,...[hero,process,lab,contact,grid].flatMap(r=>[r.l,r.t,r.w,r.h])].map(v=>Math.round(v*10)).join(':');if(lastLayout===key)return;lastLayout=key;
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px';lineLayer.replaceChildren();leafLayer.replaceChildren();links=[];leaves=[];
 const point=(r,x,bottom)=>[r.l+(x-180)/650*r.w,bottom?r.b:r.t];
 const A=point(hero,400,true),B=point(process,400,false),C=point(process,510,true),D=point(lab,510,false),E=point(lab,570,true),F=point(contact,570,false);
 const lane=Math.min(W-13,grid.r+(mobile?22:Math.max(32,(W-grid.r)*.36)));
 const sway=mobile?8:22;
 // Deterministic, irregular pen pressure and hand jitter. Because the source curve
 // stays intact at its endpoints, the stroke always meets the original art.
 function loosen(path,seed,amplitude,step=13){
   const length=path.getTotalLength();if(length<2)return;
   const n=Math.max(6,Math.ceil(length/step)),points=[];
   for(let i=0;i<=n;i++){
     const t=i/n,l=t*length,p=path.getPointAtLength(l),a=path.getPointAtLength(Math.max(0,l-1)),b=path.getPointAtLength(Math.min(length,l+1));
     const dx=b.x-a.x,dy=b.y-a.y,m=Math.hypot(dx,dy)||1,taper=Math.min(1,i/2,(n-i)/2);
     const w=(Math.sin(l*.19+seed)*.48+Math.sin(l*.072+seed*2)*.79+Math.sin(l*.033+seed*.7)*.36)*amplitude*taper;
     points.push([p.x-dy/m*w,p.y+dx/m*w]);
   }
   let d='M '+xy(...points[0]);
   for(let i=0;i<n;i++){
     const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],e=points[Math.min(n,i+2)];
     d+=' C '+xy(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6)+' '+xy(c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6)+' '+xy(...c);
   }
   path.setAttribute('d',d);
 }
 // A lightly wobbly original sketch, rather than a smooth bezier ribbon.
 // Recalculate only after layout changes, never on scrolling.
 const add=(d,a,b,scale)=>{
   const ink=element('path',{d,class:'thread-ink','stroke-width':scale,pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':'1'},lineLayer);
   loosen(ink,links.length*7+3,mobile?1.1:1.8,mobile?10:13);
   links.push({ink,start:a[1],end:b[1]});return ink
 };
 const route=(a,b,dx1,dx2,scale,around=false)=>{
   const startY=a[1],endY=b[1],gap=Math.max(12,endY-startY),startX=a[0],endX=b[0];
   if(around==='gutter'){
     const enterY=startY+Math.min(35,gap*.16),exitY=endY-Math.min(35,gap*.16);
     const anchor=(enterY+exitY)/2;
     const d=`M ${xy(startX,startY-.6)} C ${xy(startX+dx1*18,startY+18)} ${xy(lane-12,enterY-10)} ${xy(lane,enterY)} Q ${xy(lane-14,anchor-18)} ${xy(lane-3,anchor)} Q ${xy(lane+7,anchor+17)} ${xy(lane,exitY)} C ${xy(lane-10,exitY+13)} ${xy(endX-dx2*18,endY-14)} ${xy(endX,endY+.6)}`;
     return add(d,a,b,scale);
   }
   if(!around){
     const cx=(startX+endX)/2,cy=(startY+endY)/2;
     // A single loose pencil curl only where the open space is large enough.
     const d=gap>100
       ? `M ${xy(startX,startY-.6)} C ${xy(startX-10,startY+gap*.17)} ${xy(cx-38,cy-28)} ${xy(cx-20,cy-8)} C ${xy(cx+11,cy+21)} ${xy(cx+38,cy-34)} ${xy(cx+7,cy-27)} C ${xy(cx-19,cy-19)} ${xy(cx-5,cy+13)} ${xy(cx+22,cy+25)} Q ${xy(endX+20,endY-20)} ${xy(endX,endY+.6)}`
       : `M ${xy(startX,startY-.6)} Q ${xy(cx+15,cy-10)} ${xy(cx+4,cy+3)} Q ${xy(cx-16,cy+14)} ${xy(endX,endY+.6)}`;
     return add(d,a,b,scale);
   }
   const y1=Math.min(endY-35,work.t+22),y2=Math.max(y1+25,(mobile?endY-28:work.b-12)),span=y2-y1,n=Math.max(2,Math.round(span/190));
   const gutter=Math.max(14,Math.min(41,W-lane-10,lane-grid.r-3));
   let d=`M ${xy(startX,startY-.6)} C ${xy(startX+dx1*25,startY+30)} ${xy(lane-gutter*.6,y1-18)} ${xy(lane,y1)}`;
   let prevX=lane,prevY=y1;
   const offsets=[.24,-.48,.09,.62,-.16,-.37,.32,.06],rhythm=[.82,1.18,.91,1.08,.88,1.13];
   for(let i=1;i<=n;i++){
     const nominal=y1+span*i/n;
     const y=i===n?y2:nominal+(rhythm[i%rhythm.length]-1)*Math.min(54,span/n*.38);
     const x=lane+offsets[i%offsets.length]*gutter;
     const dy=y-prevY;
     if(!mobile&&i%3===2&&dy>85){
       const cy=prevY+dy*.53,rx=Math.min(25,gutter*.72),ry=Math.min(23,dy*.15);
       d+=` Q ${xy(lane-rx,cy-ry*1.4)} ${xy(lane-2,cy)} C ${xy(lane+rx,cy+ry)} ${xy(lane+rx*1.1,cy-ry*1.6)} ${xy(lane-3,cy-ry*.8)} C ${xy(lane-rx,cy+ry*.15)} ${xy(lane+rx*.1,cy+ry*1.5)} ${xy(x,y)}`;
     }else{
       d+=` C ${xy(prevX+offsets[(i+2)%offsets.length]*gutter,prevY+dy*.28)} ${xy(x+offsets[(i+4)%offsets.length]*gutter,y-dy*.42)} ${xy(x,y)}`;
     }
     prevX=x;prevY=y;
   }
   d+=` C ${xy(prevX+gutter*.15,y2+32)} ${xy(endX-dx2*30,endY-30)} ${xy(endX,endY+.6)}`;
   const ink=add(d,a,b,scale);
   // Small hand-drawn botanical offshoots grow from the actual connecting line.
   if(!mobile){const len=ink.getTotalLength();for(let i=1;i<=Math.min(4,n);i++){const target=y1+(span*i/(Math.min(4,n)+1));let closest=Infinity,p=ink.getPointAtLength(0);for(let s=0;s<=len;s+=5){const q=ink.getPointAtLength(s),d=Math.abs(q.y-target);if(d<closest){p=q;closest=d}}const side=i%2?1:-1;const g=element('g',{transform:`translate(${p.x} ${p.y}) scale(${side} 1)`},leafLayer);element('path',{d:'M0 0 Q 11 -11 15 -24 Q 29 -19 17 -9 Q 10 -5 0 0 M 4 -5 Q 13 -12 15 -21'},g);leaves.push({g,y:p.y-12})}}
 };
 const scale=Math.max(1.6,Math.min(3.25,hero.w/650*3.6));
 route(A,B,0,0,scale,mobile?'gutter':false);
 route(C,D,-.8,-.65,scale,true);
 route(E,F,.8,.8,scale,mobile?'gutter':false);
}
function paintThread(load){
 if(!links.length)layoutThread();
 const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);
 // Map the whole ink journey to actual scroll position, not time or direction.
 // At the top all strokes are hidden; scrolling backwards rewinds every segment.
 const scenes=[...document.querySelectorAll(".scene-thread")].map(path=>{
   const art=path.ownerSVGElement,r=art.getBoundingClientRect(),vb=art.viewBox.baseVal,b=path.getBBox();
   return {path,start:r.top+scrollY+(b.y-vb.y)/vb.height*r.height,end:r.top+scrollY+(b.y+b.height-vb.y)/vb.height*r.height};
 });
 const first=scenes[0]?.start??0,last=scenes.at(-1)?.end??document.documentElement.scrollHeight;
 const progress=max>0?clamp(scrollY/max):0;
 const reveal=motion.matches||scrollY>=max-1?Infinity:first+(last-first)*progress;
 const inkProgress=(path,start,end)=>{
   const p=clamp((reveal-start)/Math.max(1,end-start));
   path.setAttribute('stroke-dashoffset',String(1-p));
   path.classList.toggle('is-ink-hidden',p<=0);
 };
 scenes.forEach(({path,start,end})=>inkProgress(path,start,end));
 links.forEach(({ink,start,end})=>inkProgress(ink,start,end));
 leaves.forEach(({g,y})=>g.classList.toggle('grown',reveal>=y));
 updateBloomProgress(max);
}
const progressButton=document.getElementById('bloom-progress'),petals=[...progressButton.querySelectorAll('.progress-petal')];
function updateBloomProgress(max){const progress=max>0?clamp(scrollY/max):0,visible=scrollY>innerHeight*.55;progressButton.hidden=!visible;progressButton.classList.toggle('is-visible',visible);petals.forEach((p,i)=>p.classList.toggle('is-grown',progress*petals.length>=i+.55))}
progressButton.addEventListener('click',()=>scrollTo({top:0,behavior:motion.matches?'instant':'smooth'}));
document.querySelectorAll('.story-flower').forEach(blossom=>{let bloomTimer;blossom.addEventListener('click',()=>{clearTimeout(bloomTimer);blossom.classList.remove('is-blooming');void blossom.offsetWidth;blossom.classList.add('is-blooming');bloomTimer=setTimeout(()=>blossom.classList.remove('is-blooming'),800)})});
const labFlower=document.getElementById('pixel-lab');
labFlower.addEventListener('click',()=>{const lit=labFlower.getAttribute('aria-pressed')!=='true';labFlower.setAttribute('aria-pressed',String(lit));labFlower.classList.toggle('is-lit',lit)});
if(!motion.matches&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-seen');observer.unobserve(e.target)}}),{threshold:.13});cards.forEach(card=>{card.classList.add('reveal-card');observer.observe(card)})}
layoutThread();request();
if(document.fonts)document.fonts.ready.then(()=>{layoutThread();request()});
const ro=new ResizeObserver(()=>{layoutThread();request()});ro.observe(document.querySelector('main'));ro.observe(document.querySelector('footer'));
// The three Higgsfield loops share the illustration's coordinate system.
document.querySelectorAll('.scene-loop').forEach(video=>{
 const layer=video.closest('foreignObject');
 video.muted=true;video.loop=true;video.playsInline=true;
 video.playbackRate=Number(video.dataset.speed||1);
 video.addEventListener('playing',()=>layer.classList.add('is-video-ready'));
 video.addEventListener('error',()=>layer.classList.remove('is-video-ready'));
 let visible=false;
 const refresh=()=>{
  if(visible&&!motion.matches&&!document.hidden)video.play().catch(()=>layer.classList.remove('is-video-ready'));
  else{video.pause();if(motion.matches)layer.classList.remove('is-video-ready')}
 };
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;refresh()},{threshold:.12});
  io.observe(video.closest('svg'));
 }else{visible=true;refresh()}
 motion.addEventListener('change',refresh);
 document.addEventListener('visibilitychange',refresh);
});
// The scattered pixel flowers invite little discoveries across the story.
document.querySelectorAll('.pixel-discovery').forEach(button=>{
 button.addEventListener('click',()=>{
  const lit=button.getAttribute('aria-pressed')!=='true';
  button.setAttribute('aria-pressed',String(lit));
  button.classList.toggle('is-lit',lit);
  button.title=lit?'Glowing flower — click to dim':'Light me up!';
 });
});
document.documentElement.lang='en';
})();
