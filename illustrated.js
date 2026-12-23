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
  // A modular flower-desk plan, book, and digital window, united by the copper thread.
  ctx.save();
  ellipse(349,510,215,24,-.025,'#d5d2bf72',null);
  book(298,352,1.05);
  window(496,307,.88);
  ctx.save();ctx.translate(359,160);ctx.rotate(t*.35);
  for(let i=0;i<6;i++){
   const ang=i*Math.PI/3;ctx.save();ctx.rotate(ang);
   poly([p(31,-18),p(107,-45),p(140,0),p(107,45),p(31,18)],i%2?'#e7c6a9':'#b9c6a5',ink,2.4);
   line([p(46,0),p(122,0)],soft,1,1.5);
   ellipse(101,-18,5,5,0,paper,ink,1.4);ellipse(101,18,5,5,0,paper,ink,1.4);
   ctx.restore()
  }
  ellipse(0,0,30,30,0,paper,ink,2.5);star(0,0,11,accent);
  ctx.restore();
  pencil(576,439,.85,.75);
  star(130,180,13,accent);star(541,100,10,soft);
  for(let i=0;i<6;i++){let x=135+i*17;line([p(x,538+i%2*5),p(x+8,538+i%2*5)],soft,1,1.6)}
  ctx.restore();
 }else if(canvas.dataset.art==='process'){
  let q=clamp(t*1.5+.16);
  ctx.save();ctx.translate(0,-13*q);flower(135,177,64,q);line([p(135,228),p(135,316)],ink,1,3);ellipse(135,315,42,10,0,null,ink,3);ctx.restore();
  book(346,185,.66);window(555,192,.74);star(322,88,10);star(619,80,13,soft);
 }else if(canvas.dataset.art==='lab'){
  window(300,195,1.55);star(119,86,24);star(518,118,15,soft);
  ctx.save();ctx.translate(465-68*t,245-18*t);ctx.rotate(-.13);poly([p(0,0),p(58,38),p(32,40),p(40,67),p(27,71),p(19,44),p(0,61)],paper,ink,3);ctx.restore();
 }else{
  ctx.save();ctx.translate(250,174);ctx.rotate(-.08);poly([p(-130,-60),p(130,-60),p(130,83),p(-130,83)],'#e0c8a2');poly([p(-130,-60),p(0,35),p(130,-60)],'#fffaf0');line([p(-130,83),p(-31,9)],ink,1,2);line([p(130,83),p(31,9)],ink,1,2);ctx.restore();
  flower(252,77-20*t,42,clamp(.4+t));star(410,64,14);
 }
}
function frame(now){scheduled=false;const viewport=innerHeight;let load=motion.matches?1:clamp((now-initial)/1100);for(let c of arts){let r=c.getBoundingClientRect();if(r.bottom < -120 || r.top > viewport+180) continue;let t=motion.matches?1:clamp((viewport-r.top)/(viewport+r.height*.45));render(c,t,load)}paintThread(load);if(load<1)request()}
function request(){if(!scheduled){scheduled=true;requestAnimationFrame(frame)}}addEventListener('scroll',request,{passive:true});addEventListener('resize',()=>{layoutThread();request()});request();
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
// The route is a single continuous SVG path, calculated from the actual
// responsive illustration and section positions. No fixed viewport artwork.
const svg=document.getElementById('story-thread'), guide=document.getElementById('thread-guide'),
 trace=document.getElementById('thread-ink'), tip=document.getElementById('thread-tip');
