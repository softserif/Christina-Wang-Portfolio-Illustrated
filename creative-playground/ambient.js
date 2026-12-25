// A soft, cursor-led pool of light, shared across the illustrated chapters.
// The flower itself remains precise; only the background lighting trails it.
(() => {
  const fine=matchMedia("(any-pointer: fine) and (any-hover: hover)");
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const surfaces=[...document.querySelectorAll(".wonder-stage,.portfolio-content")].map(section=>{
    section.classList.add("ambient-surface");
    const field=document.createElement("div");
    field.className="ambient-field";
    field.setAttribute("aria-hidden","true");
    const orb=document.createElement("i");
    orb.className="ambient-orb";
    field.appendChild(orb);
    section.appendChild(field);
    return {section,field,orb,visible:false};
  });
  let x=0,y=0,targetX=0,targetY=0,active=false,raf=0,lastTime=0;
  function enabled(){return fine.matches&&!reduce.matches}
  function queue(){if(!raf)raf=requestAnimationFrame(paint)}
  function paint(now){
    raf=0;
    if(!active||!enabled())return;
    const dt=lastTime?Math.max(1,Math.min(48,now-lastTime)):16;
    lastTime=now;
    const easing=1-Math.exp(-dt/105);
    x+=(targetX-x)*easing;y+=(targetY-y)*easing;
    // Read first, then write, so the moving glow does not reflow each section.
    const bounds=surfaces.map(({section})=>section.getBoundingClientRect());
    const margin=Math.min(540,innerWidth*.58);
    surfaces.forEach(({field,orb},i)=>{
      const b=bounds[i];
      const visible=b.bottom>-margin&&b.top<innerHeight+margin&&y>b.top-margin&&y<b.bottom+margin&&x>b.left-margin&&x<b.right+margin;
      if(visible!==surfaces[i].visible){
        surfaces[i].visible=visible;
        field.classList.toggle("ambient-visible",visible);
      }
      if(visible)orb.style.transform="translate3d("+(x-b.left).toFixed(1)+"px,"+(y-b.top).toFixed(1)+"px,0) translate(-50%,-50%)";
    });
    if(Math.abs(targetX-x)+Math.abs(targetY-y)>.35)queue();else lastTime=0;
  }
  function hide(){
    active=false;lastTime=0;
    if(raf){cancelAnimationFrame(raf);raf=0}
    surfaces.forEach(s=>{s.visible=false;s.field.classList.remove("ambient-visible")});
  }
  document.addEventListener("pointermove",e=>{
    if(e.pointerType!=="mouse"||!enabled()){hide();return}
    targetX=e.clientX;targetY=e.clientY;
    if(!active){active=true;x=targetX;y=targetY}
    queue();
  },{passive:true});
  document.addEventListener("pointerout",e=>{if(!e.relatedTarget)hide()},{passive:true});
  document.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")hide()},{passive:true});
  document.addEventListener("keydown",e=>{if(e.key==="Tab")hide()});
  addEventListener("scroll",()=>{if(active)queue()},{passive:true});
  addEventListener("resize",()=>{if(active)queue()},{passive:true});
  addEventListener("blur",hide);
  fine.addEventListener("change",hide);
  reduce.addEventListener("change",hide);
})();
