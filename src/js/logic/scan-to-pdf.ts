import { t } from '../../i18n/runtime.js';
import { showLoader, hideLoader, showAlert } from '../ui.js';
import { downloadFile, readFileAsArrayBuffer } from '../utils/helpers.js';
import { state } from '../state.js';
import { PDFDocument as PDFLibDocument } from 'pdf-lib';

function sanitizeToPng(bytes: ArrayBuffer, mimeType: string): Promise<Uint8Array> {
    return new Promise((resolve, reject) => {
        const blob = new Blob([bytes], { type: mimeType || 'image/png' });
        const url = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
            try {
                const canvas = document.createElement('canvas');
                canvas.width = img.naturalWidth || img.width;
                canvas.height = img.naturalHeight || img.height;
                const ctx = canvas.getContext('2d');
                if (!ctx) throw new Error('Canvas context unavailable');
                ctx.drawImage(img, 0, 0);
                canvas.toBlob(pngBlob => {
                    canvas.width = 0;
                    canvas.height = 0;
                    if (!pngBlob) {
                        reject(new Error('Failed to encode PNG'));
                        return;
                    }
                    const reader = new FileReader();
                    reader.onload = () => resolve(new Uint8Array(reader.result as ArrayBuffer));
                    reader.onerror = () => reject(reader.error);
                    reader.readAsArrayBuffer(pngBlob);
                }, 'image/png');
            } catch (err) {
                reject(err);
            } finally {
                URL.revokeObjectURL(url);
            }
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error('Failed to load scanned image'));
        };
        img.src = url;
    });
}

export async function scanToPdf() {
    if (!state.files.length) {
        showAlert(t('Kesalahan'), t('Silakan pilih atau pindai gambar terlebih dahulu.'));
        return;
    }

    showLoader(t('Membuat PDF dari hasil pindai...'));
    try {
        const pdfDoc = await PDFLibDocument.create();
        for (const file of state.files) {
            const bytes = await readFileAsArrayBuffer(file) as ArrayBuffer;
            let image;
            if (file.type === 'image/jpeg' || file.type === 'image/jpg') {
                image = await pdfDoc.embedJpg(bytes);
            } else if (file.type === 'image/png') {
                image = await pdfDoc.embedPng(bytes);
            } else {
                const pngBytes = await sanitizeToPng(bytes, file.type);
                image = await pdfDoc.embedPng(pngBytes);
            }
            const page = pdfDoc.addPage([image.width, image.height]);
            page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
        }

        const pdfBytes = await pdfDoc.save();
        downloadFile(new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' }), 'scanned.pdf');
    } catch (e) {
        console.error(e);
        showAlert(t('Kesalahan'), t('Gagal membuat PDF dari gambar hasil pindai.'));
    } finally {
        hideLoader();
    }
}
