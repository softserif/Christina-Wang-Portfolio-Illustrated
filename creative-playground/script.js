const projects=[
 {title:"Alice’s Adventures in Wonderland",kr:"이상한 나라의 앨리스",type:"Editorial & web",typeKr:"편집 · 웹 디자인",desc:"A book design and interactive digital experience reinterpreting Lewis Carroll’s classic story through typography, illustration and motion.",descKr:"타이포그래피, 일러스트레이션, 모션으로 루이스 캐럴의 고전을 재해석한 책 디자인과 인터랙티브 디지털 경험.",image:"alice-book-cover.jpg",alt:"Christina’s physical navy-cloth Wonderland book design",link:"projects/project.html?id=alice-book",gallery:[["alice-book-chapter.jpg","Chapter opening"],["alice-book-typography.jpg","Expressive typography"],["alice-book-ending.jpg","Closing spread"]],extraLink:"projects/demos/github/alice-in-wonderland-storybook/index.html",gachaLink:"gacha/"},
 {title:"Flower Desk",kr:"Flower Desk",type:"Furniture design",typeKr:"가구 디자인",desc:"A modular furniture concept inspired by the organic forms of flowers. Physical prototypes explore how individual pieces can combine into new arrangements.",descKr:"꽃의 유기적인 형태에서 영감을 받은 모듈형 가구 콘셉트. 개별 요소를 결합해 다양한 배치를 탐구한 실물 모형입니다.",image:"flower.webp",alt:"Physical modular flower-inspired furniture prototypes",thumbnail:"flower-desk-birch-bloom.webp",thumbnailAlt:"3D rendering of six natural birch Flower Desk modules and chairs arranged in a flower around a circular center",link:"projects/project.html?id=flowerdesk"},
 {title:"ArthRegen",kr:"ArthRegen",type:"Brand identity",typeKr:"브랜드 아이덴티티",desc:"A visual identity and design system for a regenerative biotechnology startup, grounded in the idea of a sun rising over a mountain.",descKr:"재생 바이오테크 스타트업을 위한 시각 아이덴티티와 디자인 시스템. 산 위로 떠오르는 태양을 통해 회복과 희망을 표현했습니다.",image:"arthregen.webp",alt:"ArthRegen identity concept poster featuring sunrise above mountains",link:"projects/project.html?id=arthregen"},
 {title:"Soft Serif ASCII Art",kr:"Soft Serif ASCII Art",type:"Creative code",typeKr:"크리에이티브 코딩",desc:"An exploration of how letterforms, characters and code can become playful visual material.",descKr:"문자와 코드가 유쾌한 시각적 재료로 변하는 과정을 탐구한 작업.",image:"github-ascii-bloom.jpg",alt:"ASCII Bloom interactive creative coding project",link:"projects/project.html?id=softserif",gallery:[["github-cozy-night.jpg","Cozy Night"],["github-little-koi-pond.jpg","Little Koi Pond"]]},
 {title:"Cookie Run Concept",kr:"Cookie Run Concept",type:"Character design",typeKr:"캐릭터 디자인",desc:"An original pirate-themed character concept exploring personality, stylized form and AI-assisted 3D visualization. An unofficial fan concept.",descKr:"개성, 스타일화된 형태와 AI 기반 3D 시각화를 탐구한 오리지널 해적 테마 캐릭터 콘셉트. 비공식 팬 작업입니다.",image:"corsair.png",alt:"AI-assisted stylized 3D visualization of the original pirate character",link:"projects/project.html?id=corsair-cookie"},
 {title:"Home.",kr:"Home.",type:"Editorial design",typeKr:"편집 디자인",desc:"A physical publication exploring home as memory, migration and absence through the work of Do Ho Suh, Rachel Whiteread and Gordon Matta-Clark.",descKr:"서도호, 레이첼 화이트리드, 고든 마타 클락의 작품을 통해 기억과 이주, 부재로서의 집을 탐구한 출판물.",image:"home-book-cover.webp",alt:"Cover of Home. editorial publication",link:"projects/project.html?id=home-book",gallery:[["home-book-suh.webp","Do Ho Suh"],["home-book-passage.webp","Spatial memory"],["home-book-whiteread.webp","Rachel Whiteread"],["home-book-matta-clark.webp","Gordon Matta-Clark"]]},
 {title:"Ardion",kr:"Ardion",type:"Environmental graphics",typeKr:"환경 그래픽",desc:"Illustration, signage and editorial design for imaginative, child-centered playground environments during my design internship.",descKr:"디자인 인턴으로 참여한 어린이 놀이 공간의 일러스트레이션, 사인 및 편집 디자인.",image:"ardion-garden-cover.webp",alt:"Four Seasons Garden playground proposal artwork",link:"projects/project.html?id=ardion",gallery:[["ardion-garden-study.webp","Four Seasons Garden proposal"],["ardion-banners.webp","Promotional banners"],["ardion-sundial-illustration.webp","Zodiac illustration"],["ardion-theme-signage.webp","Themed signage"],["ardion-constellation-pattern.webp","Floor graphics"],["ardion-forest-map.webp","Illustrated playground map"]],note:"Selected graphic design work from my internship. Playground equipment and architectural visualizations are contextual, not structures I designed.",noteKr:"인턴십에서 진행한 그래픽 디자인 작업입니다. 놀이기구 및 건축 시각화는 작업 배경이며 직접 설계한 구조물은 아닙니다."},
 {title:"Give Orange (Giv.O)",kr:"Give Orange (Giv.O)",type:"Campaign & graphic design",typeKr:"캠페인 · 그래픽 디자인",desc:"Fundraising mascot, merchandise and social campaign design, including a collaborative donation personality test.",descKr:"기부를 친근하게 전달하는 마스코트, 굿즈, 소셜 캠페인과 협업으로 제작한 기부 성향 테스트.",image:"givo-bear-design.webp",alt:"Give Orange fundraising bear mascot and T-shirt artwork",link:"projects/project.html?id=givo",gallery:[["givo-instagram-campaign.webp","Instagram campaign"],["givo-thank-you-card.webp","Thank-you card"],["givo-donation-test.webp","Collaborative donation personality test"]],note:"The donation personality test was a collaborative team project.",noteKr:"기부 성향 테스트는 팀 협업 프로젝트입니다."}
];
const $=id=>document.getElementById(id);
let lang="en",lastFocused=null,opened=-1;
const cat=String.raw`  /\_/\\
 ( o.o )
  > ^ <
 .------.
 | C W  |
 '------'`;
