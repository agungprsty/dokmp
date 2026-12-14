// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { LIVE_TOOLS, tools } from '@/tools/registry';
import { toolTemplates } from '@/js/toolTemplates';
import { messagesEn } from '@/i18n/messages-en';
import { withMessages } from '@/i18n/runtime';
import { toolContentEn } from '@/i18n/tools-en';
import { toolContentId } from '@/i18n/tools-id';
import { toolMetaEn } from '@/i18n/tool-meta-en';
import { en } from '@/i18n/en';

// Common Indonesian words that are not English words. "Dokumen Merah Putih" is the brand and is allowed.
const INDONESIAN = /\b(yang|dan|atau|untuk|dengan|dari|halaman|berkas|pilih|hapus|unduh|tambah|simpan|kolom|ukuran|gambar|ketuk|tarik|masukkan|silakan|tidak|anda|bahasa|tanda tangan|putar|kunci|buka|ubah|mulai|selesai|warna|posisi|semua|beberapa|kata kunci|dokumen|alat)\b/i;

const visibleText = (html: string) => {
  const attrs = [...html.matchAll(/\b(?:placeholder|title|aria-label|alt)="([^"]*)"/gi)].map(m => m[1]).join(' ');
  return (html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ') + ' ' + attrs)
    .replace(/Dokumen Merah Putih/g, ' ');
};

const find = (s: string) => s.match(INDONESIAN)?.[0];

describe('English output contains no Indonesian', () => {
  it('rendered tool templates', () => {
    for (const id of LIVE_TOOLS) {
      const html = withMessages(messagesEn, () => toolTemplates[id]());
      const hit = find(visibleText(html));
      expect(hit, `${id} template leaks "${hit}"`).toBeUndefined();
    }
  });

  it('every live tool has English content and metadata', () => {
    for (const id of LIVE_TOOLS) {
      expect(toolContentEn[id], `${id} content`).toBeDefined();
      expect(toolMetaEn[id], `${id} meta`).toBeDefined();
      expect(tools.find(t => t.id === id)!.slugs.en, `${id} en slug`).toBeTruthy();
    }
  });

  it('English SEO content and dictionary', () => {
    const { brand: _brand, ...enUi } = en; // brand wordmark is a proper name
    const blob = JSON.stringify([toolContentEn, toolMetaEn, enUi, Object.values(messagesEn)]);
    // The language switcher label is intentionally written in the target language.
    const hit = find(visibleText(blob.replace(/Bahasa Indonesia/g, ' ')));
    expect(hit, `leaks "${hit}"`).toBeUndefined();
  });

  it('English SEO content meets the same checklist as Indonesian', () => {
    const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
    for (const id of LIVE_TOOLS) {
      const c = toolContentEn[id];
      expect(c.title.length, `${id} title`).toBeGreaterThanOrEqual(40);
      expect(c.title.length, `${id} title`).toBeLessThanOrEqual(65);
      expect(c.description.length, `${id} desc`).toBeGreaterThanOrEqual(110);
      expect(c.description.length, `${id} desc`).toBeLessThanOrEqual(170);
      expect(c.steps.length).toBeGreaterThanOrEqual(3);
      expect(c.faq.length).toBeGreaterThanOrEqual(4);
      const body = [c.intro, ...c.steps, ...c.sections.flatMap(s => [s.heading, s.body]), ...c.faq.flatMap(f => [f.q, f.a])].join(' ');
      expect(words(body), `${id} words`).toBeGreaterThanOrEqual(300);
      // not a copy of the Indonesian page
      expect(c.intro).not.toBe(toolContentId[id].intro);
    }
    const titles = [...LIVE_TOOLS].map(id => toolContentEn[id].title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});
