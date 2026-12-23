(() => {
'use strict';
const ink='#254539', accent='#ce683e', soft='#8d9f79', paper='#f8f3e7', yellow='#e5b75b';
const motion=matchMedia('(prefers-reduced-motion: reduce)'), desktop=matchMedia('(min-width: 761px)');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const p=(x,y)=>[x,y];
// Hand-built curves, drawn progressively along the user's scroll. Every motif
// is an original representation of Christina's portfolio and design process.
function artist(ctx) {
 const line=(pts,color=ink,progress=1,width=3)=>{if(pts.length<2||progress<=0)return;let len=0,ls=[];for(let i=1;i<pts.length;i++){let d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);ls.push(d);len+=d}let remaining=len*clamp(progress);ctx.beginPath();ctx.moveTo(...pts[0]);for(let i=1;i<pts.length;i++){let d=ls[i-1];if(remaining>=d){ctx.lineTo(...pts[i]);remaining-=d}else{let a=remaining/d;ctx.lineTo(pts[i-1][0]+(pts[i][0]-pts[i-1][0])*a,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*a);break}}ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()};
 const poly=(pts,fill,stroke=ink,w=3)=>{ctx.beginPath();ctx.moveTo(...pts[0]);pts.slice(1).forEach(q=>ctx.lineTo(...q));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.lineJoin='round';ctx.stroke()}};
 const bez=(a,b,c,d,n=36)=>Array.from({length:n+1},(_,i)=>{let t=i/n,u=1-t;return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]});
 const curve=(a,b,c,d,color=ink,prog=1,w=3)=>line(bez(a,b,c,d),color,prog,w);
 const ellipse=(x,y,rx,ry,rotation=0,fill=null,stroke=ink,w=3)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}};
 const star=(x,y,s,color=accent)=>{line([p(x-s,y),p(x+s,y)],color,1,3);line([p(x,y-s),p(x,y+s)],color,1,3);line([p(x-s*.6,y-s*.6),p(x+s*.6,y+s*.6)],color,1,2.5);line([p(x+s*.6,y-s*.6),p(x-s*.6,y+s*.6)],color,1,2.5)};
 function flower(x,y,s,progress=1){ for(let i=0;i<6;i++){let t=i*Math.PI/3+.1;let grow=clamp(progress*1.5-i*.08);if(grow>0)ellipse(x+Math.cos(t)*s*.57*grow,y+Math.sin(t)*s*.57*grow,s*.49*grow,s*.27*grow,t,i%2===0?'#e7b567':'#dba58a',ink,2.3)}ellipse(x,y,s*.25*progress,s*.25*progress,0,paper,ink,2.4)}
 function book(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);poly([p(-142,-15),p(-5,8),p(137,-22),p(152,130),p(2,154),p(-156,121)],'#b9c6a5');poly([p(-136,-30),p(-5,-2),p(133,-40),p(140,109),p(0,139),p(-145,105)],'#fffdf3');curve(p(0,139),p(-34,114),p(-100,104),p(-145,105),ink,1,2.4);curve(p(0,139),p(40,112),p(94,103),p(140,109),ink,1,2.4);line([p(-5,-2),p(0,139)],ink,1,2.4);for(let i=0;i<5;i++){curve(p(-119,3+i*17),p(-82,5+i*17),p(-52,15+i*17),p(-21,23+i*17),soft,1,1.8);curve(p(18,22+i*17),p(54,12+i*17),p(83,3+i*17),p(111,1+i*17),soft,1,1.8)}ctx.restore()}
 function pencil(x,y,rot,s=1){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);poly([p(-12,-95),p(12,-95),p(12,91),p(0,113),p(-12,91)],yellow);poly([p(-12,91),p(12,91),p(0,113)],paper);poly([p(-5,104),p(5,104),p(0,113)],ink);line([p(-12,-72),p(12,-72)],ink,1,2);line([p(0,-72),p(0,83)],accent,1,1.5);ctx.restore()}
 function window(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);poly([p(-103,-76),p(104,-76),p(104,76),p(-103,76)],'#fffdf3');poly([p(-103,-76),p(104,-76),p(104,-49),p(-103,-49)],'#b9c6a5');for(let i=0;i<3;i++)ellipse(-89+i*14,-62,3,3,0,ink,null);curve(p(-72,21),p(-29,-21),p(14,77),p(69,-15),accent,1,3);star(54,11,12,ink);ctx.restore()}
 return {line,curve,poly,ellipse,star,flower,book,pencil,window,bez};
}
const arts=[...document.querySelectorAll('canvas[data-art]')];let initial=performance.now(),last=0,scheduled=false;
function render(canvas,t,load){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);
 const a=artist(ctx),{line,curve,poly,ellipse,star,flower,book,pencil,window}=a;
 if(canvas.dataset.art==='hero'){
  // Paper shadow, open book, growth from an idea and a pencil that traces the arc.
  ellipse(360,523,215,25,-.035,'#d5d2bf85',null);
  ctx.save();ctx.translate(0,-16*t);book(342,328,1.30);ctx.restore();
  curve(p(337,352),p(225,228),p(425,224),p(356,96),ink,clamp(.32+load*.7+t*.5),4);
  curve(p(346,260),p(343,211),p(295,199),p(255,220),ink,clamp(load*1.3+t),3);
  curve(p(255,220),p(270,271),p(312,272),p(346,260),ink,load,3);
  curve(p(357,181),p(400,150),p(448,175),p(459,137),ink,clamp(load),3);
  curve(p(459,137),p(399,114),p(370,134),p(357,181),ink,clamp(load),3);
  flower(349,97,61,clamp(.35+load*.65+t));
  pencil(553+15*t,283-50*t,.62+.2*t,.95);
  curve(p(565,374),p(620,444),p(575,523),p(482,557),accent,clamp(.2+load*.5+t*.6),3);
  star(141,198,16,accent);star(520,126,12,soft);star(203,76,10,ink);
  for(let i=0;i<4;i++){let x=124+i*15;line([p(x,460+i*2),p(x+18,451+i*2)],soft,1,1.7)}
 }else if(canvas.dataset.art==='process'){
  let q=clamp(t*1.5+.16);curve(p(32,243),p(148,100),p(241,333),p(355,235),accent,q,3.2);curve(p(355,235),p(449,149),p(527,318),p(687,163),accent,clamp((q-.35)*1.6),3.2);
  ctx.save();ctx.translate(0,-13*q);flower(135,177,64,q);line([p(135,228),p(135,316)],ink,1,3);ellipse(135,315,42,10,0,null,ink,3);ctx.restore();
  book(346,185,.66);window(555,192,.74);star(322,88,10);star(619,80,13,soft);
 }else if(canvas.dataset.art==='lab'){
  window(300,195,1.55);star(119,86,24);star(518,118,15,soft);curve(p(84,294),p(147,355),p(422,362),p(514,264),accent,clamp(t*1.3+.12),3);
  ctx.save();ctx.translate(465-68*t,245-18*t);ctx.rotate(-.13);poly([p(0,0),p(58,38),p(32,40),p(40,67),p(27,71),p(19,44),p(0,61)],paper,ink,3);ctx.restore();
 }else{
  ctx.save();ctx.translate(250,174);ctx.rotate(-.08);poly([p(-130,-60),p(130,-60),p(130,83),p(-130,83)],'#e0c8a2');poly([p(-130,-60),p(0,35),p(130,-60)],'#fffaf0');line([p(-130,83),p(-31,9)],ink,1,2);line([p(130,83),p(31,9)],ink,1,2);ctx.restore();
  flower(252,77-20*t,42,clamp(.4+t));star(410,64,14);curve(p(55,222),p(70,280),p(177,300),p(205,286),accent,clamp(t+.2),3);
 }
}
function frame(now){scheduled=false;const viewport=innerHeight;let load=motion.matches?1:clamp((now-initial)/1100);for(let c of arts){let r=c.getBoundingClientRect();let t=motion.matches?1:clamp((viewport-r.top)/(viewport+r.height*.45));render(c,t,load)}let max=document.documentElement.scrollHeight-innerHeight;document.getElementById('scroll-progress').style.transform='scaleX('+(max>0?scrollY/max:0)+')';if(load<1)request()}
function request(){if(!scheduled){scheduled=true;requestAnimationFrame(frame)}}addEventListener('scroll',request,{passive:true});addEventListener('resize',request);request();
const cards=[...document.querySelectorAll('.work-card')],table=document.getElementById('work-table');let z=10;
cards.forEach(card=>{
 card.style.setProperty('--rot',card.dataset.turn+'deg');
 const offset={x:0,y:0};card._offset=offset;let start=null,dragged=false;
 card.addEventListener('pointerdown',e=>{if(!desktop.matches||e.pointerType==='touch'||e.button!==0)return;start={x:e.clientX,y:e.clientY,ox:offset.x,oy:offset.y};dragged=false;card.setPointerCapture(e.pointerId)});
 card.addEventListener('pointermove',e=>{if(!start)return;let dx=e.clientX-start.x,dy=e.clientY-start.y;if(!dragged&&Math.hypot(dx,dy)<7)return;if(!dragged){dragged=true;card.classList.add('dragging');card.style.zIndex=++z}const boundary=table.getBoundingClientRect(),rect=card.getBoundingClientRect();const baseX=rect.left-offset.x,baseY=rect.top-offset.y;offset.x=clamp(start.ox+dx,boundary.left-baseX+2,boundary.right-baseX-rect.width-2);offset.y=clamp(start.oy+dy,boundary.top-baseY+2,boundary.bottom-baseY-rect.height-2);card.style.setProperty('--dx',offset.x+'px');card.style.setProperty('--dy',offset.y+'px')});
 const finish=()=>{start=null;card.classList.remove('dragging')};card.addEventListener('pointerup',finish);card.addEventListener('pointercancel',finish);card.addEventListener('click',e=>{if(dragged){e.preventDefault();dragged=false}});
 card.addEventListener('dragstart',e=>e.preventDefault());
});
function reset(){z=10;cards.forEach(card=>{card._offset.x=0;card._offset.y=0;card.style.removeProperty('--dx');card.style.removeProperty('--dy');card.style.removeProperty('z-index')})}document.getElementById('reset-table').addEventListener('click',reset);desktop.addEventListener('change',reset);
// Share the existing portfolio language preference without running its text-node translator on this custom homepage.
const labels=[...document.querySelectorAll('[data-ko]')].map(el=>({el,en:el.innerHTML,ko:el.dataset.ko}));
let previous;
function localize(){let language=document.documentElement.lang.toLowerCase().startsWith('ko')?'ko':'en';if(previous===language)return;previous=language;labels.forEach(({el,en,ko})=>{el.innerHTML=language==='ko'?ko:en});document.title=language==='ko'?'디자인 포트폴리오 — Working Sketchbook':'Christina Wang — The Working Sketchbook';request()}
const key='cw-portfolio-language-v1';const requested=new URLSearchParams(location.search).get('lang');let lang='en';try{if(localStorage.getItem(key)==='ko')lang='ko'}catch(_){}if(requested==='en'||requested==='ko')lang=requested;function setLang(l){document.documentElement.lang=l;try{localStorage.setItem(key,l)}catch(_){}document.querySelectorAll('#cw-language-switch button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===l)));if(requested){const url=new URL(location.href);url.searchParams.set('lang',l);history.replaceState(history.state,'',url)}localize()}document.querySelectorAll('#cw-language-switch button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.language)));setLang(lang);
})();