function media(p,thumbnail=false){if(p.ascii)return '<div class="ascii" aria-label="Illustrative ASCII cat preview"><pre>'+cat.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")+'</pre></div>';return '<img src="assets/'+(thumbnail&&p.thumbnail?p.thumbnail:p.image)+'" alt="'+(thumbnail&&p.thumbnailAlt?p.thumbnailAlt:p.alt)+'" loading="lazy" decoding="async">'}
const title=p=>lang==="kr"?p.kr:p.title;
const type=p=>lang==="kr"?p.typeKr:p.type;
const desc=p=>lang==="kr"?p.descKr:p.desc;
function renderProjects(){$("projects").innerHTML=projects.map((p,i)=>'<button class="project" data-i="'+i+'" type="button"><div class="project-media">'+media(p,true)+'</div><div class="project-meta"><span class="project-title">'+title(p)+'</span><span class="project-type">'+type(p)+'</span></div><p class="project-desc">'+desc(p)+'</p></button>').join("");document.querySelectorAll(".project").forEach(el=>el.onclick=()=>openProject(+el.dataset.i))}
function openProject(i){const p=projects[i];opened=i;lastFocused=document.activeElement;$("detail-content").innerHTML='<div class="detail-type">'+type(p)+'</div><h2>'+title(p)+'</h2><p>'+desc(p)+'</p><div class="detail-media">'+media(p)+'</div>'+(p.gallery?'<div class="detail-gallery">'+p.gallery.map(([file,caption])=>'<figure><img src="assets/'+file+'" alt="'+caption+'" loading="lazy"><figcaption>'+caption+'</figcaption></figure>').join("")+'</div>':'')+(p.note?'<p class="project-credit">'+(lang==="kr"?p.noteKr:p.note)+'</p>':'')+'<div class="detail-links"><a class="pill" href="'+p.link+'&lang='+(lang==="kr"?"ko":"en")+'">'+(lang==="kr"?"전체 프로젝트":"View full project")+'</a>'+(p.extraLink?'<a class="pill" href="'+p.extraLink+'">'+(lang==="kr"?"디지털 스토리북":"Digital storybook")+'</a>':'')+(p.gachaLink?'<a class="pill" href="'+p.gachaLink+'">'+(lang==="kr"?"원더랜드 가챠":"Wonderland gacha")+'</a>':'')+'</div>';$("detail").showModal();$("close").focus();if(window.moveFlowerTo)window.moveFlowerTo($("detail"))}
$("close").onclick=()=>$("detail").close();$("detail").addEventListener("click",e=>{if(e.target===$("detail"))$("detail").close()});$("detail").addEventListener("close",()=>{if(window.moveFlowerTo)window.moveFlowerTo(document.body);if(lastFocused)lastFocused.focus();opened=-1});
function mode(m){$("projects").classList.toggle("index",m==="index");$("grid-btn").setAttribute("aria-pressed",m==="grid");$("list-btn").setAttribute("aria-pressed",m==="index")}
$("grid-btn").onclick=()=>mode("grid");$("list-btn").onclick=()=>mode("index");
const languageKey="cw-portfolio-language-v1";
function applyLanguage(next){lang=next;const locale=lang==="kr"?"ko":"en";document.documentElement.lang=locale;try{localStorage.setItem(languageKey,locale)}catch(_){}$("language").textContent=lang==="en"?"KR":"EN";document.querySelectorAll("[data-en]").forEach(el=>el.textContent=el.dataset[lang]);$("menu-handle")?.setAttribute("aria-label",locale==="ko"?"메뉴":"Menu");renderProjects();window.dispatchEvent(new Event("portfolio-language"))}
$("language").onclick=()=>applyLanguage(lang==="en"?"kr":"en");
let initialLocale="en";try{initialLocale=localStorage.getItem(languageKey)||"en"}catch(_){}
const requestedLocale=new URLSearchParams(location.search).get("lang");
if(["en","ko"].includes(requestedLocale))initialLocale=requestedLocale;
applyLanguage(initialLocale==="ko"?"kr":"en");
window.addEventListener("DOMContentLoaded",()=>{if(lang==="kr")window.dispatchEvent(new Event("portfolio-language"))});

// Scroll position is the animation clock: no autoplay video or scroll hijacking.
const journey=$("home"),stage=$("wonder-stage"),moon=$("wonder-moon"),vortex=$("wonder-vortex"),tea=$("wonder-tea"),intro=$("wonder-intro"),objects=$("falling-objects"),end=$("wonder-end");
const movingCards=[...objects.querySelectorAll(".falling-object")];
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=(start,finish,value)=>{const v=clamp((value-start)/(finish-start));return v*v*(3-2*v)};
const mix=(a,b,t)=>a+(b-a)*t;
let queued=false,lastProgress=-1;
const sequenceCanvas=$("sequence-canvas");
// Desktop: original Higgsfield sequence. Portrait: matching Midjourney sequence.
// Both are sampled at the same normalized scroll positions.
const sequenceFull=true;
const portraitFilm=matchMedia("(max-width: 1024px), (pointer: coarse) and (max-width: 1400px)");
let FRAME_COUNT=portraitFilm.matches?243:217;
let sequenceFrames=new Array(FRAME_COUNT);
let frameState=new Uint8Array(FRAME_COUNT); // 0 queued, 1 loading, 2 ready, 3 failed
let frameIndex=-1,sequenceReady=false,inFlight=0,wantedFrame=0;
const frameContext=sequenceCanvas.getContext("2d");
let filmGeneration=0;
const frameURL=i=>"assets/"+(portraitFilm.matches?"sequence-portrait":"sequence")+"/frame-"+String(i+1).padStart(4,"0")+".webp?v="+(portraitFilm.matches?"14":"10");
function selectFilm(){
  ++filmGeneration;
  FRAME_COUNT=portraitFilm.matches?243:217;
  sparseFrames=makeSparseFrames();keyframeSet=new Set(sparseFrames);
  sequenceFrames=new Array(FRAME_COUNT);frameState=new Uint8Array(FRAME_COUNT);
  frameIndex=-1;sequenceReady=false;inFlight=0;wantedFrame=targetFor(Math.max(0,lastProgress));
  sequenceCanvas.style.display="none";
  delete sequenceCanvas.dataset.frame;delete sequenceCanvas.dataset.sourceResolution;
  stage.dataset.filmLayout=portraitFilm.matches?"portrait":"landscape";
  stage.dataset.film="loading";lastProgress=-1;queueWonder();pumpFrames();
}
const makeSparseFrames=()=>[0,FRAME_COUNT-1,...Array.from({length:Math.floor((FRAME_COUNT-1)/12)},(_,i)=>(i+1)*12)];
let sparseFrames=makeSparseFrames(),keyframeSet=new Set(sparseFrames);
const targetFor=p=>Math.round(clamp(p/.91)*(FRAME_COUNT-1));
function pumpFrames(){
  if(reduced.matches||!frameContext)return;
  const cacheRadius=portraitFilm.matches?14:18;
  // The larger HD frames use a sliding cache, with sparse keyframes across
  // the film for fast scrolling and a window of exact frames around the playhead.
  for(let i=0;i<FRAME_COUNT;i++){
    if(frameState[i]===2&&i!==frameIndex&&!keyframeSet.has(i)&&Math.abs(i-wantedFrame)>cacheRadius){
      sequenceFrames[i]=undefined;frameState[i]=0;
    }
  }
  const adjacent=d=>[wantedFrame-d,wantedFrame+d].filter(i=>i>=0&&i<FRAME_COUNT);
  // Keep the first few frames ready, but do not compete with the opening's
  // image decode and compositing for bandwidth. Resume normal buffering on exit.
  const opening=document.documentElement.classList.contains("hero-opening")&&wantedFrame===0;
  const priorities=opening?[0,1,2]:[wantedFrame,...adjacent(1),...adjacent(2),...sparseFrames];
  if(!opening)for(let d=3;d<=cacheRadius;d++)priorities.push(...adjacent(d));
  for(const i of priorities){
    if(inFlight>=7)break;
    if(frameState[i])continue;
    frameState[i]=1;inFlight++;
    const img=new Image();img.decoding="async";sequenceFrames[i]=img;
    const generation=filmGeneration;
    img.onload=()=>{
      if(generation!==filmGeneration)return;
      frameState[i]=2;inFlight--;sequenceReady=true;
      stage.dataset.film="ready";
      if(Math.abs(i-wantedFrame)<=15||frameIndex<0){lastProgress=-1;queueWonder()}
      pumpFrames();
    };
    img.onerror=()=>{if(generation!==filmGeneration)return;frameState[i]=3;inFlight--;pumpFrames()};
    img.src=frameURL(i);
  }
}
function drawSequence(p){
  wantedFrame=targetFor(p);
  pumpFrames();
  if(!sequenceReady||reduced.matches||!frameContext){sequenceCanvas.style.display="none";return}
  let frame=wantedFrame;
  if(frameState[frame]!==2){
    frame=-1;
    for(let k=1;k<FRAME_COUNT;k++){
      const candidate=[wantedFrame-k,wantedFrame+k].find(i=>i>=0&&i<FRAME_COUNT&&frameState[i]===2);
      if(candidate!==undefined){frame=candidate;break}
    }
  }
  const alpha=smooth(.003,.023,p);
  if(alpha<=0||frame<0){sequenceCanvas.style.display="none";return}
  const img=sequenceFrames[frame];
  sequenceCanvas.style.display="block";
  sequenceCanvas.style.opacity=String(alpha);
  const dpr=Math.min(devicePixelRatio||1,1.5);
  const w=Math.max(1,Math.round(sequenceCanvas.clientWidth*dpr)),h=Math.max(1,Math.round(sequenceCanvas.clientHeight*dpr));
  if(sequenceCanvas.width!==w||sequenceCanvas.height!==h){sequenceCanvas.width=w;sequenceCanvas.height=h;frameIndex=-1}
  if(frameIndex===frame)return;
  frameIndex=frame;
  // Cover the viewport without letterboxing. Crop the same vertical asset on tablets.
  const fit=Math.max(w/img.naturalWidth,h/img.naturalHeight);
  const iw=img.naturalWidth*fit,ih=img.naturalHeight*fit;
  const anchor=portraitFilm.matches?.54:.5;
  frameContext.clearRect(0,0,w,h);
  frameContext.drawImage(img,(w-iw)/2,(h-ih)*anchor,iw,ih);
  sequenceCanvas.dataset.frame=String(frame+1);
  sequenceCanvas.dataset.sourceResolution=img.naturalWidth+"×"+img.naturalHeight;
}
stage.dataset.filmLayout=portraitFilm.matches?"portrait":"landscape";
portraitFilm.addEventListener("change",selectFilm);
if(!reduced.matches&&document.body.hasAttribute("data-sequence"))pumpFrames();
addEventListener("heroopeningend",()=>{pumpFrames();lastProgress=-1;queueWonder()});

function updateWonder(){
  queued=false;
  const track=Math.max(1,journey.offsetHeight-stage.offsetHeight);
  const header=0;
  const p=reduced.matches?0:clamp((header-journey.getBoundingClientRect().top)/track);
  if(Math.abs(p-lastProgress)<.0001)return;
  lastProgress=p;
  // The new Higgsfield film is a continuous sequence; illustrated stages are a low-bandwidth fallback.
  const full=sequenceReady&&sequenceFull;
  wantedFrame=targetFor(p);
  const approach=smooth(0,.34,p);
  const transition=smooth(.14,.33,p);
  const zoom=sequenceReady?smooth(.60,.78,p):smooth(.25,.68,p);
  const light=sequenceReady?smooth(.73,.83,p):smooth(.63,.78,p);
  const arrival=full?smooth(.88,.96,p):smooth(sequenceReady?.78:.70,.90,p);
  const titleFade=1-smooth(.025,.13,p);
  moon.style.opacity=String(full?1-smooth(.80,.87,p):1-transition);
  moon.querySelector("img").style.transform="scale("+ (full?1:mix(1,3.6,approach))+")";
  vortex.style.opacity=String(full?0:transition*(1-light));
  vortex.querySelector("img").style.transform="scale("+mix(sequenceReady?1:.9,5.3,zoom)+") rotate("+mix(sequenceReady?0:-3,9,zoom)+"deg)";
  tea.style.opacity=String(full?(p>=.88?1:0):arrival);
  tea.querySelector("img").style.transform="scale("+ (full?1:mix(1.15,1,arrival))+")";
  $("portal-bloom").style.opacity=String(full?0:light*(1-arrival)*.75);
  $("sequence-shade").style.opacity=String(sequenceReady?Math.max(smooth(.003,.023,p)*titleFade,smooth(.88,.97,p)*.95):0);
  intro.style.opacity=String(titleFade);
  intro.style.transform="translateY(calc(-50% + "+(-p*120)+"px)) scale("+mix(1,.96,smooth(0,.3,p))+")";
  drawSequence(p);
  objects.style.opacity=String(full?0:smooth(sequenceReady?.48:.33,sequenceReady?.56:.47,p)*(1-smooth(.61,.75,p)));
  const fly=smooth(.18,.78,p);
  movingCards.forEach((el,i)=>{
    const depth=Number(el.dataset.depth),angle=Number(el.dataset.angle);
    const x=Number(el.dataset.x),y=Number(el.dataset.y);
    const offset=fly*depth;
    const dx=(x-50)*offset*.76,dy=(y-50)*offset*.64;
    el.style.left=x+"%";el.style.top=y+"%";
    el.style.transform="translate(-50%,-50%) translate("+dx+"vw,"+dy+"vh) rotate("+(angle+offset*(i%2?20:-20))+"deg) scale("+(.55+fly*(1.05+depth*.6))+")";
  });
  end.style.opacity=String(full?smooth(.89,.97,p):smooth(.77,.90,p));
  $("wonder-progress").style.transform="scaleX("+p+")";
  const label=$("journey-label");
  const copy=p>.89||reduced.matches?["Explore selected work","작업 둘러보기"]:p>.24?["Keep exploring","계속 탐험하기"]:["Scroll to follow the White Rabbit","스크롤하여 흰 토끼를 따라가세요"];
  label.dataset.en=copy[0];label.dataset.kr=copy[1];label.textContent=lang==="kr"?copy[1]:copy[0];
  label.parentElement.setAttribute("aria-label",lang==="kr"?copy[1]:copy[0]);
}
function queueWonder(){if(!queued){queued=true;requestAnimationFrame(updateWonder)}}
addEventListener("scroll",queueWonder,{passive:true});addEventListener("resize",()=>{lastProgress=-1;queueWonder()},{passive:true});reduced.addEventListener("change",()=>{lastProgress=-1;queueWonder();if(!reduced.matches)pumpFrames()});
updateWonder();
document.querySelector(".wonder-scroll").addEventListener("click",event=>{
  if(reduced.matches||lastProgress>.89)return;
  event.preventDefault();
  const header=0;
  const next=lastProgress<.24?.46:.98;
  const target=scrollY+journey.getBoundingClientRect().top-header+(journey.offsetHeight-stage.offsetHeight)*next;
  scrollTo({top:target,behavior:"smooth"});
});
if(!reduced.matches&&"IntersectionObserver" in window){
  document.body.classList.add("motion-ready");
  const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("reveal-visible");entry.target.classList.remove("reveal-pending");reveal.unobserve(entry.target)}
  }),{threshold:.11});
  function observeProjects(){document.querySelectorAll(".project").forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add("reveal-pending");reveal.observe(el)}})}
  observeProjects();
  new MutationObserver(observeProjects).observe($("projects"),{childList:true});
}

