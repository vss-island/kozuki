/*! Kozuki, MIT License: see license.txt in this folder. */
/* What a page can do beyond being read: search, copy, a menu on phones, and light or dark. */
{
const $ = i => document.getElementById(i), root = document.documentElement, base = root.dataset.root;
const esc = s => s.replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

$('k-mode').onclick = () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.kozuki = root.dataset.theme } catch {}
};

/* The menu. On the home page it is the same list of pages, hidden until it is asked for. */
const nav = $('k-nav'), menu = open => { root.classList.toggle('open', open); $('k-menu').setAttribute('aria-expanded', open); if (open) show() };
$('k-menu').onclick = () => menu(!root.classList.contains('open'));
const here = nav.querySelector('[aria-current]');
/* Scrolls the list to the current page. On phones that only works once the menu is open. */
const show = () => {
  if (!here) return;
  let top = null;
  try { top = sessionStorage.kozukiNav } catch {}
  if (top) nav.scrollTop = top;
  const y = here.offsetTop;
  if (y < nav.scrollTop || y > nav.scrollTop + nav.clientHeight - 60) nav.scrollTop = y - nav.clientHeight / 3;
};
show();
addEventListener('pagehide', () => { try { sessionStorage.kozukiNav = nav.scrollTop } catch {} });

/* Shows on a button how copying went, and tells screen readers. */
const say = (b, label, t) => {
  const old = label.dataset.old ??= label.textContent;
  label.textContent = $('k-say').textContent = t;
  clearTimeout(b.timer);
  b.timer = setTimeout(() => label.textContent = old, 1600);
  clearTimeout(say.timer);
  say.timer = setTimeout(() => $('k-say').textContent = '', 1600);
};

document.addEventListener('click', e => {
  const b = e.target.closest('.copy');
  if (!b) return;
  /* Lines that are shown as removed aren't part of the code. */
  const code = b.closest('figure').querySelector('pre').cloneNode(true);
  code.querySelectorAll('.minus').forEach(l => l.remove());
  /* Browsers have no clipboard on pages without HTTPS. */
  (navigator.clipboard ? navigator.clipboard.writeText(code.textContent) : Promise.reject()).then(() => say(b, b.firstChild, 'Copied'), () => say(b, b.firstChild, 'Copy failed'));
});

/* The page as Markdown, to paste it into a chat or a note. The text has to be there as a promise, because Safari only
   lets a page copy right after a click. */
const all = $('k-copy');
if (all && navigator.clipboard && window.ClipboardItem) {
  all.disabled = false;
  all.onclick = () => {
    const text = fetch(document.querySelector('link[type="text/markdown"]').href).then(r => { if (!r.ok) throw 0; return r.text() }).then(t => new Blob([t], { type: 'text/plain' }));
    navigator.clipboard.write([new ClipboardItem({ 'text/plain': text })]).then(() => say(all, all.lastChild, 'Copied as Markdown'), () => say(all, all.lastChild, 'Copy failed'));
  };
}

/* The list of versions closes like any menu. */
const versions = $('k-ver');
if (versions) {
  document.addEventListener('click', e => { if (!versions.contains(e.target)) versions.open = false });
  versions.addEventListener('keydown', e => { if (e.key === 'Escape' && versions.open) { versions.open = false; versions.firstChild.focus() } });
}

/* Which heading is being read. */
const toc = [...document.querySelectorAll('#k-toc a')];
if (toc.length) {
  let wait = 0;
  const heads = toc.map(a => $(decodeURIComponent(a.hash.slice(1))));
  const box = toc[0].parentNode;
  const spy = () => {
    wait = 0;
    let on = 0;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 140) on = i });
    toc.forEach((a, i) => a.classList.toggle('on', i === on));
    /* A long list scrolls along with the page. */
    const y = toc[on].offsetTop;
    if (y < box.scrollTop || y > box.scrollTop + box.clientHeight - 60) box.scrollTop = y - box.clientHeight / 3;
  };
  addEventListener('scroll', () => { if (!wait) wait = requestAnimationFrame(spy) }, { passive: true });
  spy();
}

/* A box above a long table: <div class="filterable" data-label="..."> around it in the Markdown. */
document.querySelectorAll('.filterable').forEach((box, i) => {
  const f = document.createElement('input'), none = document.createElement('p');
  f.className = 'filter'; f.type = 'search'; f.id = 'filter-' + i;
  f.placeholder = box.dataset.label || 'Search this page'; f.setAttribute('aria-label', f.placeholder);
  none.className = 'none'; none.textContent = 'Nothing here has these words.'; none.hidden = true;
  box.prepend(f, none);
  f.oninput = () => {
    const words = f.value.toLowerCase().trim().split(/\s+/);
    let shown = 0;
    box.querySelectorAll('tbody tr').forEach(r => {
      const t = r.textContent.toLowerCase();
      r.hidden = !words.every(w => t.includes(w));
      if (!r.hidden) shown++;
    });
    box.querySelectorAll('.scroll').forEach(s => s.hidden = !s.querySelector('tbody tr:not([hidden])'));
    none.hidden = shown > 0;
  };
});

