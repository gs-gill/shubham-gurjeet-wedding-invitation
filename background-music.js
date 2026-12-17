const weddingTracks = ['aaj-sajeya.mp3', 'rab-ne-banaiyan-jodiyan.mp3'];
const weddingAudio = new Audio();
let currentTrack = Math.floor(Math.random() * weddingTracks.length);
let failedTracks = 0;

weddingAudio.preload = 'metadata';
weddingAudio.volume = 0.6;
weddingAudio.src = weddingTracks[currentTrack];

function tryPlayWeddingMusic() {
  const attempt = weddingAudio.play();
  if (attempt && typeof attempt.catch === 'function') {
    attempt.catch(() => {
      // Browsers may require a visitor gesture before audible playback.
    });
  }
}

function stopWaitingForGesture() {
  document.removeEventListener('pointerdown', tryPlayWeddingMusic, true);
  document.removeEventListener('keydown', tryPlayWeddingMusic, true);
}

document.addEventListener('pointerdown', tryPlayWeddingMusic, true);
document.addEventListener('keydown', tryPlayWeddingMusic, true);
weddingAudio.addEventListener('playing', () => {
  failedTracks = 0;
  stopWaitingForGesture();
});

weddingAudio.addEventListener('ended', () => {
  currentTrack = (currentTrack + 1) % weddingTracks.length;
  weddingAudio.src = weddingTracks[currentTrack];
  document.addEventListener('pointerdown', tryPlayWeddingMusic, true);
  document.addEventListener('keydown', tryPlayWeddingMusic, true);
  tryPlayWeddingMusic();
});

weddingAudio.addEventListener('error', () => {
  failedTracks += 1;
  if (failedTracks < weddingTracks.length) {
    currentTrack = (currentTrack + 1) % weddingTracks.length;
    weddingAudio.src = weddingTracks[currentTrack];
    tryPlayWeddingMusic();
  } else {
    stopWaitingForGesture();
  }
});

tryPlayWeddingMusic();
