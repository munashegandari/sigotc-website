// Shared by every page: header, menu, progress ring, panels and tabs.
// initSite() wires the current page and returns a function that unwires it,
// so client-side route changes never leave listeners behind.
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)');

export function initSite() {
  const off = new AbortController(), on = {signal:off.signal}, header = $('.site'), menu = $('#menu');
  if (!header) return () => {};

  // Direction is measured from the last turning point, so a trembling trackpad
  // can't make the header flicker.
  let pivot = scrollY;
  function onScroll() {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight), y = Math.min(max, Math.max(0, scrollY));
    document.body.classList.toggle('scrolled', y > innerHeight * .3);
    $('.return')?.style.setProperty('--left', (100 * (1 - y / max)).toFixed(1));
    if (y < 12 || header.classList.contains('open') || header.querySelector(':focus-visible')) { header.classList.remove('away'); pivot = y; return; }
    if (header.classList.contains('away')) { pivot = Math.max(pivot, y); if (pivot - y > 10) { header.classList.remove('away'); pivot = y; } }
    else { pivot = Math.min(pivot, y); if (y - pivot > 24) { header.classList.add('away'); pivot = y; } }
  }
  addEventListener('scroll', onScroll, {passive:true, signal:off.signal}); addEventListener('resize', onScroll, on); onScroll();
  header.addEventListener('focusin', () => header.classList.remove('away'), on);

  function setMenu(open) { header.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
  menu?.addEventListener('click', () => setMenu(!header.classList.contains('open')), on);
  document.addEventListener('click', e => { if (!e.target.closest('.site') || e.target.closest('#nav a')) setMenu(false); }, on);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('open')) { setMenu(false); menu.focus(); } }, on);

  const panels = $$('.strip button');
  panels.forEach((b, i) => {
    const open = target => panels.forEach(p => p.setAttribute('aria-expanded', p === target));
    b.addEventListener('click', () => open(b), on);
    b.addEventListener('keydown', e => { const step = {ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1}[e.key]; if (!step) return; e.preventDefault(); const n = panels[(i + step + panels.length) % panels.length]; open(n); n.focus({preventScroll:true}); }, on);
  });

  $$('.tabs').forEach(list => {
    const tabs = $$('[role=tab]', list), nodes = $$('.diagram [data-node]');
    const choose = tab => { tabs.forEach(t => { const yes = t === tab, panel = document.getElementById(t.getAttribute('aria-controls')); t.setAttribute('aria-selected', yes); t.tabIndex = yes ? 0 : -1; if (panel.hidden === yes) { panel.hidden = !yes; if (yes && !calm().matches) panel.animate([{opacity:.2, transform:'translateY(7px)'}, {opacity:1, transform:'none'}], {duration:380, easing:'ease-out'}); } }); nodes.forEach(n => n.classList.toggle('on', n.dataset.node === tab.dataset.node)); };
    tabs.forEach((t, i) => { t.addEventListener('click', () => choose(t), on); t.addEventListener('keydown', e => { const s = {ArrowRight:1, ArrowLeft:-1}[e.key]; if (s) { const n = tabs[(i + s + tabs.length) % tabs.length]; choose(n); n.focus(); } }, on); });
    nodes.forEach(n => n.addEventListener('click', () => choose(tabs.find(t => t.dataset.node === n.dataset.node)), on));
  });

  return () => { off.abort(); setMenu(false); header.classList.remove('away', 'over', 'light'); document.body.classList.remove('scrolled', 'touring'); };
}
