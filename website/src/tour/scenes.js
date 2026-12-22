// SIGOTC tour: one spare part, from the manufacturer to a mine in Zambia.
// Ground is y = 0, the tile spans x -5..5 and z -4..4, and the road runs along
// z = LINE through every scene. The flatbed carrying the crate never leaves it.
import * as T from 'three';
import {Kit, PAL as P, group, random, tile, contactShadow} from './kit.js';

export const SPAN = 30, LINE = 3.05, ROAD = 0;
const TAU = Math.PI * 2;

/* ---------- shared pieces ---------- */

// The layers view: lift the operation and you find the parts, then the supply line.
function gear(k, x, y, z, r, color) {
  k.cyl(x, y + .025, z, r, .05, color, {sides:26, finish:'gloss'});
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; k.box(x + Math.cos(a) * (r + .045), y + .025, z + Math.sin(a) * (r + .045), .09, .045, .07, color, {ry:-a, finish:'gloss'}); }
  k.cyl(x, y + .028, z, r * .32, .052, P.ink, {sides:18});
}
function bearing(k, x, y, z, r) {
  k.cyl(x, y + .03, z, r, .06, P.pale, {sides:28, finish:'metal'}); k.cyl(x, y + .032, z, r * .72, .062, P.char, {sides:28});
  for (let i = 0; i < 9; i++) { const a = i * TAU / 9; k.ball(x + Math.cos(a) * r * .86, y + .04, z + Math.sin(a) * r * .86, r * .11, P.white, {detail:8, finish:'metal'}); }
  k.cyl(x, y + .034, z, r * .5, .064, P.steel, {sides:24, finish:'metal'}); k.cyl(x, y + .036, z, r * .34, .066, P.ink, {sides:20});
}
function base(level, top) {
  const k = new Kit(level.ground); tile(k, 0, 10, 8, .34, top); k.done();
  const mid = new Kit(level.layers[0]); tile(mid, -.4, 9.94, 7.94, .2, P.orange, {finish:'gloss'});
  for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) {
    const x = -3.9 + i * 1.3, z = -2.9 + j * 1.35;
    if ((i + j) % 3 === 0) bearing(mid, x, -.4, z, .34); else if ((i * 3 + j) % 4 === 1) gear(mid, x, -.4, z, .3, P.white); else gear(mid, x, -.4, z, .22, P.navy);
  }
  mid.done();
  const low = new Kit(level.layers[1]); tile(low, -.66, 9.88, 7.88, .5, P.ink);
  // The supply line: routes from many makers meeting at one hub, then one road out.
  const hub = [1.2, .4], spokes = [[-4.2, -3.2], [-4.4, -.6], [-3.2, 2.6], [-1, -3.4], [1.6, -3.4]];
  const line = ([x1, z1], [x2, z2], w, c) => { const dx = x2 - x1, dz = z2 - z1; low.box((x1 + x2) / 2, -.655, (z1 + z2) / 2, Math.hypot(dx, dz), .03, w, c, {ry:-Math.atan2(dz, dx), finish:'glow'}); };
  spokes.forEach(s => { line(s, hub, .05, P.steel); low.cyl(s[0], -.65, s[1], .12, .05, P.white, {finish:'glow'}); });
  line(hub, [4.6, 3.0], .09, P.orange); low.cyl(hub[0], -.645, hub[1], .22, .06, P.orange, {finish:'glow'}); low.cyl(4.5, -.645, 2.9, .16, .06, P.orange, {finish:'glow'});
  for (let i = -9; i <= 9; i++) low.box(i * .46, -.92, 3.945, .22, .07, .06, i % 4 ? P.slate : P.orange, {finish:i % 4 ? 'metal' : 'glow'});
  for (let i = -7; i <= 7; i++) low.box(4.945, -.92, i * .46, .06, .07, .22, i % 5 ? P.slate : P.orange, {finish:i % 5 ? 'metal' : 'glow'});
  low.done();
  contactShadow(level.layers[1], 0, -1.3, 0, 14.5, 12, .34);
}
// The road along the front of every scene. Gravel on the mine, tar everywhere else.
function road(g, from, to, surface = P.asphalt) {
  const mid = (from + to) / 2, len = to - from;
  g.box(mid, .014, LINE, len, .02, 1.3, surface, {r:.005});
  for (const s of [-1, 1]) g.box(mid, .026, LINE + s * .56, len, .006, .045, surface === P.asphalt ? P.white : P.sand);
  if (surface === P.asphalt) for (let x = from + .3; x < to - .2; x += .9) g.box(x, .027, LINE, .45, .006, .05, 0xe9e4d8);
  for (const s of [-1, 1]) g.box(mid, .04, LINE + s * .72, len, .06, .1, P.pale, {r:.02});
}
function wheels(k, spots, r, w, hub = P.pale) {
  for (const [x, z] of spots) {
    k.cyl(x, r, z, r, w, P.ink, {axis:'z'}); k.cyl(x, r, z, r * .6, w + .02, hub, {axis:'z', finish:'metal'});
    k.cyl(x, r, z, r * .2, w + .05, P.slate, {axis:'z', finish:'metal'});
  }
}
export function person(parent, x, z, shirt, {ry = 0, hat, vest} = {}) {
  const k = new Kit(parent, x, 0, z); k.node.rotation.y = ry;
  for (const s of [-1, 1]) {
    k.rod([s * .075, .05, 0], [s * .07, .5, 0], .065, P.navy);
    k.box(s * .075, .045, .04, .12, .09, .24, P.char);
    k.rod([s * .19, .86, 0], [s * .22, .52, .05], .05, shirt); k.ball(s * .22, .49, .05, .055, P.skin);
  }
  k.box(0, .7, 0, .34, .46, .22, shirt, {r:.1});
  if (vest) { k.box(0, .72, 0, .35, .3, .23, vest, {r:.08}); for (const y of [.66, .78]) k.box(0, y, 0, .36, .025, .235, P.white, {finish:'glow'}); }
  k.cyl(0, .95, 0, .055, .1, P.skin); k.ball(0, 1.09, 0, .135, P.skin, {sy:1.12});
  if (hat) { k.ball(0, 1.15, 0, .15, hat, {sy:.8, finish:'gloss'}); k.box(0, 1.13, .14, .22, .03, .14, hat, {finish:'gloss'}); }
  else k.ball(0, 1.15, -.02, .138, P.ink, {sy:.9});
  contactShadow(k.node, 0, .012, 0, .8, .7, .45);
  return k.done();
}
function msasa(k, x, z, h, rnd, crown = [P.leaf, P.moss]) {   // flat-topped bush tree
  k.rod([x, 0, z], [x + .05, h * .62, z], .055, P.wood); k.rod([x + .03, h * .45, z], [x + .32, h * .7, z + .1], .03, P.wood); k.rod([x + .02, h * .5, z], [x - .28, h * .72, z - .08], .03, P.wood);
  for (let i = 0; i < 10; i++) { const a = i * 2.39, r = h * .3 * (.3 + rnd() * .7); k.ball(x + Math.cos(a) * r, h * (.74 + rnd() * .12), z + Math.sin(a) * r, h * (.17 + rnd() * .07), crown[i % crown.length], {sy:.55, detail:12}); }
}
function crate(k, x, y, z, w = .9, h = .62, d = .62, band = P.orange) {
  k.slab(x, y, z, w, h, d, P.wood, {r:.03});
  for (let i = 1; i < 4; i++) k.box(x, y + h * i / 4, z + d / 2 + .004, w - .06, .012, .008, 0x6f5137);
  for (const s of [-1, 1]) k.slab(x + s * (w / 2 - .14), y - .002, z, .1, h + .006, d + .012, band, {r:.01, finish:'gloss'});
}
// The travelling object: a flatbed with one crate. Faces +x; wheels spin with the road.
export function carrier(parent) {
  const node = group(parent), k = new Kit(node);
  k.box(-.12, .42, 0, 2.95, .14, .66, P.char);
  k.box(1.06, .92, 0, .8, .96, .98, P.navy, {r:.13, finish:'gloss'}); k.box(1.48, .62, 0, .1, .34, .9, P.char, {r:.04});
  k.box(1.45, 1.1, 0, .06, .44, .84, P.ink, {finish:'glass', rz:.1}); k.box(1.52, .48, 0, .14, .14, 1.0, P.slate, {r:.05, finish:'metal'});
  for (const s of [-1, 1]) {
    k.box(1.12, 1.1, s * .495, .42, .34, .03, P.ink, {finish:'glass'}); k.box(1.06, .7, s * .495, .78, .07, .02, P.orange, {finish:'gloss'});
    k.box(1.5, .7, s * .36, .04, .1, .16, P.white, {finish:'glow'}); k.box(1.32, 1.12, s * .57, .05, .18, .08, P.char);
    k.box(-1.6, .55, s * .27, .04, .08, .12, P.red, {finish:'glow'});
  }
  k.ball(1.0, 1.43, 0, .07, P.orange, {finish:'glow', sy:.8});
  k.slab(-.5, .49, 0, 2.2, .09, 1.0, P.slate, {finish:'metal', r:.02}); k.box(.62, .86, 0, .06, .66, .98, P.steel, {finish:'metal'});
  for (let i = 0; i < 5; i++) k.box(.655, .64 + i * .1, 0, .02, .025, .9, P.char);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.box(-1.5 + i * .4, .62, s * .5, .04, .16, .03, P.steel, {finish:'metal'});
  crate(k, -.45, .58, 0, 1.12, .78, .78);
  k.box(-.45, 1.0, .396, .4, .24, .01, P.navy); k.box(-.45, 1.06, .402, .28, .03, .006, P.white, {finish:'glow'}); k.box(-.5, 1.0, .402, .18, .03, .006, P.white, {finish:'glow'});
  for (const x of [-.75, -.15]) { k.box(x, 1.37, 0, .05, .02, .8, P.orange, {finish:'gloss'}); for (const s of [-1, 1]) k.box(x, .98, s * .4, .05, .78, .02, P.orange, {finish:'gloss'}); }
  k.done();
  const spin = [];
  for (const [x, z] of [[1.0, .45], [1.0, -.45], [-.85, .45], [-.85, -.45], [-1.3, .45], [-1.3, -.45]]) {
    const w = new Kit(node, x, .3, z); w.cyl(0, 0, 0, .3, .2, P.ink, {axis:'z'}); w.cyl(0, 0, 0, .18, .22, P.pale, {axis:'z', finish:'metal'});
    for (let i = 0; i < 5; i++) { const a = i * TAU / 5; w.box(Math.cos(a) * .1, Math.sin(a) * .1, Math.sign(z) * .115, .04, .04, .02, P.char); }
    spin.push(w.done());
  }
  contactShadow(node, 0, .015, 0, 3.7, 1.6, .62);
  node.userData.wheels = spin; node.userData.radius = .3;
  return node;
}
function lamp(k, x, z, h) {   // yard lamp on a pole, facing +z
  k.rod([x, 0, z], [x, h, z], .045, P.char); k.rod([x, h - .02, z], [x, h + .08, z + .5], .03, P.char);
  k.box(x, h + .06, z + .55, .2, .07, .36, P.char); k.box(x, h + .02, z + .55, .14, .02, .28, 0xfff3d6, {finish:'glow'});
}

