(() => {
  const scenes = [
    { title: 'The White Rabbit', chapter:'Chapter I', kr:'흰 토끼', image: 'assets/wonderland-chapter-i-rabbit.png', alt: 'Christina and the white rabbit at the entrance to the rabbit hole' },
    { title: 'Down the Rabbit-Hole', chapter:'Chapter I', kr:'토끼 굴 속으로', image: 'assets/wonderland-chapter-i-descent.png', alt: 'Christina falling through a magical spiral of clocks and playing cards' },
    { title: 'Advice from a Caterpillar', chapter:'Chapter V', kr:'쐐기벌레의 조언', image: 'assets/wonderland-chapter-v.png', alt: 'The original Christina heroine listening to a caterpillar on a giant mushroom in a painted forest' },
    { title: 'A Mad Tea-Party', chapter:'Chapter VII', kr:'이상한 티 파티', image: 'assets/wonderland-chapter-vii.png', alt: 'Christina at the whimsical woodland tea party' },
    { title: 'The Queen’s Croquet-Ground', chapter:'Chapter VIII', kr:'여왕의 크로케 경기장', image: 'assets/wonderland-chapter-viii-v2.png', alt: 'Christina in an enchanted rose garden with a flamingo and playing card gardeners' },
    { title: 'A Garden of Ideas', chapter:'Epilogue', kr:'아이디어의 정원', image: 'assets/sequence/frame-0217.webp?v=10', alt: 'Christina drawing at a desk amid giant flowers in the closing garden' }
  ];
  const find = (selector) => document.querySelector(selector);
  const picker=find('#scene-picker');
  picker.innerHTML=scenes.map((s,i)=>'<button type="button" data-scene="'+i+'" aria-label="'+s.title+', '+s.chapter+'" title="'+s.title+'" aria-pressed="'+(i===0)+'"><img src="'+s.image+'" alt="" loading="lazy"><span>'+s.title+'</span><small>'+s.chapter+'</small></button>').join('');
  const sceneButtons = [...document.querySelectorAll('[data-scene]')];
  const sideButtons = [...document.querySelectorAll('[data-side]')];
  const recipient = find('#recipient');
  const message = find('#message');
  const status = find('#post-status');
  let sceneIndex = 0;
  let side = 'front';
  const number = (index) => String(index + 1).padStart(2, '0');

  function showSide(next) {
    side = next;
    find('#card-front').hidden = side !== 'front';
    find('#card-back').hidden = side !== 'back';
    sideButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.side === side)));
  }

  function selectScene(index) {
    sceneIndex = index;
    const scene = scenes[index];
    find('#scene-image').src = scene.image;
    find('#scene-image').alt = scene.alt;
    find('#scene-title').textContent = document.documentElement.lang==='ko'?scene.kr:scene.title;
    find('#scene-number').textContent = scene.chapter;
    find('#edition').textContent = 'Edition ' + number(index) + ' / ' + String(scenes.length).padStart(2, "0");
    sceneButtons.forEach((button) => button.setAttribute('aria-pressed', String(Number(button.dataset.scene) === index)));
    showSide('front');
    status.textContent = scene.title + ' postcard selected.';
  }

  function updateWriting() {
    find('#preview-recipient').textContent = recipient.value || 'To a friend';
    find('#preview-message').textContent = message.value;
    find('#message-count').textContent = message.value.length + ' / 180';
  }

  sceneButtons.forEach((button) => button.addEventListener('click', () => selectScene(Number(button.dataset.scene))));
  sideButtons.forEach((button) => button.addEventListener('click', () => showSide(button.dataset.side)));
  find('#surprise').addEventListener('click', () => selectScene((sceneIndex + 1 + Math.floor(Math.random() * (scenes.length - 1))) % scenes.length));
  [recipient, message].forEach((field) => field.addEventListener('input', () => { updateWriting(); showSide('back'); }));
  updateWriting();
  selectScene(0);
  window.addEventListener('portfolio-language',()=>{
    const korean=document.documentElement.lang==='ko';
    sceneButtons.forEach((button,i)=>{const title=korean?scenes[i].kr:scenes[i].title;button.querySelector('span').textContent=title;button.setAttribute('aria-label',title+', '+scenes[i].chapter);button.title=title;});
    find('#scene-title').textContent=korean?scenes[sceneIndex].kr:scenes[sceneIndex].title;
  });

  function wrapText(context, value, x, y, width, lineHeight) {
    let line = '';
    let cursor = y;
    for (const paragraph of value.split('\n')) {
      line = '';
      for (const word of paragraph.split(/\s+/)) {
        const candidate = line ? line + ' ' + word : word;
        if (context.measureText(candidate).width > width && line) {
          context.fillText(line, x, cursor);
          cursor += lineHeight;
          line = word;
        } else {
          line = candidate;
        }
        while (context.measureText(line).width > width && line.length > 1) {
          let split = line.length - 1;
          while (split > 1 && context.measureText(line.slice(0, split)).width > width) split--;
          context.fillText(line.slice(0, split), x, cursor);
          cursor += lineHeight;
          line = line.slice(split);
        }
      }
      context.fillText(line, x, cursor);
      cursor += lineHeight;
    }
  }

  function drawFront(context, image, scene, x) {
    const w = 1500, h = 1050, margin = 36;
    context.fillStyle = '#fff4dc';
    context.fillRect(x, 0, w, h);
    const iw = w - margin * 2, ih = 875;
    const scale = Math.min(iw / image.width, ih / image.height);
    const sw = image.width * scale, sh = image.height * scale;
    context.fillStyle = "#284c40"; context.fillRect(x+margin,margin,iw,ih);
    context.drawImage(image, x + margin + (iw-sw)/2, margin + (ih-sh)/2, sw, sh);
    context.fillStyle = '#284c40';
    context.font = '600 24px "General Sans", Arial, sans-serif';
    context.textAlign = 'left';
    context.fillText('WONDERLAND', x + margin, 978);
    context.textAlign = 'center';
    context.font = 'italic 49px "EB Garamond", Georgia, serif';
    context.fillText(scene.title, x + w / 2, 983, 980);
    context.textAlign = 'right';
    context.font = '600 24px "General Sans", Arial, sans-serif';
    context.fillText(scene.chapter.toUpperCase(), x + w - margin, 978);
    context.textAlign = 'left';
  }

  function drawBack(context, x) {
    context.fillStyle = '#fff4dc';
    context.fillRect(x, 0, 1500, 1050);
    context.fillStyle = '#284c40';
    context.strokeStyle = '#284c40';
    context.font = 'italic 80px "EB Garamond", Georgia, serif';
    context.fillText('Postcard', x + 65, 140);
    context.save();
    context.translate(x + 1320, 125);
    context.rotate(0.08);
    context.lineWidth = 4;
    context.setLineDash([9, 7]);
    context.strokeRect(-65, -78, 130, 156);
    context.setLineDash([]);
    context.font = '72px Georgia';
    context.textAlign = 'center';
    context.fillText('✳', 0, 12);
    context.font = '600 22px "General Sans", Arial, sans-serif';
    context.font = '600 12px "General Sans", Arial, sans-serif'; context.fillText('WONDERLAND', 0, 52);
    context.restore();
    context.textAlign = 'left';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x + 750, 230);
    context.lineTo(x + 750, 915);
    context.stroke();
    context.font = 'italic 38px "EB Garamond", Georgia, serif';
    wrapText(context, message.value, x + 65, 290, 625, 52);
    context.font = '600 24px "General Sans", Arial, sans-serif';
    context.fillText('TO', x + 810, 660);
    context.font = 'italic 38px "EB Garamond", Georgia, serif';
    wrapText(context, recipient.value || 'To a friend', x + 810, 725, 620, 44);
    context.beginPath();
    context.moveTo(x + 810, 840);
    context.lineTo(x + 1420, 840);
    context.moveTo(x + 810, 905);
    context.lineTo(x + 1420, 905);
    context.stroke();
    context.font = '600 24px "General Sans", Arial, sans-serif';
    context.fillText('WONDERLAND', x + 65, 985);
  }

  find('#save-card').addEventListener('click', async () => {
    const button = find('#save-card');
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    status.textContent = 'Preparing your postcard.';
    const selected = sceneIndex;
    try {
      const image = new Image();
      image.src = scenes[selected].image;
      await image.decode();
      if (document.fonts) await Promise.all([document.fonts.load('600 24px "General Sans"'), document.fonts.load('italic 400 49px "EB Garamond"')]);
      const canvas = document.createElement('canvas');
      canvas.width = 3000;
      canvas.height = 1050;
      const context = canvas.getContext('2d');
      drawFront(context, image, scenes[selected], 0);
      drawBack(context, 1500);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Image export failed');
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'wonderland-postcard-' + scenes[selected].title.toLowerCase().replace(/\s+/g, '-') + '.png';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = 'Postcard saved.';
    } catch (error) {
      status.textContent = 'Could not save the postcard. Please try again.';
    } finally {
      button.disabled = false;
      button.removeAttribute('aria-busy');
    }
  });
})();
