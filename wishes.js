(() => {
  const preview = ['localhost','127.0.0.1','[::1]'].includes(location.hostname) || location.protocol === 'file:';
  const database = preview ? 'http://127.0.0.1:9180'
    : 'https://shubham-gurjeet-wishes-default-rtdb.asia-southeast1.firebasedatabase.app';
  const byId = id => document.getElementById(id);
  const form = byId('wishes-form');
  const submit = form.querySelector('button');
  const notice = byId('wish-notice');
  const state = byId('wall-state');
  const list = byId('wish-list');
  const nav = byId('wall-nav');
  form.addEventListener('submit', send);
  if (preview) form.nextElementSibling.textContent = 'Local preview only. Test wishes stay on this computer.';
  const url = database + '/wishes.json';
  const entries = new Map();
  const stream = new EventSource(url + '?orderBy=%22%24key%22&limitToLast=100');
  function render() {
    const cards = [...entries.keys()].sort().reverse().map(key => {
      const { name, message } = entries.get(key);
      const card = document.createElement('article');
      card.className = 'wish';
      const text = document.createElement('p');
      text.textContent = '“' + message + '”';
      const author = document.createElement('strong');
      author.textContent = name;
      card.append(text, author);
      return card;
    });
    list.replaceChildren(...cards);
    state.textContent = cards.length ? '' : 'Be the first to leave a blessing.';
    nav.hidden = cards.length < 2;
  }
  function update(event) {
    const {path, data} = JSON.parse(event.data);
    if (path === '/' && event.type === 'put') entries.clear();
    const changes = path === '/' ? data || {} : { [path.slice(1)]: data };
    for (const [key, value] of Object.entries(changes)) {
      if (value === null) entries.delete(key);
      else entries.set(key, value);
    }
    render();
  }
  stream.addEventListener('put', update);
  stream.addEventListener('patch', update);
  stream.onerror = () => {
    state.textContent = stream.readyState === EventSource.CLOSED
      ? 'Unable to load wishes. Refresh to try again.' : 'Reconnecting to the wishes wall…';
  };
  nav.querySelectorAll('button').forEach((button, i) => {
    button.onclick = () => list.scrollBy({left: (i ? 1 : -1) * (list.firstElementChild.offsetWidth + 20)});
  });
  submit.disabled = false;
  async function send(event) {
    event.preventDefault();
    if (submit.disabled) return;
    const name = byId('guest-name').value.trim();
    const message = byId('guest-message').value.trim();
    if (!name || !message) {
      notice.textContent = 'Please enter your name and a wish.';
      return;
    }
    submit.disabled = true;
    notice.textContent = 'Sending your wish…';
    try {
      const response = await fetch(url, {method:'POST', body:JSON.stringify({name,message}), signal:AbortSignal.timeout(15000)});
      if (response.status === 401 || response.status === 403) {
        notice.textContent = 'The guestbook refused this wish. Your message is still here. Please contact the hosts.';
        return;
      }
      if (!response.ok) throw Error();
      const {name: key} = await response.json();
      if (!key) throw Error();
      // The stream may arrive before or after the write acknowledgment.
      entries.set(key, {name, message});
      render();
      form.reset();
      notice.textContent = 'Thank you for sharing your blessing!';
      list.scrollLeft = 0;
    } catch {
      notice.textContent = 'Could not confirm delivery. Check the wall before trying again.';
    } finally {
      submit.disabled = false;
    }
  }
})();

