// Modelling kit: every object on the site is built from these few primitives.
// Parts are merged per finish, so a whole assembly costs at most five draw calls.
import * as T from 'three';

// SIGOTC: navy world, one loud orange. `orange` matches --accent in globals.css.
export const PAL = {
  ink:0x111a33, char:0x2e3340, slate:0x566072, steel:0x8e97a4, pale:0xc8ccd2,
  white:0xf2f0eb, cream:0xe4ddd0, sand:0xcbb595, card:0xc39b6c, wood:0x94704d,
  orange:0xee6a1a, red:0xc8202a, navy:0x1f3570, blue:0x3f5d8c,
  mustard:0xc6a24a, ochre:0xb08458, clay:0x9a6c4a, asphalt:0x3a3c42,
  leaf:0x6e8452, moss:0x52663e, sky:0x8fa8bd, skin:0x6e4532, jacaranda:0x8c7cc0
};

let mats;
export function materials() {
  if (mats) return mats;
  const make = o => new T.MeshStandardMaterial({vertexColors:true, ...o});
  mats = {
    matte: make({roughness:.86}),
    gloss: make({roughness:.34, envMapIntensity:.9}),
    metal: make({roughness:.36, metalness:.72, envMapIntensity:1.25}),
    glass: make({roughness:.08, metalness:.35, envMapIntensity:1.7}),
    glow:  new T.MeshBasicMaterial({vertexColors:true, toneMapped:false})
  };
  return mats;
}

export function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g;
}

// A box whose bevel keeps one physical radius on every edge. Real edges catch
// light. Sharp ones are the main reason code-built models look cheap.
function bevelBox(w, h, d, r, steps) {
  const seg = steps * 2 + 1, g = new T.BoxGeometry(1, 1, 1, seg, seg, seg);
  const p = g.attributes.position, n = g.attributes.normal, half = .5 / seg, v = new T.Vector3();
  const inner = [w / 2 - r, h / 2 - r, d / 2 - r];
  for (let i = 0; i < p.count; i++) {
    const s = [Math.sign(p.getX(i)), Math.sign(p.getY(i)), Math.sign(p.getZ(i))];
    v.set(p.getX(i) - s[0] * half, p.getY(i) - s[1] * half, p.getZ(i) - s[2] * half).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
    p.setXYZ(i, inner[0] * s[0] + v.x * r, inner[1] * s[1] + v.y * r, inner[2] * s[2] + v.z * r);
  }
  return g;
}

export class Kit {
  constructor(parent, x = 0, y = 0, z = 0) { this.node = group(parent, x, y, z); this.bins = {}; }

  add(geo, x, y, z, color, {finish = 'matte', rx = 0, ry = 0, rz = 0, quat} = {}) {
    const bin = this.bins[finish] ??= {pos:[], norm:[], rgb:[], idx:[]};
    const q = quat || new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz));
    const at = new T.Vector3(x, y, z), v = new T.Vector3(), c = new T.Color(color);
    const {position:p, normal:n} = geo.attributes, start = bin.pos.length / 3;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyQuaternion(q).add(at); bin.pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(n, i).applyQuaternion(q); bin.norm.push(v.x, v.y, v.z);
      bin.rgb.push(c.r, c.g, c.b);
    }
    const count = geo.index ? geo.index.count : p.count;
    for (let i = 0; i < count; i++) bin.idx.push(start + (geo.index ? geo.index.getX(i) : i));
    geo.dispose();
    return this;
  }
  // (x,y,z) is the centre. Use slab() when you would rather give the underside.
  box(x, y, z, w, h, d, color, {r = .035, ...o} = {}) {
    const small = Math.min(w, h, d), radius = Math.min(r, small * .48);
    const geo = small < .05 ? new T.BoxGeometry(w, h, d) : bevelBox(w, h, d, radius, small > .5 ? 2 : 1);
    return this.add(geo, x, y, z, color, o);
  }
  slab(x, y, z, w, h, d, color, o) { return this.box(x, y + h / 2, z, w, h, d, color, o); }
  cyl(x, y, z, r, h, color, {top = r, axis = 'y', sides = 28, ...o} = {}) {
    if (axis === 'x') o.rz = Math.PI / 2; else if (axis === 'z') o.rx = Math.PI / 2;
    return this.add(new T.CylinderGeometry(top, r, h, sides), x, y, z, color, o);
  }
  ball(x, y, z, r, color, {sy = 1, detail = 20, ...o} = {}) {
    const g = new T.SphereGeometry(r, detail, Math.round(detail * .7)); g.scale(1, sy, 1);
    return this.add(g, x, y, z, color, o);
  }
  rod(a, b, r, color, o = {}) {
    const from = new T.Vector3(...a), to = new T.Vector3(...b), dir = to.clone().sub(from), len = dir.length();
    const quat = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize());
    const mid = from.lerp(to, .5);
    return this.add(new T.CylinderGeometry(r, r, len, 12), mid.x, mid.y, mid.z, color, {...o, quat});
  }
  // Any flat outline, extruded. Points are [x, y] pairs in the xy plane.
  plate(points, z, depth, color, {bevel = .02, ...o} = {}) {
    const g = new T.ExtrudeGeometry(new T.Shape(points.map(p => new T.Vector2(...p))),
      {depth:depth - bevel * 2, bevelSize:bevel, bevelThickness:bevel, bevelSegments:2, curveSegments:10});
    g.translate(0, 0, -depth / 2 + bevel);
    return this.add(g, 0, 0, z, color, o);
  }
  done({cast = true} = {}) {
    for (const [name, b] of Object.entries(this.bins)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(b.pos, 3));
      g.setAttribute('normal', new T.Float32BufferAttribute(b.norm, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(b.rgb, 3));
      g.setIndex(b.idx);
      const mesh = new T.Mesh(g, materials()[name]);
      mesh.castShadow = cast && name !== 'glow'; mesh.receiveShadow = name !== 'glow';
      this.node.add(mesh);
    }
    this.bins = {};
    return this.node;
  }
}

// Repeatable random numbers: the model must look the same on every visit
// and match the still that is shown before it loads.
export function random(seed) {
  return () => ((seed = Math.imul(seed, 1103515245) + 12345 >>> 0) >>> 8) / 16777216;
}

// A flat rounded tile for the ground and for the layers of the exploded view.
export function tile(k, y, w, d, h, color, {radius = .55, finish = 'matte'} = {}) {
  const s = new T.Shape(), x = w / 2, z = d / 2, r = radius, bevel = .05;
  s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.quadraticCurveTo(x, -z, x, -z + r);
  s.lineTo(x, z - r); s.quadraticCurveTo(x, z, x - r, z); s.lineTo(-x + r, z);
  s.quadraticCurveTo(-x, z, -x, z - r); s.lineTo(-x, -z + r); s.quadraticCurveTo(-x, -z, -x + r, -z);
  const g = new T.ExtrudeGeometry(s, {depth:h - bevel * 2, bevelSize:bevel, bevelThickness:bevel, bevelSegments:3, curveSegments:12});
  g.translate(0, 0, bevel); g.rotateX(-Math.PI / 2);
  k.add(g, 0, y - h, 0, color, {finish});
}

let blob;
export function contactShadow(parent, x, y, z, w, d, opacity = .4) {
  if (!blob) {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const ctx = c.getContext('2d'), g = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
    g.addColorStop(0, '#000'); g.addColorStop(.45, '#0008'); g.addColorStop(1, '#0000');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128); blob = new T.CanvasTexture(c);
  }
  const m = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({map:blob, transparent:true, depthWrite:false, opacity}));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); parent.add(m);
  return m;
}
