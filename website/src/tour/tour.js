// Native scrolling owns the words. This file turns scroll position into four
// CSS numbers and one event. The 3D stage listens, but nothing depends on it.
// initTour() returns a cleanup function for client-side route changes.
import {$, $$, calm} from './site.js';

const clamp = x => Math.min(1, Math.max(0, x));

export function initTour() {
  const tour = $('.tour'); if (!tour) return () => {};
  const off = new AbortController(), on = {signal:off.signal}, reduce = calm(), header = $('.site');
  const chapters = $$('.chapter'), stops = $$('.rail a'), pages = $('.chapters'), rail = $('.rail');
  const model = $('.model'), canvas = $('#scene'), poster = $('.stage img'), opening = $('.opening'), view = $('.tour-view');
  // Stops marked .day sit in daylight; the light turns to dusk on the way to the first stop after them.
  const day = Math.max(1, $$('.chapter.day').length);
  let tops = [], active = -1, stopModel = null, gone = false;

  function measure() { const base = scrollY - header.offsetHeight; tops = chapters.map(c => c.getBoundingClientRect().top + base); update(); }
  function update() {
    const y = scrollY, end = tops.at(-1), next = tops.findIndex(t => t > y);
    const raw = next < 0 ? tops.length - 1 : next === 0 ? 0 : next - 1 + (y - tops[next - 1]) / (tops[next] - tops[next - 1]);
    const still = reduce.matches, arrival = still ? +(y > tops[0] * .5) : clamp(y / tops[0]), progress = still ? Math.round(raw) : raw;
    const depth = clamp((progress - (day - 1) - .28) / .34);
    tour.style.setProperty('--arrival', arrival.toFixed(4)); tour.style.setProperty('--depth', depth.toFixed(3));
    tour.classList.toggle('dusk', depth > .5);
    pages.style.setProperty('--offset', (Math.min(y, end) - tops[0]) + 'px'); rail.style.setProperty('--at', progress);
    if (!still) {
      // Captions change colour with the light, so the two either side of the change fade across it.
      const leave = clamp((day - 1 + .4 - progress) * 6), enter = clamp((progress - (day - 1) - .46) * 6), arrive = clamp((arrival - .55) * 4);
      chapters[0].style.setProperty('--show', Math.min(arrive, day === 1 ? leave : 1));
      if (day > 1) chapters[day - 1].style.setProperty('--show', leave);
      chapters[day]?.style.setProperty('--show', enter);
    }
    document.body.classList.toggle('touring', y < end + innerHeight * .2); header.classList.toggle('over', y < end + innerHeight * .4); header.classList.toggle('light', arrival < .3 || depth > .5);
    view.inert = arrival < .5; opening.inert = arrival > .5;
    // Hold the current label until well past halfway in either direction.
    const now = active >= 0 && Math.abs(progress - active) < .54 ? active : Math.round(progress);
    if (now !== active) {
      active = now; stops.forEach((s, i) => i === now ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current'));
      $('.scene-name').textContent = stops[now].dataset.scene; canvas.setAttribute('aria-label', stops[now].dataset.scene + ' in 3D. Drag or use the arrow keys to turn it.');
      if (!model.classList.contains('ready')) poster.src = `/stills/${stops[now].dataset.still}.webp`;
    }
    tour.dispatchEvent(new CustomEvent('tour', {detail:{progress, arrival}}));
  }
  measure(); addEventListener('scroll', update, {passive:true, signal:off.signal}); reduce.addEventListener('change', measure, on); tour.addEventListener('stage-ready', update, on);
  const sizes = new ResizeObserver(measure); [opening, header, ...chapters].forEach(el => sizes.observe(el));

  // The poster paints first. The model is a bonus for devices that can run it.
  let asked = false;
  async function startModel() {
    if (asked || gone) return; asked = true;
    try {
      if (navigator.connection?.saveData) return;
      const gl = canvas.getContext('webgl2', {alpha:true, antialias:true, powerPreference:'high-performance'}); if (!gl) return;
      const {start} = await import('./stage.js'); if (gone) return;
      stopModel = start(canvas, gl, tour);
    } catch (error) { console.warn('Showing the illustrated tour instead.', error); }
  }
  const look = new IntersectionObserver(async ([e], io) => { if (!e.isIntersecting) return; io.disconnect(); await Promise.race([poster.decode().catch(() => {}), new Promise(r => setTimeout(r, 1200))]); requestAnimationFrame(() => setTimeout(startModel, 60)); }, {threshold:.2});
  look.observe(view);   // not the model: its opening clip-path hides most of it, and observers count that

  const stopReel = initReel(off.signal);
  return () => { gone = true; off.abort(); sizes.disconnect(); look.disconnect(); stopReel(); stopModel?.(); };
}

/* The picture reel: full-screen pictures that wipe while the words scroll normally. */
function initReel(signal) {
  const reel = $('.reel'); if (!reel) return () => {};
  const on = {signal}, reduce = calm();
  const scenes = $$('.scenes>div', reel), photos = $$('.scenes img', reel), copy = $('.steps', reel), links = $$('.index a', reel), button = $('.motion', reel);
  let playing = !reduce.matches, seen = false, frame = 0, last = 0; const spent = photos.map(() => 0);
  const drift = now => { const dt = last ? Math.min(60, now - last) : 0; last = now; photos.forEach((p, i) => { if (scenes[i].style.opacity === '0') return; spent[i] += dt; p.style.transform = `scale(${1.03 - .03 * Math.cos(spent[i] / 6200 + i * Math.PI)})`; }); frame = requestAnimationFrame(drift); };
  const sync = () => { const go = seen && playing && !document.hidden && !signal.aborted; if (go && !frame) frame = requestAnimationFrame(drift); if (!go) { cancelAnimationFrame(frame); frame = last = 0; } };
  const wipe = () => {
    if (!seen) return; const step = copy.firstElementChild.offsetHeight, far = Math.min(step * (scenes.length - 1), Math.max(0, -reel.getBoundingClientRect().top)), at = far / step, base = Math.floor(at), mixing = clamp((at - base - .18) / .64), live = playing && mixing > 0 && mixing < 1, now = Math.round(at);
    copy.style.setProperty('--offset', far + 'px');
    scenes.forEach((s, i) => { s.style.opacity = +(live ? i === base || i === base + 1 : i === now); s.classList.toggle('out', live && i === base); s.classList.toggle('in', live && i === base + 1); s.style.setProperty('--wipe', mixing * 100 + '%'); links[i].style.setProperty('--fill', playing ? clamp(1 - Math.abs(i - at)) : +(i === now)); if (i === now) links[i].setAttribute('aria-current', 'step'); else links[i].removeAttribute('aria-current'); });
  };
  const set = yes => { playing = yes; button.setAttribute('aria-label', yes ? 'Pause background motion' : 'Play background motion'); $('path', button).setAttribute('d', yes ? 'M8 5v14M16 5v14' : 'M7 4l12 8-12 8z'); wipe(); sync(); };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; wipe(); sync(); }, {rootMargin:'100px'}); io.observe(reel);
  addEventListener('scroll', wipe, {passive:true, signal}); addEventListener('resize', wipe, on); document.addEventListener('visibilitychange', sync, on);
  button.addEventListener('click', () => set(!playing), on); reduce.addEventListener('change', () => set(!reduce.matches), on);
  button.hidden = false; copy.dataset.ready = ''; set(playing);
  return () => { io.disconnect(); cancelAnimationFrame(frame); frame = 0; };
}
