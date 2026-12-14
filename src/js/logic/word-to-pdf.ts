import { t } from '../../i18n/runtime.js';
import { showLoader, hideLoader, showAlert } from '../ui.js';
import { downloadFile, readFileAsArrayBuffer } from '../utils/helpers.js';
import { state } from '../state.js';
import JSZip from 'jszip';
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

export async function wordToPdf() {
    const file = state.files[0];
    if (!file) {
        showAlert(t('Kesalahan'), t('Silakan pilih berkas .docx terlebih dahulu.'));
        return;
    }

    showLoader(t('Mengonversi dokumen Word ke PDF...'));
    try {
        const buffer = await readFileAsArrayBuffer(file) as ArrayBuffer;
        const zip = await JSZip.loadAsync(buffer);
        const docXmlFile = zip.file('word/document.xml');
        if (!docXmlFile) {
            throw new Error('word/document.xml not found');
        }

        const xmlText = await docXmlFile.async('text');
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'application/xml');
        const paragraphs = Array.from(xmlDoc.getElementsByTagName('w:p'));

        const pdfDoc = await PDFLibDocument.create();
        const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

        const [pageWidth, pageHeight] = PageSizes.A4;
        const margin = 54;
        const maxWidth = pageWidth - margin * 2;

        let page = pdfDoc.addPage([pageWidth, pageHeight]);
        let y = pageHeight - margin;

        const ensureSpace = (needed: number) => {
            if (y - needed < margin) {
                page = pdfDoc.addPage([pageWidth, pageHeight]);
                y = pageHeight - margin;
            }
        };

        for (const p of paragraphs) {
            const texts = Array.from(p.getElementsByTagName('w:t')).map(el => el.textContent ?? '').join('');
            const trimmed = texts.trim();
            if (!trimmed) {
                y -= 8;
                continue;
            }

            const pStyle = p.getElementsByTagName('w:pStyle')[0]?.getAttribute('w:val') ?? '';
            const isHeading1 = /Heading1|Title/i.test(pStyle);
            const isHeading2 = /Heading2|Subtitle/i.test(pStyle);
            const isHeading3 = /Heading3/i.test(pStyle);
            const isList = p.getElementsByTagName('w:numPr').length > 0;

            const fontSize = isHeading1 ? 18 : isHeading2 ? 15 : isHeading3 ? 13 : 11.5;
            const font = (isHeading1 || isHeading2 || isHeading3) ? boldFont : regularFont;
            const indent = isList ? 14 : 0;
            const lineText = isList ? `• ${trimmed}` : trimmed;
            const lineHeight = fontSize * 1.45;

            for (const wl of wrapText(lineText, font, fontSize, maxWidth - indent)) {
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
            y -= 4;
        }

        const pdfBytes = await pdfDoc.save();
        const baseName = file.name.replace(/\.docx$/i, '') || 'document';
        downloadFile(new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' }), `${baseName}.pdf`);
    } catch (e) {
        console.error(e);
        showAlert(t('Kesalahan'), t('Gagal mengonversi berkas Word (.docx) ke PDF. Pastikan berkas tidak rusak.'));
    } finally {
        hideLoader();
    }
}