// Karsiori's CC0 sprite follows the true pointer hotspot without lag.
const fine=matchMedia("(any-pointer: fine) and (any-hover: hover)");
const flower=document.createElement("div");
flower.id="flower-cursor";flower.setAttribute("aria-hidden","true");
const blossomMarkup='<div class="cursor-wind"><div class="cursor-sway"><div class="cursor-spinner"><div class="cursor-bloom"><img class="cursor-sprite" src="assets/karsiori-pink-flower.png" alt="" draggable="false"></div></div></div></div>';
flower.innerHTML=blossomMarkup;document.body.append(flower);
const sprite=flower.querySelector("img");
window.moveFlowerTo=parent=>parent.append(flower);
const nativeCursor="input,textarea,select,[contenteditable]:not([contenteditable=false]),iframe";
const interactiveCursor="a[href],button:not([disabled]),[role=button]:not([aria-disabled=true]),[role=link],.print,[data-cursor=bloom]";
const root=document.documentElement;
let fx=0,fy=0,prevX,prevTime=0,windX=0,targetWind=0,lastMove=0,frameId=0,bloomTimer,shown=false,busySince=null,nextBusyCheck=0;
function hideFlower(){
 shown=false;root.classList.remove("live-flower");
 flower.classList.remove("shown","hovering","pressed","bloom","loading");
 clearTimeout(bloomTimer);prevX=undefined;targetWind=0;windX=0;busySince=null;nextBusyCheck=0;
 if(frameId){cancelAnimationFrame(frameId);frameId=0}
}
function cursorState(target){
 if(!(target instanceof Element))return;
 if(target.closest(nativeCursor)){hideFlower();return}
 flower.classList.toggle("hovering",!!target.closest(interactiveCursor));
}
function isCursorLoading(){
 // Only show loading when the page, the visible intro frame, or an export is actually waiting.
 const frameWaiting=!reduced.matches&&lastProgress>.003&&lastProgress<.91&&
   (frameState[wantedFrame]===0||frameState[wantedFrame]===1)&&Math.abs(wantedFrame-frameIndex)>3;
 return document.readyState!=="complete"||frameWaiting||document.querySelector("#save-card[aria-busy=true]")!==null;
}
function frameWind(t){
 if(!shown){frameId=0;return}
 if(t-lastMove>60)targetWind*=.82;
 windX+=(targetWind-windX)*.10;
 if(Math.abs(windX)<.015)windX=0;
 flower.style.setProperty("--wind",windX.toFixed(2)+"deg");
 if(t>=nextBusyCheck){
   nextBusyCheck=t+90;
   if(isCursorLoading()){if(busySince===null)busySince=t}
   else busySince=null;
   flower.classList.toggle("loading",busySince!==null&&t-busySince>=150);
 }
 frameId=requestAnimationFrame(frameWind)
}
function showFlower(e){
 if(e.pointerType!=="mouse"||!fine.matches||reduced.matches||!sprite.complete||!sprite.naturalWidth)return;
 root.classList.remove("keyboard-cursor");
 if(e.target instanceof Element&&e.target.closest(nativeCursor)){hideFlower();return}
 const now=performance.now(),elapsed=Math.max(10,now-prevTime);
 if(prevX!==undefined)targetWind=clamp((e.clientX-prevX)/elapsed*1.8,-3.4,3.4);
 fx=e.clientX;fy=e.clientY;prevX=fx;prevTime=now;lastMove=now;
 flower.style.transform="translate3d("+fx+"px,"+fy+"px,0)";
 shown=true;flower.classList.add("shown");root.classList.add("live-flower");
 cursorState(e.target);
 if(shown&&!frameId)frameId=requestAnimationFrame(frameWind)
}
document.addEventListener("pointermove",showFlower,{passive:true});
document.addEventListener("pointerover",e=>{if(e.pointerType==="mouse"){if(shown)cursorState(e.target);else showFlower(e)}},{passive:true});
addEventListener("scroll",()=>{if(shown)cursorState(document.elementFromPoint(fx,fy))},{passive:true});
document.addEventListener("pointerdown",e=>{
 if(e.pointerType!=="mouse"||e.button!==0)return;
 showFlower(e);if(!shown)return;
 clearTimeout(bloomTimer);flower.classList.remove("bloom");flower.classList.add("pressed")
},{passive:true});
document.addEventListener("pointerup",e=>{
 if(e.pointerType!=="mouse"||e.button!==0||!shown)return;
 flower.classList.remove("pressed");flower.classList.add("bloom");
 clearTimeout(bloomTimer);bloomTimer=setTimeout(()=>flower.classList.remove("bloom"),490)
},{passive:true});
document.addEventListener("pointercancel",hideFlower,{passive:true});
document.addEventListener("pointerout",e=>{if(!e.relatedTarget)hideFlower()},{passive:true});
document.addEventListener("visibilitychange",()=>{if(document.hidden)hideFlower()});
addEventListener("blur",hideFlower);fine.addEventListener("change",hideFlower);reduced.addEventListener("change",hideFlower);
document.addEventListener("keydown",e=>{if(e.key==="Tab"){hideFlower();root.classList.add("keyboard-cursor")}});
document.addEventListener("focusin",e=>{if(e.target instanceof Element&&e.target.closest(nativeCursor))hideFlower()});
let touchStart=null;
document.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"){hideFlower();touchStart={x:e.clientX,y:e.clientY,id:e.pointerId}}},{passive:true});
document.addEventListener("pointercancel",()=>touchStart=null,{passive:true});
document.addEventListener("pointerup",e=>{
 if(e.pointerType!=="touch"||reduced.matches||!touchStart||e.pointerId!==touchStart.id)return;
 const moved=Math.hypot(e.clientX-touchStart.x,e.clientY-touchStart.y);touchStart=null;if(moved>10)return;
 const tap=document.createElement("div");tap.className="tap-flower";tap.setAttribute("aria-hidden","true");tap.innerHTML=blossomMarkup;tap.style.left=e.clientX+"px";tap.style.top=e.clientY+"px";
 (document.querySelector("dialog[open]")||document.body).append(tap);tap.addEventListener("animationend",event=>{if(event.target===tap)tap.remove()});setTimeout(()=>tap.remove(),700)
},{passive:true});
