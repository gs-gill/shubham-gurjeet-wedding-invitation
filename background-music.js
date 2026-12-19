const weddingTracks = ['aaj-sajeya.mp3', 'rab-ne-banaiyan-jodiyan.mp3'];
const weddingAudio = new Audio();
let currentTrack = Math.floor(Math.random() * weddingTracks.length);
let failedTracks = 0;
let opened = false;

function playMusic() {
  weddingAudio.play().catch(error => {
    if (error.name === 'NotAllowedError') {
      document.addEventListener('click', playMusic, { once: true, capture: true });
    }
  });
}

function nextTrack() {
  currentTrack = (currentTrack + 1) % weddingTracks.length;
  weddingAudio.src = weddingTracks[currentTrack];
  if (opened) playMusic();
}

weddingAudio.addEventListener('playing', () => { failedTracks = 0; });
weddingAudio.addEventListener('ended', nextTrack);
weddingAudio.addEventListener('error', () => {
  if (++failedTracks < weddingTracks.length) nextTrack();
});
weddingAudio.preload = 'auto';
weddingAudio.volume = 0.6;
weddingAudio.src = weddingTracks[currentTrack];

document.querySelector('.open-invitation').addEventListener('click', event => {
  opened = true;
  playMusic();
  document.querySelector('#invitation-card').classList.add('is-open');
  const details = document.querySelector('#invitation-details');
  details.inert = false;
  if (event.detail === 0) details.querySelector('.calendar-date').focus({ preventScroll: true });
}, { once: true });
