// Expandable items: opening one closes the others in the same group.
// Modern browsers do this natively through <details name="...">; this covers older ones.
document.querySelectorAll('details.item').forEach(d => {
  d.addEventListener('toggle', () => {
    if (!d.open) return;
    document.querySelectorAll(`details.item[name="${d.getAttribute('name')}"]`).forEach(o => {
      if (o !== d) o.open = false;
    });
  });
});

// Arriving from a Home figure (research.html#phone): open that paper and bring it into view.
function openFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id && document.getElementById(id);
  if (target && target.tagName === 'DETAILS') {
    target.open = true;
    target.scrollIntoView({ block: 'start' });
  }
}
openFromHash();
window.addEventListener('hashchange', openFromHash);

// Figure lightbox (Home page).
const box = document.querySelector('.lightbox');
if (box) {
  const big = box.querySelector('img');
  document.querySelectorAll('.fig').forEach(btn => {
    btn.addEventListener('click', () => {
      big.src = btn.dataset.full;
      big.alt = btn.querySelector('img').alt;
      box.showModal();
    });
  });
  box.addEventListener('click', e => {
    if (e.target === box || e.target.classList.contains('close')) box.close();
  });
}

// Scroll reveal: fade sections and cards in as they enter the view.
(function () {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in'); io.unobserve(e.target);
        setTimeout(() => { e.target.style.transitionDelay = ''; }, 1000);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((el, i) => {
    // Cards in the same row arrive one after another.
    if (el.classList.contains('card')) el.style.transitionDelay = (i % 2) * 0.12 + 's';
    io.observe(el);
  });
})();

// Header slims down once the page is scrolled.
(function () {
  const head = document.querySelector('.masthead');
  if (!head) return;
  let slim = false;
  const update = () => {
    // Two thresholds so the header cannot flip back and forth near one cut-off.
    const y = window.scrollY;
    const want = slim ? y > 40 : y > 240;
    if (want !== slim) { slim = want; head.classList.toggle('slim', slim); }
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
})();

// Cite buttons: show the citation and copy it.
document.querySelectorAll('.cite').forEach(c => {
  const btn = c.querySelector('.cite-btn');
  const box = c.querySelector('.cite-box');
  const copy = c.querySelector('.copy-btn');
  btn.addEventListener('click', () => {
    const open = box.hidden;
    box.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  });
  copy.addEventListener('click', async () => {
    const text = c.querySelector('.cite-text').innerText;
    try { await navigator.clipboard.writeText(text); copy.textContent = 'Copied'; }
    catch (e) { copy.textContent = 'Select and copy'; }
    setTimeout(() => { copy.textContent = 'Copy'; }, 1800);
  });
});

// Dark / light switch (dark is the default; the choice is remembered in this browser).
document.querySelectorAll('.theme-toggle').forEach(b => {
  b.addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
});

// Research map: show the studies in a state on hover, focus or tap.
(function () {
  const wrap = document.getElementById('map');
  if (!wrap) return;
  const tip = wrap.querySelector('.map-tip');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let current = null;
  function show(p, x, y) {
    current = p;
    wrap.querySelectorAll('[data-state].on').forEach(o => o.classList.remove('on'));
    p.classList.add('on');
    tip.innerHTML = '<b>' + esc(p.dataset.state) + '</b><ul>' +
      p.dataset.studies.split(' || ').map(s => {
        const [title, detail] = s.split(' :: ');
        return '<li><span class="tip-title">' + esc(title) + '</span>' + (detail ? '<span class="tip-detail">' + esc(detail) + '</span>' : '') + '</li>';
      }).join('') + '</ul>';
    tip.hidden = false;
    const r = wrap.getBoundingClientRect();
    tip.style.left = '0px'; tip.style.top = '0px';
    if (x === undefined) { const b = p.getBoundingClientRect(); x = b.left + b.width / 2; y = b.top + b.height / 2; }
    const w = tip.offsetWidth, th = tip.offsetHeight;
    // Sit beside the pointer, to the right where there is room, otherwise to the left.
    let left = x - r.left + 18;
    if (r.left + left + w > document.documentElement.clientWidth - 8) left = x - r.left - w - 18;
    let top = Math.max(-8, y - r.top - th / 2);
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  }
  function hide() { current = null; tip.hidden = true; wrap.querySelectorAll('[data-state].on').forEach(o => o.classList.remove('on')); }
  wrap.querySelectorAll('[data-state]').forEach(p => {
    p.querySelector('title')?.remove();
    p.addEventListener('mouseenter', e => show(p, e.clientX, e.clientY));
    p.addEventListener('mousemove', e => show(p, e.clientX, e.clientY));
    p.addEventListener('mouseleave', hide);
    p.addEventListener('focus', () => show(p));
    p.addEventListener('blur', hide);
    p.addEventListener('click', e => { e.stopPropagation(); current === p && e.pointerType !== 'mouse' ? hide() : show(p, e.clientX, e.clientY); });
  });
  document.addEventListener('click', e => { if (!wrap.contains(e.target)) hide(); });
})();
