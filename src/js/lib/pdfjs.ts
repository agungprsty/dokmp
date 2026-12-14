// Single place that configures pdf.js; import this instead of 'pdfjs-dist' so the worker is always set up.
import * as pdfjsLib from 'pdfjs-dist';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
).toString();

export * from 'pdfjs-dist';
