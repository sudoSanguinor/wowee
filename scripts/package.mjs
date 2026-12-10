// Builds dist/Wowee.zip: a folder anyone can unzip and open by double-clicking
// "Open Wowee.html". No install, server or internet needed (except web fonts and source links).
// Usage: node scripts/package.mjs   (needs the `zip` command)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
execFileSync('node', [path.join(root, 'scripts/build.mjs')], { stdio: 'inherit' });
const dist = path.join(root, 'dist');
const stage = path.join(dist, 'Wowee');
fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(path.join(root, 'www'), stage, { recursive: true });
fs.writeFileSync(path.join(stage, 'READ ME FIRST.txt'),
`WOWEE - how to open it

1. If you haven't yet, unzip this download.
   Windows: right-click Wowee.zip and pick "Extract All". (Opening it without extracting won't work.)
   Mac: double-click Wowee.zip.
2. Open the Wowee folder.
3. Double-click "Open Wowee.html". It opens in your web browser.

Nothing gets installed, and it works without the internet.
Tip: bookmark the page in your browser so it's easy to find next time.
`);
execFileSync('zip', ['-qr', 'Wowee.zip', 'Wowee'], { cwd: dist });
console.log('dist/Wowee.zip written');
