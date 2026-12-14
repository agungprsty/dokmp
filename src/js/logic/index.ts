export type ToolLogic = { process?: (...args: any[]) => unknown; setup?: () => unknown };

// Each tool is loaded on demand, so its code (and heavy libraries) ship as a separate chunk.
const loaders: Record<string, () => Promise<ToolLogic>> = {
    'merge': async () => { const m = await import('./merge.js'); return { process: m.merge, setup: m.setupMergeTool }; },
    'split': async () => { const m = await import('./split.js'); return { process: m.split, setup: m.setupSplitTool }; },
    'encrypt': async () => { const m = await import('./encrypt.js'); return { process: m.encrypt }; },
    'decrypt': async () => { const m = await import('./decrypt.js'); return { process: m.decrypt }; },
    'organize': async () => { const m = await import('./organize.js'); return { process: m.organize }; },
    'rotate': async () => { const m = await import('./rotate.js'); return { process: m.rotate }; },
    'add-page-numbers': async () => { const m = await import('./add-page-numbers.js'); return { process: m.addPageNumbers }; },
    'pdf-to-jpg': async () => { const m = await import('./pdf-to-jpg.js'); return { process: m.pdfToJpg }; },
    'jpg-to-pdf': async () => { const m = await import('./jpg-to-pdf.js'); return { process: m.jpgToPdf }; },
    'scan-to-pdf': async () => { const m = await import('./scan-to-pdf.js'); return { process: m.scanToPdf }; },
    'compress': async () => { const m = await import('./compress.js'); return { process: m.compress }; },
    'pdf-to-greyscale': async () => { const m = await import('./pdf-to-greyscale.js'); return { process: m.pdfToGreyscale }; },
    'pdf-to-zip': async () => { const m = await import('./pdf-to-zip.js'); return { process: m.pdfToZip }; },
    'edit-metadata': async () => { const m = await import('./edit-metadata.js'); return { process: m.editMetadata }; },
    'remove-metadata': async () => { const m = await import('./remove-metadata.js'); return { process: m.removeMetadata }; },
    'flatten': async () => { const m = await import('./flatten.js'); return { process: m.flatten }; },
    'pdf-to-png': async () => { const m = await import('./pdf-to-png.js'); return { process: m.pdfToPng }; },
    'png-to-pdf': async () => { const m = await import('./png-to-pdf.js'); return { process: m.pngToPdf }; },
    'pdf-to-webp': async () => { const m = await import('./pdf-to-webp.js'); return { process: m.pdfToWebp }; },
    'webp-to-pdf': async () => { const m = await import('./webp-to-pdf.js'); return { process: m.webpToPdf }; },
    'delete-pages': async () => { const m = await import('./delete-pages.js'); return { process: m.deletePages }; },
    'add-blank-page': async () => { const m = await import('./add-blank-page.js'); return { process: m.addBlankPage }; },
    'extract-pages': async () => { const m = await import('./extract-pages.js'); return { process: m.extractPages }; },
    'add-watermark': async () => { const m = await import('./add-watermark.js'); return { process: m.addWatermark, setup: m.setupWatermarkUI }; },
    'add-header-footer': async () => { const m = await import('./add-header-footer.js'); return { process: m.addHeaderFooter }; },
    'image-to-pdf': async () => { const m = await import('./image-to-pdf.js'); return { process: m.imageToPdf }; },
    'change-permissions': async () => { const m = await import('./change-permissions.js'); return { process: m.changePermissions }; },
    'pdf-to-markdown': async () => { const m = await import('./pdf-to-markdown.js'); return { process: m.pdfToMarkdown }; },
    'txt-to-pdf': async () => { const m = await import('./txt-to-pdf.js'); return { process: m.txtToPdf }; },
    'invert-colors': async () => { const m = await import('./invert-colors.js'); return { process: m.invertColors }; },
    'reverse-pages': async () => { const m = await import('./reverse-pages.js'); return { process: m.reversePages }; },
    'md-to-pdf': async () => { const m = await import('./md-to-pdf.js'); return { process: m.mdToPdf }; },
    'svg-to-pdf': async () => { const m = await import('./svg-to-pdf.js'); return { process: m.svgToPdf }; },
    'bmp-to-pdf': async () => { const m = await import('./bmp-to-pdf.js'); return { process: m.bmpToPdf }; },
    'heic-to-pdf': async () => { const m = await import('./heic-to-pdf.js'); return { process: m.heicToPdf }; },
    'tiff-to-pdf': async () => { const m = await import('./tiff-to-pdf.js'); return { process: m.tiffToPdf }; },
    'pdf-to-bmp': async () => { const m = await import('./pdf-to-bmp.js'); return { process: m.pdfToBmp }; },
    'pdf-to-tiff': async () => { const m = await import('./pdf-to-tiff.js'); return { process: m.pdfToTiff }; },
    'split-in-half': async () => { const m = await import('./split-in-half.js'); return { process: m.splitInHalf }; },
    'page-dimensions': async () => { const m = await import('./page-dimensions.js'); return { process: m.analyzeAndDisplayDimensions }; },
    'n-up': async () => { const m = await import('./n-up.js'); return { process: m.nUpTool, setup: m.setupNUpUI }; },
    'duplicate-organize': async () => { const m = await import('./duplicate-organize.js'); return { process: m.processAndSave }; },
    'combine-single-page': async () => { const m = await import('./combine-single-page.js'); return { process: m.combineToSinglePage }; },
    'fix-dimensions': async () => { const m = await import('./fix-dimensions.js'); return { process: m.fixDimensions, setup: m.setupFixDimensionsUI }; },
    'change-background-color': async () => { const m = await import('./change-background-color.js'); return { process: m.changeBackgroundColor }; },
    'change-text-color': async () => { const m = await import('./change-text-color.js'); return { process: m.changeTextColor, setup: m.setupTextColorTool }; },
    'compare-pdfs': async () => { const m = await import('./compare-pdfs.js'); return { setup: m.setupCompareTool }; },
    'ocr-pdf': async () => { const m = await import('./ocr-pdf.js'); return { setup: m.setupOcrTool }; },
    'word-to-pdf': async () => { const m = await import('./word-to-pdf.js'); return { process: m.wordToPdf }; },
    'sign-pdf': async () => { const m = await import('./sign-pdf.js'); return { process: m.applyAndSaveSignatures, setup: m.setupSignTool }; },
    'remove-annotations': async () => { const m = await import('./remove-annotations.js'); return { process: m.removeAnnotations, setup: m.setupRemoveAnnotationsTool }; },
    'cropper': async () => { const m = await import('./cropper.js'); return { setup: m.setupCropperTool }; },
    'form-filler': async () => { const m = await import('./form-filler.js'); return { process: m.processAndDownloadForm, setup: m.setupFormFiller }; },
    'posterize': async () => { const m = await import('./posterize.js'); return { process: m.posterize, setup: m.setupPosterizeTool }; },
    'remove-blank-pages': async () => { const m = await import('./remove-blank-pages.js'); return { process: m.removeBlankPages, setup: m.setupRemoveBlankPagesTool }; },
    'alternate-merge': async () => { const m = await import('./alternate-merge.js'); return { process: m.alternateMerge, setup: m.setupAlternateMergeTool }; },
};

const cache = new Map<string, Promise<ToolLogic>>();

export const loadToolLogic = (toolId: string): Promise<ToolLogic | undefined> => {
    const load = loaders[toolId];
    if (!load) return Promise.resolve(undefined);
    if (!cache.has(toolId)) cache.set(toolId, load());
    return cache.get(toolId)!;
};
