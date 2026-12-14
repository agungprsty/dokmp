import type { APIRoute } from 'astro';
import { visibleTools, toolPath } from '../tools/registry.js';

export const GET: APIRoute = ({ site }) => {
    const abs = (p: string) => new URL(p, site).href;
    const idTools = visibleTools('id')
        .map(t => `- [${t.name}](${abs(toolPath(t, 'id')!)}): ${t.subtitle}`)
        .join('\n');
    const enTools = visibleTools('en')
        .map(t => `- [${t.name}](${abs(toolPath(t, 'en')!)}): ${t.subtitle}`)
        .join('\n');

    const body = `# Dokumen Merah Putih (DOKMP)

> 57 alat PDF gratis yang berjalan 100% lokal di browser tanpa mengunggah berkas ke server.

Dokumen Merah Putih (DOKMP) adalah toolkit PDF berbahasa Indonesia dan Inggris yang memprioritaskan privasi dokumen. Seluruh pemrosesan dilakukan di sisi klien menggunakan JavaScript dan WebAssembly (pdf-lib, PDF.js, PDFKit, Tesseract.js), tanpa pendaftaran akun, tanpa batas harian, dan tanpa watermark.

- Beranda Indonesia: ${abs('/id/')}
- English Home: ${abs('/en/')}
- Sitemap: ${abs('/sitemap.xml')}
- Kontak: agungprsty423@gmail.com

## Keunggulan Utama
- 100% lokal di browser: berkas tidak pernah diunggah atau disimpan di server.
- Gratis tanpa batas harian dan tanpa watermark.
- Tersedia dalam Bahasa Indonesia (/id/) dan Bahasa Inggris (/en/).

## Daftar Alat PDF (Bahasa Indonesia)
${idTools}

## PDF Tools (English)
${enTools}
`;

    return new Response(body, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
};
