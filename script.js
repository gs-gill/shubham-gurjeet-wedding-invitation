const residence = 'Indrasan Kutir, Kalajharia Road, Asansol';
const hall = 'Luv Kush Marriage Hall, near HP Gas Godown, Hirapur Manikchand Thakur Girls School, Syamdih Road, Burnpur';
const events = [
  { title:'Mehendi', date:'17 January 2027', description:'A colourful morning of mehendi, laughter and togetherness', time:'11:00 am onwards', place:residence, shortPlace:'Indrasan Kutir, Asansol' },
  { title:'Haldi', date:'18 January 2027', description:'Join us for a joyful morning of sunshine and blessings', time:'11:00 am onwards', place:residence, shortPlace:'Indrasan Kutir, Asansol' },
  { title:'Reception', date:'19 January 2027', description:'An evening of celebration, music and cherished company', time:'7:00 pm onwards', place:hall, shortPlace:'Luv Kush Marriage Hall, Burnpur' },
  { title:'Wedding / Phera', date:'19 January 2027', description:'Be with us as we begin our forever together', time:'11:00 pm', place:hall, shortPlace:'Luv Kush Marriage Hall, Burnpur' }
];

const icons = {
  calendar:'<svg aria-hidden="true"><use href="#calendar-icon"></use></svg>',
  clock:'<svg aria-hidden="true"><use href="#clock-icon"></use></svg>',
  pin:'<svg aria-hidden="true"><use href="#pin-icon"></use></svg>',
  flower:'<svg class="flower-icon" aria-hidden="true"><use href="#thread-flower"></use></svg>'
};

const track = document.querySelector('#event-track');
const dots = document.querySelector('#event-dots');
const dialog = document.querySelector('#event-dialog');
let selected = 0;

events.forEach((event, index) => {
  const item = document.createElement('article');
  item.className = 'event-card';
  item.tabIndex = 0;
  item.setAttribute('role', 'button');
  item.setAttribute('aria-label', 'Open ' + event.title + ' details');
  item.innerHTML = `${icons.flower}<h3>${event.title}</h3><p class="event-date">${icons.calendar}${event.date}</p><p class="event-desc">${event.description}</p><p class="event-time">${icons.clock}${event.time}</p><p class="event-place">${icons.pin}${event.shortPlace}</p>`;
  item.addEventListener('click', () => openEvent(index));
  item.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEvent(index); }
  });
  track.append(item);

  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', 'Show ' + event.title);
  dot.addEventListener('click', () => selectEvent(index));
  dots.append(dot);
});

function selectEvent(index, scroll = true) {
  selected = Math.max(0, Math.min(events.length - 1, index));
  [...dots.children].forEach((dot, i) => dot.classList.toggle('active', i === selected));
  if (scroll) track.children[selected].scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block:'nearest', inline:'center' });
}
document.querySelector('#event-prev').addEventListener('click', () => selectEvent(selected - 1));
document.querySelector('#event-next').addEventListener('click', () => selectEvent(selected + 1));
let scrollTimer;
track.addEventListener('scroll', () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0, distance = Infinity;
    [...track.children].forEach((item, i) => {
      const d = Math.abs(item.offsetLeft + item.clientWidth / 2 - center);
      if (d < distance) { distance = d; closest = i; }
    });
    selectEvent(closest, false);
  }, 80);
});
selectEvent(0, false);

function openEvent(index) {
  selectEvent(index, false);
  const event = events[index];
  document.querySelector('#dialog-title').textContent = event.title;
  document.querySelector('#dialog-description').textContent = event.description;
  document.querySelector('#dialog-date').textContent = event.date + ' · ' + event.time;
  document.querySelector('#dialog-place').textContent = event.place;
  const venueLink = document.querySelector(event.place === residence ? '#residence-map' : '#hall-map');
  const mapLink = document.querySelector('#dialog-map');
  mapLink.href = venueLink.href;
  mapLink.textContent = venueLink.textContent;
  dialog.showModal();
}
document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

