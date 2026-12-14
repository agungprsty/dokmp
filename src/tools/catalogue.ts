// Daftar semua alat, dikelompokkan per kategori.
// "Populer" hanya penanda tampilan: alat yang sama boleh muncul lagi di kategori aslinya,
// dan main.ts menggabungkan duplikat berdasarkan `id`.
// Nama kategori sama persis dengan tab filter di index.html.
export const categories = [
    {
        name: 'Populer',
        tools: [
            // Urutan mengikuti kisi alat unggulan ilovepdf.com (dicek 2026-12-13);
            // alat ilovepdf yang belum ada di proyek ini dilewati.
            { id: 'merge', name: 'Gabung PDF', icon: 'combine', subtitle: 'Satukan beberapa PDF menjadi satu berkas.' },
            { id: 'split', name: 'Pisah PDF', icon: 'scissors', subtitle: 'Ambil rentang halaman menjadi PDF baru.' },
            { id: 'compress', name: 'Kompres PDF', icon: 'zap', subtitle: 'Kecilkan ukuran berkas PDF Anda.' },
            { id: 'edit', name: 'Editor PDF', icon: 'pocket-knife', subtitle: 'Anotasi, stabilo, sensor, komentar, bentuk, gambar, dan pencarian teks.' },
            { id: 'pdf-to-jpg', name: 'PDF ke JPG', icon: 'file-image', subtitle: 'Ubah setiap halaman PDF menjadi gambar JPG.' },
            { id: 'jpg-to-pdf', name: 'JPG ke PDF', icon: 'image-up', subtitle: 'Buat PDF dari satu atau banyak gambar JPG.' },
            { id: 'sign-pdf', name: 'Tanda Tangan PDF', icon: 'pen-tool', subtitle: 'Gambar, ketik, atau unggah tanda tangan Anda.' },
            { id: 'add-watermark', name: 'Tambah Watermark', icon: 'droplets', subtitle: 'Bubuhkan teks atau gambar di atas halaman PDF.' },
            { id: 'rotate', name: 'Putar PDF', icon: 'rotate-cw', subtitle: 'Putar halaman per kelipatan 90 derajat.' },
            { id: 'decrypt', name: 'Buka Kunci PDF', icon: 'unlock', subtitle: 'Hapus proteksi password dari PDF.' },
            { id: 'encrypt', name: 'Kunci PDF', icon: 'lock', subtitle: 'Lindungi PDF dengan password.' },
            { id: 'organize', name: 'Atur Halaman', icon: 'grip', subtitle: 'Ubah urutan halaman dengan seret dan lepas.' },
            { id: 'add-page-numbers', name: 'Nomor Halaman', icon: 'list-ordered', subtitle: 'Sisipkan nomor halaman ke dokumen.' },
            { id: 'ocr-pdf', name: 'OCR PDF', icon: 'scan-text', subtitle: 'Buat PDF hasil scan bisa dicari dan disalin.' },
            { id: 'compare-pdfs', name: 'Bandingkan PDF', icon: 'git-compare', subtitle: 'Bandingkan dua PDF secara berdampingan.' },
            { id: 'cropper', name: 'Potong PDF', icon: 'crop', subtitle: 'Pangkas margin setiap halaman PDF.' },
            { id: 'form-filler', name: 'Isi Formulir PDF', icon: 'square-pen', subtitle: 'Isi formulir langsung di browser.' },
        ]
    },
    {
        name: 'Edit',
        tools: [
            { id: 'edit', name: 'Editor PDF', icon: 'pocket-knife', subtitle: 'Anotasi, stabilo, sensor, komentar, bentuk, gambar, dan pencarian teks.' },
            { id: 'add-page-numbers', name: 'Nomor Halaman', icon: 'list-ordered', subtitle: 'Sisipkan nomor halaman ke dokumen.' },
            { id: 'add-watermark', name: 'Tambah Watermark', icon: 'droplets', subtitle: 'Bubuhkan teks atau gambar di atas halaman PDF.' },
            { id: 'add-header-footer', name: 'Header & Footer', icon: 'pilcrow', subtitle: 'Tambahkan teks di bagian atas dan bawah halaman.' },
            { id: 'invert-colors', name: 'Balik Warna', icon: 'contrast', subtitle: 'Buat versi "mode gelap" dari PDF Anda.' },
            { id: 'change-background-color', name: 'Warna Latar', icon: 'palette', subtitle: 'Ubah warna latar belakang PDF.' },
            { id: 'change-text-color', name: 'Ubah Warna Teks', icon: 'type', subtitle: 'Ubah warna teks di dalam PDF.' },
            { id: 'sign-pdf', name: 'Tanda Tangan PDF', icon: 'pen-tool', subtitle: 'Gambar, ketik, atau unggah tanda tangan Anda.' },
            { id: 'remove-annotations', name: 'Hapus Anotasi', icon: 'eraser', subtitle: 'Bersihkan komentar, stabilo, dan tautan.' },
            { id: 'cropper', name: 'Potong PDF', icon: 'crop', subtitle: 'Pangkas margin setiap halaman PDF.' },
            { id: 'form-filler', name: 'Isi Formulir PDF', icon: 'square-pen', subtitle: 'Isi formulir langsung di browser.' },
            { id: 'remove-blank-pages', name: 'Hapus Halaman Kosong', icon: 'file-minus-2', subtitle: 'Deteksi dan hapus halaman kosong otomatis.' },
        ]
    },
    {
        name: 'Konversi',
        tools: [
            { id: 'image-to-pdf', name: 'Gambar ke PDF', icon: 'images', subtitle: 'Gabungkan berbagai gambar menjadi satu PDF.' },
            { id: 'jpg-to-pdf', name: 'JPG ke PDF', icon: 'image-up', subtitle: 'Buat PDF dari satu atau banyak gambar JPG.' },
            { id: 'png-to-pdf', name: 'PNG ke PDF', icon: 'image-up', subtitle: 'Buat PDF dari satu atau banyak gambar PNG.' },
            { id: 'webp-to-pdf', name: 'WebP ke PDF', icon: 'image-up', subtitle: 'Buat PDF dari satu atau banyak gambar WebP.' },
            { id: 'svg-to-pdf', name: 'SVG ke PDF', icon: 'pen-tool', subtitle: 'Buat PDF dari satu atau banyak gambar SVG.' },
            { id: 'bmp-to-pdf', name: 'BMP ke PDF', icon: 'image', subtitle: 'Buat PDF dari satu atau banyak gambar BMP.' },
            { id: 'heic-to-pdf', name: 'HEIC ke PDF', icon: 'smartphone', subtitle: 'Buat PDF dari foto HEIC (iPhone).' },
            { id: 'tiff-to-pdf', name: 'TIFF ke PDF', icon: 'layers', subtitle: 'Buat PDF dari satu atau banyak gambar TIFF.' },
            { id: 'txt-to-pdf', name: 'Teks ke PDF', icon: 'file-pen', subtitle: 'Ubah berkas teks biasa menjadi PDF.' },
            { id: 'md-to-pdf', name: 'Markdown ke PDF', icon: 'file-text', subtitle: 'Ubah berkas Markdown menjadi PDF.' },
            { id: 'scan-to-pdf', name: 'Pindai ke PDF', icon: 'camera', subtitle: 'Pakai kamera untuk membuat PDF hasil pindai.' },
            { id: 'word-to-pdf', name: 'Word ke PDF', icon: 'file-text', subtitle: 'Ubah dokumen .docx menjadi PDF.' },
            { id: 'pdf-to-jpg', name: 'PDF ke JPG', icon: 'file-image', subtitle: 'Ubah setiap halaman PDF menjadi gambar JPG.' },
            { id: 'pdf-to-png', name: 'PDF ke PNG', icon: 'file-image', subtitle: 'Ubah setiap halaman PDF menjadi gambar PNG.' },
            { id: 'pdf-to-webp', name: 'PDF ke WebP', icon: 'file-image', subtitle: 'Ubah setiap halaman PDF menjadi gambar WebP.' },
            { id: 'pdf-to-bmp', name: 'PDF ke BMP', icon: 'file-image', subtitle: 'Ubah setiap halaman PDF menjadi gambar BMP.' },
            { id: 'pdf-to-tiff', name: 'PDF ke TIFF', icon: 'file-image', subtitle: 'Ubah setiap halaman PDF menjadi gambar TIFF.' },
            { id: 'pdf-to-greyscale', name: 'PDF ke Greyscale', icon: 'palette', subtitle: 'Ubah semua warna menjadi hitam-putih.' },
            { id: 'pdf-to-markdown', name: 'PDF ke Markdown', icon: 'file-pen', subtitle: 'Ekstrak teks menjadi berkas Markdown.' },
        ]
    },
    {
        name: 'Kelola',
        tools: [
            { id: 'ocr-pdf', name: 'OCR PDF', icon: 'scan-text', subtitle: 'Buat PDF hasil scan bisa dicari dan disalin.' },
            { id: 'merge', name: 'Gabung PDF', icon: 'combine', subtitle: 'Satukan beberapa PDF menjadi satu berkas.' },
            { id: 'alternate-merge', name: 'Selang-Seling Halaman', icon: 'shuffle', subtitle: 'Gabungkan PDF dengan mengambil halaman bergantian.' },
            { id: 'organize', name: 'Atur Halaman', icon: 'grip', subtitle: 'Ubah urutan halaman dengan seret dan lepas.' },
            { id: 'duplicate-organize', name: 'Duplikat & Urutkan', icon: 'files', subtitle: 'Gandakan, susun ulang, dan hapus halaman.' },
            { id: 'split', name: 'Pisah PDF', icon: 'scissors', subtitle: 'Ambil rentang halaman menjadi PDF baru.' },
            { id: 'split-in-half', name: 'Belah Halaman', icon: 'table-columns-split', subtitle: 'Belah halaman secara horizontal atau vertikal.' },
            { id: 'extract-pages', name: 'Ekstrak Halaman', icon: 'ungroup', subtitle: 'Simpan halaman terpilih sebagai berkas baru.' },
            { id: 'delete-pages', name: 'Hapus Halaman', icon: 'trash-2', subtitle: 'Buang halaman tertentu dari dokumen.' },
            { id: 'add-blank-page', name: 'Tambah Halaman Kosong', icon: 'file-plus-2', subtitle: 'Sisipkan halaman kosong di mana saja.' },
            { id: 'reverse-pages', name: 'Balik Urutan Halaman', icon: 'arrow-down-z-a', subtitle: 'Balikkan urutan seluruh halaman dokumen.' },
            { id: 'rotate', name: 'Putar PDF', icon: 'rotate-cw', subtitle: 'Putar halaman per kelipatan 90 derajat.' },
            { id: 'n-up', name: 'N-Up PDF', icon: 'layout-grid', subtitle: 'Susun beberapa halaman dalam satu lembar.' },
            { id: 'combine-single-page', name: 'Gabung Jadi Satu Halaman', icon: 'unfold-vertical', subtitle: 'Sambung semua halaman menjadi satu gulungan panjang.' },
            { id: 'view-metadata', name: 'Lihat Metadata', icon: 'info', subtitle: 'Periksa properti tersembunyi pada PDF.' },
            { id: 'edit-metadata', name: 'Edit Metadata', icon: 'file-cog', subtitle: 'Ubah penulis, judul, dan properti lainnya.' },
            { id: 'pdf-to-zip', name: 'PDF ke ZIP', icon: 'stretch-horizontal', subtitle: 'Kemas beberapa berkas PDF menjadi arsip ZIP.' },
            { id: 'compare-pdfs', name: 'Bandingkan PDF', icon: 'git-compare', subtitle: 'Bandingkan dua PDF secara berdampingan.' },
            { id: 'posterize', name: 'Posterize PDF', icon: 'layout-grid', subtitle: 'Pecah satu halaman besar menjadi beberapa halaman kecil.' },
        ]
    },
    {
        name: 'Optimasi',
        tools: [
            { id: 'compress', name: 'Kompres PDF', icon: 'zap', subtitle: 'Kecilkan ukuran berkas PDF Anda.' },
            { id: 'fix-dimensions', name: 'Samakan Ukuran Halaman', icon: 'ruler-dimension-line', subtitle: 'Standarkan semua halaman ke satu ukuran.' },
            { id: 'page-dimensions', name: 'Dimensi Halaman', icon: 'ruler', subtitle: 'Analisis ukuran, orientasi, dan satuan halaman.' },
        ]
    },
    {
        name: 'Keamanan',
        tools: [
            { id: 'encrypt', name: 'Kunci PDF', icon: 'lock', subtitle: 'Lindungi PDF dengan password.' },
            { id: 'decrypt', name: 'Buka Kunci PDF', icon: 'unlock', subtitle: 'Hapus proteksi password dari PDF.' },
            { id: 'flatten', name: 'Ratakan PDF', icon: 'layers', subtitle: 'Ubah kolom formulir menjadi konten statis yang tidak dapat diedit.' },
            { id: 'remove-metadata', name: 'Hapus Metadata', icon: 'file-x', subtitle: 'Bersihkan data tersembunyi dari PDF.' },
            { id: 'change-permissions', name: 'Ubah Izin Akses', icon: 'shield-check', subtitle: 'Atur izin cetak, salin, dan edit pada PDF.' },
        ]
    },
];
