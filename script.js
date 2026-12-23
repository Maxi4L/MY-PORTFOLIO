const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ytId = url => { const m = String(url || '').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : null; };
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z"/></svg>';

function frame(url, title) {
  const id = ytId(url);
  if (!id) return `<div class="frame" role="img" aria-label="${esc(title)} (coming soon)"><span class="soon">Coming soon</span></div>`;
  return `<button class="frame" data-id="${id}" aria-label="Play ${esc(title)}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><span class="play"><span>${PLAY}</span></span></button>`;
}

function render(d) {
  $('#brand').textContent = d.name;
  $('#headline').textContent = d.headline;
  $('#tagline').textContent = d.tagline;
  $('#reel').innerHTML = frame(d.showreel.url, d.showreel.title) +
    `<div class="reel-cap"><strong>${esc(d.showreel.title)}</strong><span>${esc(d.showreel.note)}</span></div>`;
  $('#categories').innerHTML = d.categories.map(c => {
    const more = c.playlist ? ` <a href="${esc(c.playlist)}" target="_blank" rel="noopener">See the full playlist</a>` : '';
    return `<div class="cat"><h2>${esc(c.name)}</h2><p class="intro">${esc(c.intro)}${more}</p><div class="work">` +
      c.items.map(i => `<div class="card">${frame(i.url, i.title)}<h3>${esc(i.title)}</h3><p>${esc(i.note)}</p></div>`).join('') + '</div></div>';
  }).join('');
  $('#about-text').innerHTML = d.about.map(p => `<p>${esc(p)}</p>`).join('');
  $('#facts').innerHTML = d.facts.map(f => `<dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd>`).join('');
  $('#service-list').innerHTML = d.services.map(s => `<div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join('');
  const mail = $('#email-link'); mail.href = 'mailto:' + d.email; mail.textContent = d.email;
  $('#footer').textContent = `© ${new Date().getFullYear()} ${d.name}. Video editor, Nigeria.`;
  document.title = `${d.name} | Video Editor`;
}

// Video player
const dlg = $('#player'), iframe = $('iframe', dlg);
document.addEventListener('click', e => {
  const b = e.target.closest('button.frame');
  if (b) { iframe.src = `https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0`; dlg.showModal(); }
});
const closePlayer = () => { dlg.close(); };
dlg.addEventListener('close', () => { iframe.src = ''; });
$('.close', dlg).addEventListener('click', closePlayer);
dlg.addEventListener('click', e => { if (e.target === dlg) closePlayer(); });

// Contact form -> /api/contact
const form = $('#contact-form'), status = $('#form-status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name.trim() || !/^\S+@\S+\.\S+$/.test(data.email) || data.message.trim().length < 10) {
    status.className = 'err'; status.textContent = 'Please add your name, a valid email and a few details about your project.'; return;
  }
  const btn = $('button[type=submit]', form); btn.disabled = true; status.className = ''; status.textContent = 'Sending...';
  try {
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!r.ok) throw new Error();
    form.reset(); status.className = 'ok'; status.textContent = 'Thank you. Your message was sent, and I will reply soon.';
  } catch {
    status.className = 'err'; status.textContent = 'Sorry, that did not go through. Please email me directly instead.';
  } finally { btn.disabled = false; }
});

fetch('data/content.json').then(r => r.json()).then(render).catch(() => {
  $('#headline').textContent = 'Portfolio could not load.';
});
