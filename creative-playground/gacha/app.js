import * as THREE from 'three';
import {OrbitControls} from './vendor/controls/OrbitControls.js';
import {GLTFLoader} from './vendor/loaders/GLTFLoader.js';
import {RoundedBoxGeometry} from './vendor/geometries/RoundedBoxGeometry.js';

const $=s=>document.querySelector(s);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const figures=[
{id:'blossom-bonnet-doll',name:'Blossom Bonnet Doll',chapter:'Wonderland Garden',rarity:'Common',weight:8,color:'#e4c2bf',capsule:'#c995a7',capsuleArt:'tea-party',description:'A tiny garden visitor, crowned with blossoms and ready for a day of curious discoveries.'},
{id:'pocket-watch-bunny',name:'Pocket Watch Bunny',chapter:'Chapter I',rarity:'Common',weight:8,color:'#bfc9ab',capsule:'#a7b997',capsuleArt:'white-rabbit',description:'The little rabbit who reminds us that every adventure begins with a moment of curiosity.'},
{id:'pastel-purrfection',name:'Pastel Purrfection',chapter:'Chapter VI',rarity:'Uncommon',weight:6,color:'#c4c6d7',capsule:'#9db9ca',capsuleArt:'rabbit-hole',description:'A playful pastel feline with a mischievous spirit, inspired by the Cheshire Cat.'},
{id:'tiny-teacup-hatter',name:'Tiny Teacup Hatter',chapter:'Chapter VII',rarity:'Uncommon',weight:6,color:'#dccda0',capsule:'#d0a77c',capsuleArt:'mushroom',description:'The miniature host of an eccentric tea party where there is always time for one more cup.'},
{id:'sleepy-dormouse',name:'The Sleepy Dormouse',chapter:'Chapter VII',rarity:'Uncommon',weight:6,color:'#d8c9b4',capsule:'#c995a7',description:'A sleepy little guest from the Mad Tea Party, sculpted as a miniature Wonderland collectible.'},
{id:'teatime-bunny',name:'Teatime Bunny',chapter:'Chapter VII',rarity:'Common',weight:8,color:'#d8c9b4',capsule:'#c995a7',capsuleArt:'tea-party',description:'A gentle little companion for Wonderland tea, with all the charm of a handmade keepsake.'},
{id:'mushroom-meadow-caterpillar',name:'Mushroom Meadow Caterpillar',chapter:'Chapter V',rarity:'Uncommon',weight:6,color:'#bfc9ab',capsule:'#a7b997',capsuleArt:'white-rabbit',description:'A tiny meadow dweller inspired by one of Wonderland’s most mysterious encounters.'},
{id:'heartwood-princess',name:'Heartwood Princess',chapter:'Chapter VIII',rarity:'Rare',weight:4,color:'#e5b3a2',capsule:'#c27870',capsuleArt:'rose-garden',description:'A fairytale royal collectible with a heart-shaped spirit, inspired by the Queen’s garden.'},
{id:'petal-pals',name:'Petal Pals',chapter:'Wonderland Garden',rarity:'Common',weight:8,color:'#e9d4bd',capsule:'#d0a77c',capsuleArt:'mushroom',description:'A cheerful little flower friend with a petal bonnet, celebrating the magic of Wonderland’s garden.'},
{id:'bunny-timekeeper',name:'Bunny Timekeeper',chapter:'Chapter I',rarity:'Common',weight:8,color:'#bacae0',capsule:'#9db9ca',capsuleArt:'rabbit-hole',description:'A dapper rabbit with a curious sense of time, always on the way to another adventure.'},
{id:'white-rabbit',name:'The White Rabbit',chapter:'Chapter I',rarity:'Common',weight:7,color:'#c1d0ad',capsule:'#a7b997',description:'A familiar cream dress, a sage ribbon, and a very small companion who is always in a hurry.'},
{id:'rabbit-hole',name:'Down the Rabbit Hole',chapter:'Chapter I',rarity:'Common',weight:7,color:'#bacae0',capsule:'#9db9ca',description:'A powder-blue dress and a brass pocket watch. Time feels wonderfully uncertain down here.'},
{id:'mushroom',name:'The Mushroom Grove',chapter:'Chapter V',rarity:'Common',weight:7,color:'#dccda0',capsule:'#d0a77c',description:'Soft sage and mossy little toadstools — a reminder that the smallest discoveries can change everything.'},
{id:'tea-party',name:'A Mad Tea Party',chapter:'Chapter VII',rarity:'Uncommon',weight:5,color:'#e0b6c7',capsule:'#c995a7',description:'A rose-colored dress, a tiny porcelain cup, and an invitation to a very peculiar tea party.'},
{id:'rose-garden',name:'The Queen’s Garden',chapter:'Chapter VIII',rarity:'Rare',weight:4,color:'#e5b3a2',capsule:'#c27870',description:'A crimson ribbon and miniature garden roses, collected from the Queen’s curious garden.'},
{id:'secret-garden',name:'The Secret Garden',chapter:'Epilogue',rarity:'Secret',weight:2,color:'#c8b8dc',capsule:'#d1ad65',description:'A lucky little storyteller with a lilac ribbon, a golden flower, and an enchanted book of ideas.'}
];
const STORAGE='little-wonders-collection-v1';
function readCollection(){try{const v=JSON.parse(localStorage.getItem(STORAGE)||'{}');return Object.fromEntries(figures.map(f=>[f.id,Math.max(0,Math.min(999999,Math.floor(Number(v[f.id])||0)))]));}catch(_){return Object.fromEntries(figures.map(f=>[f.id,0]));}}
let collection=readCollection(),pending=null,phase='idle',currentFigure=null,revealVersion=0,toastTimer;
const saveCollection=()=>{try{localStorage.setItem(STORAGE,JSON.stringify(collection));}catch(_){showToast('Collection saved for this visit only.');}};
const totalCount=()=>figures.reduce((n,f)=>n+collection[f.id],0);
function randomFigure(){const random=new Uint32Array(1);crypto.getRandomValues(random);let val=random[0]/4294967296*figures.reduce((sum,f)=>sum+f.weight,0);for(const f of figures){val-=f.weight;if(val<0)return f;}return figures.at(-1);}
function showToast(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').classList.add('is-visible');toastTimer=setTimeout(()=>$('#toast').classList.remove('is-visible'),2500);}
function updateCollection(){const found=figures.filter(f=>collection[f.id]>0).length;$('#nav-count').textContent=`${found}/${figures.length}`;$('#collection-count').innerHTML=`${found} <small>/ ${figures.length} found</small>`;$('#progress-fill').style.width=`${found/figures.length*100}%`;const total=totalCount();$('#draw-count').textContent=`${total} capsule${total===1?'':'s'} opened`;$('#figure-grid').replaceChildren(...figures.map((f,i)=>{const n=collection[f.id],secret=f.rarity==='Secret',b=document.createElement('button');b.type='button';b.className=`figure-card ${n?'unlocked':'locked'} ${secret?'secret':''}`;b.style.setProperty('--card-color',f.color);b.disabled=!n;b.setAttribute('aria-label',n?`Inspect ${f.name}, ${n} collected`:`${secret?'Mystery figure':f.name}, not discovered`);b.innerHTML=`<div class="figure-art"><img src="assets/figures/${f.id}.webp" alt="${secret&&!n?'Mystery collectible silhouette':f.name+' 3D figure'}" loading="lazy"></div><div class="figure-info"><span class="figure-name">${secret&&!n?'Mystery chapter':f.name}</span><span class="figure-rarity">${f.rarity} · ${secret&&!n?'?':f.chapter}</span><span class="card-state">${n?n+' collected':'Not yet found'}</span></div>`;if(n)b.onclick=()=>inspectFigure(f);return b;}));if(found===figures.length)$('#collection-count').setAttribute('aria-label','Complete collection');}
$('#odds-grid').innerHTML=figures.map(f=>`<div><span>${f.rarity==='Secret'?'Mystery chapter':f.name}</span><strong>${f.weight}%</strong></div>`).join('');
$('#odds-btn').onclick=()=>{$('#odds').open=true;$('#odds').scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'});};
$('#reset-btn').onclick=()=>{if(totalCount()===0)return showToast('Your collection is already empty.');if(confirm('Clear this device’s Wonderland collection?')){collection=Object.fromEntries(figures.map(f=>[f.id,0]));saveCollection();updateCollection();showToast('Collection reset.');}};
$('#intro-count').textContent=figures.length;
$('#collection-total').textContent=figures.length;
updateCollection();

// A subtle hand-painted texture shared by the toy machine and capsule shells.
const grainCanvas=document.createElement('canvas');grainCanvas.width=grainCanvas.height=128;const gx=grainCanvas.getContext('2d');const pixels=gx.createImageData(128,128);let seed=47829;for(let i=0;i<pixels.data.length;i+=4){seed=(seed*1664525+1013904223)>>>0;const q=110+Math.round(seed/4294967296*32);pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=q;pixels.data[i+3]=255;}gx.putImageData(pixels,0,0);const grain=new THREE.CanvasTexture(grainCanvas);grain.wrapS=grain.wrapT=THREE.RepeatWrapping;grain.repeat.set(3,3);
const painted=(c,rough=.72,metal=0)=>new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal,bumpMap:grain,bumpScale:.013});
const flat=(c,rough=.75,metal=0)=>new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
const mat={sage:painted('#7eac91'),deep:painted('#406b58'),cream:painted('#f7e5bd'),gold:painted('#d3a352',.47,.17),rose:painted('#b96d66'),ivory:painted('#fff1d3'),dark:flat('#285345'),slot:flat('#283b30'),pink:painted('#d5a29a')};
const cameraSetup=(scene)=>{scene.add(new THREE.HemisphereLight('#fff0d8','#64836a',2.15));const key=new THREE.DirectionalLight('#fff2db',3.2);key.position.set(-4,7,6);scene.add(key);const fill=new THREE.DirectionalLight('#f4d5bc',1.05);fill.position.set(5,3,0);scene.add(fill);const rim=new THREE.DirectionalLight('#f5ffdf',1.4);rim.position.set(0,5,-5);scene.add(rim);};
function makeRenderer(canvas){const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;renderer.setClearColor(0x000000,0);return renderer;}
function mesh(g,m,x=0,y=0,z=0,parent){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);parent?.add(o);return o;}
const ballGeo=new THREE.SphereGeometry(1,36,24);
function ball(parent,x,y,z,sx,sy,sz,m){const o=mesh(ballGeo,m,x,y,z,parent);o.scale.set(sx,sy,sz);return o;}
function cylinder(parent,r1,r2,h,x,y,z,m,radial=64){return mesh(new THREE.CylinderGeometry(r1,r2,h,radial,1,false),m,x,y,z,parent);}
function ring(parent,r,t,x,y,z,m,horizontal=true){const o=mesh(new THREE.TorusGeometry(r,t,12,64),m,x,y,z,parent);if(horizontal)o.rotation.x=Math.PI/2;return o;}
function lathe(parent,points,m){return mesh(new THREE.LatheGeometry(points.map(([r,y])=>new THREE.Vector2(r,y)),72),m,0,0,0,parent);}
function softbox(parent,w,h,d,r,x,y,z,m){return mesh(new RoundedBoxGeometry(w,h,d,4,r),m,x,y,z,parent);}
function shadowPlane(parent,x,y,z,sx,sz,opacity=.24){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gradient=g.createRadialGradient(64,64,0,64,64,64);gradient.addColorStop(0,`rgba(47,67,47,${opacity})`);gradient.addColorStop(.5,`rgba(47,67,47,${opacity*.6})`);gradient.addColorStop(1,'rgba(47,67,47,0)');g.fillStyle=gradient;g.fillRect(0,0,128,128);const texture=new THREE.CanvasTexture(c);const plane=mesh(new THREE.PlaneGeometry(sx,sz),new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}),x,y,z,parent);plane.rotation.x=-Math.PI/2;return plane;}
function flower3D(parent,x,y,z,size,petalM=mat.rose){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);for(let i=0;i<5;i++){const a=i*2*Math.PI/5;const p=ball(g,Math.sin(a)*size*.57,Math.cos(a)*size*.57,0,size*.36,size*.51,size*.17,petalM);p.rotation.z=-a;}ball(g,0,0,size*.10,size*.25,size*.25,size*.14,mat.gold);return g;}
function capsule(color,r=.34,opaqueTop=false){const group=new THREE.Group();const lower=new THREE.Group(),upper=new THREE.Group();group.add(lower,upper);const m=painted(color,.54),top=new THREE.MeshPhysicalMaterial({color:'#fff2d8',roughness:.38,metalness:0,transparent:!opaqueTop,opacity:opaqueTop?1:.81,depthWrite:opaqueTop,clearcoat:.35,clearcoatRoughness:.45});const topGeo=new THREE.SphereGeometry(r,32,19,0,Math.PI*2,0,Math.PI/2),bottomGeo=new THREE.SphereGeometry(r,32,19,0,Math.PI*2,Math.PI/2,Math.PI/2);mesh(bottomGeo,m,0,0,0,lower);mesh(topGeo,top,0,0,0,upper);cylinder(lower,r*.99,r*.99,r*.075,0,-r*.025,0,m,40);ring(lower,r*.995,r*.038,0,0,0,painted(color,.56));ring(upper,r*.994,r*.025,0,r*.016,0,mat.ivory);const highlight=ball(upper,-r*.25,r*.53,r*.724,r*.09,r*.15,r*.02,new THREE.MeshBasicMaterial({color:'#fff9e9',transparent:true,opacity:.48,depthWrite:false}));highlight.rotation.z=.5;
// Tiny flower on coloured half makes each capsule distinct.
flower3D(lower,0,-r*.35,r*.932,r*.20,mat.ivory);
return {group,lower,upper};}
function labelTexture(text,sub){const c=document.createElement('canvas');c.width=512;c.height=208;const g=c.getContext('2d');g.fillStyle='#f9e9c4';g.fillRect(0,0,512,208);g.strokeStyle='#b59a69';g.lineWidth=5;g.strokeRect(9,9,494,190);g.strokeStyle='#90a18b';g.lineWidth=2;g.strokeRect(18,18,476,172);g.fillStyle='#365a47';g.textAlign='center';g.font='italic 54px Georgia';g.fillText(text,256,91);g.font='600 22px Arial';g.fillText(sub,256,138);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}