const wishKey = 'shubham-gurjeet-wishes';
const wishList = document.querySelector('#wish-list');
function readWishes() { try { return JSON.parse(localStorage.getItem(wishKey) || '[]'); } catch { return []; } }
function renderWishes() {
  wishList.replaceChildren();
  readWishes().forEach(wish => {
    const item = document.createElement('div');
    item.className = 'wish';
    const message = document.createElement('p');
    const name = document.createElement('small');
    message.textContent = '“' + wish.message + '”';
    name.textContent = wish.name.toUpperCase();
    item.append(message, name);
    wishList.append(item);
  });
}
renderWishes();
document.querySelector('#wishes-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.querySelector('#guest-name').value.trim();
  const message = document.querySelector('#guest-message').value.trim();
  if (!name || !message) return;
  const wishes = readWishes();
  wishes.unshift({ name, message });
  localStorage.setItem(wishKey, JSON.stringify(wishes.slice(0, 50)));
  renderWishes();
  e.target.reset();
  document.querySelector('#wish-notice').textContent = 'Wish saved on this device.';
});

const strip = document.querySelector('.memory-photos');
const gallery = document.querySelector('#gallery');
const largePhoto = gallery.querySelector('img');
const photos = [];
let photoIndex = 0;

function viewPhoto(index) {
  if (!photos.length) {
    largePhoto.src = 'silk-moments.png';
    largePhoto.alt = 'Bridal silk, tassels and floral embroidery';
  } else {
    photoIndex = (index + photos.length) % photos.length;
    largePhoto.src = photos[photoIndex];
    largePhoto.alt = 'Wedding photo ' + (photoIndex + 1);
    gallery.querySelector('[role=status]').textContent = (photoIndex + 1) + ' of ' + photos.length;
  }
  gallery.querySelector('.gallery-nav').hidden = photos.length < 2;
  if (!gallery.open) gallery.showModal();
}
document.querySelector('#view-gallery').onclick = () => viewPhoto(0);
gallery.querySelector('.gallery-nav button:first-child').onclick = () => viewPhoto(photoIndex - 1);
gallery.querySelector('.gallery-nav button:last-child').onclick = () => viewPhoto(photoIndex + 1);
gallery.onkeydown = e => {
  if (e.key === 'ArrowLeft') viewPhoto(photoIndex - 1);
  if (e.key === 'ArrowRight') viewPhoto(photoIndex + 1);
};

function renderPhotos() {
  if (!photos.length) return;
  strip.replaceChildren();
  photos.slice(0, 3).forEach((src, index) => {
    const button = document.createElement('button');
    const img = new Image();
    img.src = src;
    img.alt = 'Open wedding photo ' + (index + 1);
    button.append(img);
    button.onclick = () => viewPhoto(index);
    strip.append(button);
  });
  document.querySelector('#see-photos').hidden = false;
}

const photoNotice = document.querySelector('#photo-notice');
const photoStore = new Promise((resolve, reject) => {
  const request = indexedDB.open('shubham-gurjeet-gallery', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('photos', {autoIncrement:true});
  request.onerror = () => reject(request.error);
  request.onsuccess = () => {
    const db = request.result;
    const read = db.transaction('photos').objectStore('photos').getAll();
    read.onerror = () => reject(read.error);
    read.onsuccess = () => {
      photos.push(...read.result.reverse().map(file => URL.createObjectURL(file)));
      renderPhotos();
      resolve(db);
    };
  };
}).catch(() => null);

async function showFiles(files) {
  const valid = [];
  for (const file of files) {
    if (!file.type.startsWith('image/') || file.size > 10000000) continue;
    const img = new Image();
    img.src = URL.createObjectURL(file);
    try {
      await img.decode();
      valid.push({file, url:img.src});
    } catch {
      URL.revokeObjectURL(img.src);
    }
  }
  if (!valid.length) {
    photoNotice.textContent = 'Choose a readable photo up to 10 MB.';
    return;
  }
  const db = await photoStore;
  photos.unshift(...valid.map(item => item.url));
  renderPhotos();
  const message = valid.length + (valid.length === 1 ? ' photo added' : ' photos added') + ' to Moments Together.' +
    (valid.length < files.length ? ' Some files were unreadable or too large.' : '');
  photoNotice.textContent = message;
  const temporary = () => { photoNotice.textContent = message + ' Storage unavailable. New photos will disappear on reload.'; };
  if (!db) return temporary();
  try {
    const transaction = db.transaction('photos', 'readwrite');
    transaction.onabort = temporary;
    for (const item of valid.reverse()) transaction.objectStore('photos').add(item.file);
  } catch { temporary(); }
}
const fileInput = document.querySelector('#photos-input');
fileInput.onchange = () => {
  if (fileInput.files.length) showFiles([...fileInput.files]);
  fileInput.value = '';
};
const zone = document.querySelector('.upload-zone');
zone.ondragover = e => e.preventDefault();
zone.ondrop = e => { e.preventDefault(); showFiles([...e.dataTransfer.files]); };
