// Hover-reveal navigation: no layout shift and no navigation during the film.
(() => {
  const header=document.querySelector(".side-menu"), drawer=document.getElementById("menu-drawer"),
    handle=document.getElementById("menu-handle"), edge=header.querySelector(".menu-edge"),
    home=document.getElementById("home"), stage=document.getElementById("wonder-stage"),
    hover=matchMedia("(hover:hover) and (pointer:fine)"), reduced=matchMedia("(prefers-reduced-motion:reduce)");
  let ready=false, open=false, pinned=false, closeTimer=0, queued=false;
  function setOpen(value){
    value=Boolean(value&&ready);
    if(!value) pinned=false;
    open=value;
    header.classList.toggle("is-open",open);
    drawer.inert=!open;
    drawer.setAttribute("aria-hidden",String(!open));
    handle.setAttribute("aria-expanded",String(open));
  }
  function sync(){
    queued=false;
    const old=ready;
    // Arrival at the finished last frame, or the bottom of the static reduced-motion cover.
    ready=home.getBoundingClientRect().bottom<=stage.offsetHeight+2 && (reduced.matches?home.getBoundingClientRect().bottom<innerHeight*.6:true);
    if(old!==ready){
      header.dataset.ready=String(ready);
      handle.tabIndex=ready?0:-1;
      if(!ready){clearTimeout(closeTimer);setOpen(false)}
    }
    const items=[...drawer.querySelectorAll("nav a[href^='#']")];
    let active=null;
    for(const link of items){
      const section=document.querySelector(link.getAttribute("href"));
      if(section&&section.getBoundingClientRect().top<=innerHeight*.45)active=link;
    }
    for(const link of items){if(link===active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current")}
  }
  function queue(){if(!queued){queued=true;requestAnimationFrame(sync)}}
  function enter(e){if(e.pointerType==="mouse"&&hover.matches&&ready){clearTimeout(closeTimer);setOpen(true)}}
  function leave(e){if(e.pointerType==="mouse"&&hover.matches&&!pinned){clearTimeout(closeTimer);closeTimer=setTimeout(()=>{if(!pinned&&!drawer.contains(document.activeElement))setOpen(false)},160)}}
  for(const element of [edge,handle,drawer]){
    element.addEventListener("pointerenter",enter);
    element.addEventListener("pointerleave",leave);
  }
  handle.addEventListener("click",()=>{
    clearTimeout(closeTimer);
    // Hover can preview it; the first mouse click pins it, a second closes.
    if(open&&pinned){setOpen(false)}
    else if(open&&hover.matches){pinned=true}
    else{pinned=true;setOpen(true);if(!hover.matches)drawer.querySelector("nav a")?.focus({preventScroll:true})}
  });
  drawer.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{if(drawer.contains(document.activeElement))handle.focus({preventScroll:true});setOpen(false)}));
  header.addEventListener("focusout",()=>queueMicrotask(()=>{if(!header.contains(document.activeElement)&&!header.matches(":hover")&&!pinned)setOpen(false)}));
  document.addEventListener("pointerdown",e=>{if(open&&!header.contains(e.target)){if(drawer.contains(document.activeElement))handle.focus({preventScroll:true});setOpen(false)}},{passive:true});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&open){e.preventDefault();handle.focus({preventScroll:true});setOpen(false)}});
  addEventListener("scroll",queue,{passive:true});addEventListener("resize",queue,{passive:true});addEventListener("pageshow",queue);
  reduced.addEventListener("change",queue);hover.addEventListener("change",()=>setOpen(false));
  window.addEventListener("portfolio-language",()=>{handle.setAttribute("aria-label",document.documentElement.lang==="ko"?"메뉴":"Menu")});
  handle.tabIndex=-1;setOpen(false);sync();
})();
