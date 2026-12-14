// Single source of truth for the tool catalogue.
// Must stay safe to run in Node (no document/window): Astro imports it at build time.
import { categories } from './catalogue.js';
import { categoryLabelEn, toolMetaEn } from '../i18n/tool-meta-en.js';

export type Locale = 'id' | 'en';

export interface Tool {
    id: string;
    name: string;
    icon: string;
    subtitle: string;
    /** Category tab name; '' when the tool only appears under "Populer". */
    category: string;
    popular: boolean;
    /** URL slug per locale. Never change one after release (SEO). Missing = no standalone page yet. */
    slugs: Partial<Record<Locale, string>>;
}

export const ALL = 'Semua';
export const POPULAR = 'Populer';

const SLUGS: Record<string, Record<Locale, string>> = {
    merge: { id: 'gabung-pdf', en: 'merge-pdf' },
    split: { id: 'pisah-pdf', en: 'split-pdf' },
    compress: { id: 'kompres-pdf', en: 'compress-pdf' },
    'jpg-to-pdf': { id: 'jpg-ke-pdf', en: 'jpg-to-pdf' },
    'pdf-to-jpg': { id: 'pdf-ke-jpg', en: 'pdf-to-jpg' },
    'sign-pdf': { id: 'tanda-tangan-pdf', en: 'sign-pdf' },
    'ocr-pdf': { id: 'ocr-pdf', en: 'ocr-pdf' },
    rotate: { id: 'putar-pdf', en: 'rotate-pdf' },
    'delete-pages': { id: 'hapus-halaman-pdf', en: 'delete-pdf-pages' },
    organize: { id: 'atur-halaman-pdf', en: 'organize-pdf' },
    encrypt: { id: 'kunci-pdf', en: 'protect-pdf' },
    decrypt: { id: 'buka-kunci-pdf', en: 'unlock-pdf' },
    'extract-pages': { id: 'ekstrak-halaman-pdf', en: 'extract-pdf-pages' },
    'add-page-numbers': { id: 'nomor-halaman-pdf', en: 'add-page-numbers-to-pdf' },
    'edit-metadata': { id: 'edit-metadata-pdf', en: 'edit-pdf-metadata' },
    // Wave 2
    edit: { id: 'editor-pdf', en: 'edit-pdf' },
    'add-watermark': { id: 'tambah-watermark-pdf', en: 'add-watermark-to-pdf' },
    'compare-pdfs': { id: 'bandingkan-pdf', en: 'compare-pdf' },
    cropper: { id: 'potong-pdf', en: 'crop-pdf' },
    'form-filler': { id: 'isi-formulir-pdf', en: 'fill-pdf-form' },
    'add-header-footer': { id: 'header-footer-pdf', en: 'add-header-footer-to-pdf' },
    'invert-colors': { id: 'balik-warna-pdf', en: 'invert-pdf-colors' },
    'change-background-color': { id: 'ubah-warna-latar-pdf', en: 'change-pdf-background-color' },
    'change-text-color': { id: 'ubah-warna-teks-pdf', en: 'change-pdf-text-color' },
    'remove-annotations': { id: 'hapus-anotasi-pdf', en: 'remove-pdf-annotations' },
    'remove-blank-pages': { id: 'hapus-halaman-kosong-pdf', en: 'remove-blank-pages-from-pdf' },
    'image-to-pdf': { id: 'gambar-ke-pdf', en: 'image-to-pdf' },
    'png-to-pdf': { id: 'png-ke-pdf', en: 'png-to-pdf' },
    'webp-to-pdf': { id: 'webp-ke-pdf', en: 'webp-to-pdf' },
    'svg-to-pdf': { id: 'svg-ke-pdf', en: 'svg-to-pdf' },
    'bmp-to-pdf': { id: 'bmp-ke-pdf', en: 'bmp-to-pdf' },
    'heic-to-pdf': { id: 'heic-ke-pdf', en: 'heic-to-pdf' },
    'tiff-to-pdf': { id: 'tiff-ke-pdf', en: 'tiff-to-pdf' },
    'txt-to-pdf': { id: 'teks-ke-pdf', en: 'text-to-pdf' },
    'pdf-to-png': { id: 'pdf-ke-png', en: 'pdf-to-png' },
    'pdf-to-webp': { id: 'pdf-ke-webp', en: 'pdf-to-webp' },
    'pdf-to-bmp': { id: 'pdf-ke-bmp', en: 'pdf-to-bmp' },
    'pdf-to-tiff': { id: 'pdf-ke-tiff', en: 'pdf-to-tiff' },
    'pdf-to-greyscale': { id: 'pdf-ke-greyscale', en: 'pdf-to-grayscale' },
    'alternate-merge': { id: 'selang-seling-pdf', en: 'alternate-merge-pdf' },
    'duplicate-organize': { id: 'duplikat-halaman-pdf', en: 'duplicate-pdf-pages' },
    'split-in-half': { id: 'belah-halaman-pdf', en: 'split-pdf-pages-in-half' },
    'add-blank-page': { id: 'tambah-halaman-kosong-pdf', en: 'add-blank-page-to-pdf' },
    'reverse-pages': { id: 'balik-urutan-halaman-pdf', en: 'reverse-pdf-pages' },
    'n-up': { id: 'n-up-pdf', en: 'n-up-pdf' },
    'combine-single-page': { id: 'gabung-jadi-satu-halaman-pdf', en: 'combine-pdf-into-one-page' },
    'view-metadata': { id: 'lihat-metadata-pdf', en: 'view-pdf-metadata' },
    'pdf-to-zip': { id: 'pdf-ke-zip', en: 'pdf-to-zip' },
    posterize: { id: 'posterize-pdf', en: 'posterize-pdf' },
    'fix-dimensions': { id: 'samakan-ukuran-halaman-pdf', en: 'standardize-pdf-page-size' },
    'page-dimensions': { id: 'dimensi-halaman-pdf', en: 'pdf-page-dimensions' },
    flatten: { id: 'ratakan-pdf', en: 'flatten-pdf' },
    'remove-metadata': { id: 'hapus-metadata-pdf', en: 'remove-pdf-metadata' },
    'change-permissions': { id: 'ubah-izin-akses-pdf', en: 'change-pdf-permissions' },
    'md-to-pdf': { id: 'markdown-ke-pdf', en: 'markdown-to-pdf' },
    'scan-to-pdf': { id: 'pindai-ke-pdf', en: 'scan-to-pdf' },
    'word-to-pdf': { id: 'word-ke-pdf', en: 'word-to-pdf' },
    'pdf-to-markdown': { id: 'pdf-ke-markdown', en: 'pdf-to-markdown' },
};

