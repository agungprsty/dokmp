// Wave 2 SEO copy, batch C (Indonesian + English). Accuracy rule: only what the code in src/js/logic really does.
import type { ToolContent } from './tools-id.js';

export const contentId: Record<string, ToolContent> = {
    'pdf-to-png': {
        title: 'PDF ke PNG Online: Gambar Tajam Tiap Halaman | Merah Putih',
        description:
            'Ubah setiap halaman PDF menjadi gambar PNG lossless dan unduh semuanya dalam satu ZIP. Diproses di browser, berkas tidak diunggah ke server mana pun.',
        h1: 'PDF ke PNG Online',
        intro:
            'PDF ke PNG merender setiap halaman PDF menjadi gambar PNG, format yang tidak menurunkan kualitas saat disimpan. Cocok bila garis tipis, teks kecil, atau diagram harus tetap tegas. Semua halaman dikemas dalam satu berkas ZIP, dan prosesnya berjalan di browser Anda.',
        steps: [
            'Ketuk "Ketuk untuk memilih berkas" atau tarik satu berkas PDF ke kotak unggah.',
            'Tunggu sampai berkas dimuat. Panel "Berkas Anda sudah siap" akan muncul bersama tombol unduh.',
            'Ketuk tombol "Unduh Semua sebagai ZIP". Setiap halaman dirender lalu dikonversi satu per satu, jadi PDF yang panjang butuh waktu lebih lama.',
            'Buka berkas converted_pngs.zip. Isinya page_1.png, page_2.png, dan seterusnya sesuai nomor halaman.',
        ],
        sections: [
            {
                heading: 'Mengapa memilih PNG, bukan JPG',
                body: 'PNG memakai kompresi tanpa kehilangan data, jadi tepi huruf dan garis tabel tidak berbintik seperti pada JPG yang berkompresi lossy. Konsekuensinya, berkas PNG biasanya lebih besar, terutama untuk halaman berisi foto. Pilih PNG untuk tangkapan layar dokumen, diagram, slide, atau halaman yang dominan teks dan garis.',
            },
            {
                heading: 'Resolusi dan apa yang berubah saat menjadi gambar',
                body: 'Setiap halaman dirender pada skala 2x dari ukuran aslinya di PDF, sehingga halaman A4 menghasilkan gambar sekitar dua kali lebih lebar daripada ukuran 72 poin per inci. Tidak ada kolom untuk mengganti skala, jadi resolusinya tetap. Karena hasilnya berupa piksel, teks di dalam gambar tidak bisa lagi diseleksi atau dicari, dan tautan di halaman tidak ikut.',
            },
            {
                heading: 'Format PNG mendukung transparansi, tetapi hasil di sini tidak dijanjikan transparan',
                body: 'Secara format, PNG bisa menyimpan latar transparan. Namun alat ini merender halaman PDF apa adanya ke kanvas, sehingga jangan mengandalkan latar tembus pandang pada hasilnya. Bila Anda butuh gambar untuk ditempel di slide atau materi presentasi, periksa dulu hasilnya di aplikasi tujuan.',
            },
        ],
        faq: [
            { q: 'Apakah PDF saya diunggah ke server?', a: 'Tidak. Rendering dan pembuatan ZIP dilakukan di browser Anda, jadi berkas tetap berada di perangkat.' },
            { q: 'Bagaimana nama berkas hasilnya?', a: 'Semua gambar masuk ke converted_pngs.zip dengan nama page_1.png, page_2.png, dan seterusnya mengikuti urutan halaman.' },
            { q: 'Bisakah saya memilih halaman tertentu saja?', a: 'Tidak ada pilihan halaman di alat ini; semua halaman dikonversi. Bila hanya perlu beberapa halaman, ambil dulu dengan alat Ekstrak Halaman, lalu konversi hasilnya.' },
            { q: 'Kenapa PDF saya ditolak?', a: 'PDF yang diproteksi password akan ditolak. Buka kuncinya dulu lewat alat Buka Kunci PDF, lalu coba lagi.' },
            { q: 'Apa bedanya dengan PDF ke JPG?', a: 'PDF ke JPG menghasilkan berkas yang lebih kecil tetapi berkompresi lossy. PNG menjaga detail tepi dengan ukuran berkas yang umumnya lebih besar.' },
        ],
        related: ['pdf-to-jpg', 'png-to-pdf', 'pdf-to-webp', 'compress'],
    },

    'pdf-to-webp': {
        title: 'PDF ke WebP Online: Gambar Ringan untuk Web | Merah Putih',
        description:
            'Konversi halaman PDF menjadi gambar WebP berkualitas 90% untuk web dan aplikasi. Semua halaman diunduh dalam satu ZIP, diproses langsung di browser.',
        h1: 'PDF ke WebP Online',
        intro:
            'PDF ke WebP mengubah tiap halaman PDF menjadi gambar WebP, format modern yang dirancang untuk gambar di web. Hasilnya dikemas dalam satu ZIP dan dibuat di browser Anda tanpa mengunggah berkas. Cocok untuk menayangkan isi dokumen di situs atau aplikasi.',
        steps: [
            'Pilih satu berkas PDF dengan mengetuk kotak unggah atau menariknya ke sana.',
            'Setelah berkas dimuat, panel "Berkas Anda sudah siap" tampil dengan tombol unduh.',
            'Ketuk "Unduh Semua sebagai ZIP" dan tunggu hingga semua halaman selesai dirender.',
            'Ekstrak converted_webp.zip untuk mendapatkan page_1.webp, page_2.webp, dan seterusnya.',
        ],
        sections: [
            {
                heading: 'WebP untuk konten web',
                body: 'WebP dikembangkan untuk menampilkan gambar di web dengan ukuran berkas lebih hemat dibanding format lama. Alat ini menyimpan dengan pengaturan kualitas 0,9 (90%) lewat browser, jadi bersifat lossy ringan. Gunakan untuk katalog, brosur, atau potongan halaman yang akan dipasang di blog, toko online, atau aplikasi.',
            },
            {
                heading: 'Periksa dukungan browser dan aplikasi tujuan',
                body: 'Pembuatan WebP dilakukan oleh browser Anda. Bila browser tidak mampu menyandikan WebP, gambar yang tersimpan bisa saja berisi data PNG meski berekstensi .webp, jadi buka satu hasilnya untuk memastikan. Aplikasi lama atau perangkat lunak cetak tertentu juga belum tentu bisa membuka WebP; untuk kasus itu PNG atau JPG lebih aman.',
            },
            {
                heading: 'Ukuran, skala, dan batasan',
                body: 'Setiap halaman dirender pada skala 2x lalu disimpan dengan kualitas tetap 90%; keduanya tidak bisa diubah di antarmuka. Teks pada gambar tidak bisa diseleksi lagi karena halaman menjadi piksel. Untuk dokumen puluhan halaman, proses memakan memori, sehingga di ponsel lama sebaiknya pecah dulu PDF-nya.',
            },
        ],
        faq: [
            { q: 'Apakah hasil WebP bisa dibuka di semua perangkat?', a: 'Browser modern umumnya bisa, tetapi sebagian aplikasi lama tidak. Bila gambar akan dipakai di perangkat lunak yang tidak jelas dukungannya, uji dulu satu halaman.' },
            { q: 'Berapa kualitas yang dipakai?', a: 'Tetap 90% pada skala 2x. Tidak ada kolom untuk mengubahnya, jadi tidak ada perbedaan antar pengunduhan.' },
            { q: 'Apakah berkas saya dikirim ke server?', a: 'Tidak. Konversi dan penyusunan ZIP terjadi sepenuhnya di browser Anda.' },
            { q: 'Apa nama berkas yang dihasilkan?', a: 'Berkas ZIP bernama converted_webp.zip, berisi page_1.webp, page_2.webp, dan seterusnya.' },
            { q: 'Kapan sebaiknya saya pilih PNG, bukan WebP?', a: 'Bila gambar harus bebas dari kompresi lossy atau akan dibuka di aplikasi yang tidak mendukung WebP, gunakan PDF ke PNG.' },
        ],
        related: ['pdf-to-png', 'webp-to-pdf', 'pdf-to-jpg', 'compress'],
    },

    'pdf-to-bmp': {
        title: 'PDF ke BMP Online: Bitmap 24-bit Tanpa Kompresi | Merah Putih',
        description:
            'Ubah halaman PDF menjadi gambar BMP 24-bit tanpa kompresi untuk perangkat lunak lama atau pemrosesan piksel. Diunduh dalam ZIP, diproses di browser.',
        h1: 'PDF ke BMP Online',
        intro:
            'PDF ke BMP menyimpan setiap halaman sebagai bitmap 24-bit tanpa kompresi, format sederhana yang dibaca hampir semua perangkat lunak lama. Berkasnya besar, jadi alat ini cocok untuk kebutuhan khusus, bukan untuk berbagi lewat pesan. Seluruh proses berlangsung di browser Anda.',
        steps: [
            'Pilih satu berkas PDF dari perangkat atau tarik ke kotak unggah.',
            'Ketuk tombol "Ubah ke BMP & Unduh ZIP".',
            'Ikuti indikator "Memproses halaman X dari N" sampai selesai, lalu tunggu tahap "Mengompres berkas ke dalam ZIP".',
            'Ekstrak converted_bmp_images.zip. Di dalamnya ada page_1.bmp, page_2.bmp, dan seterusnya.',
        ],
        sections: [
            {
                heading: 'Apa itu BMP dan kapan masih berguna',
                body: 'BMP menyimpan warna tiap piksel apa adanya tanpa kompresi, sehingga strukturnya sederhana dan mudah dibaca program lama, perangkat tertanam, atau kode pengolah piksel buatan sendiri. Tidak ada kehilangan kualitas karena kompresi, tetapi ukurannya membengkak. Untuk berbagi atau mengunggah, PNG atau JPG hampir selalu lebih praktis.',
            },
            {
                heading: 'Ukuran berkas yang perlu diantisipasi',
                body: 'Alat ini menulis BMP 24-bit, yaitu 3 byte per piksel, dengan skala render 1,5x. Halaman A4 pada skala itu berukuran sekitar 893 x 1263 piksel, yang berarti sekitar 3,4 MB per halaman menurut perhitungan dari dimensi tersebut. Dokumen puluhan halaman bisa menghasilkan ratusan megabyte dan memakan banyak memori browser, jadi pecah dulu PDF panjang.',
            },
            {
                heading: 'Encoder BMP buatan sendiri, tanpa transparansi',
                body: 'Berbeda dengan alat gambar lain di situs ini, BMP ditulis oleh kode encoder sendiri: header 54 byte, urutan warna biru-hijau-merah, dan baris dari atas ke bawah. Format 24-bit ini tidak punya kanal transparan, dan informasi resolusi dicatat 72 DPI. Seperti konversi gambar lainnya, teks pada hasilnya tidak bisa diseleksi.',
            },
        ],
        faq: [
            { q: 'Kenapa berkas BMP sebesar itu?', a: 'BMP tidak dikompresi: setiap piksel disimpan sebagai 3 byte. Ukuran berkas ditentukan oleh jumlah piksel, bukan oleh isi halaman.' },
            { q: 'Apakah ZIP-nya mengecilkan ukuran?', a: 'Alat tidak menyediakan pengaturan kompresi, jadi jangan berharap pengecilan yang berarti. Bila ukuran jadi masalah, pakai PDF ke JPG atau PDF ke PNG.' },
            { q: 'Berapa resolusi hasilnya?', a: 'Halaman dirender pada skala 1,5x dari ukuran PDF, dan tidak ada kolom untuk mengubahnya.' },
            { q: 'Apakah berkas saya diunggah?', a: 'Tidak. Rendering, penyandian BMP, dan pembuatan ZIP semuanya terjadi di browser Anda.' },
            { q: 'Bisakah memilih halaman tertentu?', a: 'Tidak, semua halaman dikonversi. Ambil halaman yang dibutuhkan lebih dulu dengan Ekstrak Halaman bila perlu.' },
        ],
        related: ['bmp-to-pdf', 'pdf-to-png', 'pdf-to-tiff', 'pdf-to-jpg'],
    },

    'pdf-to-tiff': {
        title: 'PDF ke TIFF Online: Gambar Arsip per Halaman | Merah Putih',
        description:
            'Ubah halaman PDF menjadi berkas TIFF terpisah untuk arsip, pindai, atau sistem manajemen dokumen. Diunduh dalam ZIP dan diproses di browser Anda.',
        h1: 'PDF ke TIFF Online',
        intro:
            'PDF ke TIFF mengubah setiap halaman PDF menjadi satu berkas TIFF terpisah, format yang lazim dipakai untuk arsip dan hasil pindai. Pengodean memakai pustaka UTIF langsung di browser, sehingga berkas Anda tidak dikirim ke server. Semua hasil dikemas dalam satu ZIP.',
        steps: [
            'Pilih satu berkas PDF melalui kotak unggah atau tarik langsung ke sana.',
            'Ketuk tombol "Ubah ke TIFF & Unduh ZIP".',
            'Tunggu hingga setiap halaman dirender dan disandikan menjadi TIFF.',
            'Ekstrak converted_tiff_images.zip. Isinya page_1.tiff, page_2.tiff, dan seterusnya.',
        ],
        sections: [
            {
                heading: 'TIFF untuk arsip dan alur kerja dokumen',
                body: 'TIFF adalah format lama yang banyak dipakai di pemindaian, pengarsipan, dan sistem manajemen dokumen, karena kualitas piksel terjaga dan didukung luas oleh perangkat lunak profesional. Gunakan hasil alat ini bila sistem tujuan Anda meminta TIFF, misalnya untuk impor ke aplikasi arsip atau program OCR desktop. Untuk berbagi cepat, JPG atau PNG lebih ringan dan lebih mudah dibuka.',
            },
            {
                heading: 'Satu halaman, satu berkas',
                body: 'Alat ini tidak membuat TIFF multi-halaman. Setiap halaman PDF menjadi berkas TIFF sendiri dengan penomoran page_N.tiff, dirender pada skala 2x. Alat tidak menyediakan pilihan kompresi atau DPI, jadi periksa ukuran berkas hasilnya, yang bisa besar untuk dokumen panjang.',
            },
            {
                heading: 'Yang perlu diketahui sebelum mengonversi',
                body: 'Hasilnya berupa gambar piksel, sehingga teks tidak bisa diseleksi atau dicari lagi. Bila Anda butuh teks yang dapat dicari dari gambar tersebut, jalankan OCR pada PDF aslinya atau pada hasil konversi di program lain. Browser menyimpan semua halaman di memori sebelum ZIP dibuat, jadi dokumen sangat panjang sebaiknya dipecah dulu.',
            },
        ],
        faq: [
            { q: 'Apakah hasilnya satu TIFF multi-halaman?', a: 'Bukan. Setiap halaman PDF menjadi berkas TIFF terpisah di dalam ZIP.' },
            { q: 'Pustaka apa yang dipakai untuk membuat TIFF?', a: 'UTIF, berjalan di browser Anda. Tidak ada pengiriman berkas ke server.' },
            { q: 'Bisakah saya memilih DPI atau kompresi?', a: 'Tidak. Halaman dirender pada skala 2x dan alat tidak menampilkan pengaturan kompresi.' },
            { q: 'Apakah TIFF cocok untuk arsip resmi?', a: 'TIFF lazim dipakai di alur arsip, tetapi keabsahan atau standar arsip tertentu ditentukan oleh instansi tujuan Anda, bukan oleh alat ini. Tanyakan persyaratan format kepada pihak yang meminta.' },
            { q: 'Kenapa PDF saya tidak bisa dimuat?', a: 'PDF yang diproteksi password ditolak. Buka kuncinya dulu dengan alat Buka Kunci PDF.' },
        ],
        related: ['tiff-to-pdf', 'pdf-to-bmp', 'ocr-pdf', 'pdf-to-png'],
    },

    'pdf-to-greyscale': {
        title: 'PDF ke Greyscale Online: Hitam Putih untuk Cetak | Merah Putih',
        description:
            'Ubah seluruh halaman PDF menjadi skala abu-abu agar hemat tinta saat dicetak. Prosesnya di browser, tanpa unggah, hasil berupa PDF baru berisi gambar.',
        h1: 'PDF ke Greyscale Online',
        intro:
            'PDF ke Greyscale menghilangkan warna dari seluruh halaman dan menghasilkan PDF baru dalam tingkat abu-abu. Berguna untuk mencetak dokumen berwarna di printer hitam putih atau menyeragamkan tampilan. Semuanya berjalan di browser Anda tanpa mengunggah berkas.',
        steps: [
            'Pilih satu berkas PDF dari perangkat atau tarik ke kotak unggah.',
            'Ketuk tombol "Ubah ke Greyscale".',
            'Tunggu sampai halaman selesai dirender dan disusun ulang menjadi PDF baru.',
            'Unduh berkas greyscale.pdf yang dihasilkan.',
        ],
        sections: [
            {
                heading: 'Cara kerjanya: render, abu-abukan, susun ulang',
                body: 'Setiap halaman dirender menjadi gambar pada skala 1,5x, lalu nilai merah, hijau, dan biru tiap piksel dirata-rata menjadi satu nilai abu-abu. Gambar itu disimpan sebagai PNG dan ditempel ke halaman PDF baru. Karena menggunakan rata-rata sederhana, warna cerah dan gelap bisa tampak berbeda dari konversi hitam putih di aplikasi lain.',
            },
            {
                heading: 'Konsekuensi yang perlu Anda tahu',
                body: 'PDF hasilnya berisi gambar, bukan lagi teks asli, sehingga teks tidak bisa diseleksi, dicari, atau disalin. Tautan dan kolom formulir juga tidak dipertahankan. Ukuran halaman mengikuti dimensi gambar hasil render, jadi bisa berbeda dari ukuran kertas aslinya.',
            },
            {
                heading: 'Kapan alat ini berguna',
                body: 'Pakai sebelum mencetak laporan berwarna di printer hitam putih agar hasilnya terkontrol, atau saat Anda ingin tampilan seragam untuk dokumen hasil pindai berwarna. Bila yang Anda butuhkan hanyalah membalik warna, coba Balik Warna; bila teks harus tetap bisa dicari, jalankan OCR PDF setelahnya.',
            },
        ],
        faq: [
            { q: 'Apakah teks di PDF hasilnya masih bisa disalin?', a: 'Tidak. Halaman diubah menjadi gambar, jadi teks tidak dapat diseleksi. Jalankan OCR PDF pada hasilnya bila perlu teks yang dapat dicari.' },
            { q: 'Apakah ukuran berkas pasti mengecil?', a: 'Tidak ada jaminan. Setiap halaman menjadi gambar PNG, sehingga ukurannya bergantung pada isi halaman, dan bisa lebih besar dari aslinya.' },
            { q: 'Apakah berkas saya diunggah?', a: 'Tidak. Pemrosesan dilakukan di browser Anda dan hasilnya diunduh langsung dari perangkat.' },
            { q: 'Bagaimana warna diubah menjadi abu-abu?', a: 'Nilai merah, hijau, dan biru tiap piksel dirata-rata. Tidak ada pengaturan kontras atau ambang hitam putih.' },
            { q: 'Kenapa PDF saya ditolak?', a: 'PDF terproteksi password tidak bisa diproses. Buka kuncinya dulu dengan Buka Kunci PDF.' },
        ],
        related: ['invert-colors', 'compress', 'change-background-color', 'ocr-pdf'],
    },

    'pdf-to-zip': {
        title: 'PDF ke ZIP Online: Kemas Banyak PDF Jadi Satu | Merah Putih',
        description:
            'Kemas beberapa berkas PDF ke dalam satu arsip ZIP untuk dikirim atau diunggah sekaligus. Nama berkas asli dipertahankan, diproses di browser tanpa upload.',
        h1: 'PDF ke ZIP Online',
        intro:
            'PDF ke ZIP memasukkan beberapa berkas PDF ke dalam satu arsip ZIP agar mudah dikirim, diunggah, atau disimpan bersama. Berkas tidak digabung menjadi satu dokumen; masing-masing tetap utuh dengan nama aslinya. Seluruh proses berjalan di browser Anda.',
        steps: [
            'Ketuk "Ketuk untuk memilih berkas" lalu pilih satu atau beberapa PDF, atau tarik ke kotak unggah.',
            'Tambah berkas lain dengan tombol "Tambah Berkas", atau kosongkan daftar dengan "Hapus Semua".',
            'Ketuk tombol "Buat Berkas ZIP".',
            'Unduh pdfs.zip dan ekstrak untuk memastikan semua berkas ada di dalamnya.',
        ],
        sections: [
            {
                heading: 'Berbeda dari Gabung PDF',
                body: 'Gabung PDF menyatukan halaman dari beberapa berkas menjadi satu dokumen. Alat ini tidak mengubah isi PDF sama sekali; ia hanya menaruh tiap berkas utuh ke dalam arsip. Pakai bila penerima memang butuh berkas terpisah, misalnya satu PDF per lampiran atau per pegawai.',
            },
            {
                heading: 'Ukuran dan isi arsip',
                body: 'PDF umumnya sudah terkompresi, dan alat ini tidak menyediakan pengaturan tingkat kompresi, jadi ukuran ZIP biasanya mendekati jumlah ukuran berkas aslinya. Bila batas ukuran lampiran menjadi kendala, perkecil tiap PDF dengan Kompres PDF sebelum dikemas. Berkas yang tidak berupa PDF yang kebetulan terpilih juga akan ikut masuk apa adanya.',
            },
            {
                heading: 'Hati-hati dengan nama berkas yang sama',
                body: 'Nama berkas di dalam ZIP mengikuti nama berkas aslinya. Bila dua berkas bernama sama, salah satunya bisa menimpa yang lain di arsip, jadi ubah namanya dulu. Alat ini tidak menambahkan password ke ZIP; untuk melindungi isi PDF, gunakan Kunci PDF pada tiap berkas sebelum dikemas.',
            },
        ],
        faq: [
            { q: 'Apakah berkas saya dikirim ke server?', a: 'Tidak. ZIP dibuat di browser Anda dan diunduh langsung dari perangkat.' },
            { q: 'Apa nama berkas hasilnya?', a: 'Selalu pdfs.zip. Berkas di dalamnya memakai nama aslinya.' },
            { q: 'Apakah ZIP-nya bisa diberi password?', a: 'Tidak ada fitur itu di alat ini. Anda dapat mengunci setiap PDF terlebih dulu dengan alat Kunci PDF.' },
            { q: 'Apakah PDF di dalamnya diubah?', a: 'Tidak. Isi tiap berkas dimasukkan apa adanya ke arsip, tanpa diubah atau dikompresi ulang.' },
            { q: 'Berapa banyak berkas yang bisa dimasukkan?', a: 'Tidak ada batas yang ditetapkan alat ini. Batas praktisnya adalah memori perangkat Anda, karena semua berkas dimuat dulu ke memori.' },
        ],
        related: ['merge', 'compress', 'split', 'encrypt'],
    },

    'fix-dimensions': {
        title: 'Samakan Ukuran Halaman PDF: A4, Letter, Kustom | Merah Putih',
        description:
            'Seragamkan ukuran semua halaman PDF ke A4, Letter, Legal, A3, A5, Tabloid, atau ukuran kustom. Pilih mode sesuaikan atau penuhi, diproses di browser.',
        h1: 'Samakan Ukuran Halaman PDF',
        intro:
            'Samakan Ukuran Halaman mengubah semua halaman PDF yang ukurannya campur aduk menjadi satu ukuran tujuan yang seragam, misalnya A4. Isi halaman diskalakan dan ditempatkan di tengah, dengan pilihan agar semua konten tetap utuh atau memenuhi seluruh halaman. Pemrosesan dilakukan di browser Anda.',
        steps: [
            'Pilih satu berkas PDF lalu tunggu opsi muncul.',
            'Atur "Ukuran Tujuan" (A4, Letter, Legal, Tabloid, A3, A5, atau Ukuran Kustom) dan "Orientasi" (Potret atau Lanskap). Untuk ukuran kustom, isi Lebar, Tinggi, dan Satuan (Inci atau Milimeter).',
            'Pilih "Metode Penskalaan Konten": Sesuaikan atau Penuhi, lalu tentukan "Warna Latar" untuk area kosong.',
            'Ketuk "Samakan Ukuran Halaman" dan unduh standardized.pdf.',
        ],
        sections: [
            {
                heading: 'Sesuaikan atau Penuhi: pilih yang mana',
                body: 'Mode Sesuaikan memperkecil atau memperbesar halaman sampai seluruhnya muat, sehingga semua konten tetap utuh tetapi mungkin muncul bilah di sisi halaman dengan warna latar pilihan Anda. Mode Penuhi menutup seluruh halaman, tetapi bagian yang melebihi batas akan terpotong. Untuk dokumen resmi yang tidak boleh terpotong, gunakan Sesuaikan.',
            },
            {
                heading: 'Orientasi berlaku untuk semua halaman',
                body: 'Orientasi yang Anda pilih dipakai pada setiap halaman hasil. Halaman sumber yang berorientasi lain tidak diputar otomatis; ia hanya diskalakan agar muat, sehingga bisa muncul bilah lebar di atas dan bawah. Bila sebagian halaman perlu diputar dulu, gunakan alat Putar PDF sebelum menyeragamkan.',
            },
            {
                heading: 'Hasil dan batasan',
                body: 'Setiap halaman asli disematkan ke halaman baru sebagai konten, jadi teks dan grafik vektor tidak diubah menjadi gambar. Elemen interaktif seperti tautan atau kolom formulir tidak dijamin ikut terbawa. Gunakan Dimensi Halaman lebih dulu bila ingin mengetahui ukuran tiap halaman sebelum diseragamkan.',
            },
        ],
        faq: [
            { q: 'Ukuran apa saja yang tersedia?', a: 'A4 (bawaan), Letter, Legal, Tabloid, A3, A5, atau Ukuran Kustom dalam inci atau milimeter.' },
            { q: 'Apakah isi halaman ikut diubah menjadi gambar?', a: 'Tidak. Halaman asli disematkan sebagai konten ke halaman baru, jadi teks tidak berubah menjadi piksel.' },
            { q: 'Apa gunanya Warna Latar?', a: 'Dipakai untuk mengisi area kosong yang muncul pada mode Sesuaikan. Pada mode Penuhi, area itu tertutup konten sehingga warnanya praktis tidak terlihat.' },
            { q: 'Apakah ada halaman yang bisa dilewati?', a: 'Tidak. Semua halaman diubah ke ukuran tujuan yang sama.' },
            { q: 'Apakah berkas saya diunggah?', a: 'Tidak. Semua perhitungan dan penyusunan PDF terjadi di browser Anda.' },
        ],
        related: ['page-dimensions', 'n-up', 'cropper', 'merge'],
    },

    'page-dimensions': {
        title: 'Cek Dimensi Halaman PDF: Ukuran dan Orientasi | Merah Putih',
        description:
            'Lihat ukuran persis setiap halaman PDF dalam poin, inci, milimeter, atau piksel, lengkap dengan nama ukuran standar dan orientasinya. Tanpa upload.',
        h1: 'Cek Dimensi Halaman PDF',
        intro:
            'Dimensi Halaman menampilkan tabel ukuran setiap halaman PDF: lebar x tinggi, ukuran standar seperti A4, dan orientasinya. Berguna untuk memeriksa apakah dokumen siap cetak atau seragam. Berkas hanya dibaca di browser Anda dan tidak diubah.',
        steps: [
            'Pilih satu berkas PDF dari perangkat atau tarik ke kotak unggah.',
            'Tabel akan muncul otomatis setelah berkas dimuat; tidak ada tombol proses.',
            'Ganti "Satuan Tampilan" antara Poin (pt), Inci (in), Milimeter (mm), atau Piksel (pada 96 DPI).',
            'Baca kolom "Halaman #", "Dimensi (L x T)", "Ukuran Standar", dan "Orientasi" untuk setiap halaman.',
        ],
        sections: [
            {
                heading: 'Yang ditampilkan tabel',
                body: 'Setiap baris memuat nomor halaman, lebar dan tinggi dengan dua angka desimal, nama ukuran standar, dan orientasi. Nama standar yang dikenali meliputi A4, Letter, Legal, Tabloid, A3, dan A5, dengan toleransi sekitar 1 poin dan tidak peduli apakah halaman potret atau lanskap. Ukuran lain ditulis "Kustom".',
            },
            {
                heading: 'Memahami satuan',
                body: 'Poin adalah satuan asli PDF, dengan 72 poin sama dengan satu inci. Milimeter berguna untuk membandingkan dengan ukuran kertas, sedangkan piksel dihitung dengan asumsi 96 DPI sehingga hanya perkiraan untuk tampilan layar. Mengganti satuan hanya mengubah tampilan, bukan berkasnya.',
            },
            {
                heading: 'Kapan memeriksa dimensi',
                body: 'Periksa sebelum mencetak atau mengunggah ke portal yang mensyaratkan ukuran tertentu, atau bila hasil gabungan beberapa PDF terlihat tidak sama besar. Halaman dengan orientasi atau ukuran berbeda akan langsung terlihat di tabel. Setelah itu, seragamkan lewat Samakan Ukuran Halaman bila diperlukan.',
            },
        ],
        faq: [
            { q: 'Apakah alat ini mengubah PDF saya?', a: 'Tidak. Ia hanya membaca ukuran halaman dan menampilkannya di tabel; tidak ada berkas yang dihasilkan.' },
            { q: 'Bagaimana orientasi ditentukan?', a: 'Halaman dengan lebar lebih besar dari tinggi disebut Lanskap, selain itu Potret.' },
            { q: 'Kenapa ukuran halaman saya tertulis Kustom?', a: 'Ukurannya tidak cocok, dalam toleransi sekitar 1 poin, dengan A4, Letter, Legal, Tabloid, A3, atau A5. Itu normal untuk kertas ukuran lain atau hasil pindai.' },
            { q: 'Apakah satuan piksel akurat?', a: 'Itu hasil konversi dengan asumsi 96 DPI, jadi hanya perkiraan. Ukuran piksel gambar bergantung pada resolusi yang Anda pilih saat merender.' },
            { q: 'Apakah berkas saya diunggah?', a: 'Tidak. PDF dibaca langsung di browser Anda.' },
        ],
        related: ['fix-dimensions', 'view-metadata', 'cropper', 'n-up'],
    },

    flatten: {
        title: 'Ratakan PDF Online: Kunci Isian Formulir | Merah Putih',
        description:
            'Ratakan kolom formulir PDF agar isiannya menjadi bagian halaman dan tidak bisa diedit lagi. Diproses di browser Anda tanpa mengunggah berkas.',
        h1: 'Ratakan PDF Online',
        intro:
            'Ratakan PDF mengubah kolom formulir interaktif menjadi bagian tetap dari halaman, sehingga isiannya tidak bisa diubah lagi di pengisi formulir. Langkah ini lazim dilakukan setelah formulir selesai diisi dan siap dikirim. Prosesnya berjalan di browser Anda.',
        steps: [
            'Pilih satu berkas PDF, misalnya formulir yang sudah Anda isi.',
            'Ketuk tombol "Ratakan PDF" setelah berkas dimuat.',
            'Tunggu proses selesai, lalu unduh flattened.pdf.',
            'Buka hasilnya dan periksa bahwa isian tampil seperti yang diharapkan.',
        ],
        sections: [
            {
                heading: 'Apa yang sebenarnya diratakan',
                body: 'Alat ini menjalankan perataan pada kolom formulir PDF: kotak teks, centang, dan pilihan yang diisi. Setelah diratakan, tampilannya digambar langsung ke halaman, sehingga tidak ada lagi kolom yang bisa diklik atau diketik. Komentar atau sorotan biasa tidak diproses secara terpisah oleh alat ini; untuk menghapusnya gunakan Hapus Anotasi.',
            },
            {
                heading: 'Simpan salinan yang bisa diedit',
                body: 'Perataan tidak bisa dibatalkan di alat ini, jadi simpan dulu berkas asli bila isian mungkin perlu direvisi. Bila PDF tidak memiliki kolom formulir, tidak ada yang diratakan dan berkas hasilnya pada dasarnya dokumen yang sama dengan yang disimpan ulang. Tanda tangan digital yang sudah ada tidak bisa diharapkan tetap valid karena berkas disimpan ulang.',
            },
            {
                heading: 'Bukan pengganti proteksi',
                body: 'Meratakan membuat isian tidak bisa diedit lewat formulir, tetapi bukan fitur keamanan: teks pada halaman tetap dapat dibaca atau disalin. Bila Anda perlu membatasi pencetakan atau penyalinan, gunakan Ubah Izin Akses atau Kunci PDF setelahnya.',
            },
        ],
        faq: [
            { q: 'Apakah semua anotasi ikut diratakan?', a: 'Alat ini meratakan kolom formulir. Jenis anotasi lain seperti komentar tidak ditangani secara khusus.' },
            { q: 'Apakah hasilnya masih bisa diisi ulang?', a: 'Tidak. Setelah diratakan, kolom tidak lagi interaktif. Simpan berkas asli bila Anda mungkin perlu mengubah isian.' },
            { q: 'Apa yang terjadi bila PDF tidak punya formulir?', a: 'Tidak ada kolom yang diratakan, sehingga hasilnya pada dasarnya sama dengan berkas asli. Pada kondisi tertentu Anda mungkin melihat pesan bahwa formulir tidak ditemukan.' },
            { q: 'Apakah berkas saya diunggah ke server?', a: 'Tidak. Perataan dilakukan di browser Anda, termasuk penyimpanan hasilnya.' },
            { q: 'Kenapa PDF saya ditolak?', a: 'PDF yang diproteksi password harus dibuka kuncinya dulu lewat Buka Kunci PDF.' },
        ],
        related: ['form-filler', 'sign-pdf', 'remove-annotations', 'encrypt'],
    },

    'view-metadata': {
        title: 'Lihat Metadata PDF: Info, Formulir, dan XMP | Merah Putih',
        description:
            'Baca properti internal PDF seperti judul, penulis, tanggal, kolom formulir, dan XMP mentah. Hanya melihat, berkas tidak diubah dan tidak diunggah.',
        h1: 'Lihat Metadata PDF',
        intro:
            'Lihat Metadata PDF menampilkan data tersembunyi di dalam berkas PDF: properti dokumen, kolom formulir interaktif, dan metadata XMP mentah. Berguna untuk memeriksa judul, penulis, atau aplikasi pembuat sebelum berkas dibagikan. Berkas hanya dibaca di browser Anda dan tidak diubah.',
        steps: [
            'Pilih satu berkas PDF dari perangkat atau tarik ke kotak unggah.',
            'Tunggu pesan "Menganalisis metadata PDF secara lengkap..." selesai.',
            'Baca bagian "Info Dictionary", "Kolom Formulir Interaktif", dan "Metadata XMP (XML Mentah)" yang tampil di bawah.',
            'Bila ingin mengubah atau membersihkan datanya, lanjutkan dengan Edit Metadata atau Hapus Metadata.',
        ],
        sections: [
            {
                heading: 'Tiga bagian yang ditampilkan',
                body: 'Info Dictionary memuat properti standar seperti Title, Author, Creator, dan Producer, ditambah tanggal pembuatan dan perubahan yang diterjemahkan ke format tanggal perangkat Anda. Bagian formulir mencantumkan nama dan nilai tiap kolom interaktif. Bagian XMP menampilkan XML mentah apa adanya, yang cocok bagi Anda yang ingin memeriksa detailnya.',
            },
            {
                heading: 'Kapan sebaiknya memeriksa metadata',
                body: 'Sebelum mengirim dokumen ke pihak luar, cek apakah ada nama penulis atau nama aplikasi yang tidak ingin Anda tampilkan. Anda juga bisa memeriksa kapan berkas dibuat atau terakhir diubah. Kolom yang belum diisi ditulis sebagai belum diatur, sehingga jelas mana yang kosong.',
            },
            {
                heading: 'Hanya melihat, tidak mengubah',
                body: 'Alat ini tidak memiliki tombol proses dan tidak menghasilkan berkas baru. Metadata dari aplikasi pembuat bisa tidak lengkap atau berbeda dari isi sebenarnya dokumen, jadi anggap sebagai petunjuk, bukan bukti. PDF yang diproteksi password harus dibuka dulu sebelum bisa dibaca.',
            },
        ],
        faq: [
            { q: 'Apakah PDF saya berubah setelah dilihat?', a: 'Tidak. Alat ini hanya membaca dan menampilkan data; tidak ada berkas yang dihasilkan atau disimpan ulang.' },
            { q: 'Apa itu XMP?', a: 'XMP adalah blok metadata berbentuk XML yang bisa disematkan di PDF. Alat ini menampilkannya mentah, tanpa penyederhanaan.' },
            { q: 'Kenapa beberapa kolom tertulis "Belum Diatur"?', a: 'Berarti berkas tidak menyimpan nilai untuk properti itu. Itu normal untuk PDF yang dibuat tanpa mengisi judul atau penulis.' },
            { q: 'Apakah berkas saya diunggah?', a: 'Tidak. Pembacaan metadata dilakukan di browser Anda.' },
            { q: 'Bagaimana kalau tidak ada data yang tampil?', a: 'Bagian tanpa data akan ditandai tidak ditemukan. Bila berkas rusak atau strukturnya tidak lazim, Anda akan melihat pesan kesalahan.' },
        ],
        related: ['edit-metadata', 'remove-metadata', 'page-dimensions', 'change-permissions'],
    },
};