/* 1. The manufacturer */
function factory(level) {
  const k = new Kit(level.items), g = new Kit(level.ground), rnd = random(11);
  base(level, 0xdcdee0);
  road(g, -5, 5);
  for (let i = -4; i <= 4; i++) g.box(i, .004, -1.2, .012, .008, 4.8, P.pale);
  for (const z of [.35, 1.85]) g.box(-.3, .01, z, 8.6, .012, .07, P.orange);
  g.slab(1.75, 0, -.4, 1.9, .012, 1.9, 0xc4c8cd); for (let i = 0; i < 10; i++) g.box(.85 + i * .2, .014, .52, .1, .01, .07, i % 2 ? P.ink : P.orange);
  g.done({cast:false});
  // A cut-away hall: back and left walls with high windows, columns and a crane runway.
  k.slab(-.1, 0, -3.7, 9.2, 3.3, .18, P.white, {r:.04}); k.slab(-4.62, 0, -1.3, .18, 3.3, 4.9, P.white, {r:.04});
  k.box(-.1, .3, -3.6, 9.2, .6, .04, P.navy); k.box(-4.52, .3, -1.3, .04, .6, 4.9, P.navy);
  k.box(-.1, 2.55, -3.6, 8.7, .62, .04, P.ink, {finish:'glass'}); k.box(-4.52, 2.55, -1.3, .04, .62, 4.4, P.ink, {finish:'glass'});
  for (let i = 0; i < 10; i++) k.box(-4.3 + i * .92, 2.55, -3.57, .05, .66, .06, P.slate);
  for (let i = 0; i < 5; i++) k.box(-4.49, 2.55, -3.3 + i * .95, .06, .66, .05, P.slate);
  for (const x of [-4.35, -1.45, 1.45, 4.35]) k.box(x, 1.6, -3.45, .18, 3.2, .18, P.steel, {finish:'metal'});
  for (const x of [-4.35, 4.35]) k.box(x, 1.6, .95, .18, 3.2, .18, P.steel, {finish:'metal'});
  for (const z of [-3.3, .95]) k.box(0, 3.05, z, 8.9, .16, .16, P.slate, {finish:'metal'});
  // Assembly bench with gearboxes in different finishes, and lamps above.
  k.slab(-1.7, 0, -2.25, 5.4, .76, .78, P.char, {r:.05}); k.slab(-1.7, .76, -2.25, 5.5, .06, .86, P.steel, {finish:'metal'});
  [P.navy, P.slate, 0x4d6a58, P.navy, P.blue, P.slate].forEach((c, i) => {
    const x = -4.0 + i * .92; k.slab(x, .82, -2.25, .5, .38, .42, c, {r:.05, finish:'gloss'}); k.cyl(x, 1.25, -2.25, .14, .1, c, {finish:'gloss'});
    k.cyl(x + .3, 1.0, -2.25, .07, .14, P.pale, {axis:'x', finish:'metal'}); for (let f = 0; f < 3; f++) k.box(x - .1 + f * .1, 1.0, -2.03, .04, .3, .02, c);
  });
  for (const x of [-3.5, -1.7, .1]) { k.rod([x, 3.0, -2.25], [x, 2.45, -2.25], .012, P.ink); k.cyl(x, 2.4, -2.25, .2, .14, P.char, {top:.06}); k.cyl(x, 2.32, -2.25, .17, .01, 0xfff4dc, {finish:'glow'}); }
  // Parts racking by the left wall.
  for (let l = 0; l < 3; l++) { k.slab(-3.95, .3 + l * .75, -.3, .9, .05, 1.9, P.steel, {finish:'metal'}); for (let b = 0; b < 4; b++) k.slab(-3.95, .35 + l * .75, -1.0 + b * .46, .6, .2 + rnd() * .18, .36, [P.card, P.navy, P.pale, P.card][(b + l) % 4], {r:.02}); }
  for (const z of [-1.2, .6]) for (const x of [-4.35, -3.55]) k.box(x, 1.2, z, .06, 2.4, .06, P.navy, {finish:'gloss'});
  // Test bench: motor, coupling and gearbox, with a stack light and control cabinet.
  k.slab(3.2, 0, -2.3, 2.0, .5, .9, P.slate, {r:.04}); k.cyl(2.75, .84, -2.3, .27, .72, P.navy, {axis:'x', finish:'gloss'});
  for (let i = 0; i < 6; i++) k.box(2.75, .84, -2.3, .66, .62, .025, P.navy, {rx:i * Math.PI / 6});
  k.box(2.75, 1.16, -2.3, .24, .12, .22, P.char); k.slab(3.75, .5, -2.3, .6, .64, .62, P.steel, {r:.05, finish:'metal'}); k.cyl(4.1, .82, -2.3, .07, .2, P.pale, {axis:'x', finish:'metal'});
  k.slab(4.15, 0, -3.25, .7, 1.5, .4, P.pale, {r:.03}); k.box(4.15, 1.12, -3.04, .44, .3, .02, 0x24304a, {finish:'glow'}); k.box(4.08, 1.16, -3.03, .22, .04, .01, P.orange, {finish:'glow'});
  k.rod([4.4, 1.5, -3.25], [4.4, 1.62, -3.25], .02, P.char);
  const shaft = new Kit(level.items, 3.3, .84, -2.3); shaft.cyl(0, 0, 0, .07, .42, P.pale, {axis:'x', finish:'metal'}); shaft.cyl(0, 0, 0, .13, .12, P.char, {axis:'x'}); shaft.box(0, 0, .13, .1, .05, .03, P.orange); shaft.done();
  const stack = [P.white, P.orange, 0x7fd38a].map((c, i) => { const s = new Kit(level.items, 4.4, 1.68 + i * .1, -3.25); s.cyl(0, 0, 0, .045, .09, c, {finish:'glow'}); return s.done(); });
  // Robot cell with a guard rail, and the robot itself.
  k.cyl(1.75, .14, -.4, .4, .28, P.char); for (let i = 0; i < 8; i++) k.box(.85 + i * .26, .45, .5, .05, .9, .05, P.orange, {finish:'gloss'}); k.box(1.75, .88, .5, 1.9, .05, .05, P.orange, {finish:'gloss'});
  k.slab(2.75, 0, -.5, .8, .1, .8, P.wood); k.slab(2.75, .1, -.5, .5, .38, .42, P.navy, {r:.05, finish:'gloss'});
  const arm = new Kit(level.items, 1.75, .28, -.4);
  arm.cyl(0, .16, 0, .3, .32, P.white, {finish:'gloss'}); arm.cyl(0, .45, 0, .18, .34, P.char, {axis:'z'}); arm.box(.12, .9, 0, .24, 1.0, .26, P.white, {r:.09, finish:'gloss', rz:-.24});
  arm.cyl(.24, 1.38, 0, .16, .34, P.orange, {axis:'z', finish:'gloss'}); arm.box(.66, 1.32, 0, .9, .2, .22, P.white, {r:.08, finish:'gloss', rz:-.12});
  arm.cyl(1.1, 1.24, 0, .09, .2, P.char); arm.box(1.1, 1.08, 0, .16, .12, .2, P.slate, {finish:'metal'}); for (const s of [-1, 1]) arm.box(1.1, .96, s * .07, .04, .14, .04, P.steel, {finish:'metal'});
  arm.done();
  // Overhead crane carrying a gearbox along the hall.
  const crane = new Kit(level.items); crane.box(0, 3.2, -1.2, .32, .2, 4.4, P.orange, {finish:'gloss'}); crane.box(0, 3.02, -1.7, .46, .18, .46, P.char);
  crane.rod([0, 2.94, -1.7], [0, 2.05, -1.7], .014, P.ink); crane.box(0, 2.0, -1.7, .2, .08, .2, P.char); crane.slab(0, 1.52, -1.7, .5, .44, .44, P.navy, {r:.05, finish:'gloss'}); crane.done();
  // Crates leaving for the road.
  crate(k, -2.8, .1, 1.3); crate(k, -1.8, .1, 1.3, .7, .5, .6); k.slab(-2.3, 0, 1.3, 2.0, .1, .74, P.wood);
  lamp(k, 4.55, 2.05, 2.5);
  k.done();
  person(level.items, -2.6, -1.5, P.navy, {ry:3.1, hat:P.white}); person(level.items, 3.0, -1.5, P.white, {ry:-.6});
  level.tick.push(t => {
    arm.node.rotation.y = -.5 + .9 * Math.sin(t * .62); shaft.node.rotation.x = t * 13;
    crane.node.position.x = -1.4 + 1.7 * Math.sin(t * .31); stack.forEach((s, i) => s.visible = i !== 1 || Math.sin(t * 3.1) > -.2);
  });
}

