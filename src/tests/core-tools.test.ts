import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PDFDocument } from 'pdf-lib';

const { mockShowLoader, mockHideLoader, mockShowAlert, mockDownloadFile } = vi.hoisted(() => ({
  mockShowLoader: vi.fn(),
  mockHideLoader: vi.fn(),
  mockShowAlert: vi.fn(),
  mockDownloadFile: vi.fn(),
}));

vi.mock('../js/ui.js', () => ({
  showLoader: mockShowLoader,
  hideLoader: mockHideLoader,
  showAlert: mockShowAlert,
}));

vi.mock('../js/utils/helpers.js', () => ({
  downloadFile: mockDownloadFile,
}));

import { state, resetState } from '../js/state.js';
import { reversePages } from '../js/logic/reverse-pages.js';
import { rotate } from '../js/logic/rotate.js';

const readBlob = (blob: Blob): Promise<ArrayBuffer> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(blob);
  });

describe('Core PDF tools', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetState();
    document.body.innerHTML = '';
  });

  describe('reversePages()', () => {
    it('shows alert when no PDF is loaded', async () => {
      state.pdfDoc = null;
      await reversePages();
      expect(mockShowAlert).toHaveBeenCalledTimes(1);
      expect(mockDownloadFile).not.toHaveBeenCalled();
    });

    it('reverses page order and downloads reversed.pdf', async () => {
      const doc = await PDFDocument.create();
      doc.addPage([100, 100]);
      doc.addPage([200, 200]);
      doc.addPage([300, 300]);
      state.pdfDoc = doc;

      await reversePages();

      expect(mockShowLoader).toHaveBeenCalled();
      expect(mockHideLoader).toHaveBeenCalled();
      expect(mockDownloadFile).toHaveBeenCalledTimes(1);

      const [blob, filename] = mockDownloadFile.mock.calls[0];
      expect(filename).toBe('reversed.pdf');
      const outDoc = await PDFDocument.load(await readBlob(blob));
      expect(outDoc.getPageCount()).toBe(3);
      expect(outDoc.getPage(0).getWidth()).toBe(300);
      expect(outDoc.getPage(1).getWidth()).toBe(200);
      expect(outDoc.getPage(2).getWidth()).toBe(100);
    });
  });

  describe('rotate()', () => {
    it('applies rotation from .page-rotator-item dataset and downloads rotated.pdf', async () => {
      const doc = await PDFDocument.create();
      doc.addPage([100, 200]);
      doc.addPage([100, 200]);
      state.pdfDoc = doc;

      document.body.innerHTML = `
        <div class="page-rotator-item" data-page-index="0" data-rotation="90"></div>
        <div class="page-rotator-item" data-page-index="1" data-rotation="0"></div>
      `;

      await rotate();

      expect(mockShowLoader).toHaveBeenCalled();
      expect(mockHideLoader).toHaveBeenCalled();
      expect(mockDownloadFile).toHaveBeenCalledTimes(1);

      const [blob, filename] = mockDownloadFile.mock.calls[0];
      expect(filename).toBe('rotated.pdf');
      const outDoc = await PDFDocument.load(await readBlob(blob));
      expect(outDoc.getPage(0).getRotation().angle).toBe(90);
      expect(outDoc.getPage(1).getRotation().angle).toBe(0);
    });
  });
});
