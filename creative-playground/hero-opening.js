// The aperture is a visual enhancement, not a loading gate or a scroll lock.
(() => {
  const root=document.documentElement;
  if(!root.classList.contains("hero-opening"))return;
  const film=document.querySelector(".hero-film");
  const poster=document.querySelector("#wonder-moon img");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let timer=0,finishTimer=0,started=false,done=false;
  const finish=()=>{
    if(done)return;
    done=true;
    clearTimeout(timer);clearTimeout(finishTimer);
    root.classList.remove("hero-opening","hero-opening-run");
    window.removeEventListener("scroll",scroll);
    window.removeEventListener("pagehide",finish);
    document.removeEventListener("focusin",finish);
    reduced.removeEventListener("change",motionChange);
    film?.removeEventListener("animationend",animationEnd);
    film?.removeEventListener("animationstart",animationStart);
    window.dispatchEvent(new Event("heroopeningend"));
  };
  const scroll=()=>{if(Math.abs(window.scrollY)>12)finish()};
  const motionChange=()=>{if(reduced.matches)finish()};
  const animationEnd=e=>{if(e.target===film && e.animationName.startsWith("wonderland-aperture"))finish()};
  const animationStart=e=>{if(e.target===film && e.animationName.startsWith("wonderland-aperture"))finishTimer=setTimeout(finish,1600)};
  const begin=()=>{
    if(done||started)return;
    if(reduced.matches||Math.abs(window.scrollY)>12||document.hidden||!root.classList.contains("hero-opening")){finish();return}
    started=true;
    clearTimeout(timer);
    // Wait for the browser to render the initial clipped state. The image can
    // load in the meantime; never hold up an impatient visitor.
    requestAnimationFrame(()=>{
      if(done)return;
      root.classList.add("hero-opening-run");
      // Finish on the animation event, measuring the actual visual timeline.
    });
  };
  window.addEventListener("scroll",scroll,{passive:true});
  document.addEventListener("focusin",finish);
  window.addEventListener("pagehide",finish,{once:true});
  reduced.addEventListener("change",motionChange);
  film?.addEventListener("animationend",animationEnd);
  film?.addEventListener("animationstart",animationStart);
  timer=setTimeout(begin,350);
  if(poster?.complete&&poster.naturalWidth)begin();
  else if(poster){poster.addEventListener("load",begin,{once:true});poster.addEventListener("error",begin,{once:true});}
  else begin();
})();
