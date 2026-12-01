// Post-build: writes dist/<route>/index.html with per-route title, description,
// canonical and social tags so crawlers and link previews get correct metadata
// without executing JavaScript. Vercel serves these files before applying the
// SPA rewrite in vercel.json.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { seoData } from '../src/data/seoData.js';
import { siteConfig } from '../src/data/siteConfig.js';

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const template = readFileSync(path.join(dist, 'index.html'), 'utf8');

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

let written = 0;
for (const page of Object.values(seoData)) {
  const url = page.path === '/' ? `${siteConfig.url}/` : `${siteConfig.url}${page.path}`;
  const title = escapeAttr(page.title);
  const description = escapeAttr(page.description);

  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${description}$2`);

  const outFile = page.path === '/'
    ? path.join(dist, 'index.html')
    : path.join(dist, page.path.slice(1), 'index.html');
  mkdirSync(path.dirname(outFile), { recursive: true });
  writeFileSync(outFile, html);
  written++;
}

console.log(`prerender-meta: wrote metadata for ${written} routes`);