/* 2. Consolidation: many makers, one consignment */
function consolidation(level) {
  const k = new Kit(level.items), g = new Kit(level.ground), rnd = random(23);
  base(level, 0xcfcac1);
  road(g, -5, 5);
  for (const [x, z, w, d] of [[-2.6, 1.0, 1.6, 1.4], [-.6, 1.0, 1.6, 1.4]]) for (const [dx, dz, ww, dd] of [[0, -d / 2, w, .05], [0, d / 2, w, .05], [-w / 2, 0, .05, d], [w / 2, 0, .05, d]]) g.box(x + dx, .01, z + dz, ww, .01, dd, P.navy);
  g.box(-.2, .01, -.15, 9, .012, .08, P.orange); g.done({cast:false});
  // Pallet racking: navy uprights, orange beams, boxes from many different makers.
  const makers = [P.blue, 0x8b4a3c, 0x5a7553, P.card, P.pale, P.slate, P.white, P.card];
  for (let i = 0; i <= 4; i++) for (const s of [-1, 1]) k.box(-4.4 + i * 1.35, 1.55, -3.1 + s * .44, .09, 3.1, .09, P.navy, {finish:'gloss'});
  for (let l = 0; l < 3; l++) {
    for (const s of [-1, 1]) k.box(-1.7, .3 + l * 1.0, -3.1 + s * .44, 5.5, .12, .07, P.orange, {finish:'gloss'});
    for (let b = 0; b < 4; b++) {
      const x = -3.72 + b * 1.35, y = .36 + l * 1.0; k.slab(x, y, -3.1, 1.2, .08, .86, P.wood);
      for (let i = 0; i < 3; i++) { const h = .25 + rnd() * .38, w = .32 + rnd() * .06; k.slab(x - .38 + i * .38, y + .08, -3.1, w, h, .7, makers[(b * 3 + i + l * 2) % makers.length], {r:.025}); }
    }
  }
  // Container, doors open, half loaded.
  const cx = 3.25; k.slab(cx, 0, -1.95, 1.3, 1.4, 3.2, P.navy, {r:.04, finish:'gloss'});
  for (let i = 0; i < 13; i++) k.box(cx + .66, .7, -3.4 + i * .245, .04, 1.25, .1, 0x2a427f);
  k.box(cx, .68, -.345, 1.1, 1.22, .02, P.ink); for (const s of [-1, 1]) { k.box(cx + s * .67, .7, .0, .04, 1.32, .62, P.navy, {finish:'gloss'}); for (const r of [-.15, .15]) k.rod([cx + s * .7, .08, r], [cx + s * .7, 1.32, r], .018, P.steel, {finish:'metal'}); }
  for (const [x, y] of [[-.42, 0], [.42, 0], [-.42, 1.32], [.42, 1.32]]) k.box(cx + x, y + .04, -.35, .14, .08, .06, P.steel, {finish:'metal'});
  crate(k, cx - .25, .02, -.75, .6, .55, .7); crate(k, cx + .28, .02, -.85, .5, .7, .6, P.navy);
  k.box(cx + .685, 1.15, -1.95, .012, .1, 2.7, P.orange, {finish:'gloss'});
  // Stretch-wrap turntable: boxes from three makers become one load.
  k.cyl(-2.6, .07, 1.0, .62, .14, P.char); k.slab(-1.8, 0, 1.0, .18, 2.0, .3, P.steel, {finish:'metal'}); k.box(-1.8, 2.05, 1.0, .3, .1, .4, P.navy);
  const wrap = new Kit(level.items, -2.6, .14, 1.0); wrap.slab(0, 0, 0, .9, .1, .9, P.wood);
  [[-.2, -.2, P.blue], [.22, -.2, P.card], [-.2, .22, 0x8b4a3c], [.22, .22, P.card], [0, 0, P.pale]].forEach(([x, z, c], i) => wrap.slab(x, .1 + (i === 4 ? .5 : 0), z, .4, .48, .4, c, {r:.02}));
  wrap.box(0, .48, 0, .88, .62, .88, 0xd7e2ea, {finish:'glass', r:.03}); wrap.done();
  const film = new Kit(level.items, -1.92, 0, 1.0); film.cyl(0, 0, 0, .1, .42, 0xd7e2ea, {finish:'glass'}); film.box(.08, 0, 0, .1, .5, .2, P.navy); film.done();
  // Floor stacks waiting to be combined: one pallet per maker.
  [[-4.0, -1.6], [-4.0, -.3], [-3.0, -2.0]].forEach(([x, z], i) => { k.slab(x, 0, z, .9, .1, .9, P.wood); for (let j = 0; j < 4; j++) k.slab(x - .2 + j % 2 * .4, .1 + (j > 1 ? .38 : 0), z, .38, .36, .8, makers[(i * 2 + j) % makers.length], {r:.02}); });
  k.slab(-.5, 0, 1.15, 1.3, .8, .6, P.steel, {finish:'metal'}); k.slab(-.5, .8, 1.15, 1.4, .05, .7, P.wood); crate(k, -.7, .85, 1.15, .5, .36, .4); k.box(-.15, .95, 1.15, .3, .2, .3, P.blue, {r:.02});
  // Dock edge with bumpers and bollards against the road.
  k.slab(0, 0, 2.15, 9.6, .14, .3, P.pale, {r:.03}); for (let i = 0; i < 6; i++) k.box(-4 + i * 1.6, .1, 2.31, .3, .16, .06, P.ink);
  for (const x of [-4.3, 4.3]) { k.cyl(x, .3, 2.0, .09, .6, P.orange, {finish:'gloss'}); k.box(x, .4, 2.0, .19, .05, .19, P.ink); }
  // Forklift shuttling between the racks and the container.
  const f = new Kit(level.items), lift = f.node;
  f.box(-.1, .44, 0, 1.2, .42, .78, P.orange, {r:.1, finish:'gloss'}); f.box(-.62, .66, 0, .38, .44, .76, P.ink, {r:.1}); f.box(-.1, .74, 0, .38, .1, .44, P.ink);
  for (const s of [-1, 1]) { f.rod([-.48, .74, s * .34], [-.4, 1.7, s * .34], .03, P.char); f.rod([.36, .6, s * .34], [.2, 1.7, s * .34], .03, P.char); f.box(.62, 1.05, s * .22, .08, 2.0, .08, P.slate, {finish:'metal'}); }
  f.box(-.1, 1.72, 0, .78, .05, .8, P.char); wheels(f, [[.36, .34], [.36, -.34], [-.5, .34], [-.5, -.34]], .19, .16);
  contactShadow(lift, .1, .015, 0, 2.6, 1.6, .6); f.done();
  const beacon = new Kit(lift, -.1, 1.8, 0); beacon.ball(0, 0, 0, .065, P.orange, {finish:'glow'}); beacon.done();
  const forks = new Kit(lift, .7, 0, 0); forks.box(0, .28, 0, .05, .5, .66, P.slate, {finish:'metal'}); for (const s of [-1, 1]) forks.box(.45, .08, s * .2, .9, .04, .12, P.pale, {finish:'metal'});
  crate(forks, .48, .1, 0, .7, .5, .62); forks.done();
  k.done();
  person(level.items, -1.5, 1.75, P.navy, {ry:-.7, vest:P.orange}); person(level.items, 1.6, -1.4, P.white, {ry:1.1, hat:P.white});
  const pad = new Kit(level.items, -1.42, .78, 1.92); pad.box(0, 0, 0, .2, .14, .02, 0xbfe0ff, {finish:'glow', rx:-.5}); pad.done();
  level.tick.push(t => {
    const u = .5 - .5 * Math.cos(t * .4); lift.position.set(-2.2 + u * 3.9, 0, -.95); lift.rotation.y = 0; forks.node.position.y = .05 + .45 * (.5 + .5 * Math.sin(t * .4 + 2));
    beacon.node.visible = Math.sin(t * 6) > 0; wrap.node.rotation.y = t * 1.1; film.node.position.y = .55 + .45 * (.5 + .5 * Math.sin(t * .55));
  });
}

