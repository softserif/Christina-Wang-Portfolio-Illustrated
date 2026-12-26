/* Public-facing visual summary of the ArthRegen brand system. */
window.arthGuidelines = () => `
<section class="brand-guide" aria-labelledby="guide-title">
  <div class="section-line"><h2 id="guide-title">ArthRegen brand guidelines</h2><span>Visual system / 01</span></div>
  <p class="guide-intro">A visual guide to the identity, from the mark to bilingual typography.</p>
  <div class="guide-grid">
    <article class="guide-card">
      <div class="guide-label"><span>01 / Logo system</span></div>
      <div class="logo-specimen" id="logo-specimen"><div class="logo-boundary"><img src="assets/arthregen-logo.svg" alt="ArthRegen logo"></div></div>
      <button type="button" class="guide-button" id="clear-toggle" aria-pressed="false">Show clear space</button>
      <p>Keep a clear area around the mark equal to the circle’s height. Preserve the original proportions and gradient.</p>
    </article>
    <article class="guide-card">
      <div class="guide-label"><span>02 / Color palette</span></div>
      <div class="swatch-grid">${[
        ['Navy','#1E3A8A'],['Blue','#2168A0'],['Teal','#2DB1A4'],['Ink','#0F172A'],['Slate','#475569'],['Mist','#E2E8F0'],['Bone','#F8FAFC'],['White','#FFFFFF']
      ].map(([name,hex])=>`<button type="button" class="swatch" data-hex="${hex}" aria-label="Copy ${name} ${hex}"><span style="background:${hex}"></span><b>${name}</b><small>${hex}</small></button>`).join('')}</div>
      <p>Approximate digital values from the working brand system. Select a swatch to copy its hex value.</p>
      <span class="guide-status" role="status" id="guide-status"></span>
    </article>
    <article class="guide-card">
      <div class="guide-label"><span>03 / Typography</span></div>
      <div class="type-spec" id="guide-type" data-face="latin">Healing motion.</div>
      <div class="guide-buttons" role="group" aria-label="Typography specimen">
        <button class="guide-button" type="button" data-guide-face="latin" aria-pressed="true">Inter</button>
        <button class="guide-button" type="button" data-guide-face="korean" aria-pressed="false">Pretendard</button>
        <button class="guide-button" type="button" data-guide-face="mono" aria-pressed="false">IBM Plex Mono</button>
      </div>
      <p>Inter and Pretendard form the Latin and Korean pairing. IBM Plex Mono is reserved for technical details.</p>
    </article>
    <article class="guide-card">
      <div class="guide-label"><span>04 / Gradient system</span></div>
      <div class="gradient-spec" aria-label="Navy through blue to teal gradient"></div>
      <p>Continuous blue-to-teal transitions connect larger visual moments. Neutral surfaces keep content legible.</p>
    </article>
  </div>
</section>`;
document.addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.id === 'clear-toggle') {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    b.textContent = on ? 'Hide clear space' : 'Show clear space';
    document.querySelector('#logo-specimen').classList.toggle('show-clear', on);
  }
  if (b.dataset.guideFace) {
    const face = b.dataset.guideFace, specimen = document.querySelector('#guide-type');
    specimen.dataset.face = face;
    specimen.textContent = {latin:'Healing motion.',korean:'움직임을 치유하고',mono:'AR / 001'}[face];
    document.querySelectorAll('[data-guide-face]').forEach(x => x.setAttribute('aria-pressed',String(x===b)));
  }
  if (b.dataset.hex) {
    const status = document.querySelector('#guide-status');
    try { await navigator.clipboard.writeText(b.dataset.hex); status.textContent = b.dataset.hex + ' copied.'; }
    catch { status.textContent = 'Hex value: ' + b.dataset.hex; }
  }
});