/* Blocks of code that say the same in several ways, as tabs. Without this they stand below each other. */
document.querySelectorAll('.tabs').forEach((box, i) => {
  const all = [...box.querySelectorAll(':scope>figure')];
  if (all.length < 2) return;
  const list = document.createElement('div');
  list.setAttribute('role', 'tablist');
  const pick = (n, focus) => all.forEach((f, j) => {
    f.hidden = j !== n;
    tabs[j].setAttribute('aria-selected', j === n);
    tabs[j].tabIndex = j === n ? 0 : -1;
    if (focus && j === n) tabs[j].focus();
  });
  const tabs = all.map((f, j) => {
    const t = document.createElement('button');
    t.type = 'button'; t.className = 'tab'; t.id = `k-tab-${i}-${j}`; t.textContent = f.querySelector('figcaption>span').textContent;
    t.setAttribute('role', 'tab');
    f.setAttribute('role', 'tabpanel'); f.setAttribute('aria-labelledby', t.id);
    t.onclick = () => pick(j);
    t.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick((j + d + all.length) % all.length, true) } };
    return t;
  });
  list.append(...tabs); box.prepend(list); box.classList.add('on'); pick(0);
});

/* Search. The index is loaded when the box opens for the first time. */
let index, wait, at = 0;
const dlg = $('k-dlg'), q = $('k-q'), hits = $('k-hits');
const load = () => wait ??= fetch(base + 'search.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json() }).then(d => { index = d }).catch(e => { wait = null; throw e });
const glyph = s => '<svg class="glyph" viewBox="0 0 104 104" aria-hidden="true">' + s.split('|').map(d => `<path d="${d}"/>`).join('') + '</svg>';
const draw = () => {
  const words = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const found = !words.length ? index.pages.slice(0, 6).map(p => ({ p })) : index.pages.map(p => {
    const title = p.title.toLowerCase(), text = p.words.toLowerCase();
    let score = 0;
    for (const w of words) {
      const a = title.includes(w), b = p.headings.some(h => h.text.toLowerCase().includes(w)), n = text.split(w).length - 1;
      if (!a && !b && !n) return null;
      score += (a ? 60 : 0) + (b ? 25 : 0) + Math.min(n, 20);
    }
    return { p, score, h: p.headings.find(h => words.every(w => h.text.toLowerCase().includes(w))) };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 9);
  at = 0;
  hits.innerHTML = found.length ? found.map(({ p, h }, i) => {
    let part = esc(p.section);
    if (words.length) {
      const k = p.words.toLowerCase().indexOf(words[0]);
      const cut = p.words.slice(Math.max(0, k - 40), k + 110).replace(k > 40 ? /^\S*\s/ : /^/, '').replace(/\s\S*$/, '');
      const re = new RegExp('(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
      if (k >= 0) part = cut.split(re).map((z, j) => j % 2 ? `<mark>${esc(z)}</mark>` : esc(z)).join('');
    }
    return `<a href="${esc(base + p.url + (h ? '#' + h.id : ''))}" class="${i ? '' : 'on'}">${glyph(p.sign)}<span><b>${esc(p.title)}${h ? ': ' + esc(h.text) : ''}</b><span>${part}</span></span></a>`;
  }).join('') : '<p>No page has all of these words. Try fewer of them.</p>';
};
const find = () => {
  dlg.showModal(); q.select();
  if (!index) hits.innerHTML = '<p>Loading the pages…</p>';
  load().then(draw, () => hits.innerHTML = '<p>The search did not load. Check your connection and try again.</p>');
};
$('k-find').onclick = find;
q.oninput = () => index && draw();
dlg.onclick = e => { if (e.target === dlg || e.target.closest('#k-hits a')) dlg.close() };
addEventListener('keydown', e => {
  if ((e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) {
    e.preventDefault();
    if (!dlg.open) find();
  } else if (e.key === 'Escape' && root.classList.contains('open')) {
    menu(false); $('k-menu').focus();
  } else if (dlg.open) {
    const l = [...hits.querySelectorAll('a')];
    if (!l.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      l[at].classList.remove('on');
      at = (at + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length;
      l[at].classList.add('on'); l[at].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && e.target === q) { e.preventDefault(); l[at].click() }
  }
});
}