let length=0, samples=[], geometry='';
const rect=selector=>{const r=document.querySelector(selector).getBoundingClientRect();return {l:r.left,t:r.top+scrollY,r:r.right,b:r.bottom+scrollY,w:r.width,h:r.height}};
const at=(r,x,y)=>[r.l+r.w*x,r.t+r.h*y];
function layoutThread(){
 const W=document.documentElement.clientWidth,H=document.documentElement.scrollHeight,mobile=W<=760;
 const hero=rect('[data-art="hero"]'),process=rect('[data-art="process"]'),work=rect('.work-section'),table=rect('.work-table'),lab=rect('[data-art="lab"]'),contact=rect('[data-art="contact"]'),footer=rect('footer'),chapter=rect('.chapter'),contactSection=rect('.contact');
 const left=Math.max(9,Math.min(48,rect('.hero-copy').l-15)),right=W-left;
 const b=at(hero,.86,.08), c=at(hero,.95,.34), d=at(hero,.87,.75), pen=at(hero,.711,.762), e=at(hero,.59,.91);
 const f=at(process,.08,.67), g=at(process,.43,.87), h=at(process,.96,.70);
 const k=at(lab,.88,.17), l=at(lab,.82,.72), n=at(lab,.20,.84);
 const o=at(contact,.08,.67), q=at(contact,.45,.84), r=at(contact,.86,.70);
 const fmt=(v)=>Math.round(v*10)/10, xy=(a)=>a.map(fmt).join(' ');
 const parts=[];const M=(a)=>parts.push('M '+xy(a)),L=(a)=>parts.push('L '+xy(a)),C=(a,b,c)=>parts.push('C '+[a,b,c].map(xy).join(' '));
 M([right,0]);C([right,hero.t*.65],at(hero,.96,-.015),b);
 C(at(hero,.78,.19),at(hero,.97,.23),c);C(at(hero,.95,.48),at(hero,.99,.65),d);
 C(at(hero,.82,.82),at(hero,.75,.84),pen);
 C(at(hero,.68,.70),at(hero,.49,.85),e);
 // Route through the open gap between sections rather than across the copy.
 const gap=Math.max(hero.b+8,chapter.t-15);
 C([e[0]-35,gap],[right,gap-18],[right,gap]);
 if(mobile){
  C([right,process.t-15],[right,process.t-8],at(process,.98,.75));
  C(at(process,.88,.98),at(process,.25,.99),f);
  C(at(process,.18,.88),at(process,.34,.94),g);
  C(at(process,.67,.95),at(process,.89,.86),h);
 }else{
  C([right,gap+20],[left,chapter.t+12],[left,chapter.t+28]);
  C([left,process.t+10],[left,process.t+process.h*.55],f);
  C(at(process,.17,.92),at(process,.29,.92),g);
  C(at(process,.64,.99),at(process,.89,.92),h);
 }
 // Through the project exhibition, use the gutters; keep artwork unobscured.
 const workEntry=work.t+12,workExit=work.b-15;
 const chapterGap=chapter.b-24;
 C([h[0]+22,h[1]+32],[h[0]+30,chapterGap],[h[0]+65,chapterGap]);
 C([W*.74,chapterGap+1],[right,chapterGap],[right,workEntry]);
 C([right,table.t-18],[right,table.t+18],[right,table.t+50]);
 L([right,workExit-22]);C([right,workExit],[right-10,workExit+8],[right-24,workExit+8]);
 // A flowing line wraps the code window, then crosses to the final envelope.
 C([right-4,workExit+38],at(lab,.98,.08),k);
 C(at(lab,.82,.27),at(lab,1,.55),l);
 C(at(lab,.65,.91),at(lab,.34,.98),n);
 const between=rect('.contact').t-10;
 if(mobile){C([left,between-25],[left,between-16],[left,between]);L([left,contact.t+contact.h*.50]);C([left,contact.t+contact.h*.66],at(contact,.01,.70),o)}
 else{C([n[0]-25,between],[left,between-20],[left,between]);C([left,contact.t-4],[left,contact.t+contact.h*.53],o)}
 C(at(contact,.17,.91),at(contact,.32,.97),q);C(at(contact,.64,.91),at(contact,.82,.91),r);
 // Sweep under the contact layout, not across its text or links.
 const contactGap=contactSection.b-17;
 C([r[0]+30,r[1]+16],[r[0]+25,contactGap],[r[0]+65,contactGap]);
 C([W*.72,contactGap],[right,contactGap-4],[right,contactGap+14]);
 C([right,footer.t+28],[right,footer.b-20],[right-38,footer.b-20]);
 const finish=[right-38,footer.b-20]; // a little loop, like signing off a drawing
 C([finish[0]-19,finish[1]+2],[finish[0]-25,finish[1]-17],[finish[0]-11,finish[1]-20]);
 C([finish[0]+9,finish[1]-24],[finish[0]+18,finish[1]+1],[finish[0]+30,finish[1]+1]);
 const path=parts.join(' '), key=W+'x'+H+':'+path;
 if(key===geometry)return;geometry=key;
 svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.style.height=H+'px';
 guide.setAttribute('d',path);trace.setAttribute('d',path);length=trace.getTotalLength();
 samples=[];for(let i=0;i<=360;i++){const at=trace.getPointAtLength(length*i/360);samples.push({l:length*i/360,y:at.y})}
 trace.style.strokeDasharray=length+' '+length;
}
function paintThread(load){
 if(!length)layoutThread();
 const max=document.documentElement.scrollHeight-innerHeight;
 const reveal=motion.matches||scrollY>=max-4?Infinity:scrollY+innerHeight*(.62+.25*load);
 // Follow the path in order, even on sections where the drawing loops back.
 let pos=length;
 for(let i=1;i<samples.length;i++){if(samples[i].y>reveal&&samples[i-1].y<=reveal){const a=samples[i-1],b=samples[i];pos=a.l+(b.l-a.l)*clamp((reveal-a.y)/Math.max(1,b.y-a.y));break}}
 trace.style.strokeDashoffset=String(Math.max(0,length-pos));const point=trace.getPointAtLength(pos);tip.setAttribute('cx',point.x);tip.setAttribute('cy',point.y);
}
layoutThread();
if(document.fonts)document.fonts.ready.then(()=>{layoutThread();request()});
const ro=new ResizeObserver(()=>{layoutThread();request()});ro.observe(document.querySelector('main'));ro.observe(document.querySelector('footer'));
document.documentElement.lang='en';
})();
