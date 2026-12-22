// Prepares out/ for the GitHub Pages preview, which lives in a sub-folder of github.io.
// Next.js prefixes its own files and <Link>s, but not plain <img> paths, so this adds the
// folder to those. It also asks search engines not to index the preview.
// Usage: BASE_PATH=/sigotc-website npm run build && BASE_PATH=/sigotc-website node tools/preview.mjs out
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'out'), base = process.env.BASE_PATH || '';
const folders = fs.readdirSync('public', {withFileTypes:true}).filter(d => d.isDirectory()).map(d => d.name);
const asset = new RegExp(`(["'\`(])/(${folders.join('|')})/`, 'g');
const robots = '<meta name="robots" content="noindex, nofollow"/>';
let paths = 0, pages = 0;

for (const file of fs.readdirSync(root, {recursive:true}).map(f => path.join(root, f))) {
  if (!/\.(html|js|css|txt)$/.test(file)) continue;
  const before = fs.readFileSync(file, 'utf8');
  let after = base ? before.replace(asset, (_, open, folder) => { paths++; return `${open}${base}/${folder}/`; }) : before;
  if (file.endsWith('.html')) { after = after.replace('</head>', robots + '</head>'); if (!after.includes(robots)) throw new Error('No </head> in ' + file); pages++; }
  if (after !== before) fs.writeFileSync(file, after);
}
if (base && !paths) throw new Error('No image paths found to prefix. Has the build output changed?');
console.log(`${pages} pages set to noindex, ${paths} image paths prefixed with "${base}".`);
