const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const motion = document.querySelector('#motion');
const videos = [...document.querySelectorAll('video')];
const start = video => video.play().catch(() => { video.controls = true; });
videos.forEach(video => {
  const toggle = video.parentElement.querySelector('.toggle');
  if (!toggle) return;
  video.controls = false;
  const update = () => {
    const paused = video.paused;
    toggle.textContent = video.closest('.feature') ? (paused ? '▶' : 'Ⅱ') : (paused ? '▶ Play' : 'Ⅱ Pause');
    toggle.setAttribute('aria-label', (paused ? 'Play ' : 'Pause ') + video.getAttribute('aria-label'));
  };
  toggle.onclick = () => video.paused ? start(video) : video.pause();
  video.onplay = video.onpause = update;
  update();
});
if (motion) {
  let running = !reduced;
  const previews = () => {
    videos.forEach(video => running ? start(video) : video.pause());
    motion.textContent = running ? 'Ⅱ Pause previews' : '▶ Play previews';
  };
  previews();
  motion.onclick = () => { running = !running; previews(); };
} else if (!reduced) {
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting && !target.dataset.stopped) start(target);
      if (!isIntersecting) target.pause();
    }
  }, {threshold:0.2});
  videos.forEach(video => {
    observer.observe(video);
    video.parentElement.querySelector('.toggle').addEventListener('click', () => {
      video.dataset.stopped = video.paused ? 'yes' : '';
    });
  });
}
const clips = document.querySelectorAll('[data-clip]');
clips.forEach(btn => btn.onclick = () => {
  const main = document.querySelector('.feature video');
  clips.forEach(b => b.setAttribute('aria-pressed', b === btn));
  main.poster = btn.querySelector('img').src;
  main.src = 'media/' + btn.dataset.clip + '.mp4';
  main.setAttribute('aria-label', btn.textContent);
  main.dataset.stopped = '';
  start(main);
});
document.querySelectorAll('.map img,.paper img').forEach(img => {
  const button = document.createElement('button');
  button.className = 'zoom';
  button.setAttribute('aria-label','Enlarge ' + img.alt);
  img.replaceWith(button);
  button.append(img);
  button.onclick = () => {
    const dialog = document.createElement('dialog');
    dialog.innerHTML = '<button>Close ×</button><div></div>';
    dialog.querySelector('div').append(img.cloneNode());
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.onclose = () => dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
  };
});
const scores = {2:[84,29,165],4:[92,53,155],8:[96,84,111]};
document.querySelectorAll('[data-angle]').forEach(btn => {
  btn.onclick = () => {
    const values = scores[btn.dataset.angle];
    document.querySelectorAll('[data-angle]').forEach(b => b.setAttribute('aria-pressed', b === btn));
    document.querySelectorAll('.bar').forEach((bar,i) => {
      bar.querySelector('i').style.width = values[i] + '%';
      bar.querySelector('b').textContent = values[i] + '%';
    });
    document.querySelector('#count').textContent = values[2];
  };
});