/* 3. Lusaka: 14129 Kafue Road */
function lusaka(level) {
  const k = new Kit(level.items), g = new Kit(level.ground), rnd = random(57);
  base(level, 0xcfb391);
  road(g, -5, 5);
  g.box(0, .012, 2.0, 9.9, .016, .5, 0xd9d2c4); for (let i = 0; i < 20; i++) g.box(-4.75 + i * .5, .022, 2.0, .015, .004, .5, P.pale);
  g.slab(-1.6, 0, -.1, 4.8, .014, 1.6, 0xbfb6a6); g.slab(.15, 0, 1.0, 1.4, .014, 1.6, 0xbfb6a6);
  for (let i = 0; i < 5; i++) g.box(1.95 + i * .6, .012, .45, .04, .006, 1.1, P.white);
  g.done({cast:false});
  // Boundary wall with coping, and a palisade fence and sliding gate at the road.
  k.slab(-.1, 0, -3.78, 9.6, 1.0, .16, P.cream, {r:.03}); k.slab(-.1, 1.0, -3.78, 9.7, .06, .24, P.navy);
  k.slab(-4.78, 0, -.9, .16, 1.0, 5.6, P.cream, {r:.03}); k.slab(-4.78, 1.0, -.9, .24, .06, 5.7, P.navy);
  for (const [a, b] of [[-4.7, -1.0], [1.3, 4.7]]) { for (let x = a; x <= b; x += .16) k.box(x, .5, 1.72, .035, 1.0, .035, P.char); for (const y of [.2, .9]) k.box((a + b) / 2, y, 1.72, b - a, .04, .04, P.char); }
  // Office: glazed front, entrance canopy and the company sign on the roof.
  k.slab(-1.6, 0, -2.25, 5.0, 1.7, 2.7, P.white, {r:.05}); k.slab(-1.6, 1.7, -2.25, 5.1, .22, 2.8, P.navy, {r:.04});
  k.box(-2.2, .95, -.88, 3.4, 1.1, .05, P.ink, {finish:'glass'}); for (let i = 0; i < 7; i++) k.box(-3.9 + i * .567, .95, -.85, .05, 1.14, .06, P.slate); k.box(-2.2, .4, -.85, 3.44, .05, .07, P.slate);
  k.box(.35, .72, -.86, .7, 1.44, .05, P.ink, {finish:'glass'}); k.box(.35, 1.5, -.55, 1.2, .06, .7, P.navy); for (const s of [-1, 1]) k.rod([.35 + s * .52, 0, -.25], [.35 + s * .52, 1.48, -.25], .025, P.steel, {finish:'metal'});
  for (let i = 0; i < 3; i++) k.slab(.35, 0, -.65 + i * .14, 1.0 - i * .06, .06 + i * .0, .14, P.pale);
  // Roof sign: navy board with the two slashes from the logo.
  k.slab(-2.0, 1.92, -1.2, .08, .55, .08, P.char); k.slab(-.6, 1.92, -1.2, .08, .55, .08, P.char);
  k.box(-1.3, 2.72, -1.15, 2.5, .7, .08, P.navy, {r:.03, finish:'gloss'});
  k.plate([[-1.95, 2.52], [-1.6, 2.52], [-1.45, 2.66], [-1.8, 2.66]], -1.1, .03, P.orange, {finish:'glow', bevel:.005});
  k.plate([[-.9, 2.52], [-.62, 2.52], [-.47, 2.66], [-.75, 2.66]], -1.1, .03, P.red, {finish:'glow', bevel:.005});
  for (let i = 0; i < 6; i++) k.box(-1.95 + i * .34 + .15, 2.86, -1.1, .26, .26, .02, P.white, {finish:'glow', r:.01});
  for (const x of [-3.4, -2.6]) { k.slab(x, 1.92, -2.9, .5, .36, .4, P.pale); k.cyl(x, 2.29, -2.9, .14, .02, P.slate, {finish:'metal'}); }
  k.cyl(-3.9, 2.25, -1.6, .2, .03, P.white, {rx:.8}); k.rod([-3.9, 1.92, -1.75], [-3.9, 2.2, -1.65], .015, P.char);
  // Store with a roller door, a water tank on a stand, a pickup.
  k.slab(2.85, 0, -2.4, 3.0, 2.0, 2.0, P.pale, {r:.04}); for (let i = 0; i < 15; i++) k.box(1.38 + i * .2, 1.0, -1.39, .05, 1.96, .03, P.steel, {finish:'metal'});
  k.box(2.85, 2.08, -2.4, 3.2, .1, 2.3, P.slate, {rz:.05, finish:'metal'}); k.box(2.85, .7, -1.37, 1.5, 1.42, .03, P.ink);
  const door = new Kit(level.items, 2.85, 1.42, -1.35); for (let i = 0; i < 14; i++) door.box(0, -.05 - i * .1, 0, 1.46, .085, .03, P.steel, {finish:'metal'}); door.done();
  k.box(2.85, 1.55, -1.33, 1.7, .2, .04, P.navy); crate(k, 2.4, 0, -1.9, .7, .5, .6); crate(k, 3.2, 0, -2.0, .6, .7, .6, P.navy);
  for (const [x, z] of [[3.9, -3.2], [4.5, -3.2], [3.9, -2.6], [4.5, -2.6]]) k.rod([x, 0, z], [x, 2.3, z], .04, P.char);
  k.cyl(4.2, 2.65, -2.9, .48, .7, 0x2c3b5a, {finish:'gloss'}); k.cyl(4.2, 3.03, -2.9, .5, .08, P.slate, {top:.2});
  const pick = new Kit(level.items, 3.0, 0, .5); pick.node.rotation.y = -.15;
  pick.box(0, .48, 0, 2.0, .34, .9, P.white, {r:.1, finish:'gloss'}); pick.box(.25, .82, 0, .95, .38, .84, P.white, {r:.14, finish:'gloss'});
  pick.box(.25, .84, 0, .92, .26, .86, P.ink, {finish:'glass', r:.08}); pick.box(-.5, .66, 0, .9, .04, .82, P.char); pick.box(0, .44, 0, 2.02, .05, .92, P.navy);
  wheels(pick, [[.62, .4], [.62, -.4], [-.62, .4], [-.62, -.4]], .2, .14); contactShadow(pick.node, 0, .015, 0, 2.6, 1.6, .6); pick.done();
  // Jacarandas.
  for (const [x, z, h] of [[-4.0, .9, 2.4], [4.2, 1.15, 1.9]]) msasa(k, x, z, h, rnd, [P.jacaranda, 0x9d8fd0, P.leaf]);
  for (let i = 0; i < 14; i++) k.ball(-4.0 + (rnd() - .5) * 1.4, .01, .9 + (rnd() - .5) * 1.0, .05, P.jacaranda, {sy:.2, detail:6});
  lamp(k, -.9, 1.45, 2.2);
  k.done();
  const gate = new Kit(level.items); for (let x = -1.25; x <= 1.25; x += .16) gate.box(x, .52, 1.78, .035, 1.0, .035, P.char); for (const y of [.15, .95]) gate.box(0, y, 1.78, 2.6, .05, .05, P.navy); gate.done();
  person(level.items, .9, -.4, P.navy, {ry:.4}); person(level.items, 1.85, -.9, P.white, {ry:-.5, vest:P.orange});
  level.tick.push(t => {
    const open = Math.min(1, Math.max(0, 1.6 * Math.sin(t * .35))); gate.node.position.x = -2.55 * open;
    door.node.scale.y = .2 + .8 * (.5 + .5 * Math.cos(t * .27));
  });
}