let machineView=null,revealView=null;
function initMachine(){
 const canvas=$('#machine-canvas'),fallback=$('#webgl-fallback'),tip=$('.drag-tip');
 // The exact same authored model is rendered for non-WebGL devices; the software fallback
 // is usable immediately while the small GLB is downloading.
 const renderedView={isWebGL:false,dispense(){fallback.disabled=true;fallback.classList.add('is-dispensing');setTimeout(()=>{fallback.classList.remove('is-dispensing');fallback.disabled=false;showCapsule();},reduced?0:650);}};
 machineView=renderedView;canvas.hidden=true;fallback.hidden=false;tip.textContent='Rendered 3D view';
 fallback.addEventListener('click',startDraw);
 try{
  const renderer=makeRenderer(canvas),scene=new THREE.Scene();cameraSetup(scene);
  const camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.set(2.8,3.38,7.45);
  const controls=new OrbitControls(camera,canvas);controls.target.set(0,1.95,0);controls.enableDamping=true;controls.enablePan=false;controls.enableZoom=false;controls.minPolarAngle=Math.PI*.34;controls.maxPolarAngle=Math.PI*.54;controls.minAzimuthAngle=-.52;controls.maxAzimuthAngle=.64;controls.rotateSpeed=.58;controls.update();
  const root=new THREE.Group();scene.add(root);shadowPlane(scene,0,-.05,0,4.0,3.4,.25);
  const outgoing=capsule('#d8a1a4',.175,true);root.add(outgoing.group);outgoing.group.visible=false;
  const loader=new GLTFLoader();
  loader.load('assets/machine/machine-v2.glb',gltf=>{
   const model=gltf.scene;root.add(model);
   const knob=model.getObjectByName('CrankAssembly'),hatch=model.getObjectByName('HatchAssembly'),caps=[];
   model.traverse(o=>{if(o.name.startsWith('ReservoirCapsule_'))caps.push({c:o,pos:o.position.clone(),rot:o.rotation.clone()});});
   if(!knob||!hatch||caps.length<10){console.warn('Machine animation groups missing');return;}
   const knobBase=knob.rotation.clone(),hatchBase=hatch.rotation.clone();
   let start=null,down=null;const raycaster=new THREE.Raycaster(),point=new THREE.Vector2();
   canvas.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};});
   canvas.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>7)return;const r=canvas.getBoundingClientRect();point.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);raycaster.setFromCamera(point,camera);if(raycaster.intersectObject(knob,true).length||raycaster.intersectObject(hatch,true).length)startDraw();});
   function resize(){const r=canvas.getBoundingClientRect();if(r.width<1||r.height<1)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();const d=camera.aspect<.8?8.4:7.6;camera.position.sub(controls.target).normalize().multiplyScalar(d).add(controls.target);controls.update();}
   new ResizeObserver(resize).observe(canvas);
   function activate(){if(phase==='dispensing'){setTimeout(activate,120);return;}canvas.hidden=false;fallback.hidden=true;tip.textContent='Drag to look around';machineView={isWebGL:true,dispense(f){outgoing.lower.children[0].material=painted(f.capsule,.54);start=performance.now();}};resize();}
   activate();
   function tick(now){requestAnimationFrame(tick);if(canvas.hidden)return;controls.update();if(start!==null){
    const t=Math.min(1,(now-start)/(reduced?260:1500)),turn=Math.min(1,t/.64);knob.rotation.z=knobBase.z-Math.PI*2*turn;
    for(let i=0;i<caps.length;i++){const v=caps[i],b=Math.sin(Math.PI*t)*.045;v.c.position.x=v.pos.x+Math.sin(i*2+t*16)*b;v.c.position.y=v.pos.y+Math.abs(Math.sin(i+t*21))*b;v.c.rotation.z=v.rot.z+Math.sin(t*16+i)*b*3;}
    const flap=Math.sin(Math.PI*Math.max(0,Math.min(1,(t-.48)/.52)));hatch.rotation.x=hatchBase.x+Math.max(0,flap)*1.02;
    if(t>.60){outgoing.group.visible=true;const w=(t-.60)/.40;outgoing.group.position.set(.55,.70+Math.sin(w*Math.PI)*.07-w*.47,.89+w*.64);outgoing.group.rotation.z=-w*3;}
    if(t>=1){start=null;knob.rotation.copy(knobBase);hatch.rotation.copy(hatchBase);for(const v of caps){v.c.position.copy(v.pos);v.c.rotation.copy(v.rot);}outgoing.group.visible=false;setTimeout(showCapsule,reduced?0:80);}
   }renderer.render(scene,camera);}
   requestAnimationFrame(tick);
  },undefined,error=>console.warn('Machine model unavailable, keeping rendered version',error));
 }catch(error){console.warn('3D preview unavailable, using model render',error);}
}

