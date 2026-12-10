// Builds www/, the folder a mobile wrapper (Capacitor) or any static host serves.
//   - copies every world from worlds/<id>/ to www/<id>/
//   - rewrites links between worlds (claude.ai artifact URLs) to local relative paths
//   - adds the shared "Calm and comfy" settings and section wrap-ups (shared/calm.*) and the
//     guess-first, talk-about-it and quiz second-try moments (shared/learn.*) to every world
//   - adds the Wowee logo, favicons and a web app manifest (brand/) to every page
//   - writes a home screen at www/index.html listing the worlds
// worlds/ stays a byte-for-byte mirror of the artifacts; all app-only changes happen here.
// Usage: node scripts/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'www');
const { worlds } = JSON.parse(fs.readFileSync(path.join(root, 'worlds.json'), 'utf8'));

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(root, 'shared'), path.join(out, 'shared'), { recursive: true });
fs.cpSync(path.join(root, 'brand'), path.join(out, 'brand'), { recursive: true, filter: (p) => !p.endsWith('.md') });
// Favicons and app icons (see brand/README.md). `up` is the path from a page back to www/.
const icons = (up) => `<link rel="icon" href="${up}brand/favicon.ico" sizes="32x32">
<link rel="icon" href="${up}brand/wowee-icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}brand/apple-touch-icon.png">
<link rel="manifest" href="${up}manifest.webmanifest">
<meta name="theme-color" content="#ff6b4a">
`;
const shared = icons('../') + [
  '<link rel="stylesheet" href="../shared/calm.css">',
  '<link rel="stylesheet" href="../shared/learn.css">',
  '<script src="../shared/calm.js"></script>',
  '<script src="../shared/learn.js"></script>',
].join('\n') + '\n';

// Each world's quiz is `const QS=[[question, options, rightIndex, link], ...]`. shared/learn.js needs the
// right answers to give a second try, so pull them out here: question text -> index of the right option.
function quizAnswers(html, id) {
  const start = html.indexOf('const QS=[');
  if (start < 0) { console.warn(`  ${id}: no quiz found`); return {}; }
  let i = start + 'const QS='.length, depth = 0, quote = null;
  for (; i < html.length; i++) {
    const c = html[i];
    if (quote) { if (c === '\\') i++; else if (c === quote) quote = null; continue; }
    if (c === "'" || c === '"' || c === '`') quote = c;
    else if (c === '[') depth++;
    else if (c === ']' && --depth === 0) break;
  }
  const list = vm.runInNewContext('(' + html.slice(start + 'const QS='.length, i + 1) + ')', {}, { timeout: 1000 });
  const out = {};
  for (const [q, , right] of list) out[String(q).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()] = right;
  return out;
}

// Every way a world's artifact can be linked: short URL, or /artifact/<uuid> and /code/artifact/<uuid>.
const linkMap = [];
for (const w of worlds) {
  const short = w.url.split('/artifact/')[1];
  linkMap.push([short, w.id], [w.artifactId, w.id]);
}
const artifactLink = /https:\/\/claude\.ai\/(?:code\/)?artifact\/([A-Za-z0-9-]+)/g;

for (const w of worlds) {
  const src = path.join(root, 'worlds', w.id);
  const dst = path.join(out, w.id);
  fs.cpSync(src, dst, { recursive: true, filter: (p) => !p.endsWith('CREDITS.md') });
  const file = path.join(dst, 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  let n = 0;
  html = html.replace(artifactLink, (m, key) => {
    const hit = linkMap.find(([k]) => k === key);
    if (!hit) { console.warn(`  ${w.id}: unknown artifact link ${m}`); return m; }
    n++;
    return `../${hit[1]}/index.html`;
  });
  // Links between worlds should stay inside the app, not open a new browser tab.
  html = html.replace(/(href="\.\.\/[a-z-]+\/index\.html")\s+target="_blank"(\s+rel="noopener")?/g, '$1');
  // Shared settings panel and wrap-ups (see DESIGN.md). In <head> so saved settings apply before the page draws.
  if (!html.includes('</head>')) throw new Error(`${w.id}: no </head> to add shared/calm.* to`);
  const quiz = `<script>window.WOWEE_QUIZ=${JSON.stringify(quizAnswers(html, w.id)).replace(/</g, '\\u003c')};</script>\n`;
  html = html.replace('</head>', `${shared}${quiz}</head>`);
  fs.writeFileSync(file, html);
  console.log(`${w.id}: copied, ${n} world link(s) made local`);
}

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
fs.writeFileSync(path.join(out, 'index.html'), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Wowee</title>
${icons('')}<style>
  body{margin:0;min-height:100vh;font-family:system-ui,-apple-system,sans-serif;background:#0b1d3a;color:#fff;
       display:flex;flex-direction:column;align-items:center;justify-content:center;padding:env(safe-area-inset-top) 16px 24px}
  h1{margin:24px 0 8px;line-height:0}
  h1 img{width:min(300px,80vw);height:auto}
  p{opacity:.85;margin:0 0 28px;font-size:18px}
  ul{list-style:none;padding:0;margin:0;display:grid;gap:14px;width:min(420px,100%)}
  a{display:block;padding:20px 22px;border-radius:18px;background:#1f3f73;color:#fff;text-decoration:none;font-size:22px;font-weight:600}
  a:active{transform:scale(.98)}
</style>
</head>
<body>
<h1><img src="brand/wowee-wordmark.svg" alt="Wowee!"></h1>
<p>Pick a world to explore.</p>
<ul>
${worlds.map((w) => `  <li><a href="${w.id}/index.html">${esc(w.title.replace(/^Wowee:?\s*/, ''))}</a></li>`).join('\n')}
</ul>
</body>
</html>
`);
fs.writeFileSync(path.join(out, 'manifest.webmanifest'), JSON.stringify({
  name: 'Wowee', short_name: 'Wowee', description: "A kids' explorer encyclopedia",
  start_url: './index.html', display: 'standalone', background_color: '#0b1d3a', theme_color: '#ff6b4a',
  icons: [
    { src: 'brand/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'brand/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'brand/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    { src: 'brand/wowee-icon.svg', sizes: 'any', type: 'image/svg+xml' },
  ],
}, null, 2) + '\n');
// Same home screen under a name that tells non-technical people what to double-click.
fs.copyFileSync(path.join(out, 'index.html'), path.join(out, 'Open Wowee.html'));
console.log('www/index.html and www/Open Wowee.html written');
