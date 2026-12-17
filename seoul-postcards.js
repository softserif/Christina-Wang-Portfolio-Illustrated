(() => {
  const scenes = [
    { title: 'Bukchon', image: 'assets/seoul-bukchon.jpg', alt: 'Illustrated tiled rooftops and a flowering tree in Bukchon' },
    { title: 'Han River', image: 'assets/seoul-han-river.jpg', alt: 'Illustrated cyclists beside the Han River and the Seoul skyline' },
    { title: 'Euljiro', image: 'assets/seoul-euljiro.jpg', alt: 'Illustrated Euljiro alley glowing with evening lights' }
  ];
  const find = (selector) => document.querySelector(selector);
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
    find('#scene-title').textContent = scene.title;
    find('#scene-number').textContent = 'No. ' + number(index);
    find('#edition').textContent = 'Edition ' + number(index) + ' / 03';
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
  find('#flip-card').addEventListener('click', () => showSide(side === 'front' ? 'back' : 'front'));
  find('#surprise').addEventListener('click', () => selectScene((sceneIndex + 1 + Math.floor(Math.random() * (scenes.length - 1))) % scenes.length));
  [recipient, message].forEach((field) => field.addEventListener('input', () => { updateWriting(); showSide('back'); }));
  updateWriting();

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
    context.fillStyle = '#fff1d9';
    context.fillRect(x, 0, w, h);
    const iw = w - margin * 2, ih = 875;
    const scale = Math.max(iw / image.width, ih / image.height);
    const sw = iw / scale, sh = ih / scale;
    context.drawImage(image, (image.width - sw) / 2, (image.height - sh) / 2, sw, sh, x + margin, margin, iw, ih);
    context.fillStyle = '#2446a1';
    context.font = 'bold 24px Arial';
    context.textAlign = 'left';
    context.fillText('SEOUL, KOREA', x + margin, 978);
    context.textAlign = 'center';
    context.font = 'italic 66px Georgia';
    context.fillText(scene.title, x + w / 2, 983);
    context.textAlign = 'right';
    context.font = 'bold 24px Arial';
    context.fillText('NO. ' + number(sceneIndex), x + w - margin, 978);
    context.textAlign = 'left';
  }

  function drawBack(context, x) {
    context.fillStyle = '#fff1d9';
    context.fillRect(x, 0, 1500, 1050);
    context.fillStyle = '#2446a1';
    context.strokeStyle = '#2446a1';
    context.font = 'italic 80px Georgia';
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
    context.font = 'bold 22px Arial';
    context.fillText('SEOUL', 0, 52);
    context.restore();
    context.textAlign = 'left';
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x + 750, 230);
    context.lineTo(x + 750, 915);
    context.stroke();
    context.font = 'italic 38px Georgia';
    wrapText(context, message.value, x + 65, 290, 625, 52);
    context.font = 'bold 24px Arial';
    context.fillText('TO', x + 810, 660);
    context.font = 'italic 38px Georgia';
    wrapText(context, recipient.value || 'To a friend', x + 810, 725, 620, 44);
    context.beginPath();
    context.moveTo(x + 810, 840);
    context.lineTo(x + 1420, 840);
    context.moveTo(x + 810, 905);
    context.lineTo(x + 1420, 905);
    context.stroke();
    context.font = 'bold 24px Arial';
    context.fillText('SEOUL, KOREA', x + 65, 985);
  }

  find('#save-card').addEventListener('click', async () => {
    const button = find('#save-card');
    button.disabled = true;
    status.textContent = 'Preparing your postcard.';
    const selected = sceneIndex;
    try {
      const image = new Image();
      image.src = scenes[selected].image;
      await image.decode();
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
      link.download = 'seoul-postcard-' + scenes[selected].title.toLowerCase().replace(/\s+/g, '-') + '.png';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = 'Postcard saved.';
    } catch (error) {
      status.textContent = 'Could not save the postcard. Please try again.';
    } finally {
      button.disabled = false;
    }
  });
})();
