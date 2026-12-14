import { t } from '../i18n/runtime.js';
// Pure HTML templates: must stay free of document/window so they can render at build time (Astro).
import { tesseractLanguages } from './config/tesseract-languages.js';

const createFileInputHTML = (options = {}) => {
    // @ts-expect-error TS(2339) FIXME: Property 'multiple' does not exist on type '{}'.
    const multiple = options.multiple ? 'multiple' : '';
    // @ts-expect-error TS(2339) FIXME: Property 'accept' does not exist on type '{}'.
    const acceptedFiles = options.accept || 'application/pdf';
    // @ts-expect-error TS(2339) FIXME: Property 'showControls' does not exist on type '{}... Remove this comment to see the full error message
    const showControls = options.showControls || false; // NEW: Add this parameter

    return `
        <div id="drop-zone" class="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer bg-gray-900 hover:bg-gray-700 transition-colors duration-300">
            <div class="flex flex-col items-center justify-center pt-5 pb-6">
                <i data-lucide="upload-cloud" class="w-10 h-10 mb-3 text-gray-400"></i>
                <p class="mb-2 text-sm text-gray-400"><span class="font-semibold">${t('Ketuk untuk memilih berkas')}</span> ${t('atau tarik ke sini')}</p>
                <p class="text-xs text-gray-400">${multiple ? t('PDF atau gambar') : t('Satu berkas PDF')}</p>
                <p class="text-xs text-gray-400">${t('Berkas Anda tidak pernah keluar dari perangkat Anda.')}</p>
            </div>
            <input id="file-input" type="file" aria-label="${t('Ketuk untuk memilih berkas')}" class="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer" ${multiple} accept="${acceptedFiles}">
        </div>
        
        ${showControls ? `
            <!-- NEW: Add control buttons for multi-file uploads -->
            <div id="file-controls" class="hidden mt-4 flex gap-3">
                <button id="add-more-btn" class="btn bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg flex items-center gap-2">
                    <i data-lucide="plus"></i> ${t('Tambah Berkas')}
                </button>
                <button id="clear-files-btn" class="btn bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg flex items-center gap-2">
                    <i data-lucide="x"></i> ${t('Hapus Semua')}
                </button>
            </div>
        ` : ''}
    `;
};

