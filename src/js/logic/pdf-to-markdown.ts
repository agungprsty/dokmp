import { t } from '../../i18n/runtime.js';
import * as pdfjsLib from '../lib/pdfjs.js';
import { showLoader, hideLoader, showAlert } from '../ui.js';
import { downloadFile, readFileAsArrayBuffer } from '../utils/helpers.js';
import { state } from '../state.js';

export async function pdfToMarkdown() {
    const file = state.files[0];
    if (!file) {
        showAlert(t('Kesalahan'), t('Silakan pilih berkas PDF terlebih dahulu.'));
        return;
    }

    showLoader(t('Mengekstrak teks ke Markdown...'));
    try {
        const pdfData = await readFileAsArrayBuffer(file);
        const pdf = await pdfjsLib.getDocument({ data: pdfData as ArrayBuffer }).promise;
        const pageChunks: string[] = [];

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const items = textContent.items as Array<{ str: string; transform: number[]; height?: number }>;

            // Group text items into lines by vertical Y coordinate
            const lines: Array<{ y: number; text: string; maxHeight: number }> = [];
            for (const item of items) {
                const text = item.str;
                if (!text || !text.trim()) continue;
                const y = Math.round(item.transform[5] / 4) * 4;
                const height = item.height || Math.abs(item.transform[3]) || 12;
                let line = lines.find(l => Math.abs(l.y - y) <= 4);
                if (!line) {
                    line = { y, text: '', maxHeight: height };
                    lines.push(line);
                }
                line.text += (line.text && !line.text.endsWith(' ') && !text.startsWith(' ') ? ' ' : '') + text;
                if (height > line.maxHeight) line.maxHeight = height;
            }

            lines.sort((a, b) => b.y - a.y);

            const mdLines = lines.map(l => {
                const clean = l.text.trim();
                if (l.maxHeight >= 20) return `# ${clean}`;
                if (l.maxHeight >= 15) return `## ${clean}`;
                if (/^[•●▪-]\s+/.test(clean)) return `- ${clean.replace(/^[•●▪-]\s+/, '')}`;
                return clean;
            });

            if (mdLines.length > 0) {
                pageChunks.push(mdLines.join('\n\n'));
            }
            page.cleanup();
        }

        const markdown = pageChunks.join('\n\n---\n\n') || '';
        const baseName = file.name.replace(/\.pdf$/i, '') || 'document';
        downloadFile(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }), `${baseName}.md`);
    } catch (e) {
        console.error(e);
        showAlert(t('Kesalahan'), t('Gagal mengekstrak teks PDF ke Markdown.'));
    } finally {
        hideLoader();
    }
}
