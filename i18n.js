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
