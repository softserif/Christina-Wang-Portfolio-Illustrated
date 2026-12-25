// Scroll-scrubbed horizontal ribbons. Each chapter has a real but short
// breathing space: the outgoing illustration stays briefly, then the strips
// part inside the divider. No timer, scroll snapping or scroll interception.
(() => {
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const sections=[["film","#work"],["paper","#playground"],["sage","#about"],["rose","footer"]];
  const curtains=sections.map(([palette,selector])=>{
    const divider=document.querySelector(".chapter-break--"+palette);
    const section=document.querySelector(selector);
    if(!divider||!section)return null;
    const curtain=document.createElement("div");
    curtain.className="chapter-stripes chapter-stripes--"+palette;
    curtain.setAttribute("aria-hidden","true");
    const fragment=document.createDocumentFragment();
    const count=palette==="rose"?5:9;
    for(let i=0;i<count;i++){
      const row=document.createElement("span");
      row.className="chapter-stripe";
      row.style.setProperty("--row",i);
      row.style.setProperty("--rows",count);
      const art=document.createElement("i");
      row.appendChild(art);
      fragment.appendChild(row);
    }
    curtain.appendChild(fragment);divider.appendChild(curtain);
    return {divider,section,curtain,rows:[...curtain.children],last:-1};
  }).filter(Boolean);
  let queued=false;
  const clamp=v=>Math.min(1,Math.max(0,v));
  const smooth=v=>v*v*(3-2*v);
  function update(){
    queued=false;
    const vh=window.innerHeight;
    const maxScroll=Math.max(0,document.documentElement.scrollHeight-vh);
    const positions=curtains.map(({divider})=>divider.getBoundingClientRect());
    curtains.forEach((record,i)=>{
      const {section,curtain,rows}=record;
      const rect=positions[i];
      // Wait until the divider is well inside the viewport before parting.
      // This is a natural scroll-distance pause, not a forced wait.
      const hold=Math.min(rect.height*.55,vh*.075);
      const begin=vh-hold;
      const accessibleEnd=Math.max(12,rect.top+window.scrollY-maxScroll+4);
      const finish=Math.min(begin-1,Math.max(vh*.41,accessibleEnd));
      let progress=clamp((begin-rect.top)/Math.max(1,begin-finish));
      if(motion.matches||section.contains(document.activeElement)||window.scrollY>=maxScroll-2)progress=1;
      if(Math.abs(record.last-progress)<.001)return;
      record.last=progress;curtain.dataset.progress=progress.toFixed(3);
      curtain.style.visibility=progress>=.999?"hidden":"visible";
      rows.forEach((row,index)=>{
        const offset=index/(rows.length-1)*.30;
        const t=smooth(clamp((progress-offset)/.70));
        const direction=index%2===0?1:-1;
        row.style.transform="translate3d("+direction*t*108+"%,0,0)";
        row.style.opacity=String(t<.78?1:1-smooth((t-.78)/.22));
      });
    });
  }
  function queue(){if(!queued){queued=true;requestAnimationFrame(update)}}
  addEventListener("scroll",queue,{passive:true});
  addEventListener("resize",queue,{passive:true});
  addEventListener("pageshow",queue);
  motion.addEventListener("change",queue);
  document.addEventListener("focusin",queue);
  document.addEventListener("focusout",queue);
  if("ResizeObserver" in window)new ResizeObserver(queue).observe(document.querySelector("main"));
  update();
})();