export const contentEn: Record<string, ToolContent> = {
    'pdf-to-png': {
        title: 'PDF to PNG Online: Lossless Image of Every Page | Merah Putih',
        description:
            'Render every PDF page as a lossless PNG image and download them all in one ZIP. Runs in your browser, so your file is never uploaded anywhere.',
        h1: 'PDF to PNG Online',
        intro:
            'PDF to PNG renders each page of a PDF as a PNG image, a format that does not lose quality when saved. It suits fine lines, small text, and diagrams that need to stay crisp. All pages come back in a single ZIP, created entirely in your browser.',
        steps: [
            'Tap "Tap to choose a file" or drag one PDF onto the upload box.',
            'Wait for the file to load. A "Your file is ready" panel appears with a download button.',
            'Tap "Download All as ZIP". Pages are rendered and converted one at a time, so a long PDF takes longer.',
            'Open converted_pngs.zip. It contains page_1.png, page_2.png, and so on, matching the page numbers.',
        ],
        sections: [
            {
                heading: 'Why PNG instead of JPG',
                body: 'PNG uses lossless compression, so letter edges and table borders stay clean instead of picking up the speckles you can see in lossy JPG. The trade-off is file size: PNG pages are usually larger, especially when a page contains photos. Choose PNG for screenshots of documents, slides, diagrams, or pages made mostly of text and lines.',
            },
            {
                heading: 'Resolution and what you lose by rasterizing',
                body: 'Each page is rendered at 2x scale relative to its size in the PDF, so an A4 page produces an image roughly twice as wide as its 72-points-per-inch size. There is no control for changing the scale, so the resolution is fixed. Because the output is pixels, text inside the image can no longer be selected or searched, and links on the page are not kept.',
            },
            {
                heading: 'PNG can hold transparency, but do not count on it here',
                body: 'The PNG format itself can store a transparent background. This tool, however, draws the PDF page onto a canvas as it is, so you should not rely on a see-through background in the result. If you plan to drop the images into slides or a design, check one page in the target app first.',
            },
        ],
        faq: [
            { q: 'Is my PDF uploaded to a server?', a: 'No. Rendering and ZIP creation both happen in your browser, so the file stays on your device.' },
            { q: 'How are the output files named?', a: 'Everything is saved in converted_pngs.zip as page_1.png, page_2.png, and so on, following page order.' },
            { q: 'Can I convert only certain pages?', a: 'There is no page selection here; every page is converted. If you only need a few, pull them out first with the Extract Pages tool and convert the result.' },
            { q: 'Why was my PDF rejected?', a: 'Password-protected PDFs are refused. Unlock the file with the Unlock PDF tool first, then try again.' },
            { q: 'How is this different from PDF to JPG?', a: 'PDF to JPG gives smaller files but uses lossy compression. PNG preserves edge detail at the cost of a file size that is usually larger.' },
        ],
        related: ['pdf-to-jpg', 'png-to-pdf', 'pdf-to-webp', 'compress'],
    },

    'pdf-to-webp': {
        title: 'PDF to WebP Online: Lightweight Images for the Web | Merah Putih',
        description:
            'Convert PDF pages to WebP images at 90% quality for websites and apps. Every page downloads in one ZIP, processed directly in your browser.',
        h1: 'PDF to WebP Online',
        intro:
            'PDF to WebP turns each page of a PDF into a WebP image, a modern format designed for pictures on the web. The results are packed in one ZIP and built in your browser, with no upload. It is a good fit when you want to publish pieces of a document on a site or in an app.',
        steps: [
            'Choose one PDF by tapping the upload box or dragging the file onto it.',
            'Once the file loads, a "Your file is ready" panel shows the download button.',
            'Tap "Download All as ZIP" and wait while every page is rendered.',
            'Extract converted_webp.zip to get page_1.webp, page_2.webp, and so on.',
        ],
        sections: [
            {
                heading: 'WebP for web content',
                body: 'WebP was developed to show images on the web at smaller file sizes than older formats. This tool saves each page through your browser at a quality setting of 0.9 (90%), so it is mildly lossy. Use it for catalogue pages, brochures, or page snippets going onto a blog, an online shop, or an app.',
            },
            {
                heading: 'Check browser and app support',
                body: 'Your browser does the WebP encoding. If it cannot encode WebP, the saved file may actually contain PNG data despite the .webp extension, so open one result to confirm. Older apps and some print software may not open WebP at all, in which case PNG or JPG is the safer choice.',
            },
            {
                heading: 'Scale, quality, and limits',
                body: 'Pages are rendered at 2x scale and saved at a fixed 90% quality; neither can be changed in the interface. Text in the images can no longer be selected because the page becomes pixels. Documents with dozens of pages use a lot of memory, so on an older phone split the PDF first.',
            },
        ],
        faq: [
            { q: 'Will the WebP files open on every device?', a: 'Modern browsers generally handle them, but some older apps do not. If the images are going into software whose support is unclear, test one page first.' },
            { q: 'What quality setting is used?', a: 'A fixed 90% at 2x scale. There is no field to change it, so every download uses the same settings.' },
            { q: 'Is my file sent to a server?', a: 'No. Conversion and ZIP building happen entirely in your browser.' },
            { q: 'What are the output files called?', a: 'The archive is converted_webp.zip, holding page_1.webp, page_2.webp, and so on.' },
            { q: 'When should I pick PNG over WebP?', a: 'If the images must avoid lossy compression, or will be opened in software that does not support WebP, use PDF to PNG instead.' },
        ],
        related: ['pdf-to-png', 'webp-to-pdf', 'pdf-to-jpg', 'compress'],
    },

    'pdf-to-bmp': {
        title: 'PDF to BMP Online: Uncompressed 24-bit Bitmaps | Merah Putih',
        description:
            'Turn PDF pages into uncompressed 24-bit BMP images for legacy software or pixel-level processing. Delivered as a ZIP, converted in your browser.',
        h1: 'PDF to BMP Online',
        intro:
            'PDF to BMP saves every page as an uncompressed 24-bit bitmap, a plain format that almost any older program can read. The files are large, so this tool is for specific needs rather than for sharing over chat. Everything happens in your browser.',
        steps: [
            'Choose one PDF from your device or drag it onto the upload box.',
            'Tap the "Convert to BMP & Download ZIP" button.',
            'Follow the "Processing page X of N" message until it finishes, then wait for the ZIP packaging step.',
            'Extract converted_bmp_images.zip. Inside are page_1.bmp, page_2.bmp, and so on.',
        ],
        sections: [
            {
                heading: 'What BMP is and when it still helps',
                body: 'BMP stores the colour of every pixel as it is, with no compression, so the structure is simple and easy for old programs, embedded devices, or your own pixel-handling code to read. Nothing is lost to compression, but file size balloons. For sharing or uploading, PNG or JPG is almost always more practical.',
            },
            {
                heading: 'File sizes to expect',
                body: 'This tool writes 24-bit BMP, meaning 3 bytes per pixel, from pages rendered at 1.5x scale. An A4 page at that scale is about 893 x 1263 pixels, which works out to roughly 3.4 MB per page based on those dimensions. A document of several dozen pages can reach hundreds of megabytes and strain browser memory, so split long PDFs first.',
            },
            {
                heading: 'A hand-written BMP encoder, no transparency',
                body: 'Unlike the other image converters on this site, the BMP is produced by the tool\'s own encoder code: a 54-byte header, blue-green-red byte order, and rows written top to bottom. The 24-bit format has no transparency channel, and the resolution is recorded as 72 DPI. As with any page-to-image conversion, text in the result cannot be selected.',
            },
        ],
        faq: [
            { q: 'Why are the BMP files so large?', a: 'BMP is not compressed: each pixel takes 3 bytes. File size depends on pixel count, not on what the page contains.' },
            { q: 'Does the ZIP make them smaller?', a: 'The tool has no compression setting, so do not expect a meaningful reduction. If size matters, use PDF to JPG or PDF to PNG instead.' },
            { q: 'What resolution do I get?', a: 'Pages are rendered at 1.5x their PDF size, and there is no field to change that.' },
            { q: 'Is my file uploaded?', a: 'No. Rendering, BMP encoding, and ZIP creation all run in your browser.' },
            { q: 'Can I pick specific pages?', a: 'No, every page is converted. Use Extract Pages first if you only need some of them.' },
        ],
        related: ['bmp-to-pdf', 'pdf-to-png', 'pdf-to-tiff', 'pdf-to-jpg'],
    },

    'pdf-to-tiff': {
        title: 'PDF to TIFF Online: One Archive-Ready File Per Page | Merah Putih',
        description:
            'Convert PDF pages to separate TIFF files for archives, scans, or document management systems. Packed in a ZIP and processed in your browser.',
        h1: 'PDF to TIFF Online',
        intro:
            'PDF to TIFF turns each page of a PDF into its own TIFF file, a format widely used for archives and scanned records. Encoding uses the UTIF library right in your browser, so your file is not sent to a server. Every result is packed into one ZIP.',
        steps: [
            'Choose one PDF through the upload box or drag it in.',
            'Tap the "Convert to TIFF & Download ZIP" button.',
            'Wait while each page is rendered and encoded as a TIFF.',
            'Extract converted_tiff_images.zip. It holds page_1.tiff, page_2.tiff, and so on.',
        ],
        sections: [
            {
                heading: 'TIFF for archives and document workflows',
                body: 'TIFF is an old, well-established format in scanning, archiving, and document management, valued for keeping pixel quality and for broad support in professional software. Use this tool when the destination system asks for TIFF, for example when importing into an archive application or a desktop OCR program. For quick sharing, JPG or PNG is lighter and easier to open.',
            },
            {
                heading: 'One page, one file',
                body: 'This tool does not build multi-page TIFFs. Each PDF page becomes its own page_N.tiff file, rendered at 2x scale. There are no compression or DPI options, so check the size of the output, which can be large for long documents.',
            },
            {
                heading: 'What to know before converting',
                body: 'The output is a pixel image, so text can no longer be selected or searched. If you need searchable text from those images, run OCR on the original PDF or on the converted files in another program. The browser keeps every page in memory until the ZIP is built, so split very long documents first.',
            },
        ],
        faq: [
            { q: 'Do I get one multi-page TIFF?', a: 'No. Each PDF page becomes a separate TIFF file inside the ZIP.' },
            { q: 'Which library creates the TIFF files?', a: 'UTIF, running in your browser. Nothing is sent to a server.' },
            { q: 'Can I choose DPI or compression?', a: 'No. Pages are rendered at 2x scale and the tool shows no compression settings.' },
            { q: 'Is TIFF accepted for official records?', a: 'TIFF is common in archiving workflows, but whether it meets a particular archive standard is decided by the organization you are submitting to, not by this tool. Ask them for their format requirements.' },
            { q: 'Why can\'t my PDF be loaded?', a: 'Password-protected PDFs are refused. Unlock the file with the Unlock PDF tool first.' },
        ],
        related: ['tiff-to-pdf', 'pdf-to-bmp', 'ocr-pdf', 'pdf-to-png'],
    },

    'pdf-to-greyscale': {
        title: 'PDF to Greyscale Online: Black and White Print | Merah Putih',
        description:
            'Convert every page of a PDF to greyscale to save ink when printing. Runs in your browser with no upload; the result is a new PDF made of images.',
        h1: 'PDF to Greyscale Online',
        intro:
            'PDF to Greyscale strips the colour from every page and produces a new PDF in shades of grey. It helps when you print colour documents on a black-and-white printer or want a uniform look. Everything runs in your browser, with no file upload.',
        steps: [
            'Choose one PDF from your device or drag it onto the upload box.',
            'Tap the "Convert to Greyscale" button.',
            'Wait while the pages are rendered and rebuilt into a new PDF.',
            'Download the resulting greyscale.pdf.',
        ],
        sections: [
            {
                heading: 'How it works: render, grey out, rebuild',
                body: 'Each page is rendered to an image at 1.5x scale, then the red, green, and blue values of every pixel are averaged into a single grey value. That image is saved as a PNG and placed on a page of a new PDF. Because it is a plain average, bright and dark colours may look different from a black-and-white conversion in other software.',
            },
            {
                heading: 'Consequences you should know about',
                body: 'The resulting PDF contains images rather than the original text, so you cannot select, search, or copy the words. Links and form fields are not kept either. Page size follows the dimensions of the rendered image, so it can differ from the original paper size.',
            },
            {
                heading: 'When this is useful',
                body: 'Use it before printing a colour report on a monochrome printer so you can see the result in advance, or to give scanned colour documents a consistent look. If you only need to flip the colours, try Invert Colors instead; if the text must stay searchable, run OCR PDF on the result.',
            },
        ],
        faq: [
            { q: 'Can I still copy text from the output PDF?', a: 'No. Pages become images, so the text is not selectable. Run OCR PDF on the result if you need searchable text.' },
            { q: 'Will the file definitely get smaller?', a: 'There is no guarantee. Each page becomes a PNG image, so the size depends on the page content and can even end up larger than the original.' },
            { q: 'Is my file uploaded?', a: 'No. Processing happens in your browser and the result downloads straight from your device.' },
            { q: 'How is colour turned into grey?', a: 'The red, green, and blue values of each pixel are averaged. There are no contrast or black-and-white threshold settings.' },
            { q: 'Why was my PDF rejected?', a: 'Password-protected PDFs cannot be processed. Unlock the file first with Unlock PDF.' },
        ],
        related: ['invert-colors', 'compress', 'change-background-color', 'ocr-pdf'],
    },

    'pdf-to-zip': {
        title: 'PDF to ZIP Online: Bundle Several PDFs Into One | Merah Putih',
        description:
            'Pack several PDF files into a single ZIP archive for sending or uploading at once. Original file names are kept; processed in your browser, no upload.',
        h1: 'PDF to ZIP Online',
        intro:
            'PDF to ZIP puts several PDF files into one ZIP archive so they are easy to send, upload, or store together. The files are not merged into one document; each stays whole under its original name. The whole process runs in your browser.',
        steps: [
            'Tap "Tap to choose a file" and select one or more PDFs, or drag them onto the upload box.',
            'Add more with the "Add Files" button, or empty the list with "Remove All".',
            'Tap the "Create ZIP File" button.',
            'Download pdfs.zip and extract it to confirm every file is inside.',
        ],
        sections: [
            {
                heading: 'Not the same as Merge PDF',
                body: 'Merge PDF joins the pages of several files into one document. This tool does not touch the contents of any PDF; it only places each complete file inside an archive. Use it when the recipient really needs separate files, such as one PDF per attachment or per employee.',
            },
            {
                heading: 'Archive size and contents',
                body: 'PDFs are usually compressed already, and this tool offers no compression-level setting, so the ZIP will typically be close to the combined size of the originals. If an attachment size limit is the problem, shrink each PDF with Compress PDF before bundling. Any non-PDF file that happens to be selected is also added as it is.',
            },
            {
                heading: 'Watch out for duplicate file names',
                body: 'File names inside the ZIP follow the original names. If two files share a name, one may overwrite the other in the archive, so rename them first. The tool does not add a password to the ZIP; to protect the contents, use Encrypt PDF on each file before bundling.',
            },
        ],
        faq: [
            { q: 'Are my files sent to a server?', a: 'No. The ZIP is built in your browser and downloaded straight from your device.' },
            { q: 'What is the output file called?', a: 'Always pdfs.zip. The files inside keep their original names.' },
            { q: 'Can the ZIP be password-protected?', a: 'Not with this tool. You can lock each PDF beforehand using Encrypt PDF.' },
            { q: 'Are the PDFs changed in any way?', a: 'No. Each file goes into the archive as it is, without being edited or recompressed.' },
            { q: 'How many files can I add?', a: 'The tool sets no limit. The practical limit is your device memory, because all files are loaded into memory first.' },
        ],
        related: ['merge', 'compress', 'split', 'encrypt'],
    },

    'fix-dimensions': {
        title: 'Make PDF Pages the Same Size: A4, Letter, Custom | Merah Putih',
        description:
            'Standardize every PDF page to A4, Letter, Legal, A3, A5, Tabloid, or a custom size. Choose fit or fill scaling; processed in your browser.',
        h1: 'Standardize PDF Page Size',
        intro:
            'This tool takes a PDF whose pages come in mixed sizes and resizes them all to one target size such as A4. Page content is scaled and centred, and you decide whether everything must stay visible or the page must be completely covered. It all runs in your browser.',
        steps: [
            'Choose one PDF and wait for the options to appear.',
            'Set "Target Size" (A4, Letter, Legal, Tabloid, A3, A5, or Custom Size...) and "Orientation" (Portrait or Landscape). For a custom size, fill in Width, Height, and Unit (Inches or Millimeters).',
            'Pick the "Content Scaling Method", Fit or Fill, and choose a "Background Color" for any empty areas.',
            'Tap "Standardize Pages" and download standardized.pdf.',
        ],
        sections: [
            {
                heading: 'Fit or Fill: which to choose',
                body: 'Fit shrinks or enlarges each page until all of it fits, so nothing is cut off, but bars may appear at the edges in the background colour you chose. Fill covers the whole target page, and anything that overflows is cropped. For official paperwork that must not lose any edge content, use Fit.',
            },
            {
                heading: 'The orientation applies to every page',
                body: 'Whichever orientation you pick is used for each output page. A source page with the other orientation is not rotated automatically; it is only scaled to fit, so wide bars can appear above and below. If some pages need turning first, use the Rotate tool before standardizing.',
            },
            {
                heading: 'Results and limits',
                body: 'Each original page is embedded into the new page as content, so text and vector graphics are not converted to images. Interactive elements such as links or form fields are not guaranteed to carry over. To learn what size each page is before you standardize, check them with Page Dimensions.',
            },
        ],
        faq: [
            { q: 'Which target sizes are available?', a: 'A4 (the default), Letter, Legal, Tabloid, A3, A5, or a custom size in inches or millimeters.' },
            { q: 'Does the content get turned into images?', a: 'No. The original pages are embedded as content in the new pages, so text does not become pixels.' },
            { q: 'What is the background colour for?', a: 'It fills the empty areas that appear in Fit mode. In Fill mode the content covers the page, so the colour is practically invisible.' },
            { q: 'Can I skip certain pages?', a: 'No. Every page is converted to the same target size.' },
            { q: 'Is my file uploaded?', a: 'No. All calculations and the new PDF are produced in your browser.' },
        ],
        related: ['page-dimensions', 'n-up', 'cropper', 'merge'],
    },

    'page-dimensions': {
        title: 'Check PDF Page Dimensions: Size and Orientation | Merah Putih',
        description:
            'See the exact size of each PDF page in points, inches, millimeters, or pixels, with the standard paper name and orientation. Nothing is uploaded.',
        h1: 'Check PDF Page Dimensions',
        intro:
            'Page Dimensions shows a table with the size of every page in a PDF: width x height, a standard paper name such as A4, and the orientation. It helps you confirm a document is ready to print or consistent throughout. The file is only read in your browser and never changed.',
        steps: [
            'Choose one PDF from your device or drag it onto the upload box.',
            'The table appears automatically once the file loads; there is no process button.',
            'Switch "Display Unit" between Points (pt), Inches (in), Millimeters (mm), or Pixels (at 96 DPI).',
            'Read the "Page #", "Dimensions (W x H)", "Standard Size", and "Orientation" columns for each page.',
        ],
        sections: [
            {
                heading: 'What the table shows',
                body: 'Each row lists the page number, the width and height to two decimal places, the standard paper name, and the orientation. Recognised names are A4, Letter, Legal, Tabloid, A3, and A5, matched within about 1 point and regardless of whether the page is portrait or landscape. Any other size is labelled "Custom".',
            },
            {
                heading: 'Understanding the units',
                body: 'The point is the native PDF unit, with 72 points to one inch. Millimeters are handy for comparing against paper sizes, while pixels assume 96 DPI and are therefore only an estimate for screen display. Changing the unit changes the view only, not the file.',
            },
            {
                heading: 'When to check dimensions',
                body: 'Check before printing, or before uploading to a portal that requires a specific paper size, or when a merged document looks uneven. Pages with different sizes or orientation stand out immediately in the table. If you need them uniform, follow up with Standardize Page Size.',
            },
        ],
        faq: [
            { q: 'Does this tool modify my PDF?', a: 'No. It only reads page sizes and shows them in a table; no file is produced.' },
            { q: 'How is orientation decided?', a: 'A page wider than it is tall is Landscape; anything else is Portrait.' },
            { q: 'Why is my page size listed as Custom?', a: 'It does not match A4, Letter, Legal, Tabloid, A3, or A5 within roughly 1 point. That is normal for other paper sizes or scanned pages.' },
            { q: 'Is the pixel unit exact?', a: 'It is a conversion assuming 96 DPI, so treat it as an estimate. The real pixel size of an image depends on the resolution used when rendering.' },
            { q: 'Is my file uploaded?', a: 'No. The PDF is read directly in your browser.' },
        ],
        related: ['fix-dimensions', 'view-metadata', 'cropper', 'n-up'],
    },

    flatten: {
        title: 'Flatten PDF Online: Lock Filled-In Form Fields | Merah Putih',
        description:
            'Flatten PDF form fields so what was typed becomes part of the page and can no longer be edited. Runs in your browser; your file is never uploaded.',
        h1: 'Flatten PDF Online',
        intro:
            'Flatten PDF turns interactive form fields into a fixed part of the page, so the entries can no longer be changed in a form filler. It is a common last step once a form is completed and ready to send. Everything runs in your browser.',
        steps: [
            'Choose one PDF, for example a form you have already filled in.',
            'Tap the "Flatten PDF" button once the file has loaded.',
            'Wait for processing to finish, then download flattened.pdf.',
            'Open the result and check that the entries look the way you expect.',
        ],
        sections: [
            {
                heading: 'What actually gets flattened',
                body: 'The tool runs a flatten operation on the PDF\'s form fields: text boxes, checkboxes, and choices that have been filled in. Afterwards their appearance is drawn straight onto the page, so nothing remains to click or type into. Ordinary comments or highlights are not handled separately by this tool; to remove those, use Remove Annotations.',
            },
            {
                heading: 'Keep an editable copy',
                body: 'Flattening cannot be undone inside this tool, so keep the original file if the entries may need revising. If a PDF has no form fields, nothing is flattened and the output is essentially the same document saved again. An existing digital signature should not be expected to stay valid, because the file is re-saved.',
            },
            {
                heading: 'Not a substitute for protection',
                body: 'Flattening stops the entries from being edited as form fields, but it is not a security feature: the text on the page can still be read or copied. If you need to restrict printing or copying, follow up with Change Permissions or Encrypt PDF.',
            },
        ],
        faq: [
            { q: 'Are all annotations flattened too?', a: 'The tool flattens form fields. Other annotation types, such as comments, are not specifically handled.' },
            { q: 'Can the result be filled in again?', a: 'No. Once flattened, the fields are no longer interactive. Keep your original if you might need to change an entry.' },
            { q: 'What happens if the PDF has no form?', a: 'There are no fields to flatten, so the result is essentially the same as the original. In some cases you may see a message that no form was found.' },
            { q: 'Is my file sent to a server?', a: 'No. Flattening and saving both happen in your browser.' },
            { q: 'Why was my PDF refused?', a: 'A password-protected PDF has to be unlocked first with Unlock PDF.' },
        ],
        related: ['form-filler', 'sign-pdf', 'remove-annotations', 'encrypt'],
    },

    'view-metadata': {
        title: 'View PDF Metadata: Info, Form Fields, and XMP | Merah Putih',
        description:
            'Read a PDF\'s hidden properties: title, author, dates, form fields, and raw XMP. View only; your file is not changed and not uploaded anywhere.',
        h1: 'View PDF Metadata',
        intro:
            'View PDF Metadata shows the data hidden inside a PDF file: document properties, interactive form fields, and raw XMP metadata. It is handy for checking the title, author, or creating application before you share a file. The file is only read in your browser and is never modified.',
        steps: [
            'Choose one PDF from your device or drag it onto the upload box.',
            'Wait for the "Analyzing PDF metadata thoroughly..." message to finish.',
            'Read the "Info Dictionary", "Interactive Form Fields", and "XMP Metadata (Raw XML)" sections shown below.',
            'To change or clean the data, continue with Edit Metadata or Remove Metadata.',
        ],
        sections: [
            {
                heading: 'The three sections you will see',
                body: 'The Info Dictionary lists standard properties such as Title, Author, Creator, and Producer, plus creation and modification dates converted to your device\'s date format. The form section lists the name and value of each interactive field. The XMP section prints the raw XML exactly as stored, which suits anyone who wants to inspect the details.',
            },
            {
                heading: 'When it is worth checking metadata',
                body: 'Before sending a document outside your organization, check whether it carries an author name or application name you would rather not show. You can also see when a file was created or last modified. Fields with no value are shown as not set, so it is clear which ones are empty.',
            },
            {
                heading: 'Look only, no changes',
                body: 'This tool has no process button and creates no new file. Metadata written by the creating application can be incomplete or differ from what the document really contains, so treat it as a hint rather than proof. A password-protected PDF must be unlocked before it can be read.',
            },
        ],
        faq: [
            { q: 'Does viewing change my PDF?', a: 'No. The tool only reads and displays data; no file is produced or re-saved.' },
            { q: 'What is XMP?', a: 'XMP is an XML-based block of metadata that can be embedded in a PDF. The tool shows it raw, without simplification.' },
            { q: 'Why do some fields say "Not Set"?', a: 'It means the file stores no value for that property. That is normal for PDFs created without a title or author.' },
            { q: 'Is my file uploaded?', a: 'No. Metadata is read in your browser.' },
            { q: 'What if nothing appears?', a: 'A section with no data is marked as not found. If the file is damaged or has an unusual structure, you will see an error message instead.' },
        ],
        related: ['edit-metadata', 'remove-metadata', 'page-dimensions', 'change-permissions'],
    },
};
