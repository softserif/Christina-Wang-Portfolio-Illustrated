(() => {
'use strict';
const motion=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width: 761px)');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
let initial=performance.now(),scheduled=false;
function frame(now){scheduled=false;const load=motion.matches?1:clamp((now-initial)/1050);paintThread(load);if(load<1)request()}
function request(){if(!scheduled){scheduled=true;requestAnimationFrame(frame)}}
addEventListener('scroll',request,{passive:true});
addEventListener('resize',()=>{layoutThread();request()});
const cards=[...document.querySelectorAll('.work-card')],table=document.getElementById('work-table');let z=10,arranging=false;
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
arrangeButton.addEventListener('click',()=>setArrange(!arranging));resetButton.addEventListener('click',reset);desktop.addEventListener('change',()=>setArrange(false));
// The hero contains the original copper vector contours. The page-wide path
// visually meets both ends of that drawing, and then continues across each chapter.
const svg=document.getElementById('story-thread'), guide=document.getElementById('thread-guide'),
 trace=document.getElementById('thread-ink'),tip=document.getElementById('thread-tip');
const crop=document.getElementById('thread-mask-art'),maskBase=document.getElementById('thread-mask-base'),mask=document.getElementById('thread-art-mask'),heroArt=document.querySelector('.hero-artwork');
let length=0,samples=[],geometry='',heroBounds=null;
const rect=selector=>{const r=document.querySelector(selector).getBoundingClientRect();return {l:r.left,t:r.top+scrollY,r:r.right,b:r.bottom+scrollY,w:r.width,h:r.height}};
const at=(r,x,y)=>[r.l+r.w*x,r.t+r.h*y];
function layoutThread(){
 const W=document.documentElement.clientWidth,H=document.documentElement.scrollHeight,mobile=W<=760;
 const hero=rect('[data-art="hero"]'),process=rect('[data-art="process"]'),work=rect('.work-section'),table=rect('.work-table'),lab=rect('[data-art="lab"]'),contact=rect('[data-art="contact"]'),footer=rect('footer'),chapter=rect('.chapter'),contactSection=rect('.contact');
 heroBounds=hero;
 const left=Math.max(9,Math.min(46,rect('.hero-copy').l-15)),right=W-left;
 const entry=at(hero,1,.142), exit=at(hero,1,.925);
 const f=at(process,.07,.75),g=at(process,.42,.89),h=at(process,.92,.77);
 const k=at(lab,.91,.18),l=at(lab,.93,.76),n=at(lab,.19,.86);
 const o=at(contact,.12,.80),q=at(contact,.52,.88),r=at(contact,.95,.77);
 const fmt=v=>Math.round(v*10)/10,xy=a=>a.map(fmt).join(' '),parts=[];
 const M=a=>parts.push('M '+xy(a)),L=a=>parts.push('L '+xy(a)),C=(a,b,c)=>parts.push('C '+[a,b,c].map(xy).join(' '));
 M([right,0]);C([right,hero.t*.50],[entry[0]+30,entry[1]-27],entry);
 // Hide this portion underneath the illustration. Its two visible edges meet
 // the actual traced terracotta ink inside the hero.
 C(at(hero,.70,.18),at(hero,.56,.66),exit);
 const gap=chapter.t+5;
 C([exit[0]+25,exit[1]+15],[right,gap-22],[right,gap]);
 if(mobile){
   C([right,process.t-14],[right,process.t+process.h*.60],h);
   C(at(process,.83,.96),at(process,.2,.97),f);
   C(at(process,.20,.93),at(process,.31,.92),g);
   C(at(process,.65,.98),at(process,.83,.93),h);
 }else{
   C([right,gap+15],[left,gap-8],[left,gap+24]);
   C([left,process.t+25],[left,process.t+process.h*.65],f);
   C(at(process,.17,.91),at(process,.28,.95),g);
   C(at(process,.65,.94),at(process,.85,.88),h);
 }
 const workEntry=work.t+12,workExit=work.b-15,chapterGap=chapter.b-19;
 C([h[0]+22,h[1]+20],[h[0]+35,chapterGap],[h[0]+65,chapterGap]);
 C([W*.74,chapterGap],[right,chapterGap],[right,workEntry]);
 C([right,table.t-18],[right,table.t+18],[right,table.t+50]);
 L([right,workExit-22]);C([right,workExit],[right-10,workExit+8],[right-24,workExit+8]);
 C([right-4,workExit+38],at(lab,.98,.07),k);
 // The copper line curls around the cat's digital world and returns to the next illustration.
 C(at(lab,.99,.27),at(lab,1,.62),l);
 C(at(lab,.90,.89),at(lab,.43,.93),n);
 const between=contactSection.t-10;
 if(mobile){C([left,between-25],[left,between-16],[left,between]);L([left,contact.t+contact.h*.50]);C([left,contact.t+contact.h*.66],at(contact,.02,.76),o)}
 else{C([n[0]-24,between],[left,between-20],[left,between]);C([left,contact.t+2],[left,contact.t+contact.h*.64],o)}
 C(at(contact,.21,.94),at(contact,.38,.95),q);
 C(at(contact,.73,.92),at(contact,.90,.86),r);
 const contactGap=contactSection.b-17;
 C([r[0]+26,r[1]+16],[r[0]+18,contactGap],[r[0]+50,contactGap]);
 C([W*.72,contactGap],[right,contactGap-4],[right,contactGap+14]);
 C([right,footer.t+28],[right,footer.b-20],[right-38,footer.b-20]);
 const finish=[right-38,footer.b-20];
 C([finish[0]-19,finish[1]+2],[finish[0]-25,finish[1]-17],[finish[0]-11,finish[1]-20]);
 C([finish[0]+9,finish[1]-24],[finish[0]+18,finish[1]+1],[finish[0]+30,finish[1]+1]);
 const path=parts.join(' '),key=W+'x'+H+':'+path;
 if(key===geometry)return;geometry=key;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.style.height=H+'px';
 const setRect=(el,x,y,w,h)=>{for(const [k,v] of Object.entries({x,y,width:w,height:h}))el.setAttribute(k,v)};
 setRect(mask,0,0,W,H);setRect(maskBase,0,0,W,H);setRect(crop,hero.l,hero.t,hero.w,hero.h);
 guide.setAttribute('d',path);trace.setAttribute('d',path);length=trace.getTotalLength();
 samples=[];for(let i=0;i<=440;i++){const point=trace.getPointAtLength(length*i/440);samples.push({l:length*i/440,y:point.y})}
 trace.style.strokeDasharray=length+' '+length;
}
function paintThread(load){
 if(!length)layoutThread();const max=document.documentElement.scrollHeight-innerHeight;
 const reveal=motion.matches||scrollY>=max-4?Infinity:scrollY+innerHeight*(.58+.36*load);
 let pos=length;
 for(let i=1;i<samples.length;i++){if(samples[i].y>reveal&&samples[i-1].y<=reveal){const a=samples[i-1],b=samples[i];pos=a.l+(b.l-a.l)*clamp((reveal-a.y)/Math.max(1,b.y-a.y));break}}
 trace.style.strokeDashoffset=String(Math.max(0,length-pos));const point=trace.getPointAtLength(pos);
 tip.setAttribute("transform","translate("+point.x+" "+point.y+")");
 let h=heroBounds;const inside=point.x>h.l&&point.x<h.r&&point.y>h.t&&point.y<h.b;tip.style.opacity=inside?'0':'1';
 const progress=clamp((reveal-h.t)/Math.max(1,h.h));
 heroArt.style.setProperty("--art-remaining",((1-progress)*100).toFixed(2)+"%");updateBloomProgress(max);
}
const progressButton=document.getElementById('bloom-progress'),petals=[...progressButton.querySelectorAll('.progress-petal')];
function updateBloomProgress(max){const progress=max>0?clamp(scrollY/max):0,visible=scrollY>innerHeight*.55;progressButton.hidden=!visible;progressButton.classList.toggle('is-visible',visible);petals.forEach((p,i)=>p.classList.toggle('is-grown',progress*petals.length>=i+.55))}
progressButton.addEventListener('click',()=>scrollTo({top:0,behavior:motion.matches?'instant':'smooth'}));
const blossom=document.getElementById('hero-blossom');let bloomTimer;
blossom.addEventListener('click',()=>{clearTimeout(bloomTimer);blossom.classList.remove('is-blooming');void blossom.offsetWidth;blossom.classList.add('is-blooming');bloomTimer=setTimeout(()=>blossom.classList.remove('is-blooming'),800)});
const labFlower=document.getElementById('pixel-lab');
labFlower.addEventListener('click',()=>{const lit=labFlower.getAttribute('aria-pressed')!=='true';labFlower.setAttribute('aria-pressed',String(lit));labFlower.classList.toggle('is-lit',lit)});
if(!motion.matches&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-seen');observer.unobserve(e.target)}}),{threshold:.13});cards.forEach(card=>{card.classList.add('reveal-card');observer.observe(card)})}
layoutThread();request();
if(document.fonts)document.fonts.ready.then(()=>{layoutThread();request()});
const ro=new ResizeObserver(()=>{layoutThread();request()});ro.observe(document.querySelector('main'));ro.observe(document.querySelector('footer'));
document.documentElement.lang='en';
})();
