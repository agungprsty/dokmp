import { t } from '../../i18n/runtime.js';

import * as pdfjsLib from '../lib/pdfjs.js';
import { showLoader, hideLoader, showAlert } from '../ui.js';
import { downloadFile, hexToRgb, readFileAsArrayBuffer } from '../utils/helpers.js';
import { state } from '../state.js';

import { PDFDocument as PDFLibDocument } from 'pdf-lib';

let isRenderingPreview = false;
let renderTimeout: any;

async function updateTextColorPreview() {
    if (isRenderingPreview || !state.files[0]) return; // setup() also runs before a file is chosen
    isRenderingPreview = true;

    try {
        const textColorCanvas = document.getElementById('text-color-canvas');
        if (!textColorCanvas) return;

        const pdf = await pdfjsLib.getDocument(await readFileAsArrayBuffer(state.files[0])).promise;
        const page = await pdf.getPage(1); // Preview first page
        const viewport = page.getViewport({ scale: 0.8 });
        // @ts-expect-error TS(2339) FIXME: Property 'getContext' does not exist on type 'HTML... Remove this comment to see the full error message
        const context = textColorCanvas.getContext('2d');
        
        // @ts-expect-error TS(2339) FIXME: Property 'width' does not exist on type 'HTMLEleme... Remove this comment to see the full error message
        textColorCanvas.width = viewport.width;
        // @ts-expect-error TS(2339) FIXME: Property 'height' does not exist on type 'HTMLElem... Remove this comment to see the full error message
        textColorCanvas.height = viewport.height;

        await page.render({ canvasContext: context, viewport } as any).promise;

        // @ts-expect-error TS(2339) FIXME: Property 'width' does not exist on type 'HTMLEleme... Remove this comment to see the full error message
        const imageData = context.getImageData(0, 0, textColorCanvas.width, textColorCanvas.height);
        const data = imageData.data;
        // @ts-expect-error TS(2339) FIXME: Property 'value' does not exist on type 'HTMLEleme... Remove this comment to see the full error message
        const colorHex = document.getElementById('text-color-input').value;
        const { r, g, b } = hexToRgb(colorHex);
        const darknessThreshold = 120;

        for (let i = 0; i < data.length; i += 4) {
            if (data[i] < darknessThreshold && data[i + 1] < darknessThreshold && data[i + 2] < darknessThreshold) {
                data[i] = r * 255;
                data[i + 1] = g * 255;
                data[i + 2] = b * 255;
            }
        }
        context.putImageData(imageData, 0, 0);
    } catch (error) {
        console.error('Error updating preview:', error);
    } finally {
        isRenderingPreview = false;
    }
}

export async function setupTextColorTool() {
    const originalCanvas = document.getElementById('original-canvas');
    const colorInput = document.getElementById('text-color-input');

    if (!originalCanvas || !colorInput) return;
    if (!state.files[0]) return; // setup() runs again once a file is loaded

    // Debounce the preview update for performance
    colorInput.addEventListener('input', () => {
        clearTimeout(renderTimeout);
        renderTimeout = setTimeout(updateTextColorPreview, 250);
    });

    const pdf = await pdfjsLib.getDocument(await readFileAsArrayBuffer(state.files[0])).promise;
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 0.8 });
    
    // @ts-expect-error TS(2339) FIXME: Property 'width' does not exist on type 'HTMLEleme... Remove this comment to see the full error message
    originalCanvas.width = viewport.width;
    // @ts-expect-error TS(2339) FIXME: Property 'height' does not exist on type 'HTMLElem... Remove this comment to see the full error message
    originalCanvas.height = viewport.height;
    
    // @ts-expect-error TS(2339) FIXME: Property 'getContext' does not exist on type 'HTML... Remove this comment to see the full error message
    await page.render({ canvasContext: originalCanvas.getContext('2d'), viewport } as any).promise;
    await updateTextColorPreview();
}

export async function changeTextColor() {
    if (!state.pdfDoc) {
        showAlert(t('Kesalahan'), t('PDF belum dimuat.'));
        return;
    }

    // @ts-expect-error TS(2339) FIXME: Property 'value' does not exist on type 'HTMLEleme... Remove this comment to see the full error message
    const colorHex = document.getElementById('text-color-input').value;
    const { r, g, b } = hexToRgb(colorHex);
    const darknessThreshold = 120;

    showLoader(t('Mengubah warna teks...'));
    try {
        const newPdfDoc = await PDFLibDocument.create();
        const pdf = await pdfjsLib.getDocument(await readFileAsArrayBuffer(state.files[0])).promise;

        for (let i = 1; i <= pdf.numPages; i++) {
            showLoader(t('Memproses halaman {i} dari {n}...', { i, n: pdf.numPages }));
            const page = await pdf.getPage(i);
            const viewport = page.getViewport({ scale: 2.0 }); // High resolution for quality

            const canvas = document.createElement('canvas');
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            const context = canvas.getContext('2d');

            await page.render({ canvasContext: context, viewport } as any).promise;

            const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            for (let j = 0; j < data.length; j += 4) {
                if (data[j] < darknessThreshold && data[j + 1] < darknessThreshold && data[j + 2] < darknessThreshold) {
                    data[j] = r * 255;
                    data[j + 1] = g * 255;
                    data[j + 2] = b * 255;
                }
            }
            context.putImageData(imageData, 0, 0);

            const pngImageBytes = await new Promise(resolve => canvas.toBlob(blob => {
                const reader = new FileReader();
                // @ts-expect-error TS(2769) FIXME: No overload matches this call.
                reader.onload = () => resolve(new Uint8Array(reader.result));
                reader.readAsArrayBuffer(blob);
            }, 'image/png'));
            
            const pngImage = await newPdfDoc.embedPng(pngImageBytes as ArrayBuffer);
            const newPage = newPdfDoc.addPage([viewport.width, viewport.height]);
            newPage.drawImage(pngImage, { x: 0, y: 0, width: viewport.width, height: viewport.height });
        }

        const newPdfBytes = await newPdfDoc.save();
        downloadFile(new Blob([new Uint8Array(newPdfBytes)], { type: 'application/pdf' }), 'text-color-changed.pdf');
    } catch (e) {
        console.error(e);
        showAlert(t('Kesalahan'), t('Tidak dapat mengubah warna teks.'));
    } finally {
        hideLoader();
    }
}