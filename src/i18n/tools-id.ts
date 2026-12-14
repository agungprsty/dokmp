// Unique SEO copy per tool (Indonesian). Pure data, safe at build time.
// Rule: describe only what the tool really does; no copy-paste across tools.
import * as wave2A from './content-w2-a.js';
import * as wave2B from './content-w2-b.js';
import * as wave2C from './content-w2-c.js';
import * as wave2D from './content-w2-d.js';

export interface ToolContent {
    /** 50-60 chars. */
    title: string;
    /** ~150 chars. */
    description: string;
    h1: string;
    intro: string;
    steps: string[];
    /** Short sections with an <h3>; the body of the "why / tips" block. */
    sections: { heading: string; body: string }[];
    faq: { q: string; a: string }[];
    /** Tool ids; only those with a live page are linked. */
    related: string[];
    /** schema.org applicationCategory-friendly short description. */
    applicationCategory?: string;
}

const baseContentId: Record<string, ToolContent> = {
    merge: {
        title: 'Gabung PDF Online Gratis, Tanpa Upload | Merah Putih',
        description:
            'Gabungkan beberapa file PDF jadi satu, atur urutannya, atau ambil halaman tertentu saja. Gratis, tanpa watermark, diproses di browser tanpa upload.',
        h1: 'Gabung PDF Online',
        intro:
            'Gabung PDF membantu Anda menyatukan beberapa berkas PDF menjadi satu dokumen rapi, misalnya KTP, KK, ijazah, dan surat lamaran yang harus diunggah sebagai satu file. Seluruh proses berjalan di browser Anda, jadi berkas tidak dikirim ke server mana pun.',
        steps: [
            'Pilih dua berkas PDF atau lebih dari perangkat Anda, atau tarik langsung ke kotak unggah.',
            'Atur urutan berkas dengan menarik ikon pegangan di setiap baris. Berkas paling atas menjadi bagian awal dokumen.',
            'Opsional: isi kolom "Halaman" dengan rentang seperti 1-3, 5 bila hanya halaman itu yang ingin digabung. Kosongkan untuk memakai semua halaman.',
            'Tekan tombol Gabung PDF, lalu unduh hasilnya.',
        ],
        sections: [
            {
                heading: 'Dua mode penggabungan',
                body: 'Mode Berkas cocok bila Anda ingin menyambung dokumen utuh atau memilih rentang halaman dari tiap berkas. Mode Halaman menampilkan gambar mini seluruh halaman dari PDF yang Anda pilih, lalu Anda menyusun ulang urutannya dengan seret dan lepas. Mode ini berguna ketika halaman dari berbagai dokumen perlu diselang-seling.',
            },
            {
                heading: 'Cocok untuk berkas pendaftaran dan administrasi',
                body: 'Portal pendaftaran CPNS, beasiswa, dan lamaran kerja sering hanya menerima satu berkas PDF. Dengan menggabungkan dokumen persyaratan di perangkat sendiri, data pribadi seperti NIK dan alamat tidak pernah meninggalkan ponsel atau laptop Anda. Bila hasilnya melebihi batas ukuran portal, lanjutkan dengan alat Kompres PDF.',
            },
            {
                heading: 'Tips agar hasil gabungan rapi',
                body: 'Beri nama berkas yang berurutan sebelum memilihnya, periksa orientasi halaman, dan pastikan tidak ada berkas yang terkunci password. PDF yang diproteksi harus dibuka kuncinya terlebih dahulu. Untuk dokumen berukuran sangat besar pada ponsel dengan RAM kecil, gabungkan secara bertahap agar browser tidak kehabisan memori.',
            },
        ],
        faq: [
            { q: 'Apakah berkas saya diunggah ke server?', a: 'Tidak. Penggabungan dilakukan sepenuhnya di browser Anda, sehingga dokumen sensitif tetap berada di perangkat.' },
            { q: 'Apakah ada batas jumlah berkas atau watermark pada hasilnya?', a: 'Tidak ada pendaftaran, kuota harian, maupun watermark. Batas praktisnya adalah memori perangkat Anda.' },
            { q: 'Bagaimana cara menggabungkan hanya halaman tertentu?', a: 'Di Mode Berkas, isi kolom Halaman pada tiap berkas dengan rentang seperti 1-3, 5. Atau pakai Mode Halaman untuk memilih dan mengurutkan halaman secara visual.' },
            { q: 'Bisakah saya mengubah urutan berkas setelah dipilih?', a: 'Bisa. Tarik ikon pegangan pada baris berkas untuk memindahkannya sebelum menekan tombol Gabung PDF.' },
            { q: 'Kenapa PDF saya gagal digabung?', a: 'Penyebab paling umum adalah PDF yang diproteksi password atau file yang rusak. Buka kunci PDF dulu lewat alat Buka Kunci PDF, lalu coba lagi.' },
        ],
        related: ['split', 'compress', 'organize', 'rotate'],
    },

    split: {
        title: 'Pisah PDF Online: Ambil Halaman Tertentu | Merah Putih',
        description:
            'Pisahkan PDF berdasarkan rentang halaman, halaman ganjil atau genap, atau jadikan setiap halaman berkas sendiri dalam ZIP. Gratis dan 100% di browser.',
        h1: 'Pisah PDF Online',
        intro:
            'Pisah PDF mengambil halaman yang Anda perlukan dari sebuah dokumen dan menyimpannya sebagai berkas baru. Cocok untuk memotong satu bab dari buku, mengambil lembar tanda tangan dari kontrak, atau membagi dokumen besar agar mudah dikirim lewat email.',
        steps: [
            'Pilih satu berkas PDF dari perangkat Anda. Jumlah halaman akan langsung ditampilkan.',
            'Pilih mode pemisahan: rentang halaman, halaman ganjil atau genap, semua halaman terpisah, atau pilih halaman secara visual.',
            'Isi detailnya, misalnya 1-3, 7, 12-15 pada mode rentang, atau ketuk gambar mini halaman pada mode visual.',
            'Tekan Pisah PDF dan unduh hasilnya.',
        ],
        sections: [
            {
                heading: 'Empat cara memisahkan halaman',
                body: 'Mode rentang menerima nomor tunggal dan rentang dengan tanda hubung, dipisahkan koma, sehingga Anda bisa menggabungkan beberapa bagian sekaligus. Mode ganjil atau genap menghasilkan satu PDF berisi halaman ganjil saja atau genap saja. Mode semua halaman membuat satu berkas per halaman lalu mengemasnya dalam satu arsip ZIP. Mode visual menampilkan gambar mini sehingga Anda cukup mengetuk halaman yang diinginkan.',
            },
            {
                heading: 'Kapan alat ini berguna',
                body: 'Banyak formulir daring membatasi jumlah halaman atau ukuran berkas. Dengan memisahkan hanya halaman yang diminta, misalnya halaman identitas dan halaman tanda tangan, Anda mengirim informasi seminimal mungkin. Pemrosesan lokal juga berarti dokumen kontrak atau rekam medis tidak perlu dipercayakan kepada layanan pihak ketiga.',
            },
            {
                heading: 'Hal yang perlu diperhatikan',
                body: 'Nomor halaman mengikuti urutan fisik dokumen, bukan nomor yang tercetak di halaman. PDF yang dilindungi password harus dibuka kuncinya lebih dulu. Pada mode visual untuk dokumen ratusan halaman, pembuatan gambar mini membutuhkan beberapa saat dan sejumlah memori, jadi gunakan mode rentang bila perangkat Anda terbatas.',
            },
        ],
        faq: [
            { q: 'Bagaimana format rentang halaman yang benar?', a: 'Pisahkan dengan koma dan gunakan tanda hubung untuk rentang, misalnya 1-3, 7, 12-15. Nomor harus berada dalam jumlah halaman dokumen.' },
            { q: 'Bisakah memisahkan setiap halaman menjadi berkas sendiri?', a: 'Bisa. Pilih mode pisah semua halaman, dan hasilnya diunduh sekaligus sebagai satu arsip ZIP.' },
            { q: 'Apakah kualitas PDF berubah setelah dipisah?', a: 'Halaman disalin apa adanya ke dokumen baru, sehingga teks dan gambar tidak dikompres ulang.' },
            { q: 'Apakah dokumen saya dikirim ke server?', a: 'Tidak. Semua pemrosesan terjadi di browser Anda dan berkas tidak pernah diunggah.' },
            { q: 'Bagaimana jika ukuran hasil masih terlalu besar?', a: 'Gunakan alat Kompres PDF pada hasil pemisahan untuk memperkecil ukurannya lebih lanjut.' },
        ],
        related: ['merge', 'compress', 'organize', 'extract-pages'],
    },

    compress: {
        title: 'Kompres PDF Online: Kecilkan Ukuran File | Merah Putih',
        description:
            'Kecilkan ukuran PDF untuk portal CPNS, lamaran kerja, atau email. Empat tingkat kompresi, diproses di browser tanpa upload dan tanpa watermark.',
        h1: 'Kompres PDF Online',
        intro:
            'Kompres PDF memperkecil ukuran berkas agar lolos batas unggah portal pendaftaran, beasiswa, atau email. Anda memilih tingkat kompresi dan metode yang sesuai jenis dokumen, lalu membandingkan ukuran sebelum dan sesudahnya. Semua dikerjakan di perangkat Anda.',
        steps: [
            'Pilih satu berkas PDF yang ingin diperkecil.',
            'Pilih Tingkat Kompresi: Kualitas Tinggi, Seimbang (disarankan), Ukuran Terkecil, atau Ekstrem.',
            'Pilih Algoritma: Vector untuk PDF yang banyak teks, atau Photon untuk dokumen pindai dan gambar kompleks.',
            'Tekan Kompres PDF, periksa ringkasan ukuran sebelum dan sesudah, lalu unduh hasilnya.',
        ],
        sections: [
            {
                heading: 'Vector atau Photon: mana yang dipilih?',
                body: 'Vector mempertahankan struktur dokumen, jadi teks tetap bisa dipilih dan dicari, dan memperkecil gambar di dalamnya. Photon merender setiap halaman menjadi gambar lalu menyusunnya kembali sebagai PDF. Hasilnya bisa jauh lebih kecil untuk dokumen hasil pindai atau gambar teknik yang kompleks, tetapi teks pada hasilnya tidak lagi dapat diseleksi.',
            },
            {
                heading: 'Memilih tingkat kompresi',
                body: 'Mulailah dari Seimbang. Bila ukuran masih melebihi batas portal, naikkan ke Ukuran Terkecil, dan gunakan Ekstrem hanya sebagai langkah terakhir karena kualitas gambar akan turun nyata. Pilih Kualitas Tinggi bila dokumen akan dicetak atau detail gambar penting. Periksa hasil sebelum mengunggahnya ke portal.',
            },
            {
                heading: 'Berkas CPNS, beasiswa, dan lamaran kerja',
                body: 'Portal resmi sering menetapkan batas ukuran yang ketat untuk setiap dokumen. Karena kompresi berjalan lokal, ijazah, transkrip, dan KTP tidak perlu diunggah ke situs lain hanya untuk diperkecil. Bila hasilnya tidak berkurang banyak, itu biasanya karena dokumen sudah terkompresi atau sebagian besar berisi teks.',
            },
        ],
        faq: [
            { q: 'Berapa banyak ukuran PDF bisa berkurang?', a: 'Tergantung isi dokumen. Dokumen yang penuh foto atau hasil pindai biasanya berkurang banyak, sedangkan PDF yang hampir seluruhnya teks atau sudah terkompresi hanya berkurang sedikit. Ringkasan ukuran ditampilkan setelah proses selesai.' },
            { q: 'Apakah kualitas dokumen menurun?', a: 'Kompresi gambar selalu mengorbankan sedikit kualitas. Tingkat Seimbang dan Kualitas Tinggi menjaga tampilan tetap nyaman dibaca, sementara Ekstrem menurunkan kualitas secara jelas.' },
            { q: 'Mengapa teks tidak bisa diseleksi setelah kompresi?', a: 'Itu terjadi pada algoritma Photon, karena halaman diubah menjadi gambar. Pilih Vector bila Anda perlu mempertahankan teks.' },
            { q: 'Apakah ada watermark atau batas ukuran berkas?', a: 'Tidak ada watermark dan tidak ada kuota. Batasnya adalah memori perangkat, jadi berkas sangat besar sebaiknya diproses di laptop.' },
            { q: 'Apakah berkas saya diunggah?', a: 'Tidak. Kompresi dijalankan sepenuhnya di browser dan berkas tidak meninggalkan perangkat Anda.' },
        ],
        related: ['merge', 'split', 'pdf-to-jpg', 'jpg-to-pdf'],
    },

    'pdf-to-jpg': {
        title: 'PDF ke JPG Online: Ubah Halaman Jadi Gambar | Merah Putih',
        description:
            'Ubah setiap halaman PDF menjadi gambar JPG beresolusi tinggi dan unduh semuanya dalam satu ZIP. Gratis, tanpa watermark, diproses di browser tanpa upload.',
        h1: 'PDF ke JPG Online',
        intro:
            'PDF ke JPG mengubah setiap halaman dokumen PDF menjadi gambar JPG yang siap dibagikan lewat aplikasi pesan, ditempel ke presentasi, atau diunggah ke formulir yang hanya menerima gambar. Semua halaman dikemas dalam satu berkas ZIP, dan seluruh proses terjadi di browser Anda.',
        steps: [
            'Pilih satu berkas PDF dari perangkat Anda.',
            'Tekan tombol Unduh Semua sebagai ZIP.',
            'Tunggu hingga setiap halaman selesai dirender. Kemajuan ditampilkan selama proses berjalan.',
            'Buka arsip ZIP hasil unduhan. Setiap halaman tersimpan sebagai page_1.jpg, page_2.jpg, dan seterusnya.',
        ],
        sections: [
            {
                heading: 'Kualitas gambar yang dihasilkan',
                body: 'Setiap halaman dirender dengan skala 2x dari ukuran aslinya dan disimpan sebagai JPG berkualitas 90 persen. Pengaturan ini menjaga teks tetap tajam untuk dibaca di layar, dan cukup baik untuk dicetak pada ukuran dokumen biasa. Karena JPG bersifat lossy, hindari mengubah hasilnya berulang kali agar kualitas tidak turun.',
            },
            {
                heading: 'Kapan mengubah PDF menjadi gambar',
                body: 'Beberapa portal hanya menerima foto atau gambar, sementara dokumen Anda berbentuk PDF. Mengubahnya menjadi JPG juga memudahkan Anda menyisipkan satu halaman ke dokumen Word, slide presentasi, atau pesan singkat. Bila Anda hanya membutuhkan beberapa halaman, pisahkan dulu halaman itu dengan alat Pisah PDF agar ZIP tidak berisi gambar yang tidak diperlukan.',
            },
            {
                heading: 'Catatan untuk dokumen panjang',
                body: 'Merender halaman menjadi gambar membutuhkan memori, terutama untuk dokumen ratusan halaman atau halaman berukuran besar. Di ponsel dengan RAM terbatas, proses dokumen panjang secara bertahap. Teks pada hasil berupa gambar, sehingga tidak bisa diseleksi atau dicari lagi.',
            },
        ],
        faq: [
            { q: 'Apakah semua halaman diubah sekaligus?', a: 'Ya. Alat ini mengubah seluruh halaman dan mengemasnya dalam satu ZIP. Untuk halaman tertentu saja, pisahkan PDF-nya lebih dulu.' },
            { q: 'Apa nama berkas hasilnya?', a: 'Setiap halaman diberi nama berurutan, yaitu page_1.jpg, page_2.jpg, dan seterusnya, di dalam berkas converted_images.zip.' },
            { q: 'Apakah kualitas gambarnya cukup untuk dicetak?', a: 'Halaman dirender pada skala 2x dengan kualitas JPG 90 persen, cukup tajam untuk dibaca dan dicetak pada ukuran dokumen umum.' },
            { q: 'Apakah dokumen saya diunggah ke server?', a: 'Tidak. Rendering dilakukan oleh browser Anda sendiri dan berkas tidak pernah meninggalkan perangkat.' },
            { q: 'Bagaimana kalau saya ingin format lain?', a: 'Beranda menyediakan alat serupa untuk PNG, WebP, BMP, dan TIFF.' },
        ],
        related: ['jpg-to-pdf', 'split', 'compress', 'ocr-pdf'],
    },

    'jpg-to-pdf': {
        title: 'JPG ke PDF Online: Gabung Foto Jadi Satu PDF | Merah Putih',
        description:
            'Ubah satu atau banyak foto JPG menjadi satu berkas PDF. Cocok untuk KTP, ijazah, dan berkas pendaftaran. Gratis, tanpa upload, tanpa watermark.',
        h1: 'JPG ke PDF Online',
        intro:
            'JPG ke PDF menyatukan satu atau beberapa foto menjadi satu dokumen PDF. Alat ini praktis untuk memotret berkas pakai kamera ponsel lalu mengirimkannya sebagai PDF, misalnya KTP, ijazah, atau bukti pembayaran. Konversi berlangsung di browser tanpa mengunggah foto Anda.',
        steps: [
            'Pilih satu atau beberapa gambar JPG dari galeri atau penyimpanan perangkat. Anda bisa menambah gambar lagi lewat tombol Tambah Berkas.',
            'Periksa daftar berkas yang tampil, dan hapus semua bila ingin mengulang dari awal.',
            'Tekan Ubah ke PDF.',
            'Unduh PDF hasilnya. Setiap gambar menjadi satu halaman.',
        ],
        sections: [
            {
                heading: 'Satu gambar, satu halaman',
                body: 'Setiap foto ditempatkan pada halaman tersendiri dengan ukuran halaman menyesuaikan gambarnya, sehingga tidak ada bagian foto yang terpotong. Urutan halaman mengikuti urutan gambar yang Anda pilih, jadi pilih foto secara berurutan atau beri nama berkas bernomor sebelum mengunggahnya ke alat ini.',
            },
            {
                heading: 'Untuk berkas pendaftaran dan administrasi',
                body: 'Banyak portal meminta dokumen dalam bentuk PDF, sedangkan yang Anda punya hanyalah foto dari kamera. Foto KTP, kartu keluarga, dan ijazah mengandung data pribadi yang sensitif, jadi memprosesnya di perangkat sendiri mengurangi risiko kebocoran. Jika PDF hasilnya terlalu besar untuk portal, perkecil dengan alat Kompres PDF.',
            },
            {
                heading: 'Tips mendapatkan hasil yang bagus',
                body: 'Foto berkas di tempat yang terang dan tegak lurus agar teks terbaca jelas. Foto beresolusi sangat tinggi menghasilkan PDF besar, jadi gunakan pengaturan kamera menengah bila ukuran file dibatasi. Alat ini menerima format JPG atau JPEG; untuk PNG, WebP, atau HEIC tersedia alat konversi terpisah di beranda.',
            },
        ],
        faq: [
            { q: 'Berapa gambar yang bisa digabung?', a: 'Tidak ada batas jumlah dari sisi layanan. Batasnya adalah memori perangkat Anda, terutama bila fotonya beresolusi sangat tinggi.' },
            { q: 'Apakah urutan halaman bisa diatur?', a: 'Halaman mengikuti urutan gambar yang Anda pilih. Beri nama berkas bernomor atau pilih secara berurutan agar hasilnya rapi.' },
            { q: 'Format gambar apa yang didukung?', a: 'Alat ini menerima JPG atau JPEG. Format lain seperti PNG, WebP, HEIC, BMP, dan TIFF punya alat konversi sendiri.' },
            { q: 'Apakah foto saya diunggah?', a: 'Tidak. Pembuatan PDF dilakukan di browser Anda dan foto tidak dikirim ke server.' },
            { q: 'Bagaimana jika PDF hasilnya terlalu besar?', a: 'Gunakan alat Kompres PDF pada hasilnya, atau perkecil resolusi foto sebelum diubah.' },
        ],
        related: ['pdf-to-jpg', 'merge', 'compress', 'organize'],
    },

    'sign-pdf': {
        title: 'Tanda Tangan PDF Online: Gambar, Ketik, Unggah | Merah Putih',
        description:
            'Bubuhkan tanda tangan pada PDF dengan menggambar, mengetik nama, atau mengunggah gambar. Atur posisi di halaman mana pun. Gratis, tanpa upload.',
        h1: 'Tanda Tangan PDF Online',
        intro:
            'Tanda Tangan PDF memungkinkan Anda menandatangani dokumen langsung di browser tanpa mencetak dan memindai. Buat tanda tangan dengan jari atau mouse, dengan mengetik nama dalam gaya tulisan tangan, atau dengan mengunggah gambar tanda tangan, lalu tempatkan di halaman mana pun.',
        steps: [
            'Pilih berkas PDF yang akan ditandatangani.',
            'Buat tanda tangan di tab Gambar, Ketik, atau Unggah, lalu tekan Simpan Tanda Tangan. Anda bisa memilih warna dan, pada mode Ketik, gaya dan ukuran font.',
            'Ketuk tanda tangan tersimpan untuk memilihnya, lalu ketuk lokasi di halaman dokumen untuk menempatkannya. Tarik untuk memindahkan, dan pindah halaman dengan navigasi halaman.',
            'Tekan Terapkan Tanda Tangan & Unduh PDF.',
        ],
        sections: [
            {
                heading: 'Tiga cara membuat tanda tangan',
                body: 'Mode Gambar cocok untuk tanda tangan basah menggunakan layar sentuh atau mouse, dengan pilihan warna dan tombol hapus bila ingin mengulang. Mode Ketik mengubah nama Anda menjadi tulisan bergaya, dengan beberapa pilihan font dan ukuran. Mode Unggah menerima gambar tanda tangan berformat PNG yang sudah Anda siapkan, misalnya hasil pindai tanda tangan berlatar transparan.',
            },
            {
                heading: 'Tanda tangan tersimpan dan penempatan fleksibel',
                body: 'Tanda tangan yang sudah disimpan muncul di daftar, sehingga Anda bisa memakainya berulang kali pada beberapa halaman dalam satu dokumen. Setelah ditempatkan, setiap tanda tangan masih dapat digeser sampai posisinya pas. Ini berguna untuk kontrak, surat pernyataan, formulir izin, dan lembar persetujuan.',
            },
            {
                heading: 'Hal yang perlu Anda ketahui',
                body: 'Alat ini menempelkan gambar tanda tangan ke halaman PDF. Hasilnya bukan tanda tangan elektronik tersertifikasi yang memiliki sertifikat digital, jadi untuk dokumen yang secara hukum mensyaratkan tanda tangan tersertifikasi, ikuti ketentuan penerima dokumen. Karena prosesnya lokal, gambar tanda tangan Anda tidak pernah disimpan di server.',
            },
        ],
        faq: [
            { q: 'Apakah tanda tangan ini sah secara hukum?', a: 'Alat ini menempelkan gambar tanda tangan pada dokumen. Ini bukan tanda tangan elektronik tersertifikasi. Keabsahan bergantung pada ketentuan pihak yang meminta dokumen.' },
            { q: 'Bisakah saya menandatangani beberapa halaman?', a: 'Bisa. Pindah antarhalaman dengan navigasi halaman, lalu tempatkan tanda tangan di tiap halaman yang diperlukan.' },
            { q: 'Format apa untuk tanda tangan yang diunggah?', a: 'Gunakan gambar PNG. Gambar berlatar transparan memberi hasil paling rapi di atas teks dokumen.' },
            { q: 'Apakah tanda tangan saya disimpan di server?', a: 'Tidak. Tanda tangan dibuat dan diterapkan sepenuhnya di browser, dan daftar tanda tangan tersimpan hanya ada selama halaman terbuka.' },
            { q: 'Bagaimana memindahkan tanda tangan yang sudah ditempatkan?', a: 'Tarik tanda tangan itu ke posisi baru sebelum menekan Terapkan Tanda Tangan & Unduh PDF.' },
        ],
        related: ['merge', 'compress', 'encrypt', 'add-page-numbers'],
    },

    rotate: {
        title: 'Putar PDF Online: Putar Halaman Miring | Merah Putih',
        description:
            'Putar halaman PDF yang miring atau terbalik ke kiri atau kanan, per halaman atau sekaligus. Gratis, tanpa upload, dan hasilnya langsung diunduh.',
        h1: 'Putar PDF Online',
        intro:
            'Putar PDF memperbaiki halaman yang terbalik atau menghadap samping, biasanya akibat dokumen dipindai dengan orientasi yang salah. Anda dapat memutar satu halaman saja atau seluruh dokumen sekaligus, lalu menyimpan hasilnya sebagai PDF baru di perangkat Anda.',
        steps: [
            'Pilih berkas PDF. Gambar mini seluruh halaman akan tampil.',
            'Ketuk tombol putar pada halaman yang perlu diperbaiki. Setiap ketukan memutar 90 derajat.',
            'Untuk memutar seluruh dokumen, gunakan Putar Semua ke Kiri atau Putar Semua ke Kanan pada bagian Aksi Massal.',
            'Tekan Simpan Rotasi lalu unduh PDF-nya.',
        ],
        sections: [
            {
                heading: 'Putar satu halaman atau semuanya',
                body: 'Dokumen hasil pindai sering bercampur: sebagian halaman tegak, sebagian miring. Karena itu alat ini menampilkan pratinjau tiap halaman dan membiarkan Anda memutar masing-masing secara terpisah. Bila seluruh dokumen salah arah, aksi massal memutar semua halaman dalam sekali ketuk.',
            },
            {
                heading: 'Pratinjau sebelum menyimpan',
                body: 'Perubahan rotasi langsung terlihat pada gambar mini, sehingga Anda dapat memastikan setiap halaman sudah tegak sebelum menyimpan. Halaman yang tidak Anda putar dibiarkan apa adanya. Putaran ditambahkan pada orientasi bawaan halaman, bukan mengubah isi atau kualitasnya.',
            },
            {
                heading: 'Tips untuk dokumen besar',
                body: 'Pembuatan gambar mini untuk dokumen ratusan halaman memakai cukup banyak memori. Bila perangkat Anda lambat, putar dokumen yang lebih kecil, atau pisahkan bagian yang perlu diputar dengan alat Pisah PDF lalu gabungkan lagi dengan Gabung PDF. Setelah selesai, buka hasil unduhan di pembaca PDF Anda dan telusuri semua halaman sekali lagi, karena halaman yang terlewat memang tidak ikut diperbaiki.',
            },
        ],
        faq: [
            { q: 'Apakah rotasi mengurangi kualitas dokumen?', a: 'Tidak. Yang berubah hanya pengaturan orientasi halaman. Teks dan gambar tidak dirender ulang atau dikompres.' },
            { q: 'Bisakah memutar hanya halaman tertentu?', a: 'Bisa. Ketuk tombol putar pada halaman yang diinginkan, dan halaman lain tetap seperti semula.' },
            { q: 'Seberapa jauh setiap putaran?', a: 'Setiap ketukan memutar halaman 90 derajat. Ketuk beberapa kali untuk 180 atau 270 derajat.' },
            { q: 'Apakah berkas saya diunggah ke server?', a: 'Tidak. Semua pemrosesan terjadi di browser Anda.' },
            { q: 'Bagaimana kalau PDF saya terkunci password?', a: 'Buka kuncinya dulu dengan alat Buka Kunci PDF, lalu putar halamannya.' },
        ],
        related: ['organize', 'delete-pages', 'merge', 'split'],
    },

    'delete-pages': {
        title: 'Hapus Halaman PDF Online dengan Mudah | Merah Putih',
        description:
            'Hapus halaman atau rentang halaman tertentu dari PDF, misalnya 2, 4-6, 9. Gratis, tanpa watermark, diproses di browser tanpa upload.',
        h1: 'Hapus Halaman PDF Online',
        intro:
            'Hapus Halaman membuang halaman yang tidak Anda perlukan dari sebuah PDF, misalnya halaman kosong, lampiran lama, atau halaman yang memuat data pribadi yang tidak ingin dibagikan. Cukup ketik nomor halaman, lalu unduh PDF yang sudah bersih.',
        steps: [
            'Pilih berkas PDF. Jumlah halaman akan ditampilkan di bawah kolom isian.',
            'Ketik nomor halaman yang akan dihapus. Pisahkan dengan koma dan gunakan tanda hubung untuk rentang, misalnya 2, 4-6, 9.',
            'Tekan Hapus Halaman & Unduh.',
            'Periksa hasil unduhan untuk memastikan hanya halaman yang diinginkan yang hilang.',
        ],
        sections: [
            {
                heading: 'Format nomor halaman',
                body: 'Anda dapat memasukkan satu halaman, banyak halaman, atau rentang. Contoh 2, 4-6, 9 menghapus halaman 2, halaman 4 sampai 6, dan halaman 9. Nomor mengacu pada urutan halaman dalam berkas, dimulai dari 1, bukan angka cetak di sudut halaman. Alat ini tidak akan menghapus seluruh halaman, karena dokumen harus tetap memiliki isi.',
            },
            {
                heading: 'Membersihkan dokumen sebelum dibagikan',
                body: 'Sebelum mengirim dokumen, Anda mungkin ingin membuang halaman sampul, halaman identitas, atau lampiran yang tidak relevan. Menghapus halaman secara lokal berarti dokumen asli tidak perlu singgah di layanan pihak lain. Hasilnya adalah salinan baru; berkas asli di perangkat Anda tidak diubah.',
            },
            {
                heading: 'Alternatif yang mungkin lebih cocok',
                body: 'Bila yang ingin dibuang banyak dan yang dipertahankan sedikit, alat Ekstrak Halaman atau Pisah PDF lebih cepat. Bila Anda ingin melihat halaman satu per satu sambil menghapus dan menyusun ulang, gunakan Atur Halaman yang menampilkan gambar mini.',
            },
        ],
        faq: [
            { q: 'Apakah berkas asli saya berubah?', a: 'Tidak. Anda mendapat berkas baru, sedangkan berkas asli tetap utuh di perangkat Anda.' },
            { q: 'Bagaimana menulis banyak halaman sekaligus?', a: 'Pisahkan dengan koma dan pakai tanda hubung untuk rentang, misalnya 2, 4-6, 9.' },
            { q: 'Bisakah menghapus semua halaman?', a: 'Tidak. Dokumen harus menyisakan setidaknya satu halaman.' },
            { q: 'Apakah dokumen saya dikirim ke server?', a: 'Tidak. Penghapusan halaman dilakukan di browser Anda.' },
            { q: 'Apakah ada cara melihat halaman sebelum menghapus?', a: 'Gunakan alat Atur Halaman, yang menampilkan gambar mini setiap halaman beserta tombol hapus.' },
        ],
        related: ['organize', 'extract-pages', 'split', 'merge'],
    },

    organize: {
        title: 'Atur Halaman PDF: Urutkan dan Hapus Halaman | Merah Putih',
        description:
            'Susun ulang halaman PDF dengan seret dan lepas, dan hapus halaman yang tidak perlu. Lihat gambar mini tiap halaman. Gratis dan 100% di browser.',
        h1: 'Atur Halaman PDF Online',
        intro:
            'Atur Halaman menampilkan setiap halaman PDF sebagai gambar mini yang bisa Anda geser untuk mengubah urutan. Halaman yang tidak diperlukan dapat dihapus dengan satu ketukan. Cocok untuk merapikan dokumen hasil pindai yang urutannya kacau sebelum dikirim.',
        steps: [
            'Pilih berkas PDF dan tunggu gambar mini halaman muncul.',
            'Tarik dan lepas gambar mini untuk memindahkan halaman ke posisi baru.',
            'Ketuk tombol silang pada halaman yang ingin dibuang.',
            'Tekan Simpan Perubahan, lalu unduh PDF yang sudah tersusun.',
        ],
        sections: [
            {
                heading: 'Menyusun ulang secara visual',
                body: 'Berbeda dari memasukkan nomor halaman, Anda bisa melihat isi tiap halaman dan memindahkannya langsung. Ini memudahkan ketika dokumen dipindai tidak berurutan, atau ketika lampiran perlu dipindahkan ke akhir. Urutan akhir sesuai dengan susunan gambar mini pada saat Anda menekan simpan.',
            },
            {
                heading: 'Hapus halaman sambil menyusun',
                body: 'Setiap gambar mini memiliki tombol hapus, jadi merapikan dan membuang halaman bisa dilakukan dalam satu langkah. Hasilnya berupa PDF baru; berkas asli tidak berubah. Jika halaman perlu diputar, gunakan alat Putar PDF, dan untuk menggabungkan dokumen lain gunakan Gabung PDF.',
            },
            {
                heading: 'Bekerja dengan dokumen panjang',
                body: 'Gambar mini dibuat dengan merender setiap halaman, sehingga dokumen yang sangat panjang memerlukan waktu dan memori lebih banyak. Di ponsel, sebaiknya pecah dokumen menjadi bagian-bagian lebih kecil dahulu. Saat menyeret, pastikan Anda melepas halaman di posisi yang tepat sebelum menyimpan. Jika salah memindahkan halaman, cukup seret kembali ke posisi semula; perubahan baru dikunci ketika Anda menekan tombol simpan dan mengunduh hasilnya.',
            },
        ],
        faq: [
            { q: 'Apakah saya bisa memutar halaman di alat ini?', a: 'Alat ini fokus pada urutan dan penghapusan halaman. Untuk memutar halaman, gunakan alat Putar PDF.' },
            { q: 'Bagaimana cara memindahkan halaman?', a: 'Tarik gambar mini halaman dan lepaskan di posisi yang diinginkan.' },
            { q: 'Apakah berkas asli ikut berubah?', a: 'Tidak. Perubahan disimpan sebagai berkas baru.' },
            { q: 'Apakah gambar mini mengurangi kualitas hasil?', a: 'Tidak. Gambar mini hanya untuk pratinjau. Halaman pada hasil akhir disalin apa adanya dari dokumen asli.' },
            { q: 'Apakah dokumen saya diunggah?', a: 'Tidak. Semua pemrosesan berlangsung di browser Anda.' },
        ],
        related: ['rotate', 'delete-pages', 'merge', 'extract-pages'],
    },

    encrypt: {
        title: 'Kunci PDF dengan Password Online | Merah Putih',
        description:
            'Lindungi PDF dengan password agar hanya yang tahu kata sandinya yang bisa membuka. Diproses di browser tanpa upload. Baca catatan hasil berupa gambar.',
        h1: 'Kunci PDF dengan Password',
        intro:
            'Kunci PDF membuat salinan dokumen yang dilindungi password, sehingga isinya tidak dapat dibuka tanpa kata sandi. Berguna sebelum mengirim dokumen sensitif lewat email atau menyimpannya di layanan penyimpanan. Pemrosesan dilakukan di perangkat Anda, jadi password dan dokumen tidak dikirim ke mana pun.',
        steps: [
            'Pilih berkas PDF yang akan dikunci.',
            'Ketik password yang kuat pada kolom yang tersedia, lalu simpan password itu di tempat yang aman.',
            'Tekan Kunci & Unduh dan tunggu setiap halaman diproses.',
            'Buka hasil unduhan untuk memastikan PDF meminta password.',
        ],
        sections: [
            {
                heading: 'Catatan penting: hasilnya berupa gambar',
                body: 'Agar berkas terkunci aman, alat ini mengubah setiap halaman menjadi gambar lalu menyusunnya kembali menjadi PDF terproteksi. Konsekuensinya, teks pada hasil tidak bisa diseleksi atau dicari, dan tautan tidak bisa diketuk. Ukuran berkas juga bisa berbeda dari aslinya. Simpan dokumen asli bila Anda masih memerlukan teks yang dapat dicari.',
            },
            {
                heading: 'Memilih password yang kuat',
                body: 'Gunakan kombinasi huruf, angka, dan simbol sepanjang sedikitnya dua belas karakter, atau frasa sandi yang panjang namun mudah Anda ingat. Hindari tanggal lahir, nama sendiri, atau nomor ponsel. Password tidak dapat dipulihkan oleh siapa pun, termasuk kami, karena tidak pernah dikirim ke server. Jika lupa, dokumen tidak bisa dibuka kembali.',
            },
            {
                heading: 'Kapan perlu mengunci PDF',
                body: 'Kunci dokumen berisi data keuangan, kontrak, rekam medis, atau berkas identitas sebelum dikirim melalui email atau aplikasi pesan. Sampaikan password lewat saluran yang berbeda dari berkasnya. Untuk membuka kunci PDF yang Anda miliki, gunakan alat Buka Kunci PDF.',
            },
        ],
        faq: [
            { q: 'Mengapa teks di PDF hasil tidak bisa diseleksi?', a: 'Karena setiap halaman diubah menjadi gambar sebelum dikunci. Ini cara alat ini membuat berkas terproteksi. Simpan berkas asli jika Anda butuh teksnya.' },
            { q: 'Apakah password saya dikirim ke server?', a: 'Tidak. Password dan dokumen hanya diproses di browser Anda.' },
            { q: 'Bagaimana kalau saya lupa password?', a: 'Password tidak dapat dipulihkan karena tidak disimpan di mana pun. Simpan password di pengelola kata sandi.' },
            { q: 'Bagaimana cara membuka PDF yang sudah dikunci?', a: 'Gunakan alat Buka Kunci PDF dan masukkan password yang Anda atur.' },
            { q: 'Apakah ukuran berkas berubah?', a: 'Bisa. Karena halaman menjadi gambar, ukuran hasil dapat lebih besar atau lebih kecil dari berkas asli, bergantung isi dokumen.' },
        ],
        related: ['decrypt', 'compress', 'merge', 'split'],
    },

    decrypt: {
        title: 'Buka Kunci PDF Online: Hapus Password | Merah Putih',
        description:
            'Hapus proteksi password dari PDF yang Anda miliki dengan memasukkan passwordnya. Diproses di browser tanpa upload. Baca catatan hasil berupa gambar.',
        h1: 'Buka Kunci PDF Online',
        intro:
            'Buka Kunci PDF membuat versi dokumen tanpa password dari PDF yang terkunci, asalkan Anda mengetahui passwordnya. Dengan begitu Anda tidak perlu mengetik kata sandi setiap kali membuka berkas yang sering dipakai. Semua dilakukan di browser, dan tidak ada yang dikirim ke server.',
        steps: [
            'Pilih berkas PDF yang terkunci.',
            'Masukkan password PDF pada kolom yang tersedia.',
            'Tekan Buka Kunci & Unduh dan tunggu setiap halaman diproses.',
            'Unduh PDF hasilnya, yang bisa dibuka tanpa password.',
        ],
        sections: [
            {
                heading: 'Harus tahu passwordnya',
                body: 'Alat ini bukan untuk menebak atau membobol password. Anda perlu memasukkan password yang benar, dan bila password salah, proses tidak akan berjalan. Gunakan hanya untuk dokumen milik Anda atau dokumen yang berhak Anda akses.',
            },
            {
                heading: 'Hasilnya berupa gambar',
                body: 'Setiap halaman dirender menjadi gambar lalu disusun kembali sebagai PDF baru tanpa proteksi. Karena itu, teks pada hasilnya tidak bisa diseleksi atau dicari, dan kualitas halaman mengikuti proses kompresi gambar. Bila Anda memerlukan teks yang bisa dicari lagi, jalankan alat OCR PDF pada hasilnya.',
            },
            {
                heading: 'Kapan alat ini berguna',
                body: 'Bank, instansi, dan layanan kantor sering mengirim dokumen berpassword, seperti slip gaji atau mutasi rekening. Setelah membukanya, Anda mungkin ingin menggabungkan, memisahkan, atau menandatangani dokumen itu, dan sebagian alat mensyaratkan PDF tanpa proteksi. Buka kunci dulu, baru lanjutkan ke alat lain.',
            },
        ],
        faq: [
            { q: 'Bisakah alat ini membuka PDF tanpa password?', a: 'Tidak. Anda harus memasukkan password yang benar. Alat ini hanya menghapus proteksi dari dokumen yang password-nya Anda ketahui.' },
            { q: 'Mengapa teks pada hasil tidak bisa diseleksi?', a: 'Karena halaman dirender menjadi gambar. Gunakan alat OCR PDF bila Anda ingin membuat teksnya bisa dicari kembali.' },
            { q: 'Apakah password saya dikirim ke server?', a: 'Tidak. Password hanya dipakai di browser Anda untuk membuka dokumen.' },
            { q: 'Apakah berkas asli yang terkunci berubah?', a: 'Tidak. Anda mendapat salinan baru tanpa password, dan berkas asli tetap terkunci.' },
            { q: 'Apakah ukuran berkas akan berubah?', a: 'Kemungkinan. Karena halaman menjadi gambar, ukuran hasil bisa berbeda dari berkas asli.' },
        ],
        related: ['encrypt', 'ocr-pdf', 'merge', 'compress'],
    },

    'ocr-pdf': {
        title: 'OCR PDF Online: PDF Scan Jadi Bisa Dicari | Merah Putih',
        description:
            'Ubah PDF hasil pindai menjadi PDF yang teksnya bisa dicari dan disalin, mendukung banyak bahasa termasuk Indonesia. Diproses di browser.',
        h1: 'OCR PDF Online',
        intro:
            'OCR PDF mengenali teks pada dokumen hasil pindai atau foto, lalu menghasilkan PDF yang teksnya dapat dicari dan disalin. Anda juga dapat mengunduh teks hasil pengenalan sebagai berkas .txt. Pengenalan teks berjalan di browser Anda, sehingga dokumen tidak diunggah.',
        steps: [
            'Pilih berkas PDF hasil pindai.',
            'Centang satu atau beberapa bahasa yang ada pada dokumen. Memilih bahasa yang tepat sangat memengaruhi akurasi.',
            'Atur pengaturan lanjutan bila perlu: resolusi Standar, Tinggi, atau Ultra, binarisasi gambar, dan daftar karakter yang diizinkan.',
            'Tekan Mulai OCR, tunggu kemajuan per halaman, lalu unduh PDF yang dapat dicari atau teks .txt.',
        ],
        sections: [
            {
                heading: 'Mengatur kualitas pengenalan',
                body: 'Resolusi Standar berjalan paling cepat, sedangkan Tinggi dan Ultra memberi detail lebih banyak untuk huruf kecil atau pindaian buram dengan waktu proses lebih lama. Opsi binarisasi meningkatkan kontras sehingga cocok untuk pindaian yang pudar. Daftar karakter yang diizinkan membatasi pengenalan pada karakter tertentu, misalnya angka saja untuk dokumen berisi nomor.',
            },
            {
                heading: 'Tentang data bahasa',
                body: 'Mesin OCR memerlukan data bahasa. Pada pemakaian pertama, data bahasa yang Anda pilih diunduh dari jaringan pengiriman konten (CDN), jadi diperlukan koneksi internet saat itu. Yang diunduh hanya data bahasa, sedangkan dokumen Anda tidak pernah diunggah. Hasil PDF paling cocok untuk teks beralfabet Latin seperti bahasa Indonesia dan Inggris.',
            },
            {
                heading: 'Tips dan batasan',
                body: 'Akurasi bergantung pada kualitas pindaian: halaman yang lurus, kontras baik, dan resolusi memadai memberi hasil terbaik. OCR pada dokumen puluhan halaman memerlukan waktu dan memori cukup besar, jadi di ponsel lebih aman memproses sedikit halaman sekaligus. Periksa hasilnya, terutama angka dan nama, karena pengenalan teks tidak selalu sempurna.',
            },
        ],
        faq: [
            { q: 'Apakah dokumen saya diunggah untuk diproses?', a: 'Tidak. Pengenalan teks berjalan di browser. Hanya data bahasa OCR yang diunduh dari CDN saat pertama kali dipakai.' },
            { q: 'Bahasa apa saja yang didukung?', a: 'Tersedia lebih dari seratus bahasa, termasuk Indonesia dan Inggris. Anda dapat memilih lebih dari satu bahasa sekaligus.' },
            { q: 'Apa bedanya PDF hasil dan berkas .txt?', a: 'PDF hasil mempertahankan tampilan asli dengan lapisan teks yang bisa dicari dan disalin, sedangkan .txt hanya berisi teks hasil pengenalan.' },
            { q: 'Mengapa hasilnya ada huruf yang salah?', a: 'Kualitas pindaian, pilihan bahasa, dan resolusi memengaruhi hasil. Coba naikkan resolusi, aktifkan binarisasi, dan pastikan bahasa yang dipilih sesuai.' },
            { q: 'Berapa lama prosesnya?', a: 'Tergantung jumlah halaman, resolusi, dan kecepatan perangkat Anda. Kemajuan per halaman ditampilkan selama proses.' },
        ],
        related: ['compress', 'decrypt', 'merge', 'split'],
    },

    'extract-pages': {
        title: 'Ekstrak Halaman PDF Jadi File Terpisah | Merah Putih',
        description:
            'Ambil halaman tertentu dari PDF dan simpan sebagai berkas PDF terpisah dalam arsip ZIP. Gratis, tanpa upload, diproses di browser Anda.',
        h1: 'Ekstrak Halaman PDF Online',
        intro:
            'Ekstrak Halaman mengambil halaman yang Anda tentukan dari sebuah PDF dan menyimpannya sebagai berkas PDF terpisah. Setiap halaman terpilih menjadi satu berkas, dan semuanya dikemas dalam satu arsip ZIP. Cocok untuk memisahkan lembar-lembar penting menjadi dokumen individual.',
        steps: [
            'Pilih berkas PDF. Jumlah halamannya akan ditampilkan.',
            'Ketik halaman yang ingin diekstrak, misalnya 2, 4-6, 9.',
            'Tekan Ekstrak & Unduh ZIP.',
            'Buka arsip hasilnya. Setiap halaman tersimpan sebagai page-2.pdf, page-4.pdf, dan seterusnya.',
        ],
        sections: [
            {
                heading: 'Satu halaman, satu berkas',
                body: 'Berbeda dengan Pisah PDF yang menghasilkan satu dokumen berisi beberapa halaman, alat ini membuat berkas terpisah untuk setiap halaman yang dipilih. Nama berkas mengikuti nomor halaman asli, misalnya page-5.pdf, sehingga mudah dikenali. Rentang seperti 4-6 diperlakukan sebagai halaman 4, 5, dan 6, masing-masing menjadi berkas sendiri.',
            },
            {
                heading: 'Contoh pemakaian',
                body: 'Anda memiliki gabungan beberapa surat dalam satu PDF dan ingin mengirim setiap surat kepada penerima berbeda. Atau satu berkas pindai berisi berbagai kuitansi yang perlu diarsipkan sendiri-sendiri. Dengan mengekstrak halaman yang sesuai, Anda menghindari mengirim halaman lain yang tidak relevan.',
            },
            {
                heading: 'Kapan memilih alat lain',
                body: 'Bila Anda ingin beberapa halaman tetap berada dalam satu dokumen, gunakan Pisah PDF dengan mode rentang halaman. Untuk membuang halaman tertentu dan mempertahankan sisanya, gunakan Hapus Halaman. Semua berjalan lokal di browser, sehingga dokumen tidak diunggah. Karena hasilnya berupa banyak berkas dalam satu ZIP, ekstrak arsipnya terlebih dahulu di perangkat Anda sebelum melampirkan salah satu berkas ke email atau portal.',
            },
        ],
        faq: [
            { q: 'Apa isi arsip ZIP yang diunduh?', a: 'Satu berkas PDF untuk setiap halaman yang Anda pilih, dengan nama page-N.pdf sesuai nomor halaman asli.' },
            { q: 'Bagaimana saya mengisi halaman yang akan diekstrak?', a: 'Pisahkan dengan koma dan gunakan tanda hubung untuk rentang, misalnya 2, 4-6, 9.' },
            { q: 'Apa bedanya dengan Pisah PDF?', a: 'Pisah PDF dapat menggabungkan halaman terpilih ke dalam satu dokumen baru, sedangkan Ekstrak Halaman membuat satu berkas untuk setiap halaman.' },
            { q: 'Apakah kualitas halaman berubah?', a: 'Tidak. Halaman disalin apa adanya ke berkas baru.' },
            { q: 'Apakah dokumen saya diunggah?', a: 'Tidak. Semua pemrosesan terjadi di browser Anda.' },
        ],
        related: ['split', 'delete-pages', 'organize', 'merge'],
    },

    'add-page-numbers': {
        title: 'Tambah Nomor Halaman PDF Online | Merah Putih',
        description:
            'Tambahkan nomor halaman ke PDF dengan posisi, format, ukuran, dan warna yang bisa diatur. Gratis, tanpa watermark, diproses di browser tanpa upload.',
        h1: 'Tambah Nomor Halaman PDF',
        intro:
            'Nomor Halaman menambahkan penomoran ke setiap halaman PDF, berguna untuk makalah, laporan, berkas lamaran, dan dokumen gabungan yang belum bernomor. Anda mengatur posisi, format, ukuran, dan warna angkanya sesuai kebutuhan, lalu mengunduh PDF yang sudah bernomor.',
        steps: [
            'Pilih berkas PDF.',
            'Pilih posisi nomor: bawah atau atas, di kiri, tengah, atau kanan.',
            'Pilih format, yaitu 1, 2, 3 atau Halaman 1/N, 2/N, lalu atur ukuran font dan warna teks.',
            'Tekan Tambah Nomor Halaman dan unduh hasilnya.',
        ],
        sections: [
            {
                heading: 'Posisi dan format yang fleksibel',
                body: 'Enam pilihan posisi mencakup bawah tengah, bawah kiri, bawah kanan, atas tengah, atas kiri, dan atas kanan. Format sederhana menulis angka saja, sedangkan format Halaman 1/N juga menampilkan total halaman, misalnya 3 / 20. Ukuran font dan warna dapat disesuaikan agar nomor terbaca jelas tanpa menutupi isi.',
            },
            {
                heading: 'Menomori dokumen gabungan',
                body: 'Nomor halaman paling berguna setelah dokumen selesai disusun. Gabungkan dulu berkas-berkas Anda dengan Gabung PDF, rapikan urutannya, baru tambahkan nomor agar urutannya konsisten dari awal sampai akhir. Cara ini cocok untuk berkas lamaran, laporan, dan lampiran yang diminta bernomor.',
            },
            {
                heading: 'Hal yang perlu diperhatikan',
                body: 'Nomor ditempatkan di margin halaman, jadi bila dokumen memiliki margin sangat sempit atau teks sampai ke tepi, nomor bisa berdekatan dengan isi. Periksa hasilnya sebelum membagikannya. Penomoran dimulai dari halaman pertama dokumen dan tidak diubah di berkas asli Anda. Nomor pertama selalu 1 pada halaman pertama, jadi jika Anda ingin sampul tidak dihitung, pisahkan sampulnya terlebih dahulu dan gabungkan kembali setelah penomoran selesai.',
            },
        ],
        faq: [
            { q: 'Bisakah memilih posisi nomor halaman?', a: 'Bisa. Tersedia enam posisi: bawah atau atas, dengan pilihan kiri, tengah, atau kanan.' },
            { q: 'Apa format penomoran yang tersedia?', a: 'Format angka biasa (1, 2, 3...) dan format dengan total halaman (Halaman 1/N, 2/N...).' },
            { q: 'Bisakah mengubah ukuran dan warna angkanya?', a: 'Bisa. Ukuran font dan warna teks dapat diatur sebelum nomor ditambahkan.' },
            { q: 'Apakah ada watermark pada hasilnya?', a: 'Tidak ada watermark. Hanya nomor halaman yang ditambahkan ke dokumen.' },
            { q: 'Apakah dokumen saya diunggah ke server?', a: 'Tidak. Semua pemrosesan terjadi di browser Anda.' },
        ],
        related: ['merge', 'organize', 'compress', 'sign-pdf'],
    },

    'edit-metadata': {
        title: 'Edit Metadata PDF: Judul, Penulis, Kata Kunci | Merah Putih',
        description:
            'Ubah judul, penulis, subjek, kata kunci, dan aplikasi pembuat pada PDF. Gratis, tanpa upload, diproses langsung di browser Anda.',
        h1: 'Edit Metadata PDF Online',
        intro:
            'Edit Metadata mengubah informasi yang tersimpan di dalam PDF, seperti judul, penulis, subjek, kata kunci, dan aplikasi pembuat. Metadata dipakai oleh pembaca PDF, mesin pencari, dan sistem arsip untuk mengenali dokumen. Anda bisa merapikannya atau mengosongkan kolom yang tidak ingin dibagikan.',
        steps: [
            'Pilih berkas PDF. Kolom metadata terisi dengan nilai yang ada.',
            'Ubah kolom Judul, Penulis, Subjek, Kata Kunci (pisahkan dengan koma), dan Aplikasi Pembuat sesuai kebutuhan.',
            'Kosongkan kolom bila Anda ingin menghapus isinya.',
            'Simpan dan unduh PDF yang sudah diperbarui.',
        ],
        sections: [
            {
                heading: 'Mengapa metadata penting',
                body: 'Judul pada metadata sering ditampilkan di tab browser dan daftar dokumen, sedangkan penulis dan kata kunci membantu pencarian di komputer atau sistem arsip. Metadata yang rapi membuat dokumen tampak profesional. Sebaliknya, metadata bawaan bisa menampilkan nama komputer atau aplikasi yang tidak ingin Anda tunjukkan.',
            },
            {
                heading: 'Catatan tentang kolom otomatis',
                body: 'Pustaka yang dipakai untuk membaca dan menyimpan PDF dapat memperbarui kolom Producer, tanggal pembuatan, dan tanggal modifikasi secara otomatis saat berkas dimuat. Jadi nilai tersebut bisa berbeda dari yang Anda ketik. Untuk memeriksa metadata akhir secara akurat, gunakan alat Lihat Metadata di beranda.',
            },
            {
                heading: 'Menghapus metadata sebelum berbagi',
                body: 'Bila tujuan Anda menjaga privasi, mengosongkan kolom penulis dan aplikasi pembuat adalah langkah yang berguna. Untuk membersihkan seluruh metadata sekaligus, tersedia alat Hapus Metadata di beranda. Pemrosesan berjalan di browser, sehingga dokumen Anda tidak perlu dikirim ke layanan lain.',
            },
        ],
        faq: [
            { q: 'Metadata apa saja yang bisa diubah?', a: 'Judul, penulis, subjek, kata kunci, aplikasi pembuat, dan producer dapat diubah dari kolom yang tersedia.' },
            { q: 'Bagaimana cara menghapus isi suatu metadata?', a: 'Kosongkan kolom yang bersangkutan sebelum menyimpan.' },
            { q: 'Mengapa tanggal atau producer tetap berubah?', a: 'Pustaka PDF dapat memperbarui kolom Producer dan tanggal secara otomatis saat berkas dimuat. Gunakan alat Lihat Metadata untuk memeriksa hasil akhirnya.' },
            { q: 'Bagaimana memisahkan kata kunci?', a: 'Pisahkan dengan koma, misalnya laporan, keuangan, 2026.' },
            { q: 'Apakah dokumen saya diunggah ke server?', a: 'Tidak. Semua pemrosesan terjadi di browser Anda.' },
        ],
        related: ['encrypt', 'merge', 'compress', 'sign-pdf'],
    },
    'md-to-pdf': {
        title: 'Markdown ke PDF Online Gratis, Tanpa Upload | Merah Putih',
        description:
            'Ubah tulisan Markdown menjadi dokumen PDF rapi dengan pilihan ukuran A4 atau Letter, orientasi potret/lanskap, dan margin khusus. Gratis di browser.',
        h1: 'Markdown ke PDF Online',
        intro:
            'Markdown ke PDF membantu Anda mengubah catatan teknis, dokumentasi proyek, atau draf artikel dalam format Markdown menjadi dokumen PDF siap cetak. Semua proses perenderan berjalan lokal di browser Anda tanpa mengirim isi tulisan ke server.',
        steps: [
            'Pilih format halaman (A4 atau Letter), orientasi (Potret atau Lanskap), serta ukuran margin yang diinginkan.',
            'Ketik atau tempel teks Markdown Anda ke dalam editor, termasuk judul (#, ##, ###), daftar, kutipan, dan blok kode.',
            'Tekan tombol Buat PDF dari Markdown untuk memproses dokumen.',
            'Unduh file PDF hasilnya yang langsung dapat dibaca dan diseleksi teksnya.',
        ],
        sections: [
            {
                heading: 'Mendukung elemen Markdown umum',
                body: 'Konverter ini mengenali judul bertingkat, daftar berpoin, kutipan blok, garis pemisah horizontal, serta blok kode dengan font monospace. Teks panjang akan dibungkus otomatis mengikuti lebar margin dan berpindah ke halaman baru saat halaman penuh.',
            },
            {
                heading: 'Cocok untuk dokumentasi dan catatan pribadi',
                body: 'Banyak pengembang, penulis, dan mahasiswa menulis catatan harian atau dokumentasi API dalam format Markdown. Ketika catatan tersebut perlu dikirim ke rekan kerja atau dosen dalam format PDF yang seragam, alat ini langsung menghasilkan PDF vektor tanpa perlu memasang pengolah kata.',
            },
            {
                heading: 'Privasi terjaga di perangkat Anda',
                body: 'Karena seluruh penyusunan halaman PDF dilakukan oleh JavaScript di browser Anda, draf dokumen rahasia, spesifikasi proyek, atau catatan internal perusahaan tetap berada di perangkat Anda sendiri dan tidak pernah diunggah ke internet. Anda dapat bekerja dengan tenang tanpa batasan kuota harian atau tanda air pada hasil akhir.',
            },
        ],
        faq: [
            { q: 'Apakah tulisan Markdown saya dikirim ke server?', a: 'Tidak. Konversi berjalan sepenuhnya di browser Anda sehingga isi dokumen tetap pribadi.' },
            { q: 'Apakah teks di PDF hasil konversi bisa disalin?', a: 'Ya. PDF dihasilkan menggunakan font vektor standar sehingga teksnya tajam dan dapat diseleksi atau dicari.' },
            { q: 'Format halaman apa saja yang tersedia?', a: 'Anda dapat memilih ukuran A4 atau Letter dengan orientasi Potret maupun Lanskap serta tiga pilihan margin.' },
            { q: 'Apakah mendukung dokumen multi-halaman?', a: 'Ya. Jika tulisan panjang melebihi tinggi satu halaman, halaman baru akan ditambahkan secara otomatis.' },
        ],
        related: ['txt-to-pdf', 'pdf-to-markdown', 'merge', 'compress'],
    },
    'scan-to-pdf': {
        title: 'Pindai Dokumen ke PDF Online Gratis | Merah Putih',
        description:
            'Ubah foto hasil pindai atau tangkapan kamera menjadi dokumen PDF langsung dari browser tanpa aplikasi tambahan dan tanpa upload ke server.',
        h1: 'Pindai ke PDF Online',
        intro:
            'Pindai ke PDF memudahkan Anda mengubah foto dokumen kertas—seperti struk, surat keterangan, formulir, atau KTP—menjadi berkas PDF rapi. Di ponsel, pemilih berkas memungkinkan Anda langsung memotret memakai kamera atau mengambil foto dari galeri.',
        steps: [
            'Ketuk kotak unggah untuk membuka kamera ponsel atau memilih foto hasil pindai dari perangkat Anda.',
            'Pastikan foto dokumen terlihat jelas dan tidak terpotong di bagian tepi.',
            'Tekan tombol Buat PDF dari Hasil Pindai.',
            'Unduh file scanned.pdf yang sudah siap dikirim atau digabungkan dengan dokumen lain.',
        ],
        sections: [
            {
                heading: 'Cepat untuk administrasi harian',
                body: 'Saat perlu mengirim lampiran surat atau bukti pembayaran dalam format PDF, Anda tidak perlu memasang aplikasi pemindai khusus. Cukup potret dokumen dengan pencahayaan yang rata, pastikan tulisannya tajam dan terbaca, lalu ubah langsung menjadi PDF standar dari browser Anda.',
            },
            {
                heading: 'Mendukung berbagai format gambar',
                body: 'Selain foto JPEG dan PNG standar, gambar dari kamera modern seperti WebP atau format lain yang didukung browser juga otomatis dikonversi ke PNG beresolusi penuh sebelum disematkan ke halaman PDF dengan ukuran presisi mengikuti dimensi foto asli.',
            },
            {
                heading: 'Lanjutkan dengan kompresi atau gabung PDF',
                body: 'Jika ukuran file PDF hasil foto kamera terasa terlalu besar untuk diunggah ke portal pendaftaran atau dikirim lewat email, Anda dapat langsung mengecilkannya memakai alat Kompres PDF atau menggabungkannya dengan halaman lain lewat Gabung PDF. Semua langkah tersebut berjalan lokal di browser sehingga dokumen pribadi tetap aman.',
            },
        ],
        faq: [
            { q: 'Apakah saya bisa langsung memotret dari HP?', a: 'Ya. Pada perangkat seluler, mengetuk area pilih berkas memberi opsi untuk langsung menggunakan kamera.' },
            { q: 'Apakah foto dokumen saya diunggah ke server?', a: 'Tidak. Gambar diproses seluruhnya di perangkat Anda dan tidak pernah dikirim keluar.' },
            { q: 'Mengapa ukuran PDF dari foto kamera cukup besar?', a: 'Kamera modern menghasilkan foto beresolusi tinggi. Gunakan alat Kompres PDF setelahnya bila perlu memperkecil ukuran berkas.' },
            { q: 'Bisakah saya menggabungkan beberapa hasil pindai?', a: 'Bisa. Anda dapat membuat PDF per halaman lalu menyatukannya dengan alat Gabung PDF, atau memakai Gambar ke PDF untuk banyak foto sekaligus.' },
        ],
        related: ['image-to-pdf', 'jpg-to-pdf', 'compress', 'merge'],
    },
    'word-to-pdf': {
        title: 'Word ke PDF Online Gratis (.docx) | Merah Putih',
        description:
            'Ubah dokumen Microsoft Word (.docx) menjadi file PDF langsung di browser tanpa upload. Teks tetap bisa diseleksi, gratis, dan menjaga privasi.',
        h1: 'Word ke PDF Online',
        intro:
            'Word ke PDF memungkinkan Anda mengonversi berkas Microsoft Word berformat .docx menjadi dokumen PDF portabel langsung di browser. Karena tidak ada file yang dikirim ke server, surat perjanjian, CV, maupun laporan internal Anda tetap terjaga kerahasiaannya.',
        steps: [
            'Pilih satu berkas Word berformat .docx dari komputer atau ponsel Anda.',
            'Tunggu sesaat hingga berkas siap diproses dan tombol aksi aktif.',
            'Tekan tombol Pratinjau & Ubah untuk mengonversi isi dokumen ke format PDF.',
            'Simpan berkas PDF hasil konversi yang sudah memiliki teks vektor siap cetak.',
        ],
        sections: [
            {
                heading: 'Membaca struktur paragraf dan judul .docx',
                body: 'Alat ini mengekstrak isi XML di dalam arsip .docx langsung di memori browser, mengenali gaya judul (Heading 1–3), paragraf, dan daftar berpoin, lalu menyusunnya ke halaman A4 dengan pembungkusan baris otomatis, jarak antarparagraf yang jelas, dan pemisahan halaman yang rapi.',
            },
            {
                heading: 'Teks tetap dapat diseleksi dan dicari',
                body: 'Berbeda dengan konverter yang meraster dokumen menjadi gambar, PDF yang dihasilkan menggunakan font vektor standar sehingga ukuran berkas tetap sangat kecil dan teks di dalamnya tetap bisa disalin maupun dicari di pembaca PDF apa pun.',
            },
            {
                heading: 'Batasan tata letak kompleks',
                body: 'Konversi sisi klien ini dirancang untuk dokumen berbasis teks seperti surat, laporan, makalah, catatan rapat, dan kontrak sederhana. Tata letak Word yang sangat kompleks seperti tabel bersarang, bagan, atau gambar tertanam tidak ikut dirender karena fokusnya menjaga ukuran file ringan, teks tetap vektor, dan pemrosesan 100% lokal tanpa server.',
            },
        ],
        faq: [
            { q: 'Format file Word apa yang didukung?', a: 'Alat ini mendukung berkas Microsoft Word modern dengan ekstensi .docx.' },
            { q: 'Apakah dokumen Word saya diunggah ke server?', a: 'Tidak. Pembacaan arsip .docx dan pembuatan PDF dilakukan 100% di browser Anda.' },
            { q: 'Apakah teks di hasil PDF bisa disalin?', a: 'Ya. Seluruh teks dirender sebagai teks vektor sehingga bisa diblok, disalin, dan dicari.' },
            { q: 'Mengapa format .doc lama tidak terbaca?', a: 'Format .doc biner lama berbeda struktur dengan .docx berbasis XML. Simpan ulang dokumen sebagai .docx terlebih dahulu sebelum mengonversi.' },
        ],
        related: ['txt-to-pdf', 'md-to-pdf', 'merge', 'compress'],
    },
    'pdf-to-markdown': {
        title: 'PDF ke Markdown Online Gratis, Tanpa Upload | Merah Putih',
        description:
            'Ekstrak teks dari file PDF menjadi dokumen Markdown (.md) yang terstruktur langsung di browser. Cepat, gratis, dan tanpa mengirim file ke server.',
        h1: 'PDF ke Markdown Online',
        intro:
            'PDF ke Markdown membantu Anda mengekstrak konten teks dari berkas PDF menjadi file Markdown (.md) yang bersih dan mudah disunting ulang di editor teks, Notion, Obsidian, atau repositori Git. Seluruh proses ekstraksi berlangsung lokal di browser Anda.',
        steps: [
            'Pilih berkas PDF yang ingin diekstrak teksnya dari perangkat Anda.',
            'Tekan tombol Ubah ke Markdown setelah berkas selesai dimuat.',
            'Tunggu proses pembacaan teks per halaman selesai.',
            'Unduh file .md hasilnya untuk langsung dibuka di editor Markdown favorit Anda.',
        ],
        sections: [
            {
                heading: 'Deteksi judul dan pemisah halaman otomatis',
                body: 'Selain mengambil teks mentah, alat ini mengelompokkan potongan teks berdasarkan posisi vertikal tiap baris serta ukuran hurufnya. Baris dengan ukuran font besar otomatis diubah menjadi heading Markdown (# atau ##), butir daftar diubah menjadi list, dan setiap halaman dipisahkan dengan garis horizontal.',
            },
            {
                heading: 'Cocok untuk dokumentasi dan catatan riset',
                body: 'Ketika Anda menerima makalah, panduan teknis, atau e-book berbasis teks dan ingin mengutip atau merangkum isinya di aplikasi catatan berbasis Markdown, konversi ini menghemat banyak waktu dibandingkan menyalin teks halaman demi halaman.',
            },
            {
                heading: 'Catatan untuk PDF hasil pindai',
                body: 'Ekstraksi ini bekerja pada PDF yang memiliki lapisan teks. Jika PDF Anda merupakan hasil pindai kamera atau gambar tanpa teks yang bisa diblok, jalankan alat OCR PDF terlebih dahulu agar teksnya dapat dikenali sebelum diekstrak ke Markdown. Setelah menjadi .md, Anda juga bisa mengeditnya dan mengonversinya kembali dengan alat Markdown ke PDF.',
            },
        ],
        faq: [
            { q: 'Apakah gambar dan tabel di PDF ikut diekstrak?', a: 'Tidak. Alat ini berfokus pada ekstraksi teks dan struktur paragraf ke format Markdown.' },
            { q: 'Bagaimana jika PDF saya berupa hasil scan gambar?', a: 'PDF hasil scan tidak memiliki lapisan teks. Gunakan alat OCR PDF terlebih dahulu untuk menambahkan teks yang bisa dicari.' },
            { q: 'Apakah file PDF saya dikirim ke server?', a: 'Tidak. Pembacaan teks PDF dilakukan seluruhnya di browser Anda menggunakan pemrosesan lokal.' },
            { q: 'Di mana saya bisa membuka file .md hasilnya?', a: 'File .md dapat dibuka di editor teks apa pun, VS Code, Obsidian, Notion, maupun GitHub.' },
        ],
        related: ['md-to-pdf', 'ocr-pdf', 'txt-to-pdf', 'view-metadata'],
    },
};

export const toolContentId: Record<string, ToolContent> = {
    ...baseContentId,
    ...wave2A.contentId,
    ...wave2B.contentId,
    ...wave2C.contentId,
    ...wave2D.contentId,
};