/* 4. The workshop on site */
function haulTruck(parent, {body = P.mustard, tip = 0, load = true} = {}) {
  const node = group(parent), k = new Kit(node);
  k.box(-.1, .74, 0, 3.0, .28, .9, P.char);
  k.slab(1.4, .5, 0, .6, .66, .9, body, {r:.06, finish:'gloss'}); k.box(1.72, .85, 0, .04, .42, .72, P.char);
  k.slab(1.35, 1.16, 0, .74, .1, 1.95, body, {finish:'gloss'});
  k.slab(1.28, 1.26, .52, .6, .64, .62, body, {r:.06, finish:'gloss'}); k.box(1.59, 1.62, .52, .03, .32, .5, P.ink, {finish:'glass'}); k.box(1.28, 1.62, .835, .46, .3, .03, P.ink, {finish:'glass'});
  for (const z of [-.96, .96]) k.rod([1.7, 1.26, z], [1.0, 1.26, z], .02, P.mustard); for (const z of [-.96, .96]) for (const x of [1.0, 1.7]) k.rod([x, 1.26, z], [x, 1.55, z], .02, body);
  k.rod([1.75, .3, -.7], [1.6, 1.16, -.75], .025, P.char); k.rod([1.75, .3, -.5], [1.6, 1.16, -.55], .025, P.char);
  k.box(1.76, 1.05, .6, .04, .08, .14, P.white, {finish:'glow'}); k.box(1.76, 1.05, -.6, .04, .08, .14, P.white, {finish:'glow'});
  k.done();
  const bed = new Kit(node, -1.5, 1.0, 0); bed.node.rotation.z = tip;
  bed.slab(1.45, 0, 0, 2.95, .1, 1.95, body, {finish:'gloss'}); for (const s of [-1, 1]) { bed.slab(1.45, 0, s * .95, 2.95, .78, .06, body, {finish:'gloss'}); for (let i = 0; i < 5; i++) bed.box(.3 + i * .6, .4, s * .99, .07, .74, .04, 0xa98838); }
  bed.slab(2.9, 0, 0, .08, 1.0, 1.95, body, {finish:'gloss'}); bed.box(3.2, 1.0, 0, .66, .06, 1.95, body, {finish:'gloss'});
  if (load) for (let i = 0; i < 16; i++) bed.ball(.4 + (i % 4) * .65, .5 + (i % 3) * .06, -.6 + Math.floor(i / 4) * .4, .26, i % 3 ? P.clay : P.ochre, {detail:6, sy:.7});
  bed.done();
  const w = new Kit(node); wheels(w, [[1.22, .78], [1.22, -.78], [-.95, .62], [-.95, -.62], [-.95, .94], [-.95, -.94]], .5, .3, body); w.done();
  contactShadow(node, 0, .015, 0, 4.0, 2.6, .62);
  return {node, bed:bed.node};
}
function lightTower(k, x, z) {
  k.slab(x, .18, z, 1.0, .5, .55, P.pale, {r:.05, finish:'gloss'}); k.box(x, .44, z + .28, .7, .05, .02, P.orange); wheels(k, [[x - .2, z + .3], [x - .2, z - .3]], .17, .1);
  k.rod([x + .5, .2, z], [x + .85, .12, z], .025, P.char); k.rod([x + .15, .68, z], [x + .15, 3.0, z], .05, P.steel, {finish:'metal'});
  k.box(x + .15, 3.05, z, .1, .06, .9, P.char);
  for (const dz of [-.33, -.11, .11, .33]) for (const dy of [3.18, 3.38]) { k.box(x + .2, dy, z + dz, .08, .16, .18, P.char); k.box(x + .25, dy, z + dz, .02, .12, .14, 0xfff1cf, {finish:'glow'}); }
}
function workshop(level) {
  const k = new Kit(level.items), g = new Kit(level.ground), rnd = random(71);
  base(level, 0xc1a07c);
  road(g, -5, 5, 0xa78e74);
  g.slab(-1.2, 0, -1.6, 6.6, .02, 4.0, 0xb7b2a9); for (let i = 0; i < 6; i++) g.box(-4.2 + i * 1.2, .024, .3, .6, .006, .1, i % 2 ? P.orange : P.ink);
  g.done({cast:false});
  // Open-fronted shed: portal frames and roof trusses, clad at the back and left.
  for (const x of [-4.4, -1.4, 1.6]) { for (const z of [-3.5, .2]) k.box(x, 1.6, z, .2, 3.2, .2, P.navy, {finish:'gloss'}); k.box(x, 3.25, -1.65, .16, .24, 4.1, P.navy, {finish:'gloss'}); }
  for (let i = 0; i < 5; i++) k.box(-1.4, 3.4, -3.4 + i * .9, 6.0, .06, .06, P.steel, {finish:'metal'});
  k.slab(-1.4, 0, -3.65, 6.2, 3.0, .1, P.pale); for (let i = 0; i < 30; i++) k.box(-4.4 + i * .207, 1.5, -3.58, .05, 2.96, .03, P.steel, {finish:'metal'});
  k.slab(-4.55, 0, -1.7, .1, 3.0, 3.9, P.pale); for (let i = 0; i < 18; i++) k.box(-4.48, 1.5, -3.6 + i * .215, .03, 2.96, .05, P.steel, {finish:'metal'});
  for (const z of [-3.2, -.1]) k.box(-1.4, 2.75, z, 6.0, .14, .12, P.orange, {finish:'gloss'});
  // Workbench, tool board and a welding set.
  k.slab(-3.6, 0, -3.2, 1.4, .8, .5, P.char, {r:.04}); k.box(-3.6, 1.35, -3.48, 1.3, .8, .03, P.white); for (let i = 0; i < 9; i++) k.box(-4.1 + i * .13, 1.35 + (i % 3 - 1) * .18, -3.45, .05, .2, .02, i % 4 ? P.slate : P.orange);
  k.slab(-.5, 0, -3.1, .5, .6, .4, P.navy, {r:.05}); k.rod([-.5, .6, -3.1], [-.2, .9, -2.6], .02, P.ink);
  // The haul truck in for service, body tipped, a gearbox coming down on the hoist.
  const truck = haulTruck(level.items, {tip:.42, load:false}); truck.node.position.set(-1.1, 0, -1.7); truck.node.scale.setScalar(.82);
  const hoist = new Kit(level.items, .1, 0, -1.65); hoist.box(0, 2.66, 0, .2, .14, 3.3, P.orange, {finish:'gloss'}); hoist.box(0, 2.52, 0, .36, .16, .36, P.char); hoist.done();
  const rope = new Kit(level.items, .1, 2.44, -1.65); rope.rod([0, 0, 0], [0, -1, 0], .012, P.ink); rope.done();
  const hook = new Kit(level.items, .1, 0, -1.65); hook.box(0, .98, 0, .14, .06, .14, P.char); hook.slab(0, .5, 0, .5, .44, .44, P.navy, {r:.05, finish:'gloss'}); hook.cyl(.3, .72, 0, .07, .14, P.pale, {axis:'x', finish:'metal'}); hook.done();
  const spark = new Kit(level.items, -2.15, .55, -.82); spark.ball(0, 0, 0, .07, 0xd7ecff, {finish:'glow'}); for (let i = 0; i < 5; i++) spark.box(Math.cos(i) * .1, Math.sin(i * 2) * .08, .02, .1, .012, .012, 0xffd27a, {finish:'glow', rz:i}); spark.done();
  // Giant tyres, stores container, diesel tank, cones, light tower.
  for (let i = 0; i < 3; i++) { const x = 2.45 + i * .55; k.cyl(x, .62, -3.2, .62, .4, P.ink, {axis:'z', rz:.12}); k.cyl(x, .62, -3.2, .3, .42, P.mustard, {axis:'z', finish:'gloss'}); for (let j = 0; j < 14; j++) { const a = j * TAU / 14; k.box(x + Math.cos(a) * .6, .62 + Math.sin(a) * .6, -3.0, .1, .1, .05, P.char, {rz:a}); } }
  k.slab(3.6, 0, -1.2, 1.4, 1.4, 1.9, P.white, {r:.04, finish:'gloss'}); for (let i = 0; i < 9; i++) k.box(4.31, .7, -2.0 + i * .2, .02, 1.3, .06, P.pale);
  k.box(3.6, .8, -.24, .8, .5, .02, P.ink, {finish:'glass'}); k.box(3.6, .54, -.14, .95, .05, .22, P.navy); k.box(3.6, 1.2, -.235, 1.1, .16, .02, P.orange, {finish:'gloss'});
  crate(k, 2.6, 0, -.2, .6, .45, .5);
  k.cyl(-4.0, .46, 1.0, .38, 1.4, P.pale, {axis:'x', finish:'gloss'}); k.box(-4.0, .46, 1.0, .25, .8, .8, P.navy); for (const x of [-4.5, -3.5]) k.slab(x, 0, 1.0, .1, .14, .7, P.char);
  for (const x of [-2.8, -1.8, -.8, .2]) { k.cyl(x, .16, .75, .1, .32, P.orange, {top:.02, finish:'gloss'}); k.box(x, .02, .75, .26, .04, .26, P.ink); k.cyl(x, .2, .75, .062, .05, P.white); }
  lightTower(k, 3.8, 1.25);
  for (let i = 0; i < 18; i++) k.ball(-4.6 + rnd() * 9.2, .02, 1.55 + rnd() * .7, .04 + rnd() * .06, i % 2 ? P.clay : P.ochre, {detail:6, sy:.6});
  k.done();
  person(level.items, 2.9, -.05, P.navy, {ry:-1.3, hat:P.white, vest:P.orange}); person(level.items, -2.3, -.5, P.slate, {ry:2.6, hat:P.orange});
  level.tick.push(t => {
    const lift = 1.3 * (.5 - .5 * Math.cos(t * .45)); hook.node.position.y = lift; rope.node.scale.y = 2.44 - 1.01 - lift;
    spark.node.visible = Math.sin(t * 23) + Math.sin(t * 7.3) > .2 && Math.sin(t * .8) > -.3;
  });
}

