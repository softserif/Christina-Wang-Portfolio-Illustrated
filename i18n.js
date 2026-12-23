// This illustrated edition is intentionally English-only.
// Do not write shared localStorage settings: the original portfolio is bilingual.
(() => {
  'use strict';
  document.documentElement.lang = 'en';
  const removeSwitcher = () => {
    document.querySelectorAll('#cw-language-switch').forEach(el => el.remove());
    document.documentElement.lang = 'en';
  };
  removeSwitcher();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', removeSwitcher, {once:true});
})();

(() => {const root=document.documentElement;if(!matchMedia("(pointer:fine) and (hover:hover)").matches)return;root.classList.add("flower-cursor");let timer;document.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;root.classList.add("cursor-lit");clearTimeout(timer);timer=setTimeout(()=>root.classList.remove("cursor-lit"),650)},{passive:true});addEventListener("blur",()=>root.classList.remove("cursor-lit"));})();

// A tactile pixel-flower click: warm, expressive bursts and a sparse magic dust trail.
// All effects are on a noninteractive overlay and do not alter layout or intercept clicks.
(() => {
 'use strict';
 const noMotion=matchMedia('(prefers-reduced-motion: reduce)');
 if(noMotion.matches)return;
 const overlay=document.createElement('div');
 overlay.id='cw-magic-overlay';overlay.setAttribute('aria-hidden','true');
 document.body.append(overlay);
 const colors=['#e8ab32','#cf8c26','#f8ce56','#d27752','#e6b23c'];
 const make=(type,props,parent=overlay)=>{
  const node=document.createElement('span');node.className=type;
  Object.entries(props).forEach(([name,value])=>node.style.setProperty(name,value));
  parent.append(node);return node;
 };
 const removeSoon=(el,delay)=>setTimeout(()=>el.remove(),delay);
 const spots=[[5,11],[13,23],[18,39],[26,9],[35,25],[43,14],[53,8],[61,22],[72,12],[81,27],[90,12],[96,33],[92,51],[85,67],[95,81],[75,80],[64,92],[54,73],[46,88],[37,61],[28,88],[21,73],[11,58],[5,88]];
 if(document.body.classList.contains('sketch-home')){
  spots.forEach(([x,y],i)=>make('cw-ambient-star',{
   '--x':x+'%','--y':y+'%','--s':(8+(i%4)*2)+'px','--delay':(-i*.39)+'s',
   '--duration':(2.6+(i%5)*.49)+'s','--color':colors[i%colors.length]
  }));
 }
 function burst(x,y){
  // A brief halo under the native pixel cursor and crisp geometric stars.
  const b=make('cw-click-burst',{'--x':x+'px','--y':y+'px'});
  make('cw-cursor-halo',{},b);
  make('cw-cursor-ring',{},b);
  make('cw-cursor-ring cw-cursor-ring-second',{},b);
  for(let i=0;i<18;i++){
   const a=Math.PI*2*i/18+(i%2?.08:-.09),r=44+(i%4)*13;
   make('cw-click-pixel',{
    '--dx':(Math.cos(a)*r).toFixed(1)+'px',
    '--dy':(Math.sin(a)*r).toFixed(1)+'px',
    '--s':(8+(i%4)*2)+'px','--color':colors[i%colors.length],
    '--delay':(i%3*32)+'ms','--turn':(i%2?45:0)+'deg'
   },b);
  }
  removeSoon(b,1100);
 }
 let lastX=-100,lastY=-100,lastTime=0;
 document.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button===0&&!noMotion.matches)burst(e.clientX,e.clientY);
 },{passive:true,capture:true});
 document.addEventListener('click',e=>{
  if(!matchMedia('(pointer:fine)').matches&&e.detail&& !noMotion.matches)burst(e.clientX,e.clientY);
 },{passive:true});
 document.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||e.buttons||noMotion.matches)return;
  const now=performance.now();
  if(now-lastTime<64||Math.hypot(e.clientX-lastX,e.clientY-lastY)<26)return;
  lastX=e.clientX;lastY=e.clientY;lastTime=now;
  const node=make('cw-trail-star',{'--x':(e.clientX+8)+'px','--y':(e.clientY+12)+'px','--s':(7+Math.round(Math.random()*4))+'px','--color':colors[Math.floor(Math.random()*colors.length)]});
  removeSoon(node,640);
 },{passive:true});
 noMotion.addEventListener('change',e=>{overlay.hidden=e.matches});
})();
