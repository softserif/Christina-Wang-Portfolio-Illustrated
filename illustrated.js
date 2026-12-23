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
 const add=(d,a,b,scale)=>{element('path',{d,class:'thread-guide','stroke-width':scale},lineLayer);const ink=element('path',{d,class:'thread-ink','stroke-width':scale,pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':'1'},lineLayer);links.push({ink,start:a[1],end:b[1]});return ink};
 const route=(a,b,dx1,dx2,scale,around=false)=>{
   const startY=a[1],endY=b[1],gap=Math.max(12,endY-startY),startX=a[0],endX=b[0];
   if(around==='gutter'){
   const enterY=startY+Math.min(35,gap*.16),exitY=endY-Math.min(35,gap*.16);
   const d=`M ${xy(startX,startY-.6)} C ${xy(startX+dx1*18,startY+18)} ${xy(lane-12,enterY-10)} ${xy(lane,enterY)} C ${xy(lane+sway,(enterY+exitY)/2)} ${xy(lane-sway,(enterY+exitY)/2)} ${xy(lane,exitY)} C ${xy(lane-10,exitY+13)} ${xy(endX-dx2*18,endY-14)} ${xy(endX,endY+.6)}`;return add(d,a,b,scale);
   }
   if(!around){
    const d=`M ${xy(startX,startY-.6)} C ${xy(startX+dx1*Math.min(36,gap*.28),startY+gap*.32)} ${xy(endX-dx2*Math.min(36,gap*.28),endY-gap*.29)} ${xy(endX,endY+.6)}`;
    return add(d,a,b,scale);
   }
   const y1=Math.min(endY-35,work.t+22),y2=Math.max(y1+25,(mobile?endY-28:work.b-12)),span=y2-y1,n=Math.max(2,Math.round(span/200));
   let d=`M ${xy(startX,startY-.6)} C ${xy(startX+dx1*25,startY+30)} ${xy(lane-sway,y1-25)} ${xy(lane,y1)}`;
   let prevX=lane,prevY=y1;
   for(let i=1;i<=n;i++){const y=y1+span*i/n,x=lane+((i%2)?sway*.55:-sway*.55);d+=` C ${xy(prevX+(i%2?1:-1)*sway,prevY+(y-prevY)*.35)} ${xy(x+(i%2?-1:1)*sway,y-(y-prevY)*.35)} ${xy(x,y)}`;prevX=x;prevY=y;}
   d+=` C ${xy(prevX,y2+32)} ${xy(endX-dx2*30,endY-30)} ${xy(endX,endY+.6)}`;
   const ink=add(d,a,b,scale);
   // Small hand-drawn botanical offshoots grow from the actual connecting line.
   if(!mobile){const len=ink.getTotalLength();for(let i=1;i<=Math.min(4,n);i++){const target=y1+(span*i/(Math.min(4,n)+1));let lo=0,hi=len;for(let it=0;it<20;it++){const mid=(lo+hi)/2;if(ink.getPointAtLength(mid).y<target)lo=mid;else hi=mid}const p=ink.getPointAtLength((lo+hi)/2),side=i%2?1:-1;const g=element('g',{transform:`translate(${p.x} ${p.y}) scale(${side} 1)`},leafLayer);element('path',{d:'M0 0 Q 11 -11 15 -24 Q 29 -19 17 -9 Q 10 -5 0 0 M 4 -5 Q 13 -12 15 -21'},g);leaves.push({g,y:p.y-12})}}
 };
 const scale=Math.max(1.7,Math.min(3.6,hero.w/650*4.1));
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
 scenes.forEach(({path,start,end})=>path.setAttribute("stroke-dashoffset",String(1-clamp((reveal-start)/Math.max(1,end-start)))));
 links.forEach(({ink,start,end})=>{ink.setAttribute('stroke-dashoffset',String(1-clamp((reveal-start)/Math.max(1,end-start))))});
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
document.documentElement.lang='en';
})();
