/* Editorial case study for the ArthRegen identity. */
(() => {
  if (new URLSearchParams(location.search).get('id') !== 'arthregen') return;
  const root = document.querySelector('#case-content');
  if (!root) return;
  // The published artwork scripts run first and supply the original guide pages.
  const homepage = root.querySelector('.website-capture img')?.src;
  const originalGuides = window.arthregenGuidelines || [];
  // The source pages are identity, logo, type, color, web, merch.
  const guide = [0, 2, 1, 3, 4, 5].map(index => originalGuides[index]);
  const guideTitles = ['Identity concept', 'Typography', 'Logo variations', 'Color palette', 'Website application', 'Merch design'];
  if (!homepage || originalGuides.length !== 6) return;
  const style = document.createElement('style');
  style.textContent = `
    .ar-case {--ar-ink:#1d2252;--ar-teal:#2cb1a3;--ar-mist:#e2e7f0;--ar-line:rgba(29,34,82,.22);color:var(--ar-ink)}
    .ar-case * {box-sizing:border-box}
    .ar-case h1,.ar-case h2,.ar-case h3,.ar-case p,.ar-case figure {margin:0}
    .ar-case h1,.ar-case h2,.ar-case h3 {color:inherit;letter-spacing:-.045em;line-height:1.08}
    .ar-case p {line-height:1.55}
    .ar-case a {color:inherit}
    .ar-case .ar-kicker {font-size:11px;font-weight:750;letter-spacing:.13em;text-transform:uppercase}
    .ar-case .ar-top {display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:clamp(30px,5vw,75px)}
    .ar-case .ar-top a,.ar-case .ar-link {text-decoration:underline;text-underline-offset:4px;font-weight:700}
    .ar-case .ar-title {font-size:clamp(54px,9vw,150px);font-weight:650;line-height:.94}
    .ar-case .ar-deck {font-size:clamp(19px,2.2vw,34px);max-width:760px;margin-top:18px;letter-spacing:-.035em}
    .ar-case .ar-board {margin-top:clamp(25px,3vw,52px);position:relative;overflow:hidden;min-height:clamp(280px,38vw,640px);display:grid;place-items:center;background:radial-gradient(ellipse at 18% 90%,#b9dfdd 0%,transparent 52%),linear-gradient(125deg,#f4f6fb 8%,#dce5ef 48%,#94b9cd 100%);isolation:isolate}
    .ar-case .ar-board:before,.ar-case .ar-board:after {content:'';position:absolute;z-index:-1;border:1px solid rgba(29,34,82,.16);border-radius:50%;width:65%;aspect-ratio:1;right:-23%;top:-60%}
    .ar-case .ar-board:after {width:77%;right:-29%;top:-79%}
    .ar-case .ar-board img {width:min(53%,650px);height:auto;display:block}
    .ar-case .ar-board-label {position:absolute;left:22px;bottom:18px;color:var(--ar-ink)}
    .ar-case .ar-jumps {display:flex;flex-wrap:wrap;gap:10px 22px;padding:18px 0;border-bottom:1px solid var(--ar-line)}
    .ar-case .ar-jumps a {font-size:13px;text-decoration:none;font-weight:700}
    .ar-case .ar-jumps a:hover {text-decoration:underline;text-underline-offset:4px}
    .ar-case .ar-section {margin-top:clamp(65px,9vw,150px);scroll-margin-top:90px}
    .ar-case .ar-section-head {border-top:1px solid var(--ar-line);padding-top:14px;margin-bottom:clamp(22px,3vw,46px);display:flex;justify-content:space-between;align-items:baseline;gap:20px}
    .ar-case .ar-section-head h2 {font-size:clamp(29px,4vw,64px);font-weight:650}
    .ar-case .ar-num {white-space:nowrap}
    .ar-case .ar-brief {display:grid;grid-template-columns:1.1fr .7fr;gap:clamp(24px,7vw,110px)}
    .ar-case .ar-lead {font-size:clamp(23px,3vw,46px);line-height:1.24;letter-spacing:-.045em;max-width:850px}
    .ar-case .ar-facts {display:grid;gap:0;margin:0}
    .ar-case .ar-facts div {border-bottom:1px solid var(--ar-line);padding:12px 0;display:grid;grid-template-columns:90px 1fr;gap:12px}
    .ar-case .ar-facts dt {font-size:12px;font-weight:750;text-transform:uppercase;letter-spacing:.06em}
    .ar-case .ar-facts dd {margin:0;font-size:15px}
    .ar-case .ar-concept {display:grid;grid-template-columns:1fr 1fr;gap:clamp(18px,3vw,50px);align-items:center}
    .ar-case .ar-concept-board {min-height:260px;aspect-ratio:1.45;display:grid;place-items:center;background:var(--ar-mist);position:relative;padding:12%}
    .ar-case .ar-concept-board {padding:0;overflow:hidden;background:linear-gradient(135deg,#edf0f6,#c5dce0)}
    .ar-case .ar-symbol {position:relative;width:42%;aspect-ratio:1}
    .ar-case .ar-symbol svg {width:100%;height:100%;display:block}
    .ar-case .ar-board-note {position:absolute;bottom:14px;left:16px;font-size:10px;letter-spacing:.1em;text-transform:uppercase;font-weight:750}
    .ar-case .ar-type-study {display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--ar-line);margin-top:26px;border:1px solid var(--ar-line)}
    .ar-case .ar-type-study > div {padding:clamp(18px,3vw,44px);background:#f2f3f7}
    .ar-case .ar-type-study strong {display:block;font-size:clamp(25px,3.5vw,56px);line-height:1.15;letter-spacing:-.05em;margin-top:12px}
    .ar-case .ar-type-study small {display:block;margin-top:10px;font-size:14px}
    .ar-case .ar-dialog[data-mode="guide"] img {width:100%;height:auto;max-height:calc(92vh - 65px);object-fit:contain}
    .ar-case .ar-concept-copy {display:grid;gap:18px}
    .ar-case .ar-concept-copy h3 {font-size:clamp(24px,3vw,44px)}
    .ar-case .ar-concept-copy p {font-size:clamp(16px,1.5vw,23px)}
    .ar-case .ar-palette {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
    .ar-case .ar-swatch {border:1px solid var(--ar-line);padding:0;background:transparent;text-align:left;color:inherit;font:inherit;cursor:pointer;min-width:0}
    .ar-case .ar-swatch-color {display:block;height:clamp(90px,15vw,230px)}
    .ar-case .ar-swatch-label {display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:12px;font-size:14px;font-weight:700}
    .ar-case .ar-caption {font-size:13px;opacity:.85;margin-top:10px}
    .ar-case .ar-gradient {height:clamp(70px,10vw,160px);background:linear-gradient(110deg,#1d2252,#276196 48%,#2cb1a3);margin-top:18px}
    .ar-case .ar-system-notes {display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px}
    .ar-case .ar-system-notes h3 {font-size:22px;margin-bottom:8px}
    .ar-case .ar-web-frame {background:#e2e7f0;padding:clamp(12px,2.5vw,38px)}
    .ar-case .ar-crop {overflow:hidden;background:#d0dae5;aspect-ratio:1.7}
    .ar-case .ar-crop img {width:100%;height:100%;object-fit:cover;display:block}
    .ar-case .ar-web-actions {display:flex;gap:16px 24px;align-items:center;flex-wrap:wrap;margin-top:16px}
    .ar-case .ar-button {background:var(--ar-ink);color:white;border:1px solid var(--ar-ink);padding:11px 17px;border-radius:2px;font:inherit;font-weight:700;cursor:pointer}
    .ar-case .ar-web-details {display:grid;grid-template-columns:minmax(0,1fr);gap:18px;margin-top:22px}
    .ar-case .ar-web-details .ar-crop {aspect-ratio:1.6}
    .ar-case .ar-web-details figcaption,.ar-case .ar-guides figcaption {font-size:14px;font-weight:650;margin-top:8px}
    #case-content.ar-case #ar-guides .ar-guides {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));max-width:680px;margin-inline:auto;gap:18px 20px}
    .ar-case .ar-guide-button {padding:0;border:1px solid var(--ar-line);background:var(--ar-mist);width:100%;cursor:zoom-in;display:block}
    .ar-case .ar-guide-button img {width:100%;height:auto;display:block}
    .ar-case .ar-end {margin:clamp(60px,8vw,130px) 0 30px;border-top:1px solid var(--ar-line);padding-top:20px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}
    .ar-case .ar-dialog {padding:0;border:0;background:#f4f6fb;color:var(--ar-ink);width:min(1100px,94vw);max-width:94vw;max-height:92vh;overflow:auto}
    .ar-case .ar-dialog::backdrop {background:rgba(12,19,42,.78)}
    .ar-case .ar-dialog-bar {position:sticky;top:0;background:#f4f6fb;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;z-index:1;border-bottom:1px solid var(--ar-line)}
    .ar-case .ar-dialog-bar button {font:inherit;font-weight:700;color:var(--ar-ink);background:transparent;border:1px solid var(--ar-line);padding:8px 12px;cursor:pointer}
    .ar-case .ar-dialog img {display:block;width:100%;height:auto}
    .ar-case button:focus-visible,.ar-case a:focus-visible {outline:3px solid #287b91;outline-offset:4px}
    @media(max-width:700px) {
      .ar-case .ar-brief,.ar-case .ar-concept,.ar-case .ar-system-notes {grid-template-columns:1fr}
      #case-content.ar-case #ar-guides .ar-guides {gap:12px}
      .ar-case .ar-web-details,.ar-case .ar-type-study {grid-template-columns:1fr}
      .ar-case .ar-board img {width:68%}
      .ar-case .ar-swatch-label {padding:8px;font-size:12px}
      .ar-case .ar-section-head {align-items:flex-start}
    }
  `;
  document.head.append(style);
  root.classList.add('ar-case');
  root.innerHTML = `
    <header>
      <div class="ar-top ar-kicker"><a href="../index.html#work">← All work</a><span>Identity / Digital</span></div>
      <h1 class="ar-title">ArthRegen</h1>
      <p class="ar-deck">A visual identity for the idea of restored movement.</p>
        <dl class="ar-facts ar-header-facts">
          <div><dt>Field</dt><dd>Regenerative medicine</dd></div>
          <div><dt>My role</dt><dd>Brand identity and digital art direction</dd></div>
          <div><dt>Scope</dt><dd>Identity, guidelines, print and website</dd></div>
        </dl>
    </header>
    <nav class="ar-jumps" aria-label="ArthRegen case study sections">
      <a href="#ar-brief">Project overview</a><a href="#ar-guides">Guidelines</a><a href="#ar-system">Visual system</a><a href="#ar-web">Website</a>
    </nav>
    <section class="ar-section" id="ar-brief">
      <div class="ar-section-head"><h2>Project overview</h2><span class="ar-num ar-kicker">01 / Context</span></div>
      <div class="ar-brief ar-refined-brief">
        <p class="ar-lead">ArthRegen needed a visual language that could express scientific precision and the human promise of recovery across print and digital.</p>

      </div>
    </section>
    <section class="ar-section" id="ar-guides">
      <div class="ar-section-head"><h2>Brand guidelines</h2><span class="ar-num ar-kicker">02 / Reference</span></div>
      <div class="ar-guides">
        ${guide.map((src,i)=>`<figure><button type="button" class="ar-guide-button" data-guide="${i}" aria-label="Enlarge ${guideTitles[i]}"><img src="${src}" alt="${guideTitles[i]} brand guideline page" loading="lazy"></button><figcaption>0${i+1} / ${guideTitles[i]}</figcaption></figure>`).join('')}
      </div>
    </section>
    <section class="ar-section" id="ar-system">
      <div class="ar-section-head"><h2>A restrained visual system</h2><span class="ar-num ar-kicker">03 / Identity</span></div>
      <div class="ar-palette">
        ${[['Teal','#2CB1A3'],['Navy','#1D2252'],['Mist','#E2E7F0']].map(([name,hex])=>`<button class="ar-swatch" type="button" data-color="${hex}" aria-label="Copy ${name} ${hex}"><span class="ar-swatch-color" style="background:${hex}"></span><span class="ar-swatch-label"><span>${name}</span><span>${hex}</span></span></button>`).join('')}
      </div>
      <p class="ar-caption" role="status" id="ar-copy-status">Select a swatch to copy its digital color value.</p>
      <div class="ar-gradient" aria-label="Navy to teal gradient"></div>
      <div class="ar-system-notes">
        <div><h3>Color in motion</h3><p>Navy provides a stable base. Teal and the transition between them bring energy to larger applications, while pale surfaces support legibility.</p></div>
        <div><h3>Consistent hierarchy</h3><p>The mark retains its proportions across applications. The website organizes Korean and English content with a clear hierarchy for navigation, headings and supporting text.</p></div>
      </div>
    </section>
    <section class="ar-section" id="ar-web">
      <div class="ar-section-head"><h2>Website art direction</h2><span class="ar-num ar-kicker">04 / Digital</span></div>
      <figure class="ar-web-frame">
        <div class="ar-crop"><img src="${homepage}" alt="ArthRegen Korean homepage hero and navigation" style="object-position:top"></div>
        <figcaption class="ar-caption">Homepage opening · Korean desktop</figcaption>
      </figure>
      <div class="ar-web-actions">
        <button type="button" class="ar-button" data-view-home>View full homepage</button>
        <a class="ar-link" href="https://www.arthregen.co.kr/" target="_blank" rel="noopener noreferrer">Visit ArthRegen ↗</a>
      </div>
      <div class="ar-web-details">
        <figure><div class="ar-crop"><img src="${homepage}" alt="Lower sections and footer of the ArthRegen homepage" loading="lazy" style="object-position:center bottom"></div><figcaption>Lower page and footer</figcaption></figure>
      </div>
      <p class="ar-caption">Movement-led imagery introduces the brand. A structured page layout carries the identity into company and research content.</p>
    </section>
    <div class="ar-end"><a class="ar-link" href="../index.html#work">← All work</a></div>
    <dialog class="ar-dialog" aria-label="Artwork viewer">
      <div class="ar-dialog-bar"><strong class="ar-view-title"></strong><button type="button" class="ar-close">Close</button></div>
      <img class="ar-view-image" alt="">
    </dialog>
  `;
  const dialog = root.querySelector('.ar-dialog');
  const view = (src,title) => {
    dialog.dataset.mode = title === 'ArthRegen full homepage' ? 'home' : 'guide';
    dialog.scrollTop = 0;
    dialog.querySelector('.ar-view-title').textContent = title;
    const img = dialog.querySelector('img');
    img.src = src;
    img.alt = title;
    dialog.showModal();
  };
  root.addEventListener('click', async e => {
    const button = e.target.closest('button');
    if (!button) return;
    if (button.matches('.ar-close')) dialog.close();
    if (button.hasAttribute('data-view-home')) view(homepage,'ArthRegen full homepage');
    if (button.dataset.guide !== undefined) view(guide[Number(button.dataset.guide)],guideTitles[Number(button.dataset.guide)]);
    if (button.dataset.color) {
      const status = root.querySelector('#ar-copy-status');
      try { await navigator.clipboard.writeText(button.dataset.color); status.textContent = button.dataset.color + ' copied.'; }
      catch { status.textContent = 'Color value ' + button.dataset.color; }
    }
  });
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
})();
