import { t } from '../../i18n/runtime.js';
import { showLoader, hideLoader, showAlert } from '../ui.js';
import { downloadFile } from '../utils/helpers.js';
import { state } from '../state.js';

import { PDFDocument as PDFLibDocument } from 'pdf-lib';

export async function reversePages() {
    if (!state.pdfDoc) { showAlert(t('Kesalahan'), t('PDF belum dimuat.')); return; }
    showLoader(t('Membalik urutan halaman...'));
    try {
        const newPdf = await PDFLibDocument.create();
        const pageCount = state.pdfDoc.getPageCount();
        const reversedIndices = Array.from({ length: pageCount }, (_, i) => pageCount - 1 - i);

        const copiedPages = await newPdf.copyPages(state.pdfDoc, reversedIndices);
        copiedPages.forEach((page: any) => newPdf.addPage(page));

        const newPdfBytes = await newPdf.save();
        downloadFile(new Blob([new Uint8Array(newPdfBytes)], { type: 'application/pdf' }), 'reversed.pdf');
    } catch (e) {
        console.error(e);
        showAlert(t('Kesalahan'), t('Tidak dapat membalik halaman PDF.'));
    } finally {
        hideLoader();
    }
}