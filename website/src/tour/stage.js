// Renderer for the tour. It draws only when something changed, only while it is
// on screen, and drops to 30 frames a second when only the machinery is moving.
import * as T from 'three';
import {group, materials} from './kit.js';
import {builders, passage, carrier, SPAN, LINE, ROAD} from './scenes.js';

const clamp = x => Math.min(1, Math.max(0, x)), mix = (a, b, t) => a + (b - a) * t;
const smooth = x => (x = clamp(x)) * x * (3 - 2 * x);
const REST = .62;                 // resting camera yaw
const HEIGHT = [1.25, 1.2, 1.1, 1.2, .95];   // vertical centre of each scene
const TRUCK = 1.95;                          // where the flatbed parks: its crate sits near x = 1.5
const ACCENT = '#ee6a1a', SECOND = '#c8202a';

// Soft boxes and a floor, baked once. Metal and glass need something to reflect.
function studio(renderer) {
  const room = new T.Scene(), panel = (x, y, z, w, h, c, i) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i), side:T.DoubleSide}));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
  };
  room.background = new T.Color(0x6f7074);
  panel(-6, 7, 5, 7, 4, 0xfff3e6, 5); panel(8, 4, 3, 3, 7, 0xffffff, 3); panel(0, 9, -5, 12, 3, 0xdfe9ff, 2.4); panel(6, 1, -8, 6, 3, 0xee6a1a, 2.2); panel(0, -7, 0, 20, 20, 0x4a4643, 1);
  const pm = new T.PMREMGenerator(renderer), map = pm.fromScene(room, .05).texture; pm.dispose(); return map;
}

export function createStage(canvas, context) {
  const renderer = new T.WebGLRenderer({canvas, context, antialias:true, alpha:true});
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.NeutralToneMapping; renderer.toneMappingExposure = .96;
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-8, 8, 6, -6, .1, 120);
  scene.environment = studio(renderer); scene.environmentIntensity = .62; materials();
  const sun = new T.DirectionalLight(0xfff0dd, 3.3); sun.position.set(-6, 11, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {left:-9, right:9, top:9, bottom:-9, near:1, far:34}); sun.shadow.bias = -.0004; sun.shadow.normalBias = .025; sun.shadow.radius = 5;
  const rim = new T.DirectionalLight(0xffb595, 1.1); rim.position.set(8, 5, -9); const sky = new T.HemisphereLight(0xe6eefc, 0x8a7060, .85); scene.add(sun, rim, sky);

  const levels = [], link = passage(scene), truck = carrier(scene), spin = truck.userData.wheels, radius = truck.userData.radius;
  function level(i) {
    if (levels[i]) return levels[i];
    const node = group(scene), items = group(node), ground = group(node);
    const l = {node, items, ground, layers:[group(node), group(node)], tick:[]};
    node.visible = false; builders[i](l); return levels[i] = l;
  }
  let width = 0, height = 0;
  function size(w, h, ratio) {
    if (w === width && h === height) return;
    width = w; height = h; renderer.setPixelRatio(ratio); renderer.setSize(w, h, false);
  }
  // Everything visible follows from these numbers. The still-capture script calls
  // the same function, so posters and the live model always line up.
  function draw({progress = 0, yaw = REST, split = 0, clock = 0, arrival = 1, zoom = 1, look = [0, 0], focus, centre, ride}) {
    // A jump across several stops is one trip through the passage, not a blur of scenes.
    const low = ride ? ride.low : Math.min(Math.floor(progress), builders.length - 1), high = ride ? ride.high : Math.min(low + 1, builders.length - 1);
    const t = high === low ? 0 : smooth((progress - low) / (high - low)), between = Math.sin(Math.PI * t), apart = split * (1 - between);
    levels.forEach(l => l.node.visible = false);
    for (const side of [0, 1]) {
      const x = (side - t) * SPAN; if (Math.abs(x) > 17 || side && high === low) continue;
      const l = level(side ? high : low); l.node.visible = true; l.node.position.x = x;
      l.items.position.y = 1.7 * apart; l.layers[0].position.y = -1.15 * apart; l.layers[1].position.y = -2.5 * apart; l.tick.forEach(f => f(clock));
    }
    link.visible = between > .02; link.position.x = (.5 - t) * SPAN;
    // The flatbed holds its place on screen; the world slides under it and the wheels turn with the road.
    truck.position.set(TRUCK, ROAD + 1.7 * apart + .01 * Math.sin(clock * 19) * between, LINE); truck.rotation.y = .025 * Math.sin(clock * 1.3) * between;
    spin.forEach(w => w.rotation.z = -progress * SPAN / radius);
    const portrait = width <= height || width <= 760 && height > 660;
    const turn = mix(yaw + look[0], .16, between), tilt = mix(.56 + look[1], .3, between), f = focus || (portrait ? [.5, .3] : [.7, .465]);
    // Wider-than-tall screens: squarer ones (tablets in landscape) pull back so captions stay clear.
    // Upright screens: phones keep a fixed height; tablets (600px and up) let the model grow into the space.
    // Every number here has a twin in globals.css (.stage img width). Change both, or the poster jumps.
    const wide = Math.max(9.9 * height / width, 6.1), tall = width >= 600 ? Math.max(7.2 * height / width, 10.6) : Math.max(6.35 * height / width, 14.2);
    const half = ((portrait ? tall : wide) + 1.9 * apart) * (1 - .46 * between) * (1 + .62 * (1 - arrival)) / zoom;
    camera.top = 2 * half * f[1]; camera.bottom = camera.top - 2 * half; camera.left = -2 * half * width / height * f[0]; camera.right = camera.left + 2 * half * width / height;
    const aim = centre || [mix(0, 1.2, between), mix(mix(HEIGHT[low], HEIGHT[high], t), 1.25, between) - .4 * apart, mix(0, LINE, between)];
    camera.position.set(aim[0] + 40 * Math.sin(turn) * Math.cos(tilt), aim[1] + 40 * Math.sin(tilt), aim[2] + 40 * Math.cos(turn) * Math.cos(tilt));
    camera.lookAt(...aim); camera.updateProjectionMatrix(); renderer.render(scene, camera);
  }
  function dispose() { scene.traverse(o => o.geometry?.dispose()); scene.environment?.dispose(); renderer.dispose(); renderer.forceContextLoss(); }
  return {draw, size, level, renderer, dispose};
}

