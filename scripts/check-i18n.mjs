// Post-build guardrail: run `pnpm build && pnpm check:i18n`.
// 1) every page declares canonical + reciprocal hreflang (+ x-default) 2) /en/ pages contain no Indonesian text.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pages = walk(DIST).filter(f => f.endsWith('index.html') && /^(id|en)\//.test(relative(DIST, f)));
const INDONESIAN = /\b(yang|dan|atau|untuk|dengan|dari|halaman|berkas|pilih|hapus|unduh|tambah|simpan|kolom|ukuran|gambar|ketuk|tarik|masukkan|silakan|tidak|anda|bahasa|tanda tangan|putar|kunci|buka|ubah|mulai|selesai|warna|posisi|semua|beberapa|kata kunci|dokumen|alat)\b/i;

const info = new Map();
for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  const path = '/' + relative(DIST, f).replace(/index\.html$/, '');
  const links = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m => [m[1], new URL(m[2]).pathname]);
  info.set(path, { html, canonical: html.match(/<link rel="canonical" href="([^"]+)"/)?.[1], lang: html.match(/<html lang="([^"]+)"/)?.[1], alts: Object.fromEntries(links) });
}

const errors = [];
for (const [path, p] of info) {
  const loc = path.split('/')[1];
  if (p.lang !== loc) errors.push(`${path}: <html lang="${p.lang}"> should be "${loc}"`);
  if (!p.canonical || new URL(p.canonical).pathname !== path) errors.push(`${path}: canonical ${p.canonical}`);
  if (p.alts[loc] !== path) errors.push(`${path}: missing self hreflang`);
  if (!p.alts['x-default']) errors.push(`${path}: missing x-default`);
  for (const [l, target] of Object.entries(p.alts)) {
    if (l === 'x-default' || target === path) continue;
    const back = info.get(target);
    if (!back) errors.push(`${path}: hreflang ${l} -> ${target} does not exist`);
    else if (back.alts[loc] !== path) errors.push(`${path}: ${target} does not link back (${loc})`);
  }
  if (loc === 'en') {
    const attrs = [...p.html.matchAll(/\b(?:placeholder|title|aria-label|alt)="([^"]*)"/gi)].map(m => m[1]).join(' ');
    const text = (p.html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ') + ' ' + attrs)
      .replace(/Dokumen Merah Putih|Bahasa Indonesia/g, ' ').replace(/\bDokumen\b/g, ' ');
    const hit = text.match(INDONESIAN);
    if (hit) errors.push(`${path}: Indonesian text "${hit[0]}" ...${text.slice(Math.max(0, hit.index - 40), hit.index + 40).replace(/\s+/g, ' ')}...`);
  }
}
// 3) sitemap lists exactly the built pages, with reciprocal hreflang
try {
  const xml = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
  for (const l of locs) if (!info.has(l)) errors.push(`sitemap: ${l} is not a built page`);
  for (const p of info.keys()) {
    if (!locs.includes(p) && !info.get(p).html.includes('<meta name="robots" content="noindex"')) {
      errors.push(`sitemap: ${p} is missing`);
    }
  }
  if (new Set(locs).size !== locs.length) errors.push('sitemap: duplicate <loc>');
  if (!readFileSync(join(DIST, 'robots.txt'), 'utf8').includes('sitemap.xml')) errors.push('robots.txt does not reference the sitemap');
} catch (e) { errors.push('sitemap/robots check failed: ' + e.message); }

console.log(`${pages.length} pages checked, ${errors.length} problem(s)`);
errors.forEach(e => console.log(' -', e));
process.exit(errors.length ? 1 : 0);