function initReveal(){if(revealView)return revealView;try{const canvas=$('#reveal-canvas'),renderer=makeRenderer(canvas),scene=new THREE.Scene();cameraSetup(scene);const camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.set(2.9,2.1,6.1);const controls=new OrbitControls(camera,canvas);controls.target.set(0,1.18,0);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=3.5;controls.maxDistance=10;controls.minPolarAngle=.26;controls.maxPolarAngle=Math.PI*.79;controls.update();const stage=new THREE.Group();scene.add(stage);shadowPlane(scene,0,-.025,0,3.2,2.8,.22);const loader=new GLTFLoader();let active=null,opening=false,openAt=0,complete=null,mode='capsule',raf=0,gen=0;const remove=()=>{if(active?.group){stage.remove(active.group);active=null;}};
 function resize(){const r=canvas.getBoundingClientRect();if(r.width<1||r.height<1)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();}
 const ro=new ResizeObserver(resize);ro.observe(canvas);
 const tick=now=>{raf=requestAnimationFrame(tick);if(!$('#reveal-dialog').open)return;controls.update();if(active&&mode==='capsule'){if(!reduced&&!opening){active.group.rotation.y+=.008;active.group.position.y=.95+.06*Math.sin(now*.0022);}if(opening){const t=Math.min(1,(now-openAt)/(reduced?150:790)),e=1-Math.pow(1-t,3);active.upper.position.y=e*1.38;active.upper.position.x=-.6*e;active.upper.rotation.z=.75*e;active.lower.position.y=-.5*e;active.lower.rotation.z=-.25*e;if(t>=1){opening=false;const cb=complete;complete=null;cb?.();}}}else if(active&&mode==='figure'&&!reduced&&controls.autoRotate){}renderer.render(scene,camera);};raf=requestAnimationFrame(tick);
 revealView={capsule(f){gen++;remove();mode='capsule';opening=false;controls.autoRotate=false;const c=capsule(f.capsule,.79);c.group.position.set(0,.94,0);stage.add(c.group);active=c;camera.position.set(2.3,2.1,5.4);controls.target.set(0,.94,0);controls.update();canvas.hidden=false;$('#reveal-fallback').hidden=true;requestAnimationFrame(resize);},open(done){if(!active||mode!=='capsule'){done();return;}opening=true;complete=done;openAt=performance.now();},figure(f,version){const token=++gen;remove();mode='figure';opening=false;controls.autoRotate=false;canvas.hidden=false;$('#reveal-fallback').hidden=true;$('#view-tip').textContent='Loading your 3D figure…';loader.load(`assets/models/${f.id}.glb`,gltf=>{if(token!==gen||version!==revealVersion)return;const model=gltf.scene;const box=new THREE.Box3().setFromObject(model),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());const norm=2.5/Math.max(size.x,size.y,size.z);model.scale.setScalar(norm);model.position.set(-center.x*norm,-box.min.y*norm,-center.z*norm);const group=new THREE.Group();group.add(model);stage.add(group);active={group};const centerY=size.y*norm/2;camera.position.set(2.2,centerY+.76,5.55);controls.target.set(0,centerY,0);controls.update();controls.autoRotate=!reduced;controls.autoRotateSpeed=.75;$('#view-tip').textContent='Drag to rotate · pinch to zoom';requestAnimationFrame(resize);},undefined,error=>{if(token!==gen)return;console.warn('GLB could not load',error);showFallback(f);});},close(){gen++;opening=false;complete=null;remove();controls.autoRotate=false;},isWebGL:true};return revealView;}catch(error){console.warn('3D reveal unavailable',error);revealView={capsule(f){showFallback(f,'capsule');},open(done){const f=pending, version=revealVersion, img=$('#reveal-fallback');img.classList.add('fallback-opening');setTimeout(()=>{if(phase!=='opening'||version!==revealVersion||!f)return;img.src=`assets/fallbacks/${f.capsuleArt||f.id}-open.webp`;setTimeout(()=>{if(phase!=='opening'||version!==revealVersion)return;img.classList.remove('fallback-opening');done();},reduced?0:350);},reduced?0:310);},figure(f){showFallback(f);},close(){clearFallback();},isWebGL:false};return revealView;}}
