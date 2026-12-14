import { t } from '../../i18n/runtime.js';
import * as pdfjsLib from '../lib/pdfjs.js';
import { showLoader, hideLoader, showAlert } from '../ui.js';
import { downloadFile, readFileAsArrayBuffer } from '../utils/helpers.js';
import { state } from '../state.js';
import JSZip from 'jszip';

export async function pdfToJpg() {
    showLoader(t('Mengonversi ke JPG...'));
    try {
        const pdf = await pdfjsLib.getDocument(await readFileAsArrayBuffer(state.files[0])).promise;
        const zip = new JSZip();

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const viewport = page.getViewport({ scale: 2.0 });
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            canvas.height = viewport.height;
            canvas.width = viewport.width;

            await page.render({ canvasContext: context, viewport: viewport } as any).promise;

            const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.9));
            zip.file(`page_${i}.jpg`, blob as Blob);
            canvas.width = 0;
            canvas.height = 0;
            page.cleanup();
        }

        const zipBlob = await zip.generateAsync({ type: "blob" });
        downloadFile(zipBlob, 'converted_images.zip');
    } catch (e) {
        console.error(e);
        showAlert(t('Kesalahan'), t('Gagal mengonversi PDF ke JPG. Berkas mungkin rusak.'));
    } finally {
        hideLoader();
    }
}