// The model scatters into the slashes from the SIGOTC logo, coloured from its own pixels, as it opens.
function scatter(overlay, canvas) {
  const ctx = overlay.getContext('2d'), small = document.createElement('canvas'), read = small.getContext('2d', {willReadFrequently:true});
  let bits = [], began = 0;
  return {
    clear() { bits = []; ctx.clearRect(0, 0, overlay.width, overlay.height); },
    // Call straight after draw(), while the WebGL picture is still readable.
    burst(now) {
      const w = overlay.width = canvas.clientWidth, h = overlay.height = canvas.clientHeight, step = Math.max(5, Math.sqrt(w * h) / 170);
      small.width = Math.ceil(w / step); small.height = Math.ceil(h / step); read.drawImage(canvas, 0, 0, small.width, small.height);
      const px = read.getImageData(0, 0, small.width, small.height).data; bits = []; began = now;
      let sx = 0, sy = 0, n = 0; for (let i = 3; i < px.length; i += 4) if (px[i] > 200) { const c = i >> 2; sx += c % small.width; sy += c / small.width | 0; n++; }
      if (!n) return; const cx = sx / n * step, cy = sy / n * step;
      for (let i = 0; i < px.length; i += 4) {
        if (px[i + 3] < 200 || Math.random() < .55) continue;
        const c = i >> 2, x = c % small.width * step, y = (c / small.width | 0) * step, a = Math.atan2(y - cy, x - cx) + Math.random() * .8 - .4, r = (.08 + Math.random() * .4) * Math.min(w, h);
        const pick = Math.random(); bits.push([x, y, Math.cos(a) * r, Math.sin(a) * r * .8, Math.random() * .25, pick < .26 ? ACCENT : pick < .34 ? SECOND : `rgb(${px[i]},${px[i + 1]},${px[i + 2]})`, step * (.5 + Math.random() * .6)]);
      }
    },
    draw(now) {
      if (!bits.length) return; const t = (now - began) / 900; ctx.clearRect(0, 0, overlay.width, overlay.height); if (t > 1.3) { bits = []; return; }
      for (const [x, y, dx, dy, lag, ink, size] of bits) {
        const f = clamp(t - lag); if (f <= 0 || f >= 1) continue; const go = 1 - (1 - f) ** 3, s = size * (1 - f * .7), X = x + dx * go, Y = y + dy * go + 50 * f * f;
        ctx.globalAlpha = Math.min(1, f * 12) * (1 - f); ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(X - s * 1.1, Y + s * .45); ctx.lineTo(X - s * .45, Y - s * .45); ctx.lineTo(X + s * 1.1, Y - s * .45); ctx.lineTo(X + s * .45, Y + s * .45); ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
    get busy() { return bits.length > 0; }
  };
}

export function start(canvas, context, tour) {
  const model = canvas.closest('figure'), stage = createStage(canvas, context), $ = s => model.querySelector(s);
  const off = new AbortController(), on = {signal:off.signal}; let alive = true;
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), mouse = matchMedia('(hover:hover) and (pointer:fine)');
  const layers = $('.layers'), pause = $('.pause');
  let paused = calm.matches, visible = true, queued = false, last = 0, clock = 6, arrival = 1, target = 0, progress = null;
  let yaw = REST, goal = REST, split = 0, open = false, aim = [0, 0], look = [0, 0], ready = false, prepared = -1, ride = null, burst = false;
  const dust = scatter($('.dust'), canvas), stops = [...tour.querySelectorAll('.rail a')];
  const request = () => { if (alive && !queued && visible && !document.hidden && !context.isContextLost()) { queued = true; requestAnimationFrame(render); } };

  function render(now) {
    queued = false; if (!alive || !visible || document.hidden || context.isContextLost()) return;
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    const goto = calm.matches ? Math.round(target) : target; if (progress === null) progress = goto;
    const settling = Math.abs(progress - goto) > .0005 || Math.abs(yaw - goal) > .001 || Math.abs(split - open) > .001 || Math.abs(look[0] - aim[0]) + Math.abs(look[1] - aim[1]) > .0005;
    if (ready && !settling && now - last < 30) return request();
    const dt = Math.min(.07, (now - last) / 1000); last = now; if (!paused) clock += dt;
    // Exponential smoothing gives the same feel at 60, 90 and 120 Hz.
    const ease = rate => calm.matches ? 1 : 1 - Math.exp(-dt * rate);
    progress = mix(progress, goto, ease(22)); if (Math.abs(progress - goto) < .0005) progress = goto;
    yaw = mix(yaw, goal, ease(12)); split = mix(split, +open, ease(7)); look = look.map((v, i) => mix(v, aim[i], ease(7)));
    stage.size(w, h, Math.min(devicePixelRatio, 2, Math.sqrt(2.2e6 / (w * h))));   // cap pixels, not quality settings
    if (ride && (calm.matches || Math.abs(progress - ride.to) < .004 || target < ride.low - .02 || target > ride.high + .02)) ride = null;
    stage.draw({progress, yaw, split, clock, arrival, look, ride});
    if (burst && !calm.matches) dust.burst(now); burst = false; dust.draw(now);
    const d = Math.abs(progress - Math.round(progress)); model.classList.toggle('moving', d > .2);
    if (!ready) { ready = true; model.classList.add('ready'); }
    const here = Math.round(progress);
    if (prepared !== here && !settling) { prepared = here; (window.requestIdleCallback || (f => setTimeout(f, 200)))(() => [here + 1, here - 1].forEach(i => builders[i] && stage.level(i))); }
    if (!paused || settling || dust.busy) request();
  }
  const setOpen = on => { burst = on && !open; open = on; layers.setAttribute('aria-pressed', on); layers.querySelector('span').textContent = on ? 'Put back' : 'See the layers'; request(); };
  const setPaused = on => { paused = on; pause.setAttribute('aria-label', on ? 'Play animation' : 'Pause animation'); pause.querySelector('path').setAttribute('d', on ? 'M7 4l12 8-12 8z' : 'M8 5v14M16 5v14'); request(); };
  tour.addEventListener('tour', e => { if (open && Math.round(e.detail.progress) !== Math.round(target)) setOpen(false); target = e.detail.progress; arrival = e.detail.arrival; if (dust.busy && Math.abs(target - progress) > .08) dust.clear(); request(); }, on);
  stops.forEach((link, to) => link.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey || calm.matches || arrival < 1) return; const from = Math.round(progress ?? 0); if (Math.abs(from - to) > 1 && Math.abs(progress - from) < .08) ride = {low:Math.min(from, to), high:Math.max(from, to), to}; }, on));
  // Touching the page always wins: the ride ends and normal scrolling takes over.
  for (const type of ['wheel', 'touchstart', 'keydown']) addEventListener(type, () => { if (ride) { ride = null; scrollTo({top:scrollY, behavior:'instant'}); } }, {passive:true, signal:off.signal});
  layers.onclick = () => setOpen(!open); pause.onclick = () => setPaused(!paused);
  $('.turn').onclick = () => { goal += Math.PI / 2; request(); }; $('.reset').onclick = () => { goal = REST; setOpen(false); };
  let drag;
  canvas.addEventListener('pointerdown', e => { if (e.isPrimary) { canvas.setPointerCapture(e.pointerId); drag = [e.clientX, goal]; } }, on);
  canvas.addEventListener('pointermove', e => {
    if (drag) goal = drag[1] - (e.clientX - drag[0]) * .008;
    else if (mouse.matches && !calm.matches && !paused) aim = [(e.offsetX / canvas.clientWidth - .68) * -.16, (e.offsetY / canvas.clientHeight - .5) * .08];
    request();
  }, on);
  canvas.addEventListener('lostpointercapture', () => drag = null, on); canvas.addEventListener('pointerleave', () => { aim = [0, 0]; request(); }, on);
  canvas.addEventListener('keydown', e => { const k = {ArrowLeft:-.3, ArrowRight:.3}[e.key]; if (k) goal += k; else if (e.key === 'Home') goal = REST; else return; e.preventDefault(); request(); }, on);
  canvas.addEventListener('webglcontextlost', e => { if (!alive) return; e.preventDefault(); ready = false; model.classList.remove('ready'); }, on); canvas.addEventListener('webglcontextrestored', request, on);
  calm.addEventListener('change', () => setPaused(calm.matches), on); document.addEventListener('visibilitychange', request, on);
  const sized = new ResizeObserver(request), seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; request(); });
  sized.observe(canvas); seen.observe(canvas);
  setPaused(paused); tour.dispatchEvent(new Event('stage-ready'));
  // Leaving the page: stop drawing, drop every listener and give the GPU back.
  return () => { alive = false; off.abort(); sized.disconnect(); seen.disconnect(); dust.clear(); stage.dispose(); };
}
