import { t } from '../../i18n/runtime.js';
import { showLoader, hideLoader, showAlert } from '../ui.js';
import { downloadFile } from '../utils/helpers.js';
import { state } from '../state.js';

export async function flatten() {
    if (!state.pdfDoc) {
        showAlert(t('Kesalahan'), t('PDF belum dimuat.'));
        return;
    }
    showLoader(t('Meratakan PDF...'));
    try {
        const form = state.pdfDoc.getForm();
        form.flatten();

        const flattenedBytes = await state.pdfDoc.save();
        downloadFile(new Blob([flattenedBytes], { type: 'application/pdf' }), 'flattened.pdf');
    } catch (e) {
        console.error(e);
        if (e.message.includes('getForm')) {
            showAlert(t('Formulir Tidak Ditemukan'), t('PDF ini tidak memiliki kolom formulir yang dapat diratakan.'));
        } else {
            showAlert(t('Kesalahan'), t('Tidak dapat meratakan PDF.'));
        }
    } finally {
        hideLoader();
    }
}