/* 5. The open pit at dusk */
function excavator(parent) {
  const node = group(parent), b = new Kit(node);
  for (const s of [-1, 1]) { b.box(0, .22, s * .58, 2.1, .44, .42, P.char, {r:.15}); for (let i = 0; i < 12; i++) b.box(-.92 + i * .168, .45, s * .58, .1, .02, .42, P.slate); }
  b.cyl(0, .5, 0, .5, .14, P.char); b.done();
  const up = new Kit(node, 0, .56, 0);
  up.slab(-.35, 0, 0, 1.7, .72, 1.4, P.mustard, {r:.08, finish:'gloss'}); up.slab(-1.15, .04, 0, .4, .66, 1.36, P.char, {r:.06});
  up.slab(.5, .72, .42, .56, .6, .52, P.mustard, {r:.06, finish:'gloss'}); up.box(.79, 1.06, .42, .03, .38, .44, P.ink, {finish:'glass'}); up.box(.5, 1.06, .69, .44, .36, .03, P.ink, {finish:'glass'});
  for (let i = 0; i < 5; i++) up.box(-.6 + i * .22, .73, -.3, .12, .02, .5, P.char);
  const boom = (x1, y1, x2, y2, w) => up.box((x1 + x2) / 2, (y1 + y2) / 2, -.12, Math.hypot(x2 - x1, y2 - y1), w, .3, P.mustard, {rz:Math.atan2(y2 - y1, x2 - x1), r:.06, finish:'gloss'});
  boom(.35, .5, 1.75, 2.1, .3); boom(1.75, 2.1, 2.45, .85, .22);
  up.rod([.5, .4, -.3], [1.3, 1.7, -.3], .05, P.pale, {finish:'metal'}); up.rod([1.4, 1.9, .06], [2.2, 1.35, .06], .045, P.pale, {finish:'metal'});
  up.box(2.5, .62, -.12, .6, .5, .74, P.char, {r:.06}); for (let i = 0; i < 4; i++) up.box(2.82, .4, -.4 + i * .19, .1, .08, .08, P.steel, {finish:'metal'});
  up.ball(-.6, .82, .5, .06, P.orange, {finish:'glow'});
  return {node, upper:up.done()};
}
function pit(level) {
  const k = new Kit(level.items), g = new Kit(level.ground), rnd = random(83);
  base(level, 0x9c7552);
  road(g, -5, 5, 0x8f7660);
  g.box(-3.9, .008, .15, 1.6, .012, .7, 0x1d3a4f, {r:.3, finish:'glass'});
  g.done({cast:false});
  // Benches stepping up and away: the far wall of the pit.
  const shades = [0xb08458, 0x9e7350, 0xb88f62, 0xa47a54];
  [[3.4, -.6], [2.1, -1.5], [.7, -2.35], [-.8, -3.1]].forEach(([right, front], i) => {
    const top = .45 * (i + 1), w = right + 4.95, d = front + 3.95;
    k.slab(right - w / 2, 0, front - d / 2, w, top, d, shades[i], {r:.05});
    for (const [y, c] of [[top - .1, 0x8a6446], [top - .26, 0x7c5a40], [top - .36, 0xc19a6c]]) if (y > .05) { k.box(right - w / 2, y, front + .003, w - .08, .05, .02, c); k.box(right + .003, y, front - d / 2, .02, .05, d - .08, c); }
    for (let s = 0; s < w / .5; s++) k.ball(right - .25 - s * .5, top + .02, front - .1, .07, 0x8b6747, {sy:.6, detail:6});
    for (let s = 0; s < d / .5; s++) k.ball(right - .1, top + .02, front - .25 - s * .5, .07, 0x8b6747, {sy:.6, detail:6});
  });
  // Haul ramp up the face of the first benches.
  k.box(3.95, .23, -1.8, 1.2, .08, 2.3, 0x8f7660, {rx:.2}); k.box(2.7, .67, -2.05, .9, .08, 1.6, 0x8f7660, {rx:.28});
  // Crusher house on the top bench, with lit windows.
  k.slab(-3.2, 1.8, -3.5, 1.4, .9, .7, P.pale, {r:.03}); k.slab(-3.2, 2.7, -3.5, 1.5, .08, .8, P.navy);
  for (let i = 0; i < 4; i++) k.box(-3.7 + i * .33, 2.3, -3.14, .2, .16, .02, 0xffe3a8, {finish:'glow'});
  k.rod([-2.5, 2.4, -3.4], [-.6, 1.4, -2.6], .07, P.char); k.rod([-2.5, 2.4, -3.4], [-.6, 1.4, -2.6], .04, P.orange, {finish:'gloss'});
  for (let i = 0; i < 30; i++) k.ball(-4.6 + rnd() * 9, .02, -.4 + rnd() * 2.6, .04 + rnd() * .08, rnd() > .5 ? P.clay : 0x7f5f45, {detail:6, sy:.7});
  lightTower(k, 4.0, -2.9); lightTower(k, -3.7, 1.55);
  // Light vehicle with a whip flag.
  const lv = new Kit(level.items, -1.3, 0, 1.95); lv.node.rotation.y = .3;
  lv.box(0, .42, 0, 1.6, .3, .72, P.white, {r:.08, finish:'gloss'}); lv.box(.18, .7, 0, .8, .3, .68, P.white, {r:.12, finish:'gloss'}); lv.box(.18, .72, 0, .78, .2, .7, P.ink, {finish:'glass'});
  lv.box(0, .4, 0, 1.62, .04, .74, P.orange); lv.rod([-.7, .58, .3], [-.7, 1.9, .3], .01, P.char); lv.box(-.62, 1.84, .3, .16, .1, .01, P.orange, {finish:'glow'});
  wheels(lv, [[.5, .32], [.5, -.32], [-.5, .32], [-.5, -.32]], .17, .12); contactShadow(lv.node, 0, .015, 0, 2.1, 1.3, .6); lv.done();
  k.done();
  const shovel = excavator(level.items); shovel.node.position.set(-1.9, 0, .3); shovel.node.scale.setScalar(.82);
  const loop = new T.CatmullRomCurve3([[.2, .7], [1.6, .15], [3.4, .3], [4.2, 1.0], [3.4, 1.7], [1.6, 1.85], [.3, 1.35]].map(([x, z]) => new T.Vector3(x, 0, z)), true);
  const truck = haulTruck(level.items); truck.node.scale.setScalar(.6);
  const beacon = new Kit(truck.node, 1.3, 1.95, .5); beacon.ball(0, 0, 0, .09, P.orange, {finish:'glow'}); beacon.done();
  person(level.items, 2.2, 1.0, P.navy, {ry:-.8, hat:P.white, vest:P.orange});
  level.tick.push(t => {
    shovel.upper.rotation.y = .1 + .55 * Math.sin(t * .48);
    const u = (t * .035) % 1, a = loop.getPointAt(u), d = loop.getTangentAt(u); truck.node.position.copy(a); truck.node.rotation.y = -Math.atan2(d.z, d.x);
    beacon.node.visible = Math.sin(t * 5.3) > 0;
  });
}

