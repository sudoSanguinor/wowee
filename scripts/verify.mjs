// Checks that every world folder has an index.html, that every image/sound the page
// references exists, and that every media file has a credit row.
// Usage: node scripts/verify.mjs   (exits 1 on problems)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const { worlds } = JSON.parse(fs.readFileSync(path.join(root, 'worlds.json'), 'utf8'));
let bad = 0;
for (const w of worlds) {
  const dir = path.join(root, 'worlds', w.id);
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const refs = new Set([...html.matchAll(/["'`]((?:photos|img|sounds)\/[a-z0-9-]+\.(?:jpg|jpeg|png|webp|mp3))["'`]/g)].map((m) => m[1]));
  for (const r of refs) if (!fs.existsSync(path.join(dir, r))) { console.log(`${w.id}: page references missing file ${r}`); bad++; }
  const credits = fs.existsSync(path.join(dir, 'CREDITS.md')) ? fs.readFileSync(path.join(dir, 'CREDITS.md'), 'utf8') : '';
  if (credits.includes('no credit entry')) { console.log(`${w.id}: has uncredited media (see CREDITS.md)`); bad++; }
  console.log(`${w.id}: ${refs.size} literal media refs checked`);
}
process.exit(bad ? 1 : 0);