export const toolTemplates: Record<string, () => string> = {
    merge: () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Gabung PDF')}</h2>
    <p class="mb-6 text-gray-400">${t('Gabungkan seluruh berkas, atau pilih halaman tertentu untuk digabung menjadi dokumen baru.')}</p>
    ${createFileInputHTML({ multiple: true, showControls: true })} 

    <div id="merge-options" class="hidden mt-5">
        <div class="merge-mode-bar flex gap-1.5 p-1 rounded-xl bg-gray-900 border border-gray-700 mb-4">
            <button id="file-mode-btn" class="flex-1 btn bg-indigo-600 text-white font-semibold py-2.5 rounded-lg text-sm">${t('Mode Berkas')}</button>
            <button id="page-mode-btn" class="flex-1 btn text-gray-300 font-semibold py-2.5 rounded-lg text-sm">${t('Mode Halaman')}</button>
        </div>

        <div id="file-mode-panel">
            <details class="merge-guide p-3 bg-gray-900 rounded-xl border border-gray-700 mb-3">
                <summary class="text-sm font-semibold text-white cursor-pointer">${t('Cara kerja:')}</summary>
                <ul class="list-disc list-inside text-xs text-gray-400 mt-2 space-y-1">
                    <li>${t('Ketuk dan tarik ikon {icon} untuk mengubah urutan berkas.', { icon: '<i data-lucide="grip-vertical" class="inline-block w-3 h-3"></i>' })}</li>
                    <li>${t('Pada kolom "Halaman" di setiap berkas, Anda bisa menentukan rentang (mis. "1-3, 5") agar hanya halaman tersebut yang digabung.')}</li>
                    <li>${t('Kosongkan kolom "Halaman" untuk menyertakan semua halaman berkas tersebut.')}</li>
                </ul>
            </details>
            <ul id="file-list" class="space-y-2.5"></ul>
        </div>

        <div id="page-mode-panel" class="hidden">
             <details class="merge-guide p-3 bg-gray-900 rounded-xl border border-gray-700 mb-3">
                <summary class="text-sm font-semibold text-white cursor-pointer">${t('Cara kerja:')}</summary>
                 <ul class="list-disc list-inside text-xs text-gray-400 mt-2 space-y-1">
                    <li>${t('Semua halaman dari PDF yang Anda pilih ditampilkan di bawah.')}</li>
                    <li>${t('Tarik dan lepas gambar mini halaman untuk menyusun urutan yang Anda inginkan pada berkas baru.')}</li>
                </ul>
            </details>
             <div id="page-merge-preview" class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 p-3 sm:p-4 bg-gray-900 rounded-xl border border-gray-700 min-h-[200px]"></div>
        </div>
        
        <button id="process-btn" class="btn-gradient w-full mt-5" disabled>${t('Gabung PDF')}</button>
    </div>
`,

    split: () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Pisah PDF')}</h2>
    <p class="mb-6 text-gray-400">${t('Ekstrak halaman dari PDF dengan berbagai cara.')}</p>
    ${createFileInputHTML()}
    <div id="file-display-area" class="mt-4 space-y-2"></div>
    <div id="split-options" class="hidden mt-6">
        
        <label for="split-mode" class="block mb-2 text-sm font-medium text-gray-300">${t('Mode Pisah')}</label>
        <select id="split-mode" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 mb-4">
            <option value="range">${t('Ekstrak berdasarkan rentang halaman (bawaan)')}</option>
            <option value="even-odd">${t('Pisah halaman genap/ganjil')}</option>
            <option value="all">${t('Pisah semua halaman menjadi berkas terpisah')}</option>
            <option value="visual">${t('Pilih halaman secara visual')}</option>
        </select>

        <div id="range-panel">
            <div class="p-3 bg-gray-900 rounded-lg border border-gray-700 mb-3">
                <p class="text-sm text-gray-300"><strong class="text-white">${t('Cara kerja:')}</strong></p>
                <ul class="list-disc list-inside text-xs text-gray-400 mt-1 space-y-1">
                    <li>${t('Masukkan nomor halaman dipisahkan koma (mis. 2, 8, 14).')}</li>
                    <li>${t('Masukkan rentang halaman dengan tanda hubung (mis. 5-10).')}</li>
                    <li>${t('Gabungkan keduanya untuk pilihan yang lebih rumit (mis. 1-3, 7, 12-15).')}</li>
                </ul>
            </div>
            <p class="mb-2 font-medium text-white">${t('Total halaman:')} <span id="total-pages"></span></p>
            <label for="page-range" class="block mb-2 text-sm font-medium text-gray-300">${t('Masukkan rentang halaman:')}</label>
            <input type="text" id="page-range" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5" placeholder="${t('mis. 1-5, 8')}">
        </div>

        <div id="even-odd-panel" class="hidden">
            <div class="p-3 bg-gray-900 rounded-lg border border-gray-700 mb-3">
                <p class="text-sm text-gray-300"><strong class="text-white">${t('Cara kerja:')}</strong></p>
                <p class="text-xs text-gray-400 mt-1">${t('Ini akan membuat PDF baru yang hanya berisi halaman genap atau halaman ganjil dari dokumen asli Anda.')}</p>
            </div>
            <div class="flex gap-4">
                <label class="flex-1 flex items-center justify-center gap-2 p-3 rounded-md hover:bg-gray-700 cursor-pointer has-[:checked]:bg-indigo-600">
                    <input type="radio" name="even-odd-choice" value="odd" checked class="hidden">
                    <span class="font-semibold text-white">${t('Hanya Halaman Ganjil')}</span>
                </label>
                <label class="flex-1 flex items-center justify-center gap-2 p-3 rounded-md hover:bg-gray-700 cursor-pointer has-[:checked]:bg-indigo-600">
                    <input type="radio" name="even-odd-choice" value="even" class="hidden">
                    <span class="font-semibold text-white">${t('Hanya Halaman Genap')}</span>
                </label>
            </div>
        </div>
        
        <div id="visual-select-panel" class="hidden">
             <div class="p-3 bg-gray-900 rounded-lg border border-gray-700 mb-3">
                <p class="text-sm text-gray-300"><strong class="text-white">${t('Cara kerja:')}</strong></p>
                <p class="text-xs text-gray-400 mt-1">${t('Ketuk gambar mini halaman di bawah untuk memilihnya. Ketuk lagi untuk membatalkan pilihan. Semua halaman yang dipilih akan diekstrak.')}</p>
            </div>
             <div id="page-selector-grid" class="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4 p-4 bg-gray-900 rounded-lg border border-gray-700 min-h-[150px]"></div>
        </div>

        <div id="all-pages-panel" class="hidden p-3 bg-gray-900 rounded-lg border border-gray-700">
            <p class="text-sm text-gray-300"><strong class="text-white">${t('Cara kerja:')}</strong></p>
            <p class="text-xs text-gray-400 mt-1">${t('Mode ini membuat satu berkas PDF terpisah untuk setiap halaman dokumen Anda, lalu mengunduhnya sekaligus dalam satu arsip ZIP.')}</p>
        </div>
        
        <div id="zip-option-wrapper" class="hidden mt-4">
            <label class="flex items-center gap-2 text-sm font-medium text-gray-300">
                <input type="checkbox" id="download-as-zip" class="w-4 h-4 rounded text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                ${t('Unduh halaman sebagai berkas terpisah dalam ZIP')}
            </label>
        </div>
        
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Pisah PDF')}</button>

    </div>
`,
    encrypt: () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Kunci PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Pilih PDF untuk membuat versi baru yang dilindungi password.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="encrypt-options" class="hidden space-y-4 mt-6">
            <div>
                <label for="password-input" class="block mb-2 text-sm font-medium text-gray-300">${t('Atur password pengunci')}</label>
                <input type="password" id="password-input" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5" placeholder="${t('Masukkan password yang kuat')}">
            </div>
            <div class="p-4 bg-gray-900 border border-yellow-500/30 text-yellow-200 rounded-lg">
                <h3 class="font-semibold text-base mb-2">${t('Catatan Penting')}</h3>
                <p class="text-sm text-gray-400">${t('Untuk membuat berkas yang aman, setiap halaman diubah menjadi gambar. Artinya, Anda tidak bisa memilih teks atau mengetuk tautan pada PDF terkunci hasilnya.')}</p>
            </div>
            <button id="process-btn" class="btn-gradient w-full mt-6">${t('Kunci & Unduh')}</button>
        </div>
        <canvas id="pdf-canvas" class="hidden"></canvas>
    `,
    decrypt: () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Buka Kunci PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Pilih PDF yang terkunci dan masukkan passwordnya untuk membuat versi tanpa kunci.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="decrypt-options" class="hidden space-y-4 mt-6">
            <div>
                <label for="password-input" class="block mb-2 text-sm font-medium text-gray-300">${t('Masukkan password PDF')}</label>
                <input type="password" id="password-input" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5" placeholder="${t('Masukkan password saat ini')}">
            </div>
            <button id="process-btn" class="btn-gradient w-full mt-6">${t('Buka Kunci & Unduh')}</button>
        </div>
        <canvas id="pdf-canvas" class="hidden"></canvas>
    `,
    organize: () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Atur PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Susun ulang, putar, atau hapus halaman. Tarik dan lepas halaman untuk mengubah urutannya.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="page-organizer" class="hidden grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 my-6"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Simpan Perubahan')}</button>
    `,

    rotate: () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Putar PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Putar semua halaman atau halaman tertentu dalam dokumen PDF.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        
        <div id="rotate-all-controls" class="hidden my-6">
            <div class="bg-gray-900/50 border border-gray-700 rounded-lg p-4">
                <h3 class="text-sm font-semibold text-gray-400 mb-3 text-center">${t('AKSI MASSAL')}</h3>
                <div class="flex justify-center gap-4">
                    <button id="rotate-all-left-btn" class="flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-gray-200 bg-gray-800 border border-gray-600 rounded-lg shadow-sm hover:bg-gray-700 hover:border-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transform transition-all duration-150 active:scale-95">
                        <i data-lucide="rotate-ccw" class="mr-2 h-4 w-4"></i>
                        ${t('Putar Semua ke Kiri')}
                    </button>
                    <button id="rotate-all-right-btn" class="flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-gray-200 bg-gray-800 border border-gray-600 rounded-lg shadow-sm hover:bg-gray-700 hover:border-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transform transition-all duration-150 active:scale-95">
                        <i data-lucide="rotate-cw" class="mr-2 h-4 w-4"></i>
                        ${t('Putar Semua ke Kanan')}
                    </button>
                </div>
            </div>
        </div>
        <div id="page-rotator" class="hidden grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 my-6"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Simpan Rotasi')}</button>
    `,

    'add-page-numbers': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Nomor Halaman')}</h2>
        <p class="mb-6 text-gray-400">${t('Tambahkan nomor halaman yang bisa diatur ke berkas PDF Anda.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="pagenum-options" class="hidden grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div>
                <label for="position" class="block mb-2 text-sm font-medium text-gray-300">${t('Posisi')}</label>
                <select id="position" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                    <option value="bottom-center">${t('Bawah Tengah')}</option>
                    <option value="bottom-left">${t('Bawah Kiri')}</option>
                    <option value="bottom-right">${t('Bawah Kanan')}</option>
                    <option value="top-center">${t('Atas Tengah')}</option>
                    <option value="top-left">${t('Atas Kiri')}</option>
                    <option value="top-right">${t('Atas Kanan')}</option>
                </select>
            </div>
            <div>
                <label for="font-size" class="block mb-2 text-sm font-medium text-gray-300">${t('Ukuran Font')}</label>
                <input type="number" id="font-size" value="12" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
            <div>
                <label for="number-format" class="block mb-2 text-sm font-medium text-gray-300">${t('Format')}</label>
                <select id="number-format" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                    <option value="default">1, 2, 3...</option>
                    <option value="page_x_of_y">${t('Halaman 1/N, 2/N...')}</option>
                </select>
            </div>
            <div>
                <label for="text-color" class="block mb-2 text-sm font-medium text-gray-300">${t('Warna Teks')}</label>
                <input type="color" id="text-color" value="#000000" class="w-full h-[42px] bg-gray-700 border border-gray-600 rounded-lg p-1 cursor-pointer">
            </div>
        </div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Tambah Nomor Halaman')}</button>
    `,
    'pdf-to-jpg': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('PDF ke JPG')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah setiap halaman PDF menjadi gambar JPG berkualitas tinggi.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="jpg-preview" class="hidden text-center mt-6">
            <p class="mb-4 text-white">${t('Ketuk "Unduh Semua sebagai ZIP" untuk mendapatkan gambar semua halaman.')}</p>
            <button id="process-btn" class="btn-gradient w-full mt-6">${t('Unduh Semua sebagai ZIP')}</button>
        </div>
    `,
    'jpg-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('JPG ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah satu atau beberapa gambar JPG menjadi satu berkas PDF.')}</p>
        ${createFileInputHTML({ multiple: true, accept: 'image/jpeg', showControls: true })}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Ubah ke PDF')}</button>
    `,
    'scan-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Pindai ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Gunakan kamera perangkat Anda untuk memindai dokumen dan menyimpannya sebagai PDF. Di komputer, ini akan membuka pemilih berkas.')}</p>
        ${createFileInputHTML({ accept: 'image/*' })}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Buat PDF dari Hasil Pindai')}</button>
    `,
compress: () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Kompres PDF')}</h2>
    <p class="mb-6 text-gray-400">${t('Perkecil ukuran berkas dengan memilih metode kompresi yang paling cocok untuk dokumen Anda.')}</p>
    ${createFileInputHTML()}
    <div id="file-display-area" class="mt-4 space-y-2"></div>
    <div id="compress-options" class="hidden mt-6 space-y-6">
        <div>
            <label for="compression-level" class="block mb-2 text-sm font-medium text-gray-300">${t('Tingkat Kompresi')}</label>
            <select id="compression-level" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 focus:ring-indigo-500 focus:border-indigo-500">
                <option value="balanced">${t('Seimbang (Disarankan)')}</option>
                <option value="high-quality">${t('Kualitas Tinggi (Berkas lebih besar)')}</option>
                <option value="small-size">${t('Ukuran Terkecil (Kualitas lebih rendah)')}</option>
                <option value="extreme">${t('Ekstrem (Kualitas sangat rendah)')}</option>
            </select>
        </div>

        <div>
            <label for="compression-algorithm" class="block mb-2 text-sm font-medium text-gray-300">${t('Algoritma Kompresi')}</label>
            <select id="compression-algorithm" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 focus:ring-indigo-500 focus:border-indigo-500">
                <option value="vector">${t('Vector (Untuk PDF yang banyak teks)')}</option>
                <option value="photon">${t('Photon (Untuk gambar & gambar kerja yang kompleks)')}</option>
            </select>
            <p class="mt-2 text-xs text-gray-400">
                ${t('Pilih \'Vector\' untuk PDF berbasis teks, atau \'Photon\' untuk dokumen hasil pindai dan gambar yang kompleks.')}
            </p>
        </div>

        <button id="process-btn" class="btn-gradient w-full mt-4" disabled>${t('Kompres PDF')}</button>
    </div>
`,
    'pdf-to-greyscale': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('PDF ke Greyscale')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah semua halaman PDF menjadi greyscale. Caranya dengan merender setiap halaman, menerapkan filter, lalu menyusun ulang PDF.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Ubah ke Greyscale')}</button>
    `,
    'pdf-to-zip': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Gabungkan PDF ke dalam ZIP')}</h2>
        <p class="mb-6 text-gray-400">${t('Pilih beberapa berkas PDF untuk diunduh bersama dalam satu arsip ZIP.')}</p>
        ${createFileInputHTML({ multiple: true, showControls: true })}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Buat Berkas ZIP')}</button>
    `,

'edit-metadata': () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Edit Metadata PDF')}</h2>
    <p class="mb-6 text-gray-400">${t('Ubah kolom metadata utama PDF Anda. Kosongkan kolom untuk menghapus isinya.')}</p>
    
    <div class="p-3 mb-6 bg-gray-900 border border-yellow-500/30 text-yellow-200/80 rounded-lg text-sm flex items-start gap-3">
        <i data-lucide="info" class="w-5 h-5 flex-shrink-0 mt-0.5"></i>
        <div>
            <strong class="font-semibold text-yellow-200">${t('Catatan Penting:')}</strong>
            ${t('Alat ini menggunakan pustaka <code class="bg-gray-700 px-1 rounded text-white">pdf-lib</code>, yang dapat memperbarui kolom <strong>Producer</strong>, <strong>CreationDate</strong>, dan <strong>ModDate</strong> karena perilaku bawaannya saat berkas dimuat. Untuk melihat metadata akhir berkas setelah diedit secara akurat, atau sekadar melihatnya, gunakan alat <strong>Lihat Metadata</strong> kami.')}
        </div>
    </div>

    ${createFileInputHTML()}
    
    <div id="metadata-form" class="hidden mt-6 space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label for="meta-title" class="block mb-2 text-sm font-medium text-gray-300">${t('Judul')}</label>
                <input type="text" id="meta-title" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
            <div>
                <label for="meta-author" class="block mb-2 text-sm font-medium text-gray-300">${t('Penulis')}</label>
                <input type="text" id="meta-author" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
            <div>
                <label for="meta-subject" class="block mb-2 text-sm font-medium text-gray-300">${t('Subjek')}</label>
                <input type="text" id="meta-subject" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
             <div>
                <label for="meta-keywords" class="block mb-2 text-sm font-medium text-gray-300">${t('Kata Kunci (pisahkan dengan koma)')}</label>
                <input type="text" id="meta-keywords" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
            <div>
                <label for="meta-creator" class="block mb-2 text-sm font-medium text-gray-300">${t('Aplikasi Pembuat')}</label>
                <input type="text" id="meta-creator" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
            <div>
                <label for="meta-producer" class="block mb-2 text-sm font-medium text-gray-300">${t('Aplikasi Produsen')}</label>
                <input type="text" id="meta-producer" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
             <div>
                <label for="meta-creation-date" class="block mb-2 text-sm font-medium text-gray-300">${t('Tanggal Dibuat')}</label>
                <input type="datetime-local" id="meta-creation-date" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
            <div>
                <label for="meta-mod-date" class="block mb-2 text-sm font-medium text-gray-300">${t('Tanggal Diubah')}</label>
                <input type="datetime-local" id="meta-mod-date" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
        </div>

        <div id="custom-metadata-container" class="space-y-3 pt-4 border-t border-gray-700">
             <h3 class="text-lg font-semibold text-white">${t('Kolom Kustom')}</h3>
             <p class="text-sm text-gray-400 -mt-2">${t('Catatan: Kolom kustom tidak didukung oleh semua aplikasi pembaca PDF.')}</p>
        </div>
        <button id="add-custom-meta-btn" class="btn border border-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2">
            <i data-lucide="plus"></i> ${t('Tambah Kolom Kustom')}
        </button>
        
    </div>

    <button id="process-btn" class="hidden btn-gradient w-full mt-6">${t('Perbarui Metadata & Unduh')}</button>
`,

    'remove-metadata': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Hapus Metadata PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Hapus seluruh metadata pengenal dari PDF Anda.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="hidden mt-6 btn-gradient w-full">${t('Hapus Metadata & Unduh')}</button>
    `,
    flatten: () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Ratakan PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Jadikan kolom formulir PDF tidak dapat diubah dengan meratakannya.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="hidden mt-6 btn-gradient w-full">${t('Ratakan PDF')}</button>
    `,
    'pdf-to-png': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('PDF ke PNG')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah setiap halaman PDF menjadi gambar PNG berkualitas tinggi.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="png-preview" class="hidden text-center mt-6">
            <p class="mb-4 text-white">${t('Berkas Anda sudah siap. Ketuk tombol untuk mengunduh berkas ZIP berisi semua gambar PNG.')}</p>
            <button id="process-btn" class="btn-gradient w-full">${t('Unduh Semua sebagai ZIP')}</button>
        </div>
    `,
    'png-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('PNG ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah satu atau beberapa gambar PNG menjadi satu berkas PDF.')}</p>
        ${createFileInputHTML({ multiple: true, accept: 'image/png', showControls: true })}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Ubah ke PDF')}</button>
    `,
    'pdf-to-webp': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('PDF ke WebP')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah setiap halaman PDF menjadi gambar WebP modern.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="webp-preview" class="hidden text-center mt-6">
            <p class="mb-4 text-white">${t('Berkas Anda sudah siap. Ketuk tombol untuk mengunduh berkas ZIP berisi semua gambar WebP.')}</p>
            <button id="process-btn" class="btn-gradient w-full">${t('Unduh Semua sebagai ZIP')}</button>
        </div>
    `,
    'webp-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('WebP ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah satu atau beberapa gambar WebP menjadi satu berkas PDF.')}</p>
        ${createFileInputHTML({ multiple: true, accept: 'image/webp', showControls: true })}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Ubah ke PDF')}</button>
    `,
    edit: () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('PDF Studio')}</h2>
        <p class="mb-6 text-gray-400">${t('Ruang kerja PDF serba guna untuk memberi anotasi, menggambar, menyorot, menyensor, menambah komentar dan bentuk, mengambil tangkapan layar, serta melihat PDF.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="embed-pdf-wrapper" class="hidden mt-6 w-full h-[75vh] border border-gray-600 rounded-lg">
            <div id="embed-pdf-container" class="w-full h-full"></div>
        </div>
    `,
    'delete-pages': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Hapus Halaman')}</h2>
        <p class="mb-6 text-gray-400">${t('Hapus halaman atau rentang halaman tertentu dari berkas PDF Anda.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="delete-options" class="hidden mt-6">
            <p class="mb-2 font-medium text-white">${t('Total halaman:')} <span id="total-pages"></span></p>
            <label for="pages-to-delete" class="block mb-2 text-sm font-medium text-gray-300">${t('Masukkan halaman yang akan dihapus (mis. 2, 4-6, 9):')}</label>
            <input type="text" id="pages-to-delete" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 mb-6" placeholder="${t('mis. 2, 4-6, 9')}">
            <button id="process-btn" class="btn-gradient w-full">${t('Hapus Halaman & Unduh')}</button>
        </div>
    `,
    'add-blank-page': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Halaman Kosong')}</h2>
        <p class="mb-6 text-gray-400">${t('Sisipkan halaman kosong baru pada posisi tertentu di dokumen Anda.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="blank-page-options" class="hidden mt-6">
            <p class="mb-2 font-medium text-white">${t('Total halaman:')} <span id="total-pages"></span></p>
            <label for="page-number" class="block mb-2 text-sm font-medium text-gray-300">${t('Sisipkan halaman kosong setelah halaman nomor:')}</label>
            <input type="number" id="page-number" min="0" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 mb-6" placeholder="${t('Masukkan 0 untuk menambah di awal')}">
            <button id="process-btn" class="btn-gradient w-full">${t('Tambah Halaman & Unduh')}</button>
        </div>
    `,
    'extract-pages': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Ekstrak Halaman')}</h2>
        <p class="mb-6 text-gray-400">${t('Ekstrak halaman tertentu dari PDF menjadi berkas terpisah. Berkas akan diunduh dalam arsip ZIP.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="extract-options" class="hidden mt-6">
            <p class="mb-2 font-medium text-white">${t('Total halaman:')} <span id="total-pages"></span></p>
            <label for="pages-to-extract" class="block mb-2 text-sm font-medium text-gray-300">${t('Masukkan halaman yang akan diekstrak (mis. 2, 4-6, 9):')}</label>
            <input type="text" id="pages-to-extract" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 mb-6" placeholder="${t('mis. 2, 4-6, 9')}">
            <button id="process-btn" class="btn-gradient w-full">${t('Ekstrak & Unduh ZIP')}</button>
        </div>
    `,

'add-watermark': () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Watermark')}</h2>
    <p class="mb-6 text-gray-400">${t('Pasang watermark teks atau gambar pada setiap halaman dokumen PDF Anda.')}</p>
    ${createFileInputHTML()}
    <div id="file-display-area" class="mt-4 space-y-2"></div>

    <div id="watermark-options" class="hidden mt-6 space-y-4">
        <div class="flex gap-4 p-2 rounded-lg bg-gray-900">
            <label class="flex-1 flex items-center justify-center gap-2 p-3 rounded-md hover:bg-gray-700 cursor-pointer has-[:checked]:bg-indigo-600">
                <input type="radio" name="watermark-type" value="text" checked class="hidden">
                <span class="font-semibold text-white">${t('Teks')}</span>
            </label>
            <label class="flex-1 flex items-center justify-center gap-2 p-3 rounded-md hover:bg-gray-700 cursor-pointer has-[:checked]:bg-indigo-600">
                <input type="radio" name="watermark-type" value="image" class="hidden">
                <span class="font-semibold text-white">${t('Gambar')}</span>
            </label>
        </div>

        <div id="text-watermark-options">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label for="watermark-text" class="block mb-2 text-sm font-medium text-gray-300">${t('Teks Watermark')}</label>
                    <input type="text" id="watermark-text" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5" placeholder="${t('mis. RAHASIA')}">
                </div>
                <div>
                    <label for="font-size" class="block mb-2 text-sm font-medium text-gray-300">${t('Ukuran Font')}</label>
                    <input type="number" id="font-size" value="72" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                </div>
            </div>
             <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div>
                    <label for="text-color" class="block mb-2 text-sm font-medium text-gray-300">${t('Warna Teks')}</label>
                    <input type="color" id="text-color" value="#000000" class="w-full h-[42px] bg-gray-700 border border-gray-600 rounded-lg p-1 cursor-pointer">
                </div>
                <div>
                    <label for="opacity-text" class="block mb-2 text-sm font-medium text-gray-300">${t('Transparansi (')}<span id="opacity-value-text">0.3</span>)</label>
                    <input type="range" id="opacity-text" value="0.3" min="0" max="1" step="0.1" class="w-full">
                </div>
            </div>
            <div class="mt-4">
                <label for="angle-text" class="block mb-2 text-sm font-medium text-gray-300">${t('Sudut (')}<span id="angle-value-text">0</span>°)</label>
                <input type="range" id="angle-text" value="0" min="-180" max="180" step="1" class="w-full">
            </div>
        </div>

        <div id="image-watermark-options" class="hidden space-y-4">
            <div>
                <label for="image-watermark-input" class="block mb-2 text-sm font-medium text-gray-300">${t('Pilih Gambar Watermark')}</label>
                <input type="file" id="image-watermark-input" accept="image/png, image/jpeg" class="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-700">
            </div>
            <div>
                <label for="opacity-image" class="block mb-2 text-sm font-medium text-gray-300">${t('Transparansi (')}<span id="opacity-value-image">0.3</span>)</label>
                <input type="range" id="opacity-image" value="0.3" min="0" max="1" step="0.1" class="w-full">
            </div>
            <div>
                <label for="angle-image" class="block mb-2 text-sm font-medium text-gray-300">${t('Sudut (')}<span id="angle-value-image">0</span>°)</label>
                <input type="range" id="angle-image" value="0" min="-180" max="180" step="1" class="w-full">
            </div>
        </div>

    </div>
    <button id="process-btn" class="hidden btn-gradient w-full mt-6">${t('Pasang Watermark & Unduh')}</button>
`,


'add-header-footer': () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Header & Footer')}</h2>
    <p class="mb-6 text-gray-400">${t('Tambahkan teks kustom di margin atas dan bawah setiap halaman.')}</p>
    ${createFileInputHTML()}
    <div id="file-display-area" class="mt-4 space-y-2"></div>
    <div id="header-footer-options" class="hidden mt-6 space-y-4">
        
        <div class="p-4 bg-gray-900 border border-gray-700 rounded-lg">
            <h3 class="text-lg font-semibold text-white mb-3">${t('Opsi Format')}</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                    <label for="page-range" class="block mb-2 text-sm font-medium text-gray-300">${t('Rentang Halaman (opsional)')}</label>
                    <input type="text" id="page-range" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5" placeholder="${t('mis. 1-3, 5')}">
                    <p class="text-xs text-gray-400 mt-1">${t('Total halaman:')} <span id="total-pages">0</span></p>
                </div>
                <div>
                    <label for="font-size" class="block mb-2 text-sm font-medium text-gray-300">${t('Ukuran Font')}</label>
                    <input type="number" id="font-size" value="10" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                </div>
                <div>
                    <label for="font-color" class="block mb-2 text-sm font-medium text-gray-300">${t('Warna Font')}</label>
                    <input type="color" id="font-color" value="#000000" class="w-full h-[42px] bg-gray-700 border border-gray-600 rounded-lg p-1 cursor-pointer">
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
                <label for="header-left" class="block mb-2 text-sm font-medium text-gray-300">${t('Header Kiri')}</label>
                <input type="text" id="header-left" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
            <div>
                <label for="header-center" class="block mb-2 text-sm font-medium text-gray-300">${t('Header Tengah')}</label>
                <input type="text" id="header-center" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
            <div>
                <label for="header-right" class="block mb-2 text-sm font-medium text-gray-300">${t('Header Kanan')}</label>
                <input type="text" id="header-right" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
                <label for="footer-left" class="block mb-2 text-sm font-medium text-gray-300">${t('Footer Kiri')}</label>
                <input type="text" id="footer-left" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
            <div>
                <label for="footer-center" class="block mb-2 text-sm font-medium text-gray-300">${t('Footer Tengah')}</label>
                <input type="text" id="footer-center" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
            <div>
                <label for="footer-right" class="block mb-2 text-sm font-medium text-gray-300">${t('Footer Kanan')}</label>
                <input type="text" id="footer-right" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
        </div>
    </div>
    <button id="process-btn" class="hidden btn-gradient w-full mt-6">${t('Terapkan Header & Footer')}</button>
`,


    'image-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Gambar ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Gabungkan beberapa gambar menjadi satu PDF. Tarik dan lepas untuk mengubah urutan.')}</p>
        ${createFileInputHTML({ multiple: true, accept: 'image/jpeg,image/png,image/webp', showControls: true })}
        <ul id="image-list" class="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4"></ul>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Ubah ke PDF')}</button>
    `,

'change-permissions': () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Ubah Izin Akses PDF')}</h2>
    <p class="mb-6 text-gray-400">${t('Buka kunci PDF lalu simpan ulang dengan password dan izin akses yang baru.')}</p>
    ${createFileInputHTML()}
    <div id="file-display-area" class="mt-4 space-y-2"></div>
    <div id="permissions-options" class="hidden mt-6 space-y-4">
        <div>
            <label for="current-password" class="block mb-2 text-sm font-medium text-gray-300">${t('Password Saat Ini (untuk membuka kunci)')}</label>
            <input type="password" id="current-password" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5" placeholder="${t('Masukkan password saat ini untuk membuka berkas')}">
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label for="new-user-password" class="block mb-2 text-sm font-medium text-gray-300">${t('Password Pengguna Baru (opsional)')}</label>
                <input type="password" id="new-user-password" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5" placeholder="${t('Password untuk membuka berkas')}">
            </div>
            <div>
                <label for="new-owner-password" class="block mb-2 text-sm font-medium text-gray-300">${t('Password Pemilik Baru (opsional)')}</label>
                <input type="password" id="new-owner-password" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5" placeholder="${t('Password admin untuk mengatur izin')}">
            </div>
        </div>

        <div class="p-4 bg-gray-900 border border-blue-500/30 text-blue-200 rounded-lg">
            <h3 class="font-semibold text-base mb-2">${t('Cara Kerja Password')}</h3>
            <ul class="list-disc list-inside text-sm text-gray-400 space-y-1">
                <li><strong>${t('Password pengguna')}</strong> ${t('diperlukan untuk membuka PDF.')}</li>
                <li><strong>${t('Password pemilik')}</strong> ${t('adalah kunci admin yang mengabaikan semua pembatasan izin.')}</li>
                <li>${t('Kosongkan keduanya untuk membuat PDF tanpa perlindungan.')}</li>
                <li>${t('Atur password pemilik agar izin yang Anda pilih di bawah berlaku.')}</li>
            </ul>
        </div>
        
        <fieldset class="border border-gray-600 p-4 rounded-lg">
            <legend class="px-2 text-sm font-medium text-gray-300">${t('Izinkan pengguna untuk:')}</legend>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <label class="flex items-center gap-2"><input type="checkbox" id="allow-printing" checked class="checkbox-style"> ${t('Mencetak dokumen')}</label>
                <label class="flex items-center gap-2"><input type="checkbox" id="allow-copying" checked class="checkbox-style"> ${t('Menyalin konten')}</label>
                <label class="flex items-center gap-2"><input type="checkbox" id="allow-modifying" checked class="checkbox-style"> ${t('Mengubah dokumen')}</label>
                <label class="flex items-center gap-2"><input type="checkbox" id="allow-annotating" checked class="checkbox-style"> ${t('Memberi anotasi & komentar')}</label>
                <label class="flex items-center gap-2"><input type="checkbox" id="allow-filling-forms" checked class="checkbox-style"> ${t('Mengisi formulir')}</label>
                <label class="flex items-center gap-2"><input type="checkbox" id="allow-content-accessibility" checked class="checkbox-style"> ${t('Mengaktifkan aksesibilitas konten')}</label>
                <label class="flex items-center gap-2"><input type="checkbox" id="allow-document-assembly" checked class="checkbox-style"> ${t('Menyusun dokumen')}</label>
            </div>
        </fieldset>
    </div>
    <button id="process-btn" class="hidden btn-gradient w-full mt-6">${t('Simpan Izin Akses Baru')}</button>
`,


    'pdf-to-markdown': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('PDF ke Markdown')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah isi teks PDF menjadi berkas Markdown yang terstruktur.')}</p>
        ${createFileInputHTML({ accept: '.pdf' })}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div class="hidden mt-4 p-3 bg-gray-900 border border-yellow-500/30 text-yellow-200 rounded-lg" id="quality-note">
            <p class="text-sm text-gray-400"><b>${t('Catatan:')}</b> ${t('Konversi ini berfokus pada teks. Tabel dan gambar tidak akan disertakan.')}</p>
        </div>
        <button id="process-btn" class="hidden btn-gradient w-full mt-6">${t('Ubah ke Markdown')}</button>
    `,
    'txt-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Teks ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Ketik atau tempel teks Anda di bawah, lalu ubah menjadi PDF dengan format sesuai keinginan.')}</p>
        <textarea id="text-input" rows="12" class="w-full bg-gray-900 border border-gray-600 text-gray-300 rounded-lg p-2.5 font-sans" placeholder="${t('Mulai mengetik di sini...')}"></textarea>
        <div class="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
                <label for="font-family" class="block mb-2 text-sm font-medium text-gray-300">${t('Jenis Font')}</label>
                <select id="font-family" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                    <option value="Helvetica">${t('Helvetica')}</option>
                    <option value="TimesRoman">${t('Times New Roman')}</option>
                    <option value="Courier">${t('Courier')}</option>
                </select>
            </div>
            <div>
                <label for="font-size" class="block mb-2 text-sm font-medium text-gray-300">${t('Ukuran Font')}</label>
                <input type="number" id="font-size" value="12" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
            </div>
            <div>
                <label for="page-size" class="block mb-2 text-sm font-medium text-gray-300">${t('Ukuran Halaman')}</label>
                <select id="page-size" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                    <option value="A4">A4</option>
                    <option value="Letter">${t('Letter')}</option>
                </select>
            </div>
            <div>
                <label for="text-color" class="block mb-2 text-sm font-medium text-gray-300">${t('Warna Teks')}</label>
                <input type="color" id="text-color" value="#000000" class="w-full h-[42px] bg-gray-700 border border-gray-600 rounded-lg p-1 cursor-pointer">
            </div>
        </div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Buat PDF')}</button>
    `,
    'invert-colors': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Balik Warna PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah PDF Anda menjadi "mode gelap" dengan membalik warnanya. Hasil terbaik didapat pada dokumen teks dan gambar sederhana.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="hidden btn-gradient w-full mt-6">${t('Balik Warna & Unduh')}</button>
    `,
    'view-metadata': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Lihat Metadata PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Pilih PDF untuk melihat properti internalnya, seperti judul, penulis, dan tanggal dibuat.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="metadata-results" class="hidden mt-6 p-4 bg-gray-900 border border-gray-700 rounded-lg"></div>
    `,
    'reverse-pages': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Balik Urutan Halaman PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Balik urutan semua halaman dokumen sehingga halaman terakhir menjadi yang pertama.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="hidden btn-gradient w-full mt-6">${t('Balik Urutan & Unduh')}</button>
    `,
    'md-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Markdown ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Tulis dalam Markdown, pilih opsi format, lalu dapatkan PDF multi-halaman berkualitas tinggi.')}</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
                <label for="page-format" class="block mb-2 text-sm font-medium text-gray-300">${t('Format Halaman')}</label>
                <select id="page-format" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                    <option value="a4">A4</option>
                    <option value="letter">Letter</option>
                </select>
            </div>
            <div>
                <label for="orientation" class="block mb-2 text-sm font-medium text-gray-300">${t('Orientasi')}</label>
                <select id="orientation" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                    <option value="portrait">${t('Potret')}</option>
                    <option value="landscape">${t('Lanskap')}</option>
                </select>
            </div>
            <div>
                <label for="margin-size" class="block mb-2 text-sm font-medium text-gray-300">${t('Ukuran Margin')}</label>
                <select id="margin-size" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                    <option value="normal">${t('Normal')}</option>
                    <option value="narrow">${t('Sempit')}</option>
                    <option value="wide">${t('Lebar')}</option>
                </select>
            </div>
        </div>
        <div class="h-[50vh]">
            <label for="md-input" class="block mb-2 text-sm font-medium text-gray-300">${t('Editor Markdown')}</label>
            <textarea id="md-input" class="w-full h-full bg-gray-900 border border-gray-600 text-gray-300 rounded-lg p-3 font-mono resize-none" placeholder="${t('# Selamat datang di Markdown...')}"></textarea>
        </div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Buat PDF dari Markdown')}</button>
    `,
    'svg-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('SVG ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah satu atau beberapa gambar vektor SVG menjadi satu berkas PDF.')}</p>
        ${createFileInputHTML({ multiple: true, accept: 'image/svg+xml', showControls: true })}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Ubah ke PDF')}</button>
    `,
    'bmp-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('BMP ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah satu atau beberapa gambar BMP menjadi satu berkas PDF.')}</p>
        ${createFileInputHTML({ multiple: true, accept: 'image/bmp', showControls: true })}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Ubah ke PDF')}</button>
    `,
    'heic-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('HEIC ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah satu atau beberapa gambar HEIC (High Efficiency) dari iPhone atau kamera Anda menjadi satu berkas PDF.')}</p>
        ${createFileInputHTML({ multiple: true, accept: '.heic,.heif', showControls: true })}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Ubah ke PDF')}</button>
    `,
    'tiff-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('TIFF ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah satu atau beberapa gambar TIFF (satu atau banyak halaman) menjadi satu berkas PDF.')}</p>
        ${createFileInputHTML({ multiple: true, accept: 'image/tiff', showControls: true })}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Ubah ke PDF')}</button>
    `,
    'pdf-to-bmp': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('PDF ke BMP')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah setiap halaman PDF menjadi gambar BMP. Berkas akan diunduh dalam arsip ZIP.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Ubah ke BMP & Unduh ZIP')}</button>
    `,
    'pdf-to-tiff': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('PDF ke TIFF')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah setiap halaman PDF menjadi gambar TIFF berkualitas tinggi. Berkas akan diunduh dalam arsip ZIP.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Ubah ke TIFF & Unduh ZIP')}</button>
    `,

    'split-in-half': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Bagi Halaman Menjadi Dua')}</h2>
        <p class="mb-6 text-gray-400">${t('Pilih cara untuk membagi setiap halaman dokumen Anda menjadi dua halaman terpisah.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>

        <div id="split-half-options" class="hidden mt-6">
            <label for="split-type" class="block mb-2 text-sm font-medium text-gray-300">${t('Pilih Jenis Pembagian')}</label>
            <select id="split-type" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 mb-6">
                <option value="vertical">${t('Bagi Vertikal (separuh kiri & kanan)')}</option>
                <option value="horizontal">${t('Bagi Horizontal (separuh atas & bawah)')}</option>
            </select>

            <button id="process-btn" class="btn-gradient w-full mt-6">${t('Pisah PDF')}</button>
        </div>
    `,
    'page-dimensions': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Dimensi Halaman')}</h2>
        <p class="mb-6 text-gray-400">${t('Pilih PDF untuk melihat dimensi yang tepat, ukuran standar, dan orientasi setiap halaman.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>

        <div id="dimensions-results" class="hidden mt-6">
            <div class="flex justify-end mb-4">
                <label for="units-select" class="text-sm font-medium text-gray-300 self-center mr-3">${t('Satuan Tampilan:')}</label>
                <select id="units-select" class="bg-gray-700 border border-gray-600 text-white rounded-lg p-2">
                    <option value="pt" selected>${t('Poin (pt)')}</option>
                    <option value="in">${t('Inci (in)')}</option>
                    <option value="mm">${t('Milimeter (mm)')}</option>
                    <option value="px">${t('Piksel (pada 96 DPI)')}</option>
                </select>
            </div>
            <div class="overflow-x-auto rounded-lg border border-gray-700">
                <table class="min-w-full divide-y divide-gray-700 text-sm text-left">
                    <thead class="bg-gray-900">
                        <tr>
                            <th class="px-4 py-3 font-medium text-white">${t('Halaman #')}</th>
                            <th class="px-4 py-3 font-medium text-white">${t('Dimensi (L x T)')}</th>
                            <th class="px-4 py-3 font-medium text-white">${t('Ukuran Standar')}</th>
                            <th class="px-4 py-3 font-medium text-white">${t('Orientasi')}</th>
                        </tr>
                    </thead>
                    <tbody id="dimensions-table-body" class="divide-y divide-gray-700">
                        </tbody>
                </table>
            </div>
        </div>
    `,

    'n-up': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Susunan Halaman N-Up')}</h2>
        <p class="mb-6 text-gray-400">${t('Gabungkan beberapa halaman PDF ke dalam satu lembar. Cocok untuk membuat buklet atau lembar contoh.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>

        <div id="n-up-options" class="hidden mt-6 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label for="pages-per-sheet" class="block mb-2 text-sm font-medium text-gray-300">${t('Halaman per Lembar')}</label>
                    <select id="pages-per-sheet" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                        <option value="2">${t('2-Up')}</option>
                        <option value="4" selected>${t('4-Up (2x2)')}</option>
                        <option value="9">${t('9-Up (3x3)')}</option>
                        <option value="16">${t('16-Up (4x4)')}</option>
                    </select>
                </div>
                <div>
                    <label for="output-page-size" class="block mb-2 text-sm font-medium text-gray-300">${t('Ukuran Halaman Hasil')}</label>
                    <select id="output-page-size" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                        <option value="Letter">${t('Letter (8.5 x 11 in)')}</option>
                        <option value="Legal">${t('Legal (8.5 x 14 in)')}</option>
                        <option value="Tabloid">${t('Tabloid (11 x 17 in)')}</option>
                        <option value="A4" selected>${t('A4 (210 x 297 mm)')}</option>
                        <option value="A3">${t('A3 (297 x 420 mm)')}</option>
                    </select>
                </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div>
                    <label for="output-orientation" class="block mb-2 text-sm font-medium text-gray-300">${t('Orientasi Hasil')}</label>
                    <select id="output-orientation" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                        <option value="auto" selected>${t('Otomatis')}</option>
                        <option value="portrait">${t('Potret')}</option>
                        <option value="landscape">${t('Lanskap')}</option>
                    </select>
                </div>
                <div class="flex items-end pb-1">
                     <label class="flex items-center gap-2 text-sm font-medium text-gray-300">
                        <input type="checkbox" id="add-margins" checked class="w-4 h-4 rounded text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                        ${t('Tambahkan Margin & Jarak Antarhalaman')}
                    </label>
                </div>
            </div>

            <div class="border-t border-gray-700 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="flex items-center">
                     <label class="flex items-center gap-2 text-sm font-medium text-gray-300">
                        <input type="checkbox" id="add-border" class="w-4 h-4 rounded text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                        ${t('Gambar Bingkai di Sekeliling Setiap Halaman')}
                    </label>
                </div>
                 <div id="border-color-wrapper" class="hidden">
                    <label for="border-color" class="block mb-2 text-sm font-medium text-gray-300">${t('Warna Bingkai')}</label>
                     <input type="color" id="border-color" value="#000000" class="w-full h-[42px] bg-gray-700 border border-gray-600 rounded-lg p-1 cursor-pointer">
                </div>
            </div>

            <button id="process-btn" class="btn-gradient w-full mt-6">${t('Buat PDF N-Up')}</button>
        </div>
    `,

    'duplicate-organize': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Pengelola Halaman')}</h2>
        <p class="mb-6 text-gray-400">${t('Tarik halaman untuk menyusun ulang urutannya. Gunakan ikon')} <i data-lucide="copy-plus" class="inline-block w-4 h-4 text-green-400"></i> ${t('untuk menggandakan halaman atau ikon')} <i data-lucide="x-circle" class="inline-block w-4 h-4 text-red-400"></i> ${t('untuk menghapusnya.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>

        <div id="page-manager-options" class="hidden mt-6">
             <div id="page-grid" class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 my-6">
                </div>
             <button id="process-btn" class="btn-gradient w-full mt-6">${t('Simpan PDF Baru')}</button>
        </div>
    `,

    'combine-single-page': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Gabung Menjadi Satu Halaman')}</h2>
        <p class="mb-6 text-gray-400">${t('Sambung semua halaman PDF Anda secara vertikal menjadi satu halaman panjang yang bisa digulir.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>

        <div id="combine-options" class="hidden mt-6 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label for="page-spacing" class="block mb-2 text-sm font-medium text-gray-300">${t('Jarak Antarhalaman (dalam poin)')}</label>
                    <input type="number" id="page-spacing" value="18" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                </div>
                <div>
                    <label for="background-color" class="block mb-2 text-sm font-medium text-gray-300">${t('Warna Latar')}</label>
                    <input type="color" id="background-color" value="#FFFFFF" class="w-full h-[42px] bg-gray-700 border border-gray-600 rounded-lg p-1 cursor-pointer">
                </div>
            </div>
            <div>
                <label class="flex items-center gap-2 text-sm font-medium text-gray-300">
                    <input type="checkbox" id="add-separator" class="w-4 h-4 rounded text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                    ${t('Gambar garis pemisah antarhalaman')}
                </label>
            </div>
            <button id="process-btn" class="btn-gradient w-full mt-6">${t('Gabung Halaman')}</button>
        </div>
    `,

    'fix-dimensions': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Samakan Ukuran Halaman')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah semua halaman PDF Anda ke ukuran yang seragam. Pilih format standar atau tentukan dimensi sendiri.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>

        <div id="fix-dimensions-options" class="hidden mt-6 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label for="target-size" class="block mb-2 text-sm font-medium text-gray-300">${t('Ukuran Tujuan')}</label>
                    <select id="target-size" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                        <option value="A4" selected>A4</option>
                        <option value="Letter">${t('Letter')}</option>
                        <option value="Legal">${t('Legal')}</option>
                        <option value="Tabloid">${t('Tabloid')}</option>
                        <option value="A3">A3</option>
                        <option value="A5">A5</option>
                        <option value="Custom">${t('Ukuran Kustom...')}</option>
                    </select>
                </div>
                <div>
                    <label for="orientation" class="block mb-2 text-sm font-medium text-gray-300">${t('Orientasi')}</label>
                    <select id="orientation" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                        <option value="portrait" selected>${t('Potret')}</option>
                        <option value="landscape">${t('Lanskap')}</option>
                    </select>
                </div>
            </div>

            <div id="custom-size-wrapper" class="hidden p-4 rounded-lg bg-gray-900 border border-gray-700 grid grid-cols-3 gap-3">
                <div>
                    <label for="custom-width" class="block mb-2 text-xs font-medium text-gray-300">${t('Lebar')}</label>
                    <input type="number" id="custom-width" value="8.5" class="w-full bg-gray-700 border-gray-600 text-white rounded-lg p-2">
                </div>
                <div>
                    <label for="custom-height" class="block mb-2 text-xs font-medium text-gray-300">${t('Tinggi')}</label>
                    <input type="number" id="custom-height" value="11" class="w-full bg-gray-700 border-gray-600 text-white rounded-lg p-2">
                </div>
                <div>
                    <label for="custom-units" class="block mb-2 text-xs font-medium text-gray-300">${t('Satuan')}</label>
                    <select id="custom-units" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2">
                        <option value="in">${t('Inci')}</option>
                        <option value="mm">${t('Milimeter')}</option>
                    </select>
                </div>
            </div>

            <div>
                <label class="block mb-2 text-sm font-medium text-gray-300">${t('Metode Penskalaan Konten')}</label>
                <div class="flex gap-4 p-2 rounded-lg bg-gray-900">
                    <label class="flex-1 flex items-center gap-2 p-3 rounded-md hover:bg-gray-700 cursor-pointer">
                        <input type="radio" name="scaling-mode" value="fit" checked class="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                        <div>
                            <span class="font-semibold text-white">${t('Sesuaikan')}</span>
                            <p class="text-xs text-gray-400">${t('Semua konten tetap utuh, mungkin muncul bilah putih.')}</p>
                        </div>
                    </label>
                    <label class="flex-1 flex items-center gap-2 p-3 rounded-md hover:bg-gray-700 cursor-pointer">
                        <input type="radio" name="scaling-mode" value="fill" class="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                         <div>
                            <span class="font-semibold text-white">${t('Penuhi')}</span>
                            <p class="text-xs text-gray-400">${t('Menutupi seluruh halaman, sebagian konten mungkin terpotong.')}</p>
                        </div>
                    </label>
                </div>
            </div>

             <div>
                <label for="background-color" class="block mb-2 text-sm font-medium text-gray-300">${t('Warna Latar (untuk mode \'Sesuaikan\')')}</label>
                <input type="color" id="background-color" value="#FFFFFF" class="w-full h-[42px] bg-gray-700 border border-gray-600 rounded-lg p-1 cursor-pointer">
            </div>

            <button id="process-btn" class="btn-gradient w-full mt-6">${t('Samakan Ukuran Halaman')}</button>
        </div>
    `,

    'change-background-color': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Ubah Warna Latar')}</h2>
        <p class="mb-6 text-gray-400">${t('Pilih warna latar baru untuk setiap halaman PDF Anda.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="change-background-color-options" class="hidden mt-6">
            <label for="background-color" class="block mb-2 text-sm font-medium text-gray-300">${t('Pilih Warna Latar')}</label>
            <input type="color" id="background-color" value="#FFFFFF" class="w-full h-[42px] bg-gray-700 border border-gray-600 rounded-lg p-1 cursor-pointer">
            <button id="process-btn" class="btn-gradient w-full mt-6">${t('Terapkan Warna & Unduh')}</button>
        </div>
    `,

    'change-text-color': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Ubah Warna Teks')}</h2>
        <p class="mb-6 text-gray-400">${t('Ubah warna teks gelap pada PDF Anda. Proses ini mengubah halaman menjadi gambar, sehingga teks tidak dapat dipilih pada berkas hasil.')}</p>
        ${createFileInputHTML()}
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <div id="text-color-options" class="hidden mt-6 space-y-4">
            <div>
                <label for="text-color-input" class="block mb-2 text-sm font-medium text-gray-300">${t('Pilih Warna Teks')}</label>
                <input type="color" id="text-color-input" value="#FF0000" class="w-full h-[42px] bg-gray-700 border border-gray-600 rounded-lg p-1 cursor-pointer">
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div class="text-center">
                    <h3 class="font-semibold text-white mb-2">${t('Asli')}</h3>
                    <canvas id="original-canvas" class="w-full h-auto rounded-lg border-2 border-gray-600"></canvas>
                </div>
                <div class="text-center">
                    <h3 class="font-semibold text-white mb-2">${t('Pratinjau')}</h3>
                    <canvas id="text-color-canvas" class="w-full h-auto rounded-lg border-2 border-gray-600"></canvas>
                </div>
            </div>
            <button id="process-btn" class="btn-gradient w-full mt-6">${t('Terapkan Warna & Unduh')}</button>
        </div>
    `,

    'compare-pdfs': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Bandingkan PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Pilih dua berkas untuk dibandingkan secara visual, dengan tampilan tumpukan atau berdampingan.')}</p>
        
        <div id="compare-upload-area" class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div id="drop-zone-1" class="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer bg-gray-900 hover:bg-gray-700">
                <div id="file-display-1" class="flex flex-col items-center justify-center pt-5 pb-6">
                    <i data-lucide="file-scan" class="w-10 h-10 mb-3 text-gray-400"></i>
                    <p class="mb-2 text-sm text-gray-400"><span class="font-semibold">${t('Pilih PDF Asli')}</span></p>
                </div>
                <input id="file-input-1" type="file" class="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer" accept="application/pdf">
            </div>
            <div id="drop-zone-2" class="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer bg-gray-900 hover:bg-gray-700">
                <div id="file-display-2" class="flex flex-col items-center justify-center pt-5 pb-6">
                    <i data-lucide="file-diff" class="w-10 h-10 mb-3 text-gray-400"></i>
                    <p class="mb-2 text-sm text-gray-400"><span class="font-semibold">${t('Pilih PDF Revisi')}</span></p>
                </div>
                <input id="file-input-2" type="file" class="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer" accept="application/pdf">
            </div>
        </div>

        <div id="compare-viewer" class="hidden mt-6">
            <div class="flex flex-wrap items-center justify-center gap-4 mb-4 p-3 bg-gray-900 rounded-lg border border-gray-700">
                <button id="prev-page-compare" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50"><i data-lucide="chevron-left"></i></button>
                <span class="text-white font-medium">${t('Halaman')} <span id="current-page-display-compare">1</span> ${t('dari')} <span id="total-pages-display-compare">1</span></span>
                <button id="next-page-compare" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50"><i data-lucide="chevron-right"></i></button>
                <div class="border-l border-gray-600 h-6 mx-2"></div>
                <div class="bg-gray-700 p-1 rounded-md flex gap-1">
                    <button id="view-mode-overlay" class="btn bg-indigo-600 px-3 py-1 rounded text-sm font-semibold">${t('Tumpuk')}</button>
                    <button id="view-mode-side" class="btn px-3 py-1 rounded text-sm font-semibold">${t('Berdampingan')}</button>
                </div>
                <div class="border-l border-gray-600 h-6 mx-2"></div>
                <div id="overlay-controls" class="flex items-center gap-2">
                    <button id="flicker-btn" class="btn bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-md text-sm font-semibold">${t('Kedip')}</button>
                    <label for="opacity-slider" class="text-sm font-medium text-gray-300">${t('Transparansi:')}</label>
                    <input type="range" id="opacity-slider" min="0" max="1" step="0.05" value="0.5" class="w-24">
                </div>
                <div id="side-by-side-controls" class="hidden flex items-center gap-2">
                    <label class="flex items-center gap-2 text-sm font-medium text-gray-300 cursor-pointer">
                        <input type="checkbox" id="sync-scroll-toggle" checked class="w-4 h-4 rounded text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                        ${t('Sinkronkan Gulir')}
                    </label>
                </div>
            </div>
            <div id="compare-viewer-wrapper" class="compare-viewer-wrapper overlay-mode">
                <div id="panel-1" class="pdf-panel"><canvas id="canvas-compare-1"></canvas></div>
                <div id="panel-2" class="pdf-panel"><canvas id="canvas-compare-2"></canvas></div>
            </div>
        </div>
    `,

    'ocr-pdf': () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('OCR PDF')}</h2>
    <p class="mb-6 text-gray-400">${t('Ubah PDF hasil pindai menjadi dokumen yang dapat dicari. Pilih satu atau beberapa bahasa yang ada di berkas Anda untuk hasil terbaik.')}</p>
    ${createFileInputHTML()}
    <div id="file-display-area" class="mt-4 space-y-2"></div>
    
    <div id="ocr-options" class="hidden mt-6 space-y-4">
        <div>
            <label class="block mb-2 text-sm font-medium text-gray-300">${t('Bahasa dalam Dokumen')}</label>
            <div class="relative">
                <input type="text" id="lang-search" class="w-full bg-gray-900 border border-gray-600 text-white rounded-lg p-2.5 mb-2" placeholder="${t('Cari bahasa...')}">
                <div id="lang-list" class="max-h-48 overflow-y-auto border border-gray-600 rounded-lg p-2 bg-gray-900">
                    ${Object.entries(tesseractLanguages).map(([code, name]) => `
                        <label class="flex items-center gap-2 p-2 rounded-md hover:bg-gray-700 cursor-pointer">
                            <input type="checkbox" value="${code}" class="lang-checkbox w-4 h-4 rounded text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                            ${name}
                        </label>
                    `).join('')}
                </div>
            </div>
             <p class="text-xs text-gray-500 mt-1">${t('Dipilih:')} <span id="selected-langs-display" class="font-semibold">${t('Tidak ada')}</span></p>
        </div>
        
        <!-- Advanced settings section -->
        <details class="bg-gray-900 border border-gray-700 rounded-lg p-3">
            <summary class="text-sm font-medium text-gray-300 cursor-pointer">${t('Pengaturan Lanjutan')}</summary>
            <div class="mt-4 space-y-4">
                <!-- Resolution Setting -->
                <div>
                    <label for="ocr-resolution" class="block mb-1 text-xs font-medium text-gray-400">${t('Resolusi')}</label>
                    <select id="ocr-resolution" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2 text-sm">
                        <option value="2.0">${t('Standar (192 DPI)')}</option>
                        <option value="3.0" selected>${t('Tinggi (288 DPI)')}</option>
                        <option value="4.0">${t('Ultra (384 DPI)')}</option>
                    </select>
                </div>
                <!-- Binarization Toggle -->
                <label class="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                    <input type="checkbox" id="ocr-binarize" class="w-4 h-4 rounded text-indigo-600 bg-gray-700 border-gray-600">
                    ${t('Binarisasi Gambar (Tingkatkan Kontras untuk Hasil Pindai yang Bersih)')}
                </label>
                <!-- Character Whitelist -->
                <div>
                    <label for="ocr-whitelist" class="block mb-1 text-xs font-medium text-gray-400">${t('Daftar Karakter yang Diizinkan (Opsional)')}</label>
                    <input type="text" id="ocr-whitelist" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2 text-sm" placeholder="${t('mis. abcdefghijklmnopqrstuvwxyz0123456789$.,')}">
                </div>
            </div>
        </details>
        
        <button id="process-btn" class="btn-gradient w-full disabled:opacity-50" disabled>${t('Mulai OCR')}</button>
    </div>

    <div id="ocr-progress" class="hidden mt-6 p-4 bg-gray-900 border border-gray-700 rounded-lg">
        <p id="progress-status" class="text-white mb-2">${t('Menyiapkan...')}</p>
        <div class="w-full bg-gray-700 rounded-full h-4">
            <div id="progress-bar" class="bg-indigo-600 h-4 rounded-full transition-width duration-300" style="width: 0%"></div>
        </div>
        <pre id="progress-log" class="mt-4 text-xs text-gray-400 max-h-32 overflow-y-auto bg-black p-2 rounded-md"></pre>
    </div>

    <div id="ocr-results" class="hidden mt-6">
        <h3 class="text-xl font-bold text-white mb-2">${t('OCR Selesai')}</h3>
        <p class="mb-4 text-gray-400">${t('PDF yang dapat dicari sudah siap. Anda juga dapat menyalin atau mengunduh teks hasil ekstrak di bawah.')}</p>
        <div class="relative">
            <textarea id="ocr-text-output" rows="10" class="w-full bg-gray-900 border border-gray-600 text-gray-300 rounded-lg p-2.5 font-sans" readonly></textarea>
            <button id="copy-text-btn" class="absolute top-2 right-2 btn bg-gray-700 hover:bg-gray-600 p-2 rounded-md" title="${t('Salin ke Papan Klip')}">
                <i data-lucide="clipboard-copy" class="w-4 h-4 text-gray-300"></i>
            </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <button id="download-txt-btn" class="btn w-full bg-gray-700 text-white font-semibold py-3 rounded-lg hover:bg-gray-600">${t('Unduh sebagai .txt')}</button>
            <button id="download-searchable-pdf" class="btn w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700">${t('Unduh PDF yang Dapat Dicari')}</button>
        </div>
    </div>
`,

    'word-to-pdf': () => `
        <h2 class="text-2xl font-bold text-white mb-4">${t('Word ke PDF')}</h2>
        <p class="mb-6 text-gray-400">${t('Pilih berkas .docx untuk diubah menjadi PDF berkualitas tinggi dengan teks yang dapat dipilih. Tata letak yang rumit mungkin tidak terjaga sempurna.')}</p>
        
        <div id="file-input-wrapper">
             <div class="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer bg-gray-900 hover:bg-gray-700">
                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                    <i data-lucide="file-text" class="w-10 h-10 mb-3 text-gray-400"></i>
                    <p class="mb-2 text-sm text-gray-400"><span class="font-semibold">${t('Ketuk untuk memilih berkas')}</span> ${t('atau tarik ke sini')}</p>
                    <p class="text-xs text-gray-500">${t('Satu berkas .docx')}</p>
                </div>
                <input id="file-input" type="file" class="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document">
            </div>
        </div>
        
        <div id="file-display-area" class="mt-4 space-y-2"></div>
        <button id="process-btn" class="btn-gradient w-full mt-6" disabled>${t('Pratinjau & Ubah')}</button>
    `,

    'sign-pdf': () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Tanda Tangan PDF')}</h2>
    <p class="mb-6 text-gray-400">${t('Buat tanda tangan Anda, pilih, lalu ketuk pada dokumen untuk menempatkannya. Anda bisa menarik tanda tangan yang sudah ditempatkan untuk memindahkannya.')}</p>
    ${createFileInputHTML()}
    
    <div id="signature-editor" class="hidden mt-6">
        <div class="bg-gray-900 p-4 rounded-lg border border-gray-700 mb-4">
            <div class="flex border-b border-gray-700 mb-4">
                <button id="draw-tab-btn" class="flex-1 p-2 text-sm font-semibold border-b-2 border-indigo-500 text-white">${t('Gambar')}</button>
                <button id="type-tab-btn" class="flex-1 p-2 text-sm font-semibold border-b-2 border-transparent text-gray-400">${t('Ketik')}</button>
                <button id="upload-tab-btn" class="flex-1 p-2 text-sm font-semibold border-b-2 border-transparent text-gray-400">${t('Unggah')}</button>
            </div>
            
            <div id="draw-panel">
                <canvas id="signature-draw-canvas" class="bg-white rounded-md cursor-crosshair w-full" height="150"></canvas>
                
                <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-2 gap-4 sm:gap-2">
                    <div class="flex items-center gap-2">
                        <label for="signature-color" class="text-sm font-medium text-gray-300">${t('Warna:')}</label>
                        <input type="color" id="signature-color" value="#22c55e" class="w-10 h-10 bg-gray-700 border border-gray-600 rounded-lg p-1 cursor-pointer">
                    </div>
                    <div class="flex items-center gap-2">
                        <button id="clear-draw-btn" class="btn hover:bg-gray-600 text-sm flex-grow sm:flex-grow-0">${t('Hapus')}</button>
                        <button id="save-draw-btn" class="btn-gradient px-4 py-2 text-sm rounded-lg flex-grow sm:flex-grow-0">${t('Simpan Tanda Tangan')}</button>
                    </div>
                </div>
            </div>

            <div id="type-panel" class="hidden">
                <input type="text" id="signature-text-input" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 mb-4" placeholder="${t('Ketik nama Anda di sini')}">
                
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                    <div>
                        <label for="font-family-select" class="block mb-1 text-xs font-medium text-gray-400">${t('Gaya Font')}</label>
                        <select id="font-family-select" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2 text-sm">
                            <option value="'Great Vibes', cursive">${t('Tanda Tangan')}</option>
                            <option value="'Kalam', cursive">${t('Tulisan Tangan')}</option>
                            <option value="'Dancing Script', cursive">${t('Skrip')}</option>
                            <option value="'Lato', sans-serif">${t('Biasa')}</option>
                            <option value="'Merriweather', serif">${t('Formal')}</option>
                        </select>
                    </div>
                     <div>
                        <label for="font-size-slider" class="block mb-1 text-xs font-medium text-gray-400">${t('Ukuran Font ({size}px)', { size: '<span id="font-size-value">48</span>' })}</label>
                        <input type="range" id="font-size-slider" min="24" max="72" value="32" class="w-full">
                    </div>
                    <div>
                        <label for="font-color-picker" class="block mb-1 text-xs font-medium text-gray-400">${t('Warna')}</label>
                        <input type="color" id="font-color-picker" value="#22c55e" class="w-full h-[38px] bg-gray-700 border border-gray-600 rounded-lg p-1 cursor-pointer">
                    </div>
                </div>

                <div id="font-preview" class="p-4 h-[80px] bg-transparent rounded-md flex items-center justify-center text-4xl" style="font-family: 'Great Vibes', cursive; font-size: 32px; color: #22c55e;">${t('Nama Anda')}</div>
                 
                <div class="flex justify-end mt-4">
                    <button id="save-type-btn" class="btn-gradient px-4 py-2 text-sm rounded-lg">${t('Simpan Tanda Tangan')}</button>
                </div>
            </div>

            <div id="upload-panel" class="hidden">
                <input type="file" id="signature-upload-input" accept="image/png" class="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-700">
                ${t('*hanya berkas PNG')}
            </div>
            
            <hr class="border-gray-700 my-4">
            <h4 class="text-md font-semibold text-white mb-2">${t('Tanda Tangan Tersimpan')}</h4>
            <div id="saved-signatures-container" class="flex flex-wrap gap-2 bg-gray-800 p-2 rounded-md min-h-[50px]">
                <p class="text-xs text-gray-500 text-center w-full">${t('Tanda tangan yang Anda simpan akan muncul di sini. Ketuk salah satu untuk memilihnya.')}</p>
            </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-4 mb-4 p-3 bg-gray-900 rounded-lg border border-gray-700">
            <button id="prev-page-sign" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50"><i data-lucide="chevron-left"></i></button>
            <span class="text-white font-medium">${t('Halaman {current} dari {total}', { current: '<span id="current-page-display-sign">1</span>', total: '<span id="total-pages-display-sign">1</span>' })}</span>
            <button id="next-page-sign" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50"><i data-lucide="chevron-right"></i></button>
            <div class="border-l border-gray-600 h-6 mx-2 hidden sm:block"></div>
            <button id="zoom-out-btn" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600"><i data-lucide="zoom-out"></i></button>
            <button id="fit-width-btn" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600"><i data-lucide="minimize"></i></button>
            <button id="zoom-in-btn" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600"><i data-lucide="zoom-in"></i></button>
            <div class="border-l border-gray-600 h-6 mx-2 hidden sm:block"></div>
            <button id="undo-btn" class="btn p-2 rounded-full" title="${t('Batalkan Penempatan Terakhir')}"><i data-lucide="undo-2"></i></button>
        </div>

        <div id="canvas-container-sign" class="relative w-full overflow-auto bg-gray-900 rounded-lg border border-gray-600 h-[60vh] md:h-[80vh]">
            <canvas id="canvas-sign" class="mx-auto"></canvas>
        </div>

    </div>
    <button id="process-btn" class="hidden btn-gradient w-full mt-6">${t('Terapkan Tanda Tangan & Unduh PDF')}</button>
`,

    'remove-annotations': () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Hapus Anotasi')}</h2>
    <p class="mb-6 text-gray-400">${t('Pilih jenis anotasi yang akan dihapus dari semua halaman atau dari rentang tertentu.')}</p>
    ${createFileInputHTML()}
    <div id="file-display-area" class="mt-4 space-y-2"></div>

    <div id="remove-annotations-options" class="hidden mt-6 space-y-6">
        <div>
            <h3 class="text-lg font-semibold text-white mb-2">${t('1. Pilih Halaman')}</h3>
            <div class="flex gap-4 p-2 rounded-lg bg-gray-900">
                <label class="flex-1 flex items-center gap-2 p-3 rounded-md hover:bg-gray-700 cursor-pointer">
                    <input type="radio" name="page-scope" value="all" checked class="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                    <span class="font-semibold text-white">${t('Semua Halaman')}</span>
                </label>
                <label class="flex-1 flex items-center gap-2 p-3 rounded-md hover:bg-gray-700 cursor-pointer">
                    <input type="radio" name="page-scope" value="specific" class="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                    <span class="font-semibold text-white">${t('Halaman Tertentu')}</span>
                </label>
            </div>
            <div id="page-range-wrapper" class="hidden mt-2">
                 <input type="text" id="page-range-input" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5" placeholder="${t('mis. 1-3, 5, 8')}">
                 <p class="text-xs text-gray-400 mt-1">${t('Total halaman:')} <span id="total-pages"></span></p>
            </div>
        </div>

        <div>
            <h3 class="text-lg font-semibold text-white mb-2">${t('2. Pilih Jenis Anotasi yang Akan Dihapus')}</h3>
            <div class="space-y-3 p-4 bg-gray-900 rounded-lg border border-gray-700">
                <div class="border-b border-gray-700 pb-2">
                    <label class="flex items-center gap-2 font-semibold text-white cursor-pointer">
                        <input type="checkbox" id="select-all-annotations" class="w-4 h-4 rounded text-indigo-600 bg-gray-700 border-gray-600">
                        ${t('Pilih / Batalkan Semua')}
                    </label>
                </div>
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 pt-2">
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Highlight"> ${t('Sorot')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="StrikeOut"> ${t('Coret')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Underline"> ${t('Garis bawah')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Ink"> ${t('Tinta / Gambar')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Polygon"> ${t('Poligon')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Square"> ${t('Persegi')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Circle"> ${t('Lingkaran')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Line"> ${t('Garis / Panah')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="PolyLine"> ${t('Polyline')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Link"> ${t('Tautan')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Text"> ${t('Teks (Catatan)')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="FreeText"> ${t('Teks Bebas')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Popup"> ${t('Popup / Komentar')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Squiggly"> ${t('Garis bergelombang')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Stamp"> ${t('Stempel')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="Caret"> ${t('Tanda sisip')}</label>
                    <label class="flex items-center gap-2"><input type="checkbox" class="annot-checkbox" value="FileAttachment"> ${t('Lampiran berkas')}</label>    
                </div>
            </div>
        </div>
    </div>
    <button id="process-btn" class="hidden btn-gradient w-full mt-6">${t('Hapus Anotasi Terpilih')}</button>
`,


cropper: () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Pemotong PDF')}</h2>
    <p class="mb-6 text-gray-400">${t('Pilih PDF untuk memotong satu atau beberapa halaman secara visual. Alat ini menyediakan pratinjau langsung dan dua mode pemotongan.')}</p>
    
    ${createFileInputHTML()}
    <div id="file-display-area" class="mt-4 space-y-2"></div>
    
    <div id="cropper-ui-container" class="hidden mt-6">
        
        <div class="p-3 bg-gray-900 rounded-lg border border-gray-700 mb-6">
            <p class="text-sm text-gray-300"><strong class="text-white">${t('Cara kerja:')}</strong></p>
            <ul class="list-disc list-inside text-xs text-gray-400 mt-1 space-y-1">
                <li><strong class="text-white">${t('Pratinjau Langsung:')}</strong> ${t('Lihat area potong Anda secara langsung sebelum diterapkan.')}</li>
                <li><strong class="text-white">${t('Mode Non-Destruktif:')}</strong> ${t('Ini mode bawaan. Konten yang dipotong hanya "disembunyikan" dengan menyesuaikan batas halaman. Teks dan data asli tetap tersimpan di berkas.')}</li>
                <li><strong class="text-white">${t('Mode Destruktif:')}</strong> ${t('Opsi ini menghapus konten yang dipotong secara permanen dengan meratakan PDF. Gunakan untuk keamanan maksimal dan ukuran berkas lebih kecil, tetapi teks tidak akan dapat dipilih lagi.')}</li>
            </ul>
        </div>
        
        <div class="flex flex-col sm:flex-row items-center justify-between flex-wrap gap-4 mb-4 p-3 bg-gray-900 rounded-lg border border-gray-700">
            <div class="flex items-center gap-2">
                 <button id="prev-page" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50"><i data-lucide="chevron-left" class="w-5 h-5"></i></button>
                <span id="page-info" class="text-white font-medium">${t('Halaman 0 dari 0')}</span>
                <button id="next-page" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50"><i data-lucide="chevron-right" class="w-5 h-5"></i></button>
            </div>
            
            <div class="flex flex-col sm:flex-row items-center gap-4 flex-wrap">
                 <label class="flex items-center gap-2 text-sm font-medium text-gray-300">
                    <input type="checkbox" id="destructive-crop-toggle" class="w-4 h-4 rounded text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                    ${t('Aktifkan Pemotongan Destruktif')}
                </label>
                 <label class="flex items-center gap-2 text-sm font-medium text-gray-300">
                    <input type="checkbox" id="apply-to-all-toggle" class="w-4 h-4 rounded text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                    ${t('Terapkan ke semua halaman')}
                </label>
            </div>
        </div>
        
        <div id="status" class="text-center italic text-gray-400 mb-4">${t('Pilih berkas PDF untuk memulai.')}</div>
        <div id="cropper-container" class="w-full relative overflow-hidden flex items-center justify-center bg-gray-900 rounded-lg border border-gray-600 min-h-[500px]"></div>
        
        <button id="crop-button" class="btn-gradient w-full mt-6" disabled>${t('Potong & Unduh')}</button>
    </div>
`,

'form-filler': () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Isi Formulir PDF')}</h2>
    <p class="mb-6 text-gray-400">${t('Pilih PDF untuk mengisi kolom formulir yang ada. Tampilan PDF di sebelah kanan akan ikut diperbarui saat Anda mengetik.')}</p>
    ${createFileInputHTML()}
    <div id="file-display-area" class="mt-4 space-y-2"></div>
    <div id="form-filler-options" class="hidden mt-6">
        <div class="flex flex-col lg:flex-row gap-4 h-[80vh]">
            
            <!-- Sidebar for form fields -->
            <div class="w-full lg:w-1/3 bg-gray-900 rounded-lg p-4 overflow-y-auto border border-gray-700 flex-shrink-0">
                <div id="form-fields-container" class="space-y-4">
                    <div class="p-4 text-center text-gray-400">
                        <p>${t('Pilih berkas untuk melihat kolom formulir di sini.')}</p>
                    </div>
                </div>
            </div>

            <!-- PDF Viewer -->
            <div class="w-full lg:w-2/3 flex flex-col items-center gap-4">
                <div class="flex flex-nowrap items-center justify-center gap-4 p-3 bg-gray-900 rounded-lg border border-gray-700">
                    <button id="prev-page" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50">
                        <i data-lucide="chevron-left" class="w-5 h-5"></i>
                    </button>
                    <span class="text-white font-medium">
                        ${t('Halaman')} <span id="current-page-display">1</span> ${t('dari')} <span id="total-pages-display">1</span>
                    </span>
                    <button id="next-page" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600 disabled:opacity-50">
                        <i data-lucide="chevron-right" class="w-5 h-5"></i>
                    </button>
                    <button id="zoom-out-btn" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600">
                        <i data-lucide="zoom-out"></i>
                    </button>
                    <button id="zoom-in-btn" class="btn p-2 rounded-full bg-gray-700 hover:bg-gray-600">
                        <i data-lucide="zoom-in"></i>
                    </button>
                </div>

                <div id="pdf-viewer-container" class="relative w-full overflow-auto bg-gray-900 rounded-lg border border-gray-600 flex-grow">
                    <canvas id="pdf-canvas" class="mx-auto max-w-full h-full"></canvas>
                </div>
            </div>
        </div>
        
        <button id="process-btn" class="btn-gradient w-full mt-6 hidden">${t('Simpan & Unduh')}</button>
    </div>
`,

posterize: () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Posterize PDF')}</h2>
    <p class="mb-6 text-gray-400">${t('Bagi halaman menjadi beberapa lembar kecil untuk dicetak sebagai poster. Telusuri pratinjau dan lihat grid berubah sesuai pengaturan Anda.')}</p>
    ${createFileInputHTML()}
    <div id="file-display-area" class="mt-4 space-y-2"></div>

    <div id="posterize-options" class="hidden mt-6 space-y-6">

        <div class="space-y-2">
             <label class="block text-sm font-medium text-gray-300">${t('Pratinjau Halaman (')}<span id="current-preview-page">1</span> / <span id="total-preview-pages">1</span>)</label>
            <div id="posterize-preview-container" class="relative w-full max-w-xl mx-auto bg-gray-900 rounded-lg border-2 border-gray-600 flex items-center justify-center">
                <button id="prev-preview-page" class="absolute left-2 top-1/2 transform -translate-y-1/2 text-white bg-gray-800 bg-opacity-50 rounded-full p-2 hover:bg-gray-700 disabled:opacity-50 z-10"><i data-lucide="chevron-left"></i></button>
                <canvas id="posterize-preview-canvas" class="w-full h-auto rounded-md"></canvas>
                <button id="next-preview-page" class="absolute right-2 top-1/2 transform -translate-y-1/2 text-white bg-gray-800 bg-opacity-50 rounded-full p-2 hover:bg-gray-700 disabled:opacity-50 z-10"><i data-lucide="chevron-right"></i></button>
            </div>
        </div>

        <div class="p-4 bg-gray-900 border border-gray-700 rounded-lg">
            <h3 class="text-lg font-semibold text-white mb-3">${t('Tata Letak Grid')}</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label for="posterize-rows" class="block mb-2 text-sm font-medium text-gray-300">${t('Baris')}</label>
                    <input type="number" id="posterize-rows" value="1" min="1" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                </div>
                <div>
                    <label for="posterize-cols" class="block mb-2 text-sm font-medium text-gray-300">${t('Kolom')}</label>
                    <input type="number" id="posterize-cols" value="2" min="1" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                </div>
            </div>
        </div>

        <div class="p-4 bg-gray-900 border border-gray-700 rounded-lg">
            <h3 class="text-lg font-semibold text-white mb-3">${t('Pengaturan Halaman Hasil')}</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label for="output-page-size" class="block mb-2 text-sm font-medium text-gray-300">${t('Ukuran Halaman')}</label>
                    <select id="output-page-size" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                        <option value="A4" selected>A4</option>
                        <option value="Letter">${t('Letter')}</option>
                        <option value="Legal">${t('Legal')}</option>
                        <option value="A3">A3</option>
                        <option value="A5">A5</option>
                    </select>
                </div>
                <div>
                    <label for="output-orientation" class="block mb-2 text-sm font-medium text-gray-300">${t('Orientasi')}</label>
                    <select id="output-orientation" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                        <option value="auto" selected>${t('Otomatis (Disarankan)')}</option>
                        <option value="portrait">${t('Potret')}</option>
                        <option value="landscape">${t('Lanskap')}</option>
                    </select>
                </div>
            </div>
        </div>

        <div class="p-4 bg-gray-900 border border-gray-700 rounded-lg">
            <h3 class="text-lg font-semibold text-white mb-3">${t('Opsi Lanjutan')}</h3>
            <div class="space-y-4">
                <div>
                    <label class="block mb-2 text-sm font-medium text-gray-300">${t('Penskalaan Konten')}</label>
                    <div class="flex gap-4 p-2 rounded-lg bg-gray-800">
                        <label class="flex-1 flex items-center gap-2 p-3 rounded-md hover:bg-gray-700 cursor-pointer has-[:checked]:bg-indigo-600">
                            <input type="radio" name="scaling-mode" value="fit" checked class="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                            <div>
                                <span class="font-semibold text-white">${t('Sesuaikan')}</span>
                                <p class="text-xs text-gray-400">${t('Semua konten tetap utuh, mungkin ada margin tambahan.')}</p>
                            </div>
                        </label>
                        <label class="flex-1 flex items-center gap-2 p-3 rounded-md hover:bg-gray-700 cursor-pointer has-[:checked]:bg-indigo-600">
                            <input type="radio" name="scaling-mode" value="fill" class="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600 focus:ring-indigo-500">
                             <div>
                                <span class="font-semibold text-white">${t('Penuhi (Potong)')}</span>
                                <p class="text-xs text-gray-400">${t('Memenuhi halaman, sebagian konten mungkin terpotong.')}</p>
                            </div>
                        </label>
                    </div>
                </div>
                 <div>
                    <label for="overlap" class="block mb-2 text-sm font-medium text-gray-300">${t('Tumpang Tindih (untuk perakitan)')}</label>
                    <div class="flex items-center gap-2">
                        <input type="number" id="overlap" value="0" min="0" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                        <select id="overlap-units" class="bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5">
                            <option value="pt">${t('Poin')}</option>
                            <option value="in">${t('Inci')}</option>
                            <option value="mm">${t('mm')}</option>
                        </select>
                    </div>
                </div>
                 <div>
                    <label for="page-range" class="block mb-2 text-sm font-medium text-gray-300">${t('Rentang Halaman (opsional)')}</label>
                    <input type="text" id="page-range" class="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5" placeholder="${t('mis. 1-3, 5')}">
                    <p class="text-xs text-gray-400 mt-1">${t('Total halaman:')} <span id="total-pages">0</span></p>
                </div>
            </div>
        </div>

        <button id="process-btn" class="btn-gradient w-full mt-6" disabled>${t('Posterize PDF')}</button>
    </div>
`,

'remove-blank-pages': () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Hapus Halaman Kosong')}</h2>
    <p class="mb-6 text-gray-400">${t('Deteksi dan hapus halaman kosong atau hampir kosong dari PDF Anda secara otomatis. Atur sensitivitas untuk menentukan apa yang dianggap "kosong".')}</p>
    ${createFileInputHTML()}
    <div id="file-display-area" class="mt-4 space-y-2"></div>

    <div id="remove-blank-options" class="hidden mt-6 space-y-4">
        <div>
            <label for="sensitivity-slider" class="block mb-2 text-sm font-medium text-gray-300">
                ${t('Sensitivitas (')}<span id="sensitivity-value">99</span>%)
            </label>
            <input type="range" id="sensitivity-slider" min="80" max="100" value="99" class="w-full">
            <p class="text-xs text-gray-400 mt-1">${t('Sensitivitas yang lebih tinggi mengharuskan halaman benar-benar "kosong" agar dihapus.')}</p>
        </div>
        
        <div id="analysis-preview" class="hidden p-4 bg-gray-900 border border-gray-700 rounded-lg">
             <h3 class="text-lg font-semibold text-white mb-2">${t('Hasil Analisis')}</h3>
             <p id="analysis-text" class="text-gray-300"></p>
             <div id="removed-pages-thumbnails" class="mt-4 grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2"></div>
        </div>

        <button id="process-btn" class="btn-gradient w-full mt-6">${t('Hapus Halaman Kosong & Unduh')}</button>
    </div>
`,

'alternate-merge': () => `
    <h2 class="text-2xl font-bold text-white mb-4">${t('Selang-seling & Campur Halaman')}</h2>
    <p class="mb-6 text-gray-400">${t('Gabungkan halaman dari 2 dokumen atau lebih secara bergantian. Tarik berkas untuk mengatur urutan pencampuran (mis. Halaman 1 dari Dok A, Halaman 1 dari Dok B, Halaman 2 dari Dok A, Halaman 2 dari Dok B, dst.).')}</p>
    ${createFileInputHTML({ multiple: true, accept: 'application/pdf', showControls: true })}
    
    <div id="alternate-merge-options" class="hidden mt-6">
        <div class="p-3 bg-gray-900 rounded-lg border border-gray-700 mb-3">
            <p class="text-sm text-gray-300"><strong class="text-white">${t('Cara kerja:')}</strong></p>
            <ul class="list-disc list-inside text-xs text-gray-400 mt-1 space-y-1">
                <li>${t('Alat ini mengambil satu halaman dari tiap dokumen sesuai urutan yang Anda atur di bawah, lalu mengulanginya untuk halaman berikutnya hingga semua halaman terpakai.')}</li>
                <li>${t('Jika halaman sebuah dokumen sudah habis, dokumen itu dilewati dan alat melanjutkan dengan dokumen yang tersisa.')}</li>
            </ul>
        </div>
        <ul id="alternate-file-list" class="space-y-2"></ul>
        <button id="process-btn" class="btn-gradient w-full mt-6" disabled>${t('Selang-seling & Campur PDF')}</button>
    </div>
`,

};