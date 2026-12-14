import { t } from '../../i18n/runtime.js';
import { showLoader, hideLoader, showAlert } from '../ui.js';
import { downloadFile } from '../utils/helpers.js';
import { PDFDocument as PDFLibDocument, PageSizes, StandardFonts, rgb } from 'pdf-lib';

function wrapText(text: string, font: any, fontSize: number, maxWidth: number): string[] {
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let current = '';
    for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
            current = candidate;
        } else {
            if (current) lines.push(current);
            current = word;
        }
    }
    if (current) lines.push(current);
    return lines.length ? lines : [''];
}

export async function mdToPdf() {
    const mdText = (document.getElementById('md-input') as HTMLTextAreaElement | null)?.value ?? '';
    if (!mdText.trim()) {
        showAlert(t('Input Diperlukan'), t('Silakan masukkan teks Markdown terlebih dahulu.'));
        return;
    }

    const format = (document.getElementById('page-format') as HTMLSelectElement | null)?.value ?? 'a4';
    const orientation = (document.getElementById('orientation') as HTMLSelectElement | null)?.value ?? 'portrait';
    const marginPreset = (document.getElementById('margin-size') as HTMLSelectElement | null)?.value ?? 'normal';

    showLoader(t('Mengonversi Markdown ke PDF...'));
    try {
        const pdfDoc = await PDFLibDocument.create();
        const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
        const monoFont = await pdfDoc.embedFont(StandardFonts.Courier);

        const baseSize = format === 'letter' ? PageSizes.Letter : PageSizes.A4;
        const pageWidth = orientation === 'landscape' ? baseSize[1] : baseSize[0];
        const pageHeight = orientation === 'landscape' ? baseSize[0] : baseSize[1];
        const margin = marginPreset === 'narrow' ? 36 : marginPreset === 'wide' ? 72 : 54;
        const maxWidth = pageWidth - margin * 2;

        let page = pdfDoc.addPage([pageWidth, pageHeight]);
        let y = pageHeight - margin;

        const ensureSpace = (needed: number) => {
            if (y - needed < margin) {
                page = pdfDoc.addPage([pageWidth, pageHeight]);
                y = pageHeight - margin;
            }
        };

        const rawLines = mdText.replace(/\r\n/g, '\n').split('\n');
        let inCodeBlock = false;

        for (const rawLine of rawLines) {
            if (/^```/.test(rawLine.trim())) {
                inCodeBlock = !inCodeBlock;
                y -= 6;
                continue;
            }

            if (inCodeBlock) {
                const fontSize = 10;
                const lineHeight = 14;
                const wrapped = wrapText(rawLine || ' ', monoFont, fontSize, maxWidth);
                for (const wl of wrapped) {
                    ensureSpace(lineHeight);
                    page.drawText(wl, { x: margin + 8, y: y - fontSize, size: fontSize, font: monoFont, color: rgb(0.15, 0.15, 0.2) });
                    y -= lineHeight;
                }
                continue;
            }

            const trimmed = rawLine.trim();
            if (!trimmed) {
                y -= 8;
                continue;
            }

            if (/^---+$/.test(trimmed)) {
                ensureSpace(14);
                page.drawLine({ start: { x: margin, y: y - 6 }, end: { x: pageWidth - margin, y: y - 6 }, thickness: 0.75, color: rgb(0.75, 0.75, 0.75) });
                y -= 14;
                continue;
            }

            let fontSize = 11.5;
            let font = regularFont;
            let text = trimmed;
            let indent = 0;

            const headingMatch = trimmed.match(/^(#{1,3})\s+(.*)$/);
            if (headingMatch) {
                const level = headingMatch[1].length;
                fontSize = level === 1 ? 20 : level === 2 ? 16 : 13.5;
                font = boldFont;
                text = headingMatch[2];
                y -= 4;
            } else if (/^[-*+]\s+/.test(trimmed)) {
                text = `• ${trimmed.replace(/^[-*+]\s+/, '')}`;
                indent = 12;
            } else if (/^>\s+/.test(trimmed)) {
                text = trimmed.replace(/^>\s+/, '');
                indent = 14;
            }

            // Strip inline markdown markers for clean vector rendering
            const cleanText = text.replace(/\*\*(.*?)\*\*/g, '$1').replace(/__(.*?)__/g, '$1').replace(/`([^`]+)`/g, '$1');
            const lineHeight = fontSize * 1.45;
            const wrapped = wrapText(cleanText, font, fontSize, maxWidth - indent);

            for (const wl of wrapped) {
                ensureSpace(lineHeight);
                page.drawText(wl, {
                    x: margin + indent,
                    y: y - fontSize,
                    size: fontSize,
                    font,
                    color: rgb(0.1, 0.1, 0.12),
                });
                y -= lineHeight;
            }
        }

        const pdfBytes = await pdfDoc.save();
        downloadFile(new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' }), 'markdown.pdf');
    } catch (e) {
        console.error(e);
        showAlert(t('Kesalahan'), t('Gagal mengonversi Markdown ke PDF.'));
    } finally {
        hideLoader();
    }
}
