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
// Scroll reveals a saturated copy of the original copper thread through a mask.
// No independent graphic is drawn over the garden: the visible pixels come from the artwork.
const threadPaths=[...document.querySelectorAll('.garden-thread')];
let threadLengths=[],threadTotal=0;
function layoutThread(){
 threadLengths=threadPaths.map(path=>path.getTotalLength());
 threadTotal=threadLengths.reduce((a,b)=>a+b,0);
 threadPaths.forEach((path,i)=>{const len=threadLengths[i];path.style.strokeDasharray=len+' '+len;path.style.strokeDashoffset=String(len)});
}
function paintThread(load){
 const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);
 const progress=motion.matches?1:max>0?clamp(scrollY/max):0;
 let remaining=progress*threadTotal;
 threadPaths.forEach((path,i)=>{const len=threadLengths[i]||0,visible=clamp(remaining,0,len);path.style.strokeDashoffset=String(len-visible);path.style.visibility=visible>0?'visible':'hidden';remaining-=len;});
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
const ro=new ResizeObserver(request);ro.observe(document.querySelector('main'));ro.observe(document.querySelector('footer'));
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
