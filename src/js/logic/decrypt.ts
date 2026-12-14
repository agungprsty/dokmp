import { t } from '../../i18n/runtime.js';
import '../lib/node-shims.js';
import { showLoader, hideLoader, showAlert } from '../ui.js';
import { downloadFile, readFileAsArrayBuffer } from '../utils/helpers.js';
import { state } from '../state.js';
import PDFDocument from 'pdfkit/js/pdfkit.standalone';
import blobStream from 'blob-stream';
import * as pdfjsLib from '../lib/pdfjs.js';

export async function decrypt() {
    const file = state.files[0];
    // @ts-expect-error TS(2339) FIXME: Property 'value' does not exist on type 'HTMLEleme... Remove this comment to see the full error message
    const password = document.getElementById('password-input').value;
    if (!password.trim()) {
        showAlert(t('Input Diperlukan'), t('Silakan masukkan password PDF.'));
        return;
    }

    try {
        showLoader(t('Menyiapkan proses...'));
        const pdfData = await readFileAsArrayBuffer(file);
        const pdf = await pdfjsLib.getDocument({ data: pdfData as ArrayBuffer, password: password }).promise;
        const numPages = pdf.numPages;
        const pageImages = [];

        for (let i = 1; i <= numPages; i++) {
            document.getElementById('loader-text').textContent = t('Memproses halaman {i} dari {n}...', { i, n: numPages });
            const page = await pdf.getPage(i);
            const viewport = page.getViewport({ scale: 2.0 });
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            canvas.height = viewport.height;
            canvas.width = viewport.width;
            await page.render({ canvasContext: context, viewport: viewport, canvas: canvas } as any).promise;
            pageImages.push({
                data: canvas.toDataURL('image/jpeg', 0.8),
                width: viewport.width,
                height: viewport.height
            });
            canvas.width = 0;
            canvas.height = 0;
            page.cleanup();
        }

        document.getElementById('loader-text').textContent = t('Membuat PDF tanpa kunci...');
        const doc = new PDFDocument({ size: [pageImages[0].width, pageImages[0].height] });
        const stream = doc.pipe(blobStream());
        for (let i = 0; i < pageImages.length; i++) {
            if (i > 0) doc.addPage({ size: [pageImages[i].width, pageImages[i].height] });
            doc.image(pageImages[i].data, 0, 0, { width: pageImages[i].width, height: pageImages[i].height });
        }
        doc.end();

        stream.on('finish', function () {
            const blob = stream.toBlob('application/pdf');
            downloadFile(blob, `unlocked-${file.name}`);
            hideLoader();
            showAlert(t('Berhasil'), t('Pembukaan kunci selesai! Unduhan Anda telah dimulai.'));
        });
    } catch (error) {
        console.error("Error during PDF decryption:", error);
        hideLoader();
        if (error.name === 'PasswordException') {
            showAlert(t('Password Salah'), t('Password yang Anda masukkan salah.'));
        } else {
            showAlert(t('Kesalahan'), t('Terjadi kesalahan. PDF mungkin rusak.'));
        }
    }
}