// @vitest-environment node
// Validates every src/i18n/content-w2-*.ts module (Wave 2 SEO copy, both languages).
import { describe, it, expect } from 'vitest';
import { tools } from '@/tools/registry';
import type { ToolContent } from '@/i18n/tools-id';

type Mod = { contentId: Record<string, ToolContent>; contentEn: Record<string, ToolContent> };
const mods = import.meta.glob<Mod>('../i18n/content-w2-*.ts', { eager: true });

const INDONESIAN = /\b(yang|dan|atau|untuk|dengan|dari|halaman|berkas|pilih|hapus|unduh|tambah|simpan|kolom|ukuran|gambar|ketuk|tarik|masukkan|silakan|tidak|anda|bahasa|tanda tangan|putar|kunci|buka|ubah|mulai|selesai|warna|posisi|semua|beberapa|kata kunci|dokumen|alat)\b/i;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const body = (c: ToolContent) => [c.intro, ...c.steps, ...c.sections.flatMap(s => [s.heading, s.body]), ...c.faq.flatMap(f => [f.q, f.a])].join(' ');

const all = Object.entries(mods).flatMap(([file, m]) =>
  (['id', 'en'] as const).flatMap(lang =>
    Object.entries(lang === 'id' ? m.contentId : m.contentEn).map(([toolId, c]) => ({ file, lang, toolId, c })),
  ),
);

describe('Wave 2 content modules', () => {
  it('exports both languages with the same tool ids', () => {
    for (const [file, m] of Object.entries(mods)) {
      expect(Object.keys(m.contentId).sort(), file).toEqual(Object.keys(m.contentEn).sort());
    }
  });

  it('only covers real Wave 2 tools, each defined once', () => {
    const wave1 = new Set(['merge', 'split', 'compress', 'pdf-to-jpg', 'jpg-to-pdf', 'sign-pdf', 'rotate', 'delete-pages', 'organize', 'encrypt', 'decrypt', 'ocr-pdf', 'extract-pages', 'add-page-numbers', 'edit-metadata']);
    const seen = new Set<string>();
    for (const { file, lang, toolId } of all) {
      expect(tools.some(t => t.id === toolId), `${file}: unknown tool ${toolId}`).toBe(true);
      expect(wave1.has(toolId), `${file}: ${toolId} belongs to Wave 1`).toBe(false);
      if (lang === 'id') { expect(seen.has(toolId), `${toolId} defined twice`).toBe(false); seen.add(toolId); }
    }
    expect(seen.size, 'Wave 2 tool count').toBe(39);
  });

  it('titles are unique per language and across modules', () => {
    for (const lang of ['id', 'en']) {
      const titles = all.filter(x => x.lang === lang).map(x => x.c.title);
      expect(new Set(titles).size, `duplicate ${lang} titles`).toBe(titles.length);
    }
  });

  it.each(all.map(x => [`${x.lang}:${x.toolId}`, x] as const))('%s meets the page checklist', (_n, { c, lang, toolId }) => {
    expect(c.title.length, 'title length').toBeGreaterThanOrEqual(40);
    expect(c.title.length, 'title length').toBeLessThanOrEqual(65);
    expect(c.description.length, 'description length').toBeGreaterThanOrEqual(110);
    expect(c.description.length, 'description length').toBeLessThanOrEqual(170);
    expect(c.steps.length).toBeGreaterThanOrEqual(3);
    expect(c.steps.length).toBeLessThanOrEqual(5);
    expect(c.faq.length).toBeGreaterThanOrEqual(4);
    expect(c.faq.length).toBeLessThanOrEqual(6);
    expect(c.sections.length).toBeGreaterThanOrEqual(3);
    expect(words(body(c)), 'word count').toBeGreaterThanOrEqual(300);
    expect(c.related.length).toBeGreaterThanOrEqual(3);
    c.related.forEach(r => {
      expect(tools.some(t => t.id === r), `related ${r}`).toBe(true);
      expect(r, 'related to itself').not.toBe(toolId);
    });
    if (lang === 'en') {
      const m = body(c).concat(' ', c.title, ' ', c.description, ' ', c.h1).replace(/Dokumen Merah Putih/g, '').match(INDONESIAN);
      expect(m?.[0], 'Indonesian text in English copy').toBeUndefined();
    }
  });

  it('English copy is not a copy of the Indonesian copy', () => {
    for (const m of Object.values(mods)) {
      for (const id of Object.keys(m.contentId)) {
        expect(m.contentEn[id].intro).not.toBe(m.contentId[id].intro);
      }
    }
  });
});
