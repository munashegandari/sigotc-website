// Renders the poster for each stop, plus the close-ups listed in tools/shots.json,
// from the same models and camera as the live page. Writes public/stills/*.webp.
// Usage: node tools/capture-stills.mjs [name,name]
import {chromium} from 'playwright'; import sharp from 'sharp';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), [only] = process.argv.slice(2);
const types = {'.js':'text/javascript', '.html':'text/html', '.css':'text/css'};
const server = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return r.writeHead(404).end(); r.writeHead(200, {'content-type':types[path.extname(f)] || 'application/octet-stream'}).end(fs.readFileSync(f)); }).listen(0);
const shots = JSON.parse(fs.readFileSync(path.join(root, 'tools/shots.json'))), out = path.join(root, 'public/stills'); fs.mkdirSync(out, {recursive:true});
const browser = await chromium.launch({args:['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']}), page = await browser.newPage();
page.on('pageerror', e => console.error('page error:', e.message)); page.on('console', m => m.type() === 'error' && console.error(m.text()));
await page.goto(`http://localhost:${server.address().port}/tools/capture.html`); await page.waitForFunction('window.ok', null, {timeout:60000});
for (const {name, w = 1400, h = 1100, background, quality = 80, ...view} of shots) {
  if (only && !only.split(',').includes(name)) continue;
  const png = Buffer.from((await page.evaluate(([v, w, h]) => window.shot(v, w, h), [view, w, h])).split(',')[1], 'base64');
  const img = background ? sharp(png).flatten({background}) : sharp(png); const info = await img.webp({quality, alphaQuality:90}).toFile(path.join(out, name + '.webp'));
  console.log(name, Math.round(info.size / 1024) + ' KB');
}
await browser.close(); server.close();