export const builders = [factory, consolidation, lusaka, workshop, pit];

// The passage between stops: the long road north, through bush, past power lines.
export function passage(parent) {
  const k = new Kit(parent), from = 5.02 - SPAN / 2, to = SPAN / 2 - 5.02, rnd = random(29), len = to - from;
  k.box(0, -.1, LINE - .7, len, .2, 3.0, 0xc4a985); k.box(0, -.1, LINE + 1.05, len, .2, .5, 0xb99c78);
  k.box(0, .006, LINE, len, .02, 1.3, P.asphalt); for (const s of [-1, 1]) k.box(0, .018, LINE + s * .56, len, .006, .045, P.white);
  for (let x = from + .3; x < to; x += .9) k.box(x, .019, LINE, .45, .006, .05, 0xe9e4d8);
  for (let x = from + .8; x < to; x += 2.4) { k.box(x, .22, LINE + .95, .1, .44, .1, P.white, {r:.02}); k.box(x, .38, LINE + .95, .11, .08, .11, P.orange, {finish:'gloss'}); }
  for (let x = from + 1; x < to; x += 1.7 + rnd()) msasa(k, x, LINE - 1.4 - rnd() * .6, 1.2 + rnd() * 1.1, rnd);
  for (let i = 0; i < 4; i++) { const x = from + 2 + i * 5.6 + rnd(); k.cyl(x, .22, LINE - 1.0, .3, .44, P.clay, {top:.08, sides:10}); }
  // Power line on concrete poles.
  for (let x = from + .5; x < to; x += 4.3) { k.rod([x, 0, LINE - 2.0], [x, 3.0, LINE - 2.0], .05, P.pale); k.box(x, 2.85, LINE - 2.0, .06, .06, .8, P.char); }
  for (const dz of [-.35, 0, .35]) k.rod([from, 2.9, LINE - 2.0 + dz], [to, 2.9, LINE - 2.0 + dz], .008, P.char);
  // A road sign.
  k.rod([2.1, 0, LINE - 1.0], [2.1, 1.3, LINE - 1.0], .03, P.steel); k.rod([3.1, 0, LINE - 1.0], [3.1, 1.3, LINE - 1.0], .03, P.steel);
  k.box(2.6, 1.45, LINE - 1.0, 1.3, .55, .04, 0x2f6b4a, {r:.03, finish:'gloss'}); k.box(2.45, 1.55, LINE - .975, .8, .07, .01, P.white, {finish:'glow'}); k.box(2.35, 1.38, LINE - .975, .6, .07, .01, P.white, {finish:'glow'}); k.box(3.05, 1.47, LINE - .975, .14, .14, .01, P.white, {finish:'glow', rz:Math.PI / 4});
  return k.done();
}