// A tool can be listed in several categories; merge them by `id`.
const build = (): Tool[] => {
    const byId = new Map<string, Tool>();
    for (const cat of categories) {
        for (const t of cat.tools) {
            const existing = byId.get(t.id);
            if (!existing) {
                byId.set(t.id, {
                    ...t,
                    category: cat.name === POPULAR ? '' : cat.name,
                    popular: cat.name === POPULAR,
                    slugs: SLUGS[t.id] ?? {},
                });
            } else if (cat.name === POPULAR) {
                existing.popular = true;
            } else if (!existing.category) {
                existing.category = cat.name;
            }
        }
    }
    return [...byId.values()];
};

export const tools: Tool[] = build();

export const categoryNames: string[] = categories.map(c => c.name).filter(n => n !== POPULAR);

export const toolsIn = (category: string): Tool[] => tools.filter(t => t.category === category);

/** Every catalogue tool (57 tools) has a standalone page in /id/ and /en/. */
export const LIVE_TOOLS: ReadonlySet<string> = new Set(tools.map(t => t.id));

/** A tool has a page in `locale` when it is live and (for non-default locales) has translated metadata. */
export const isLive = (id: string, locale: Locale): boolean =>
    LIVE_TOOLS.has(id) && (locale === 'id' || id in toolMetaEn);

export const toolPath = (t: Tool, locale: Locale): string | undefined => {
    const slug = t.slugs[locale];
    return slug && isLive(t.id, locale) ? `/${locale}/${slug}/` : undefined;
};

export const localizeTool = (t: Tool, locale: Locale): Tool =>
    locale === 'en' && toolMetaEn[t.id] ? { ...t, ...toolMetaEn[t.id] } : t;

/** Tools shown in the catalogue of `locale`: everything for id, only translated live tools for the others. */
export const visibleTools = (locale: Locale): Tool[] =>
    locale === 'id' ? tools : tools.filter(t => isLive(t.id, locale)).map(t => localizeTool(t, locale));

export const categoryLabel = (name: string, locale: Locale): string =>
    locale === 'en' ? categoryLabelEn[name] ?? name : name;

/** Category tabs that contain at least one visible tool. */
export const categoriesFor = (locale: Locale): string[] =>
    categoryNames.filter(n => visibleTools(locale).some(t => t.category === n));

export const otherLocale = (l: Locale): Locale => (l === 'id' ? 'en' : 'id');
