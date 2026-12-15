import { t } from '../../i18n/runtime.js';

// Only the languages the product supports; the OCR language data is fetched per code on demand.
// A function, not a constant: labels depend on the active locale at call time.
export const tesseractLanguages = (): Record<string, string> => ({
    ind: t('Bahasa Indonesia'),
    eng: t('Bahasa Inggris'),
});