let fallbackFigure=null,fallbackFrame=0,fallbackDrag=null;
const fallbackImg=$('#reveal-fallback');
function clearFallback(){fallbackFigure=null;fallbackDrag=null;fallbackFrame=0;fallbackImg.classList.remove('fallback-opening','can-rotate');}
function showFallback(f,mode='figure'){
 clearFallback();$('#reveal-canvas').hidden=true;fallbackImg.hidden=false;
 if(mode==='capsule'){
  fallbackImg.src=`assets/fallbacks/${f.capsuleArt||f.id}-capsule.webp`;fallbackImg.alt='Closed Wonderland capsule';$('#view-tip').textContent='Tap Open capsule to continue';
  const next=new Image();next.src=`assets/fallbacks/${f.capsuleArt||f.id}-open.webp`;
 }else{
  fallbackFigure=f;fallbackImg.classList.add('can-rotate');fallbackImg.src=`assets/fallbacks/${f.id}-turn-0.webp`;
  fallbackImg.alt=f.name+' 3D-rendered figure, front view';$('#view-tip').textContent='Drag to rotate · rendered 3D views';
  for(let i=1;i<8;i++){const prev=new Image();prev.src=`assets/fallbacks/${f.id}-turn-${i}.webp`;}
 }
}
function rotateFallback(frame){if(!fallbackFigure)return;fallbackFrame=((frame%8)+8)%8;fallbackImg.src=`assets/fallbacks/${fallbackFigure.id}-turn-${fallbackFrame}.webp`;fallbackImg.alt=fallbackFigure.name+' rendered at '+(fallbackFrame*45)+' degrees';}
fallbackImg.addEventListener('pointerdown',event=>{if(!fallbackFigure)return;fallbackDrag={start:event.clientX,frame:fallbackFrame};fallbackImg.setPointerCapture(event.pointerId);});
fallbackImg.addEventListener('pointermove',event=>{if(!fallbackDrag||!fallbackFigure)return;let frame=fallbackDrag.frame-Math.round((event.clientX-fallbackDrag.start)/22);if(((frame%8)+8)%8!==fallbackFrame)rotateFallback(frame);});
for(const event of ['pointerup','pointercancel','lostpointercapture'])fallbackImg.addEventListener(event,()=>{fallbackDrag=null;});
fallbackImg.addEventListener('keydown',event=>{if(!fallbackFigure||!['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();rotateFallback(fallbackFrame+(event.key==='ArrowRight'?1:-1));});


const dialog=$('#reveal-dialog');
function startDraw(){if(phase!=='idle')return;phase='dispensing';pending=randomFigure();$('#draw-btn').disabled=true;$('#machine-status').textContent='Turning the crank…';machineView.dispense(pending);}
function showCapsule(){if(phase!=='dispensing'||!pending)return;phase='capsule';revealVersion++;currentFigure=null;$('#machine-status').textContent='Capsule dispensed';$('#reveal-category').textContent='Your capsule';$('#rarity-line').hidden=true;$('#reveal-title').textContent='What’s inside?';$('#reveal-description').textContent='Open your capsule to see which figure you found.';$('#discovery-note').hidden=true;$('#reveal-actions').hidden=true;$('#open-capsule').hidden=false;$('#open-capsule').disabled=false;$('#view-tip').textContent='Your capsule is waiting';dialog.showModal();initReveal().capsule(pending);$('#open-capsule').focus({preventScroll:true});}
function openCapsule(){if(phase!=='capsule'||!pending)return;phase='opening';$('#open-capsule').disabled=true;const f=pending;initReveal().open(()=>{if(phase!=='opening'||!pending)return;const previous=collection[f.id];collection[f.id]=previous+1;saveCollection();updateCollection();pending=null;phase='revealed';presentFigure(f,previous===0,previous>0,false);});}
function presentFigure(f,isNew,duplicate,inspect){currentFigure=f;$('#reveal-category').textContent=f.chapter.toUpperCase();$('#rarity-line').hidden=false;$('#rarity-line').textContent=f.rarity;$('#reveal-title').textContent=f.name;$('#reveal-description').textContent=f.description;$('#discovery-note').hidden=false;$('#discovery-note').textContent=inspect?`Collected ${collection[f.id]} time${collection[f.id]===1?'':'s'}.`:isNew?'New figure added to your collection.':`You’ve collected ${collection[f.id]} of this figure.`;$('#open-capsule').hidden=true;$('#reveal-actions').hidden=false;initReveal().figure(f,revealVersion);if(!inspect)$('#again-btn').focus({preventScroll:true});}
function inspectFigure(f){if(phase!=='idle'||!collection[f.id])return;phase='inspect';revealVersion++;dialog.showModal();presentFigure(f,false,false,true);}
function resetReveal(){revealVersion++;clearFallback();initReveal().close();pending=null;currentFigure=null;phase='idle';$('#draw-btn').disabled=false;$('#machine-status').textContent='Ready to draw';}
$('#draw-btn').onclick=startDraw;$('#open-capsule').onclick=openCapsule;$('#close-reveal').onclick=()=>dialog.close();dialog.addEventListener('close',resetReveal);dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
$('#again-btn').onclick=()=>{dialog.close();setTimeout(()=>{if(phase==='idle'){startDraw();}else{resetReveal();startDraw();}},40);};$('#collection-btn').onclick=()=>{dialog.close();$('#collection').scrollIntoView({behavior:reduced?'auto':'smooth'});};
initMachine();
