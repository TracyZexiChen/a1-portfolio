const video = document.querySelector('video');
const statusLine = document.querySelector('#video-status');
const chapters = [...document.querySelectorAll('[data-time]')];
const original = video.src;
let localCopy;
let requestId = 0;
function highlightChapter() {
  const active = chapters.filter(button => Number(button.dataset.time) <= video.currentTime).pop();
  chapters.forEach(button => button.setAttribute('aria-current', String(button === active)));
}
function seekableCopy() {
  // Simple local servers may ignore byte ranges. A complete blob supports seeking.
  if (!localCopy) localCopy = fetch(original).then(response => {
    if (!response.ok) throw new Error('Video unavailable');
    return response.blob();
  }).then(blob => new Promise((resolve,reject) => {
    video.addEventListener('loadedmetadata',resolve,{once:true});
    video.addEventListener('error',reject,{once:true});
    video.src = URL.createObjectURL(blob);
  }));
  return localCopy;
}
chapters.forEach(button => button.addEventListener('click', async () => {
  const id = ++requestId;
  const time = Number(button.dataset.time);
  video.pause();
  try {
    if (localCopy || (time && (!video.seekable.length || video.seekable.end(video.seekable.length-1)<time))) {
      statusLine.textContent = 'Loading video for chapter playback…';
      await seekableCopy();
    }
    if (id !== requestId) return;
    statusLine.textContent = '';
    video.currentTime = time;
    await video.play();
  } catch (error) {
    if (id !== requestId) return;
    if (error.name !== 'NotAllowedError') {
      localCopy = null;
      video.src = original;
      statusLine.textContent = 'Chapter unavailable. Use the full video above.';
    } else statusLine.textContent = 'Press play to start this scene.';
    video.focus();
  }
}));
video.addEventListener('timeupdate', highlightChapter);
highlightChapter();
