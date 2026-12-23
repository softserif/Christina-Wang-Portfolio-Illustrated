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

(() => {const root=document.documentElement;if(!matchMedia("(pointer:fine) and (hover:hover)").matches)return;root.classList.add("flower-cursor");let timer;document.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;root.classList.add("cursor-lit");clearTimeout(timer);timer=setTimeout(()=>root.classList.remove("cursor-lit"),420)},{passive:true});addEventListener("blur",()=>root.classList.remove("cursor-lit"));})();
