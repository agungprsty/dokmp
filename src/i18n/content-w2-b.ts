// Wave 2 SEO copy, batch B: image/text to PDF converters (Indonesian + English).
// Each page is written from what the tool's logic really does; do not copy sentences between tools.
import type { ToolContent } from './tools-id.js';

export const contentId: Record<string, ToolContent> = {
    'image-to-pdf': {
        title: 'Gambar ke PDF: Gabung JPG, PNG, WebP & Atur Urutan | Merah Putih',
        description:
            'Gabungkan foto JPG, PNG, dan WebP dalam satu PDF, lalu atur urutannya dengan menarik gambar mini. Gratis, tanpa upload, diproses di browser Anda.',
        h1: 'Gambar ke PDF Online',
        intro:
            'Gambar ke PDF adalah konverter serbaguna untuk menyatukan JPG, PNG, dan WebP dalam satu berkas PDF, bahkan ketika ketiga format itu tercampur. Berbeda dari konverter satu format, alat ini menampilkan gambar mini yang bisa Anda geser untuk menentukan urutan halaman sebelum PDF dibuat. Semua proses berjalan di browser, jadi gambar tidak dikirim ke server.',
        steps: [
            'Pilih gambar JPG, PNG, atau WebP dari perangkat, atau tarik ke kotak unggah. Berbagai format boleh dicampur dalam satu kali proses.',
            'Lihat deretan gambar mini yang muncul, lalu tarik dan lepas gambar untuk mengubah urutannya. Gambar paling awal menjadi halaman pertama.',
            'Tambah gambar lain lewat tombol Tambah Berkas, atau tekan Hapus Semua bila ingin memulai dari awal.',
            'Tekan Ubah ke PDF. Berkas bernama from-images.pdf akan terunduh dengan satu gambar per halaman.',
        ],
        sections: [
            {
                heading: 'Cara tiap format diperlakukan',
                body: 'JPG disematkan langsung ke PDF tanpa dikompres ulang, begitu pula PNG, sehingga kualitas aslinya terjaga. Jika penyematan langsung gagal, alat ini mencoba menggambar ulang gambar lewat kanvas browser; pada JPG hasilnya disimpan ulang sebagai JPEG berkualitas 0,9 dengan latar putih. Format lain seperti WebP diubah dulu menjadi PNG lewat kanvas, sehingga transparansinya tetap ada.',
            },
            {
                heading: 'Urutan halaman bisa diatur secara visual',
                body: 'Susunan gambar mini di layar sama persis dengan urutan halaman PDF. Ini berguna ketika nama berkas tidak berurutan, misalnya tangkapan layar, foto nota, dan hasil pindai yang datang dari beberapa aplikasi. Setiap halaman memakai ukuran piksel gambarnya sendiri, jadi foto potret dan lanskap tidak saling memotong.',
            },
            {
                heading: 'Kapan memilih alat lain',
                body: 'Bila semua berkas Anda satu format dan tidak perlu mengatur urutan, alat khusus seperti JPG ke PDF atau PNG ke PDF sama baiknya. Format HEIC, BMP, TIFF, dan SVG tidak diterima di sini karena kotak unggah hanya membuka JPG, PNG, dan WebP; gunakan konverter khusus masing-masing. Untuk hasil yang terlalu besar, lanjutkan dengan Kompres PDF.',
            },
        ],
        faq: [
            { q: 'Format gambar apa yang diterima alat ini?', a: 'JPG, PNG, dan WebP. Ketiganya boleh dicampur dalam satu proses. Format lain seperti HEIC, BMP, TIFF, dan SVG memakai konverter terpisah.' },
            { q: 'Bagaimana cara mengubah urutan halaman?', a: 'Setelah gambar dipilih, tarik gambar mini di layar ke posisi yang diinginkan. Urutan terakhir di layar itulah yang dipakai saat PDF dibuat.' },
            { q: 'Apakah kualitas foto turun saat dijadikan PDF?', a: 'JPG dan PNG yang valid disematkan apa adanya tanpa kompresi ulang. Hanya berkas yang gagal disematkan langsung, atau format selain keduanya seperti WebP, yang digambar ulang lewat kanvas browser.' },
            { q: 'Berapa ukuran halaman PDF-nya?', a: 'Tidak ada pilihan ukuran kertas. Setiap halaman mengikuti lebar dan tinggi piksel gambarnya, sehingga gambar memenuhi halaman tanpa terpotong.' },
            { q: 'Apakah ada batas jumlah gambar?', a: 'Tidak ada batas yang ditetapkan di alat ini. Batas praktisnya adalah memori browser, terutama bila foto beresolusi sangat tinggi dan jumlahnya banyak.' },
        ],
        related: ['jpg-to-pdf', 'merge', 'organize', 'compress'],
    },

    'png-to-pdf': {
        title: 'PNG ke PDF Online: Tangkapan Layar Jadi PDF | Merah Putih',
        description:
            'Ubah satu atau banyak gambar PNG menjadi satu PDF tanpa kompresi ulang. Cocok untuk tangkapan layar dan desain. Gratis, tanpa upload ke server.',
        h1: 'PNG ke PDF Online',
        intro:
            'PNG ke PDF mengubah satu atau beberapa gambar PNG menjadi satu berkas PDF, dengan setiap gambar menjadi satu halaman. PNG umum dipakai untuk tangkapan layar, infografik, dan desain berlatar transparan, sehingga alat ini nyaman untuk merapikannya menjadi dokumen. Konversi dilakukan di browser Anda dan berkas tidak diunggah.',
        steps: [
            'Pilih satu atau beberapa berkas PNG, atau tarik langsung ke kotak unggah.',
            'Periksa daftar nama berkas dan ukurannya. Tombol Tambah Berkas menambahkan PNG lain, sedangkan Hapus Semua mengosongkan daftar.',
            'Tekan Ubah ke PDF.',
            'Unduh from_pngs.pdf. Halaman disusun sesuai urutan berkas di daftar.',
        ],
        sections: [
            {
                heading: 'PNG disematkan langsung, tanpa konversi ulang',
                body: 'Berbeda dari alat yang menggambar ulang gambar lewat kanvas, PNG ke PDF menyematkan data PNG apa adanya ke dalam PDF. Ketajaman teks pada tangkapan layar dan garis tipis pada diagram tidak dikompres ulang secara lossy. Kanal transparansi juga dibawa, sehingga area bening pada logo tidak berubah menjadi hitam.',
            },
            {
                heading: 'Contoh pemakaian: laporan bug dan bahan tutorial',
                body: 'Tim sering mengumpulkan beberapa tangkapan layar untuk laporan kendala atau panduan langkah demi langkah. Dengan PNG ke PDF, kumpulan gambar itu bisa dikirim sebagai satu berkas yang halamannya berurutan. Beri nama berkas bernomor, misalnya langkah-01 dan langkah-02, supaya urutannya benar.',
            },
            {
                heading: 'Ukuran file dan keterbatasan',
                body: 'PNG bersifat lossless, jadi foto beresolusi tinggi dalam format PNG dapat menghasilkan PDF yang besar. Alat ini tidak punya pengaturan ukuran kertas atau margin; halaman selalu seukuran gambarnya. Jika hasil melewati batas unggah suatu portal, perkecil dengan Kompres PDF, dan bila ada berkas yang bukan PNG valid, proses berhenti dengan pesan kesalahan.',
            },
        ],
        faq: [
            { q: 'Apakah latar transparan pada PNG dipertahankan?', a: 'Ya, data PNG disematkan langsung beserta kanal transparansinya. Pada penampil PDF, area bening biasanya tampil di atas warna latar halaman penampil.' },
            { q: 'Bisakah saya mengatur urutan halaman?', a: 'Tidak ada fitur seret di alat ini; halaman mengikuti urutan berkas pada daftar. Beri nama berkas bernomor sebelum memilihnya, atau susun ulang hasilnya lewat alat Atur Halaman PDF.' },
            { q: 'Apakah ukuran halaman bisa diganti ke A4?', a: 'Tidak. Setiap halaman mengikuti ukuran piksel gambar PNG-nya. Jika perlu ukuran seragam, alat Samakan Ukuran Halaman PDF dapat dipakai pada PDF hasilnya.' },
            { q: 'Apa yang terjadi jika salah satu berkas bukan PNG yang valid?', a: 'Proses dihentikan dan muncul pesan agar memastikan semua berkas adalah PNG yang valid. Tidak ada PDF parsial yang diunduh.' },
            { q: 'Apakah gambar PNG saya dikirim ke server?', a: 'Tidak. Gambar dibaca dan diubah di dalam browser Anda, sehingga cocok untuk tangkapan layar yang memuat data pribadi.' },
        ],
        related: ['compress', 'pdf-to-png', 'merge', 'fix-dimensions'],
    },

    'webp-to-pdf': {
        title: 'WebP ke PDF Online: Gambar dari Web Jadi PDF | Merah Putih',
        description:
            'Ubah gambar WebP hasil unduhan dari situs web atau aplikasi menjadi satu berkas PDF. Gratis, tanpa upload, tanpa watermark, diproses di browser.',
        h1: 'WebP ke PDF Online',
        intro:
            'WebP ke PDF mengubah gambar berformat WebP, format yang kini banyak disajikan situs web dan toko daring, menjadi satu dokumen PDF. Masalahnya, banyak aplikasi kantor dan portal pendaftaran belum mau menerima WebP, sedangkan PDF diterima hampir di mana saja. Konversi berlangsung di browser Anda tanpa mengunggah gambar.',
        steps: [
            'Pilih satu atau beberapa berkas WebP, misalnya gambar yang Anda simpan dari halaman web.',
            'Cek daftar berkas yang muncul. Gunakan Tambah Berkas untuk menambah gambar, atau Hapus Semua untuk memulai ulang.',
            'Tekan Ubah ke PDF dan tunggu sampai proses selesai.',
            'Unduh from_webp.pdf. Setiap gambar WebP menjadi satu halaman.',
        ],
        sections: [
            {
                heading: 'Mengapa WebP perlu diubah lebih dulu',
                body: 'WebP dirancang untuk menampilkan gambar di web dengan ukuran file kecil, dan hasil simpan dari browser sering berakhiran .webp tanpa Anda sadari. PDF tidak menyimpan WebP secara langsung, jadi alat ini membaca gambar lewat browser, menggambarnya ke kanvas, mengubahnya menjadi PNG, baru menyematkannya ke halaman PDF. Karena itu browser Anda harus mampu membuka WebP, yang berlaku pada browser modern.',
            },
            {
                heading: 'Contoh: katalog produk dan bahan referensi',
                body: 'Pemilik toko daring kerap menyimpan belasan gambar produk dari situs pemasok dalam format WebP untuk dijadikan katalog. Mahasiswa pun bisa mengumpulkan gambar rujukan dari artikel web menjadi satu PDF. Susun dulu nama berkas agar halaman katalog tampil berurutan.',
            },
            {
                heading: 'Yang perlu diperhatikan pada hasil',
                body: 'Gambar WebP berkompresi tinggi menjadi PNG lossless di dalam PDF, sehingga ukuran PDF bisa jauh lebih besar daripada total berkas WebP asalnya. Kualitas visual tidak dikurangi, tetapi file membengkak; gunakan Kompres PDF bila perlu. Gambar WebP beranimasi hanya akan menghasilkan gambar diam pada halaman PDF.',
            },
        ],
        faq: [
            { q: 'Mengapa PDF hasilnya lebih besar dari berkas WebP saya?', a: 'WebP memakai kompresi yang sangat efisien, sedangkan di dalam PDF gambar disimpan sebagai PNG lossless. Hasilnya detail tetap utuh tetapi ukuran file naik, dan Kompres PDF dapat membantu menurunkannya.' },
            { q: 'Apakah WebP transparan tetap transparan?', a: 'Gambar digambar ke kanvas lalu disimpan sebagai PNG, sehingga kanal transparansinya ikut terbawa ke dalam PDF.' },
            { q: 'Bagaimana jika gambar WebP saya beranimasi?', a: 'Alat ini menggambar gambar satu kali ke kanvas, jadi yang tampil di PDF adalah satu gambar diam, bukan animasinya.' },
            { q: 'Apakah ada pengaturan ukuran kertas atau urutan?', a: 'Tidak. Halaman seukuran gambar dan urutannya mengikuti daftar berkas yang Anda pilih. Untuk mengatur urutan dengan seret dan lepas, pakai alat Gambar ke PDF yang juga menerima WebP.' },
            { q: 'Apakah WebP saya diunggah ke server?', a: 'Tidak. Pembacaan, konversi, dan pembuatan PDF semuanya berjalan lokal di browser Anda.' },
        ],
        related: ['image-to-pdf', 'pdf-to-webp', 'compress', 'merge'],
    },

    'svg-to-pdf': {
        title: 'SVG ke PDF Online: Logo & Ilustrasi Vektor Jadi PDF | Merah Putih',
        description:
            'Ubah logo atau ilustrasi SVG menjadi halaman PDF langsung di browser. Ketahui bahwa hasilnya dirender sebagai gambar piksel. Gratis, tanpa upload.',
        h1: 'SVG ke PDF Online',
        intro:
            'SVG ke PDF menaruh satu atau beberapa gambar vektor SVG, seperti logo, ikon, atau ilustrasi, ke halaman-halaman PDF. Perlu diketahui sejak awal bahwa alat ini merender SVG menjadi gambar piksel terlebih dulu, bukan menyalin garis vektornya. Seluruh proses terjadi di browser dan berkas tidak dikirim ke server.',
        steps: [
            'Pilih satu atau beberapa berkas SVG dari perangkat Anda, atau tarik ke kotak unggah.',
            'Pastikan daftar berkas sudah benar. Anda bisa menambah SVG lewat Tambah Berkas atau mengosongkan daftar dengan Hapus Semua.',
            'Tekan Ubah ke PDF.',
            'Unduh from_svgs.pdf. Setiap SVG menempati satu halaman.',
        ],
        sections: [
            {
                heading: 'Vektor dirender menjadi piksel',
                body: 'Browser membuka SVG sebagai gambar, menggambarnya ke kanvas seukuran dimensi bawaan gambar itu, lalu menyimpannya sebagai PNG untuk disematkan ke PDF. Akibatnya garis dan huruf pada hasil bukan lagi vektor: teks tidak bisa dipilih dan tepi dapat tampak bergerigi bila PDF diperbesar. Latar transparan SVG tetap transparan.',
            },
            {
                heading: 'Pastikan SVG punya ukuran yang jelas',
                body: 'Ukuran halaman ditentukan oleh lebar dan tinggi yang dibaca browser dari SVG, biasanya dari atribut width, height, atau viewBox. SVG yang tidak mencantumkan ukuran bisa dirender terlalu kecil atau gagal dimuat. Selain itu, SVG yang memanggil font atau gambar dari luar berkasnya mungkin tidak menampilkan sumber daya tersebut karena batasan keamanan browser.',
            },
            {
                heading: 'Cocok untuk apa, dan kapan tidak',
                body: 'Alat ini pas untuk melampirkan logo pada proposal, menyertakan diagram sederhana dalam laporan, atau membuat bukti tampilan desain. Untuk naskah cetak profesional yang butuh garis vektor tajam pada ukuran apa pun, ekspor PDF langsung dari aplikasi desain Anda. Bila hasil di sini kurang tajam, perbesar dimensi bawaan SVG sebelum dikonversi.',
            },
        ],
        faq: [
            { q: 'Apakah hasil PDF-nya tetap vektor?', a: 'Tidak. SVG dirender ke kanvas dan disematkan sebagai gambar PNG, jadi hasilnya berupa gambar piksel dengan resolusi tetap sesuai ukuran SVG.' },
            { q: 'Mengapa SVG saya muncul sangat kecil atau gagal?', a: 'Kemungkinan berkas tidak memuat ukuran yang jelas pada atribut width, height, atau viewBox, atau isinya tidak valid. Tambahkan ukuran pada SVG lalu coba lagi.' },
            { q: 'Apakah font dan gambar tertaut di dalam SVG ikut tampil?', a: 'Sumber daya eksternal sering diblokir saat SVG dimuat sebagai gambar. Tanamkan atau ubah teks menjadi kurva di aplikasi desain agar tampil konsisten.' },
            { q: 'Bisakah saya memasukkan beberapa SVG dalam satu PDF?', a: 'Bisa. Pilih beberapa berkas, dan masing-masing menjadi satu halaman dengan urutan sesuai daftar berkas.' },
            { q: 'Apakah SVG saya dikirim ke server?', a: 'Tidak. Rendering dan pembuatan PDF dilakukan sepenuhnya di browser Anda.' },
        ],
        related: ['png-to-pdf', 'fix-dimensions', 'page-dimensions', 'compress'],
    },

    'bmp-to-pdf': {
        title: 'BMP ke PDF Online: Perkecil Gambar Bitmap Jadi PDF | Merah Putih',
        description:
            'Ubah gambar BMP berukuran besar menjadi PDF yang lebih ringkas. Cocok untuk hasil pindai lama dan gambar Paint. Gratis, tanpa upload, tanpa watermark.',
        h1: 'BMP ke PDF Online',
        intro:
            'BMP ke PDF mengubah satu atau beberapa gambar bitmap BMP menjadi satu berkas PDF. BMP adalah format lama yang menyimpan piksel hampir tanpa kompresi, sehingga berkasnya besar dan sering ditolak portal modern. Dengan alat ini, gambar BMP dari pemindai lama atau program Paint dibungkus menjadi PDF langsung di browser, tanpa diunggah.',
        steps: [
            'Pilih satu atau beberapa berkas BMP dari perangkat Anda, atau tarik ke kotak unggah.',
            'Periksa nama dan ukuran tiap berkas pada daftar. Tambah Berkas menambah gambar baru, Hapus Semua mengosongkan daftar.',
            'Tekan Ubah ke PDF.',
            'Unduh from_bmps.pdf yang berisi satu halaman untuk setiap gambar.',
        ],
        sections: [
            {
                heading: 'Dari bitmap mentah menjadi PNG di dalam PDF',
                body: 'Berkas BMP dibaca oleh browser, digambar ke kanvas, lalu disimpan sebagai PNG sebelum disematkan ke halaman PDF. Karena PNG memakai kompresi lossless, tampilan gambar tidak berubah, tetapi ukuran file biasanya turun dibanding BMP aslinya. Seberapa besar penurunannya bergantung pada isi gambar; gambar polos dan grafik sederhana mengecil lebih banyak daripada foto.',
            },
            {
                heading: 'Contoh: arsip hasil pindai dan gambar program lama',
                body: 'Pemindai tua, aplikasi kasir, dan perangkat lunak instansi yang lama kerap mengekspor gambar sebagai BMP. Mengubahnya ke PDF memudahkan pengarsipan dan pengiriman lewat surel. Bila ada banyak berkas, beri nama bernomor supaya urutan halaman rapi, karena alat ini mengikuti urutan daftar.',
            },
            {
                heading: 'Batasan yang perlu diketahui',
                body: 'Tidak ada pengaturan ukuran kertas atau margin; setiap halaman seukuran piksel gambarnya. BMP yang tidak bisa dibuka oleh browser Anda akan membuat proses berhenti dengan pesan bahwa salah satu berkas mungkin tidak valid. Untuk memangkas ukuran lebih jauh setelah konversi, jalankan Kompres PDF.',
            },
        ],
        faq: [
            { q: 'Mengapa BMP sebaiknya diubah ke PDF?', a: 'BMP menyimpan gambar hampir tanpa kompresi sehingga besar dan jarang didukung portal. PDF lebih mudah dikirim, dibuka di perangkat apa pun, dan digabung dengan dokumen lain.' },
            { q: 'Apakah ukuran file akan lebih kecil?', a: 'Umumnya ya, karena gambar disimpan sebagai PNG lossless di dalam PDF. Besarnya penghematan bergantung pada isi gambar dan tidak dapat dipastikan sebelumnya.' },
            { q: 'Apakah kualitas gambar berkurang?', a: 'Tidak ada kompresi lossy dalam alur ini; gambar diubah ke PNG yang lossless. Perubahan visual tidak diharapkan terjadi.' },
            { q: 'Bagaimana jika ada berkas BMP yang rusak?', a: 'Proses berhenti dan muncul pesan bahwa salah satu berkas mungkin tidak valid. Hapus berkas bermasalah dari daftar lalu ulangi.' },
            { q: 'Apakah BMP saya diunggah ke server?', a: 'Tidak. Gambar dibaca dan dikonversi di browser, jadi data pindaian tetap berada di perangkat Anda.' },
        ],
        related: ['compress', 'pdf-to-bmp', 'png-to-pdf', 'merge'],
    },

    'heic-to-pdf': {
        title: 'HEIC ke PDF Online: Foto iPhone Jadi PDF | Merah Putih',
        description:
            'Ubah foto HEIC atau HEIF dari iPhone menjadi satu berkas PDF tanpa aplikasi tambahan. Gratis, tanpa upload, diproses langsung di browser Anda.',
        h1: 'HEIC ke PDF Online',
        intro:
            'HEIC ke PDF mengubah foto berformat HEIC atau HEIF, format bawaan kamera iPhone, menjadi satu berkas PDF. Banyak portal dan komputer Windows belum bisa membuka HEIC, sehingga foto berkas dari iPhone sering ditolak saat diunggah. Konversi memakai pustaka heic2any di dalam browser, jadi foto Anda tidak dikirim ke server.',
        steps: [
            'Pilih satu atau beberapa foto HEIC atau HEIF dari perangkat Anda. Alat ini menerima berkas berakhiran .heic dan .heif.',
            'Periksa daftar berkas. Gunakan Tambah Berkas untuk menambah foto, atau Hapus Semua bila ingin mengulang.',
            'Tekan Ubah ke PDF dan tunggu; foto beresolusi tinggi butuh waktu lebih lama karena didekode di browser.',
            'Unduh from_heic.pdf. Setiap foto menjadi satu halaman.',
        ],
        sections: [
            {
                heading: 'Cara kerja konversi HEIC',
                body: 'HEIC memakai pengodean HEVC yang tidak dibaca langsung oleh pustaka PDF. Karena itu setiap foto didekode lebih dulu oleh heic2any menjadi PNG, lalu PNG tersebut disematkan ke halaman PDF seukuran pikselnya. Bila satu berkas HEIC memuat beberapa gambar, yang diambil hanya gambar pertama dari hasil konversi.',
            },
            {
                heading: 'Contoh: lampiran klaim asuransi dan pendaftaran',
                body: 'Foto STNK, kartu keluarga, atau kuitansi yang dijepret dengan iPhone sering berformat HEIC, padahal formulir daring meminta PDF. Dengan alat ini Anda cukup memilih fotonya dan mengunduh PDF, tanpa mengganti pengaturan kamera menjadi Paling Kompatibel. Data pada foto tetap berada di perangkat Anda selama proses.',
            },
            {
                heading: 'Ukuran file dan waktu proses',
                body: 'Foto HEIC sangat hemat ruang, sedangkan hasil dekodenya adalah PNG lossless sehingga PDF bisa berukuran jauh lebih besar dari berkas aslinya. Pemrosesan berjalan satu foto demi satu foto di browser, jadi puluhan foto sekaligus dapat memakan waktu dan memori di ponsel lama. Pecah menjadi beberapa kelompok bila perlu, lalu perkecil hasilnya dengan Kompres PDF.',
            },
        ],
        faq: [
            { q: 'Apa beda HEIC dan HEIF?', a: 'HEIF adalah wadah berkas gambar, sedangkan HEIC umumnya merujuk pada foto HEIF berkompresi HEVC dari iPhone. Alat ini menerima kedua akhiran, .heic dan .heif.' },
            { q: 'Apakah warna dan ketajaman foto berubah?', a: 'Foto didekode menjadi PNG lossless, jadi tidak ada kompresi lossy tambahan pada tahap ini. Ukuran filenya saja yang cenderung membesar.' },
            { q: 'Kenapa proses terasa lambat?', a: 'Dekode HEIC dilakukan oleh pustaka heic2any di browser Anda, bukan di server. Foto beresolusi tinggi atau jumlah foto yang banyak membutuhkan waktu dan memori lebih.' },
            { q: 'Bisakah foto dari kamera Android dipakai?', a: 'Bisa bila berformat HEIC atau HEIF. Untuk foto JPG dari kamera, gunakan JPG ke PDF atau Gambar ke PDF.' },
            { q: 'Apakah foto saya aman dari pengunggahan?', a: 'Foto tidak dikirim ke server mana pun karena dekode dan pembuatan PDF berjalan lokal di browser Anda.' },
        ],
        related: ['jpg-to-pdf', 'image-to-pdf', 'compress', 'rotate'],
    },

    'tiff-to-pdf': {
        title: 'TIFF ke PDF Online: Pindaian Multi-Halaman Jadi PDF | Merah Putih',
        description:
            'Ubah berkas TIFF satu atau banyak halaman, termasuk hasil pindai dan faks, menjadi PDF. Setiap halaman TIFF jadi satu halaman PDF. Tanpa upload.',
        h1: 'TIFF ke PDF Online',
        intro:
            'TIFF ke PDF mengubah berkas TIFF menjadi dokumen PDF, termasuk TIFF multi-halaman yang biasa dihasilkan pemindai dan arsip faks. Setiap halaman di dalam TIFF diambil dan ditempatkan sebagai halaman PDF tersendiri, jadi satu berkas TIFF bisa menghasilkan banyak halaman. Pemrosesan dilakukan di browser tanpa mengunggah apa pun.',
        steps: [
            'Pilih satu atau beberapa berkas TIFF dari perangkat Anda, atau tarik ke kotak unggah.',
            'Cek daftar berkas. Tombol Tambah Berkas menambahkan TIFF lain, dan Hapus Semua mengosongkan daftar.',
            'Tekan Ubah ke PDF dan tunggu proses membaca setiap halaman selesai.',
            'Unduh from_tiff.pdf. Halaman PDF disusun mengikuti urutan berkas, lalu urutan halaman di dalam tiap TIFF.',
        ],
        sections: [
            {
                heading: 'Satu TIFF bisa berisi banyak halaman',
                body: 'Berbeda dengan JPG atau PNG, satu berkas TIFF dapat menyimpan banyak gambar sekaligus. Alat ini membaca semuanya dengan pustaka tiff, menggambar tiap halaman ke kanvas, menyimpannya sebagai PNG, lalu menyematkannya satu per satu. Hasil akhirnya, TIFF 12 halaman menjadi PDF 12 halaman tanpa Anda memisahkannya dulu.',
            },
            {
                heading: 'Mode warna yang didukung',
                body: 'Kode konversi menangani gambar abu-abu satu kanal, RGB tiga kanal, dan RGBA empat kanal. TIFF dengan susunan lain, misalnya warna berindeks palet atau CMYK, tidak diproses khusus sehingga warnanya bisa tampak keliru atau halamannya kosong. Bila hasil tidak sesuai, ekspor ulang TIFF sebagai RGB atau abu-abu 8-bit dari aplikasi pemindai lalu ulangi.',
            },
            {
                heading: 'Contoh: arsip pindaian dan faks lama',
                body: 'Kantor yang mengarsipkan surat lewat pemindai kerap menyimpannya sebagai TIFF multi-halaman. Mengubahnya ke PDF memudahkan pembacaan, penggabungan, dan pengiriman. Setelah itu PDF dapat dilanjutkan ke OCR PDF bila teksnya perlu dicari, atau ke Kompres PDF karena TIFF lossless biasanya menghasilkan file besar.',
            },
        ],
        faq: [
            { q: 'Apakah TIFF multi-halaman didukung?', a: 'Ya. Setiap halaman di dalam berkas TIFF dibaca dan menjadi satu halaman PDF tersendiri, sehingga tidak perlu dipisah terlebih dahulu.' },
            { q: 'Mengapa warna hasil terlihat aneh atau halaman kosong?', a: 'Alat ini menangani TIFF abu-abu, RGB, dan RGBA. Mode lain seperti palet berindeks atau CMYK tidak diproses khusus; ekspor ulang TIFF ke RGB atau abu-abu lalu coba lagi.' },
            { q: 'Bisakah teks pada hasil pindai dicari atau disalin?', a: 'Tidak langsung, karena setiap halaman berupa gambar. Jalankan OCR PDF pada hasilnya agar teksnya bisa dicari.' },
            { q: 'Apakah ekstensi .tif dan .tiff sama-sama bisa dipakai?', a: 'Keduanya adalah format TIFF yang sama. Kotak unggah dibatasi ke tipe TIFF, jadi pilih berkas dari daftar berkas perangkat Anda.' },
            { q: 'Apakah pindaian saya diunggah ke server?', a: 'Tidak. TIFF dibaca dan diubah di browser, sehingga dokumen pindaian yang sensitif tetap berada di perangkat Anda.' },
        ],
        related: ['pdf-to-tiff', 'ocr-pdf', 'organize', 'compress'],
    },

    'txt-to-pdf': {
        title: 'Teks ke PDF Online: Ketik atau Tempel, Pilih Font | Merah Putih',
        description:
            'Ketik atau tempel teks, pilih font, ukuran, warna, dan kertas A4 atau Letter, lalu buat PDF multi-halaman. Gratis, tanpa upload, tanpa watermark.',
        h1: 'Teks ke PDF Online',
        intro:
            'Teks ke PDF membuat dokumen PDF dari teks yang Anda ketik atau tempel langsung di kotak isian, tanpa perlu membuka aplikasi pengolah kata. Anda bisa memilih jenis font, ukuran huruf, ukuran kertas, dan warna teks. Teks dipecah otomatis ke beberapa halaman dan seluruh proses terjadi di browser tanpa unggahan.',
        steps: [
            'Ketik atau tempel teks Anda pada kotak yang bertuliskan Mulai mengetik di sini.',
            'Pilih Jenis Font (Helvetica, Times New Roman, atau Courier), isi Ukuran Font, pilih Ukuran Halaman (A4 atau Letter), dan tentukan Warna Teks.',
            'Tekan Buat PDF.',
            'Unduh text-document.pdf. Teks panjang otomatis berlanjut ke halaman berikutnya.',
        ],
        sections: [
            {
                heading: 'Tata letak yang dihasilkan',
                body: 'Teks ditempatkan dengan margin 1 inci di semua sisi dan jarak antarbaris sekitar 1,3 kali ukuran huruf. Baris dipotong otomatis pada spasi agar tidak keluar dari margin, dan halaman baru dibuat ketika ruang habis. Karena itu Anda tidak perlu mengatur pemisah halaman sendiri.',
            },
            {
                heading: 'Font standar dan karakter yang didukung',
                body: 'Font yang tersedia adalah tiga font standar PDF, yakni Helvetica, Times New Roman, dan Courier. Font ini tidak ditanam, tetapi hanya mendukung huruf Latin dasar; emoji, aksara non-Latin, atau karakter tab dapat membuat pembuatan PDF gagal. Courier cocok untuk catatan teknis atau potongan kode karena lebar hurufnya sama.',
            },
            {
                heading: 'Batasan yang jujur',
                body: 'Alat ini tidak membuka berkas .txt; salin isinya dari editor lalu tempel di kotak teks. Baris kosong antarparagraf tidak dipertahankan sebagai jarak, jadi paragraf mengalir berurutan, dan kata tunggal yang sangat panjang tanpa spasi tidak dipecah. Tidak ada format tebal, miring, atau judul; untuk tata letak kaya, gunakan Markdown ke PDF atau susun di pengolah kata.',
            },
        ],
        faq: [
            { q: 'Apakah saya bisa mengunggah berkas .txt?', a: 'Tidak. Alat ini bekerja dari kotak teks. Buka berkas .txt di editor, salin isinya, lalu tempel pada kotak teks di halaman ini.' },
            { q: 'Font apa saja yang tersedia?', a: 'Helvetica, Times New Roman, dan Courier. Ketiganya adalah font standar PDF, sehingga ukuran file tetap kecil.' },
            { q: 'Mengapa PDF gagal dibuat dari teks saya?', a: 'Font standar hanya mendukung karakter Latin dasar. Emoji, aksara non-Latin, atau karakter tab dapat memicu pesan gagal. Hapus karakter tersebut dan coba lagi.' },
            { q: 'Berapa ukuran kertas dan margin yang dipakai?', a: 'Pilihannya A4 atau Letter, dengan margin 1 inci di seluruh sisi. Margin tidak bisa diubah di alat ini.' },
            { q: 'Apakah teks yang saya ketik dikirim ke server?', a: 'Tidak. Teks diproses di browser Anda, sehingga catatan pribadi tidak meninggalkan perangkat.' },
            { q: 'Bagaimana jika ukuran font dikosongkan?', a: 'Kolom Ukuran Font yang kosong atau tidak valid dianggap 12.' },
        ],
        related: ['add-page-numbers', 'add-header-footer', 'edit', 'encrypt'],
    },
};

export const contentEn: Record<string, ToolContent> = {
    'image-to-pdf': {
        title: 'Images to PDF: Combine JPG, PNG, WebP and Reorder | Merah Putih',
        description:
            "Combine JPG, PNG, and WebP images into one PDF and drag the thumbnails to set the page order. Free, no upload, runs entirely in your browser.",
        h1: 'Images to PDF Online',
        intro:
            "Images to PDF is the all-rounder among the converters: it accepts JPG, PNG, and WebP together and turns them into a single PDF. Unlike the single-format tools, it shows a thumbnail grid you can rearrange before anything is built. Everything runs in your browser, so your pictures never leave your device.",
        steps: [
            "Choose JPG, PNG, or WebP images from your device, or drag them onto the upload box. Mixed formats are fine in one batch.",
            "Look at the thumbnail grid that appears and drag a thumbnail to a new spot to change its position. The first thumbnail becomes page one.",
            "Use Add Files to bring in more images, or Remove All to start over.",
            "Press Convert to PDF. A file called from-images.pdf downloads with one image per page.",
        ],
        sections: [
            {
                heading: "How each format is handled",
                body: "JPG and PNG files are embedded into the PDF directly, so their original data is kept as it is. If a direct embed fails, the tool redraws the picture on a browser canvas instead; a JPG is then re-saved as a JPEG at 0.9 quality on a white background. Other types, WebP included, are first converted to PNG through a canvas, which keeps transparency.",
            },
            {
                heading: "Set the page order by sight",
                body: "The order of the thumbnails on screen is the order of the pages in the PDF. That helps when file names do not sort properly, for example when you are mixing receipts photographed on a phone with screenshots exported from an app. Each page takes the pixel size of its own image, so portrait and landscape pictures sit together without cropping.",
            },
            {
                heading: "When another converter fits better",
                body: "If every file is the same format and the order does not matter, a dedicated tool such as JPG to PDF or PNG to PDF works just as well. HEIC, BMP, TIFF, and SVG are not accepted here because the file picker only opens JPG, PNG, and WebP; each has its own converter. If the result is too heavy to send, run it through Compress PDF afterwards.",
            },
        ],
        faq: [
            { q: "Which image types can I add?", a: "JPG, PNG, and WebP, in any mix. Other formats such as HEIC, BMP, TIFF, and SVG have separate converters." },
            { q: "How do I change the order of pages?", a: "After choosing your images, drag a thumbnail to where you want it. The order shown on screen when you press the button is the order used in the PDF." },
            { q: "Will my photos lose quality?", a: "Valid JPG and PNG files are embedded without being recompressed. Only files that fail a direct embed, or formats like WebP, are redrawn through the browser canvas." },
            { q: "What page size does the PDF use?", a: "There is no paper size setting. Every page follows the pixel width and height of its image, so the picture fills the page without being cut." },
            { q: "Is there a limit on the number of images?", a: "The tool sets none. The practical ceiling is your browser's memory, especially with many high-resolution photos." },
        ],
        related: ['jpg-to-pdf', 'merge', 'organize', 'compress'],
    },

    'png-to-pdf': {
        title: 'PNG to PDF Online: Screenshots and Graphics to PDF | Merah Putih',
        description:
            'Turn one or many PNG images into a single PDF without recompressing them. Good for screenshots and graphics. Free, and nothing is uploaded.',
        h1: 'PNG to PDF Online',
        intro:
            'PNG to PDF turns one or more PNG images into a single PDF, with each image on its own page. PNG is the usual format for screenshots, infographics, and graphics with see-through backgrounds, so this tool is handy for packaging them into one file. The conversion runs in your browser and the images are never uploaded.',
        steps: [
            'Choose one or more PNG files, or drag them straight onto the upload box.',
            'Review the list of file names and sizes. Add Files brings in more PNGs, and Remove All empties the list.',
            'Press Convert to PDF.',
            'Download from_pngs.pdf. Pages follow the order of the files in the list.',
        ],
        sections: [
            {
                heading: 'PNG data goes in untouched',
                body: 'Many converters redraw an image on a canvas first. This one embeds the PNG itself into the PDF, so crisp interface text in a screenshot and hairlines in a diagram are not re-encoded in a lossy way. The alpha channel travels along too, so a logo with a see-through background does not turn black.',
            },
            {
                heading: 'Example: bug reports and how-to guides',
                body: 'Support teams and bloggers often end up with a pile of screenshots for a bug report or a step-by-step guide. Packaged with PNG to PDF, that pile becomes one attachment with pages in sequence. Name the files step-01, step-02, and so on before picking them so the order comes out right.',
            },
            {
                heading: 'File size and limitations',
                body: 'PNG is lossless, so a high-resolution photo saved as PNG can produce a very large PDF. There are no paper size or margin settings; each page is exactly the size of its image. If the output is over a site upload limit, shrink it with Compress PDF, and if any file is not a valid PNG the whole run stops with an error.',
            },
        ],
        faq: [
            { q: "Is a transparent background kept?", a: "Yes. The PNG data is embedded together with its transparency, and in a PDF viewer the clear areas show whatever page background the viewer uses." },
            { q: "Can I drag pages into a different order?", a: "Not in this tool; pages follow the file list. Number your file names before choosing them, or rearrange the finished PDF with the Organize tool." },
            { q: "Can I force the pages to A4?", a: "No. Each page matches its PNG pixel size. If you need uniform pages, the Standardize PDF Page Size tool can be applied to the resulting PDF." },
            { q: "What if one of my files is not a real PNG?", a: "The run stops with a message asking you to make sure every file is a valid PNG, and no partial PDF is downloaded." },
            { q: "Do my screenshots leave my computer?", a: "No. The images are read and converted inside your browser, which suits screenshots that show private information." },
        ],
        related: ['compress', 'pdf-to-png', 'merge', 'fix-dimensions'],
    },

    'webp-to-pdf': {
        title: 'WebP to PDF Online: Turn Web Images Into a PDF | Merah Putih',
        description:
            'Convert WebP images saved from websites or apps into a single PDF file. Free, no upload, no watermark, and everything happens in your browser.',
        h1: 'WebP to PDF Online',
        intro:
            'WebP to PDF converts images in the WebP format, now common on websites and online shops, into one PDF. The catch is that plenty of office programs and application forms still refuse WebP while accepting PDF almost anywhere. Conversion happens in your browser, and your images are not uploaded.',
        steps: [
            'Choose one or more WebP files, for example pictures you saved from a web page.',
            'Check the file list that appears. Use Add Files for more images, or Remove All to start fresh.',
            'Press Convert to PDF and wait until it finishes.',
            'Download from_webp.pdf, which holds one page for every WebP image.',
        ],
        sections: [
            {
                heading: 'Why WebP needs converting first',
                body: 'WebP was designed to make web pictures small, and browsers often save images with a .webp ending without telling you. A PDF cannot hold WebP data directly, so the tool decodes the file with the browser, paints it on a canvas, exports it as PNG, and then places that PNG on a PDF page. Your browser therefore has to be able to open WebP, which every current browser can.',
            },
            {
                heading: 'Example: product catalogues and reference packs',
                body: 'A small online seller might save a dozen supplier product photos as WebP and want a printable catalogue. A student might collect reference figures from several articles into one PDF. Sort the file names first so the catalogue pages come out in the order you want.',
            },
            {
                heading: 'What to expect in the output',
                body: 'Highly compressed WebP becomes lossless PNG inside the PDF, so the PDF can be much larger than the combined WebP files. Visual quality is not reduced, but the file grows, and Compress PDF can trim it afterwards. An animated WebP yields only a still picture on its page.',
            },
        ],
        faq: [
            { q: "Why is my PDF bigger than the WebP files?", a: "WebP compresses very efficiently, while the PDF stores each image as lossless PNG. Detail stays intact but the file gets heavier, and Compress PDF can bring it back down." },
            { q: "Does a transparent WebP stay transparent?", a: "The image is drawn on a canvas and saved as PNG, so its transparency carries into the PDF." },
            { q: "What happens with an animated WebP?", a: "The tool paints the image onto a canvas once, so you get one still image on the page rather than the animation." },
            { q: "Can I choose paper size or page order?", a: "No. Pages match the image size and follow your file list. To reorder by dragging thumbnails, use Images to PDF, which also accepts WebP." },
            { q: "Are my WebP files uploaded anywhere?", a: "No. Decoding, converting, and building the PDF all happen locally in your browser." },
        ],
        related: ['image-to-pdf', 'pdf-to-webp', 'compress', 'merge'],
    },

    'svg-to-pdf': {
        title: 'SVG to PDF Online: Put Vector Logos in a PDF | Merah Putih',
        description:
            'Put SVG logos or illustrations onto PDF pages in your browser. Note that the SVG is rendered to a pixel image first. Free, with no upload.',
        h1: 'SVG to PDF Online',
        intro:
            'SVG to PDF places one or more SVG graphics, such as logos, icons, or illustrations, onto PDF pages. One thing to know up front is that this tool renders each SVG into a pixel image first rather than copying its vector paths. Everything happens in your browser and the files are not sent anywhere.',
        steps: [
            'Choose one or more SVG files from your device, or drag them onto the upload box.',
            'Confirm the file list is right. Add Files adds more SVGs and Remove All clears the list.',
            'Press Convert to PDF.',
            'Download from_svgs.pdf, with each SVG on its own page.',
        ],
        sections: [
            {
                heading: 'Vectors are turned into pixels',
                body: 'The browser opens the SVG as an image, draws it on a canvas at the graphic\'s own dimensions, and saves it as PNG to embed in the PDF. The result is no longer vector: text cannot be selected, and edges may look jagged if you zoom far in. Any transparent background in the SVG stays transparent.',
            },
            {
                heading: 'Give your SVG a clear size',
                body: 'Page size comes from the width and height the browser reads from the SVG, normally via its width, height, or viewBox attributes. An SVG with no stated size may come out tiny or fail to load. SVGs that pull in outside fonts or pictures may also lose them, because browsers restrict external resources inside images.',
            },
            {
                heading: 'Where it fits and where it does not',
                body: 'This works well for adding a logo to a proposal, dropping a simple diagram into a report, or making a visual proof of a design. For professional print work that needs razor-sharp vector lines at any size, export a PDF straight from your design software. If the result here looks soft, increase the SVG\'s built-in dimensions before converting.',
            },
        ],
        faq: [
            { q: "Is the PDF output still vector?", a: "No. The SVG is rendered to a canvas and embedded as a PNG, so you get a pixel image at a fixed resolution based on the SVG size." },
            { q: "Why does my SVG appear tiny or fail?", a: "It may lack a clear width, height, or viewBox, or the file may be invalid. Add explicit dimensions to the SVG and try again." },
            { q: "Will fonts and linked images inside the SVG show up?", a: "External resources are often blocked when an SVG loads as an image. Embed them, or convert text to outlines in your design app, for consistent results." },
            { q: "Can I put several SVGs in one PDF?", a: "Yes. Select several files and each becomes its own page, in file-list order." },
            { q: "Are my SVG files uploaded?", a: "No. Rendering and PDF creation take place entirely in your browser." },
        ],
        related: ['png-to-pdf', 'fix-dimensions', 'page-dimensions', 'compress'],
    },

    'bmp-to-pdf': {
        title: 'BMP to PDF Online: Shrink Bitmap Files Into a PDF | Merah Putih',
        description:
            'Convert bulky BMP bitmaps, such as old scanner output or Paint files, into a more compact PDF. Free, no upload, no watermark, browser-only.',
        h1: 'BMP to PDF Online',
        intro:
            'BMP to PDF converts one or more BMP bitmaps into a single PDF. BMP is an old format that stores pixels with little or no compression, so files are large and modern upload forms often reject them. This tool wraps BMP pictures from legacy scanners or Paint into a PDF right in your browser, with no upload.',
        steps: [
            'Choose one or more BMP files from your device, or drag them onto the upload box.',
            'Check the names and sizes in the list. Add Files brings in more pictures and Remove All empties the list.',
            'Press Convert to PDF.',
            'Download from_bmps.pdf, which has one page per image.',
        ],
        sections: [
            {
                heading: 'From raw bitmap to PNG inside a PDF',
                body: 'The browser loads each BMP, draws it on a canvas, and saves it as PNG before placing it on a PDF page. PNG compression is lossless, so the picture looks the same, yet the file usually shrinks compared with the original BMP. How much depends on the content: flat graphics shrink far more than photographs.',
            },
            {
                heading: 'Example: legacy scans and old software exports',
                body: 'Older scanners, point-of-sale programs, and in-house office software frequently export pictures as BMP. Converting them to PDF makes archiving and emailing painless. With many files, give them numbered names so the pages line up, since the tool follows list order.',
            },
            {
                heading: 'Limits worth knowing',
                body: 'There is no paper size or margin setting, and each page equals the image pixel size. A BMP that your browser cannot open stops the run with a message that a file may be invalid. To cut size further after converting, run Compress PDF.',
            },
        ],
        faq: [
            { q: "Why convert BMP to PDF at all?", a: "BMP stores images almost uncompressed, so files are heavy and rarely accepted by portals. A PDF is easier to send, opens everywhere, and can be merged with other documents." },
            { q: "Will the file get smaller?", a: "Usually, because the image is stored as lossless PNG inside the PDF. The exact saving depends on the picture and cannot be predicted in advance." },
            { q: "Does image quality drop?", a: "No lossy compression is involved; the image goes through lossless PNG, so no visible change is expected." },
            { q: "What if one BMP is damaged?", a: "The run stops with a message that a file may be invalid. Remove the problem file from the list and run it again." },
            { q: "Are my BMP files uploaded?", a: "No. Images are read and converted in your browser, so scanned material stays on your device." },
        ],
        related: ['compress', 'pdf-to-bmp', 'png-to-pdf', 'merge'],
    },

    'heic-to-pdf': {
        title: 'HEIC to PDF Online: iPhone Photos Into a PDF | Merah Putih',
        description:
            'Convert HEIC or HEIF photos from an iPhone into one PDF with no extra app. Free, no upload, and the decoding happens right in your browser.',
        h1: 'HEIC to PDF Online',
        intro:
            'HEIC to PDF turns HEIC and HEIF photos, the default format on iPhone cameras, into a single PDF. Many websites and Windows machines still cannot open HEIC, so a photo of a form or receipt taken on an iPhone is often rejected on upload. The conversion uses the heic2any library inside your browser, so nothing is sent to a server.',
        steps: [
            'Choose one or more HEIC or HEIF photos from your device. The picker accepts files ending in .heic and .heif.',
            'Check the file list. Use Add Files to include more photos, or Remove All to begin again.',
            'Press Convert to PDF and give it a moment, since large photos are decoded in the browser.',
            'Download from_heic.pdf, with one photo per page.',
        ],
        sections: [
            {
                heading: 'How the HEIC conversion works',
                body: 'HEIC uses HEVC encoding, which a PDF library cannot read directly. Each photo is therefore decoded first by heic2any into a PNG, and that PNG is placed on a PDF page matching its pixel size. If one HEIC file holds several images, only the first image from the conversion result is used.',
            },
            {
                heading: 'Example: insurance claims and travel paperwork',
                body: 'Pictures of a vehicle registration, a medical receipt, or a boarding document shot on an iPhone are usually HEIC, while the claim form wants a PDF. Select the photos here and download the PDF, with no need to change the camera to its Most Compatible setting. The photos stay on your device the whole time.',
            },
            {
                heading: 'File size and processing time',
                body: 'HEIC is very space-efficient, but the decoded PNG is lossless, so the PDF can be considerably larger than the originals. Photos are processed one after another in the browser, which means dozens at once can take a while and strain an older phone. Split big batches into groups if needed, then shrink the result with Compress PDF.',
            },
        ],
        faq: [
            { q: "What is the difference between HEIC and HEIF?", a: "HEIF is the container format, while HEIC usually means HEIF with HEVC compression, as iPhones produce. This tool accepts both the .heic and .heif endings." },
            { q: "Do colors or sharpness change?", a: "Photos are decoded to lossless PNG, so no extra lossy compression is added at this step. Only the file size tends to grow." },
            { q: "Why does it feel slow?", a: "The decoding is done by heic2any in your browser rather than on a server. High-resolution photos and large batches need more time and memory." },
            { q: "Will it work with photos from other brands of phone?", a: "Yes, as long as the files are HEIC or HEIF. For regular JPG camera photos, use JPG to PDF or Images to PDF." },
            { q: "Do my photos get uploaded?", a: "No server is involved. Decoding and PDF creation both run locally in your browser." },
        ],
        related: ['jpg-to-pdf', 'image-to-pdf', 'compress', 'rotate'],
    },

    'tiff-to-pdf': {
        title: 'TIFF to PDF Online: Multi-Page Scans Into One PDF | Merah Putih',
        description:
            'Convert single or multi-page TIFF files, such as scans and fax archives, into a PDF. Every TIFF page becomes a PDF page. No upload needed.',
        h1: 'TIFF to PDF Online',
        intro:
            'TIFF to PDF converts TIFF files into PDF documents, including the multi-page TIFFs that scanners and fax archives commonly produce. Each page stored inside a TIFF is pulled out and placed on its own PDF page, so one file can yield many pages. Processing happens in your browser and nothing is uploaded.',
        steps: [
            'Choose one or more TIFF files from your device, or drag them onto the upload box.',
            'Check the file list. Add Files brings in other TIFFs and Remove All clears the list.',
            'Press Convert to PDF and wait while every page is read.',
            'Download from_tiff.pdf. Pages follow the file order, then the page order inside each TIFF.',
        ],
        sections: [
            {
                heading: 'One TIFF can hold many pages',
                body: 'Unlike a JPG or PNG, a single TIFF file can store a whole stack of images. This tool reads all of them with the tiff library, paints each onto a canvas, saves it as PNG, and embeds them one by one. A 12-page TIFF becomes a 12-page PDF without any splitting step on your side.',
            },
            {
                heading: 'Which color layouts are handled',
                body: 'The conversion code deals with single-channel grayscale, three-channel RGB, and four-channel RGBA images. Other layouts, such as palette-based color or CMYK, get no special handling, so colors may look wrong or a page may come out blank. If that happens, re-export the TIFF as 8-bit RGB or grayscale from your scanning software and try again.',
            },
            {
                heading: 'Example: archived scans and old faxes',
                body: 'Offices that archive letters with a scanner often keep them as multi-page TIFF. Converting to PDF makes them easier to read, merge, and send. The PDF can then go through OCR PDF if you want searchable text, or Compress PDF, since lossless TIFF content tends to produce large files.',
            },
        ],
        faq: [
            { q: "Are multi-page TIFFs supported?", a: "Yes. Every page inside a TIFF file is read and becomes a separate PDF page, so you do not need to split the file first." },
            { q: "Why do colors look odd, or a page come out empty?", a: "The tool handles grayscale, RGB, and RGBA TIFFs. Other modes such as indexed palette or CMYK are not specially processed; re-export to RGB or grayscale and retry." },
            { q: "Can I search or copy text from a scanned result?", a: "Not directly, because each page is an image. Run OCR PDF on the output to make the text searchable." },
            { q: "Does it matter whether my file ends in .tif or .tiff?", a: "Both are the same TIFF format. The file picker is limited to TIFF types, so select your files from your device's file browser." },
            { q: "Are my scans uploaded to a server?", a: "No. The TIFF is read and converted in your browser, so sensitive scans stay on your device." },
        ],
        related: ['pdf-to-tiff', 'ocr-pdf', 'organize', 'compress'],
    },

    'txt-to-pdf': {
        title: 'Text to PDF Online: Type or Paste, Pick a Font | Merah Putih',
        description:
            'Type or paste text, choose the font, size, color, and A4 or Letter paper, and get a multi-page PDF. Free, no upload, no watermark, in-browser.',
        h1: 'Text to PDF Online',
        intro:
            'Text to PDF builds a PDF from text you type or paste into the box, with no word processor needed. You can pick the font, the letter size, the paper size, and the text color. Long text flows onto extra pages automatically, and the whole thing runs in your browser with no upload.',
        steps: [
            'Type or paste your text into the box labeled Start typing here.',
            'Choose the Font Family (Helvetica, Times New Roman, or Courier), set the Font Size, pick a Page Size (A4 or Letter), and select a Text Color.',
            'Press Create PDF.',
            'Download text-document.pdf. Longer text continues onto new pages by itself.',
        ],
        sections: [
            {
                heading: 'The layout you get',
                body: 'Text is placed with a one-inch margin on every side and a line spacing of about 1.3 times the font size. Lines wrap at spaces so nothing runs past the margin, and a new page starts whenever the current one fills up. You never have to insert page breaks yourself.',
            },
            {
                heading: 'Standard fonts and supported characters',
                body: 'The three fonts offered are the standard PDF fonts: Helvetica, Times New Roman, and Courier. They cover basic Latin letters only, so emoji, non-Latin scripts, or tab characters can make the PDF fail to build. Courier is a good pick for meeting notes with aligned columns or snippets of code, since every character has the same width.',
            },
            {
                heading: 'Honest limits',
                body: 'This tool does not open .txt files; copy the content from your editor and paste it in. Blank lines between paragraphs are not kept as extra spacing, so paragraphs simply follow one another, and a single very long word with no spaces is not broken up. There is no bold, italic, or heading styling, so for richer layouts try Markdown to PDF or a word processor.',
            },
        ],
        faq: [
            { q: "Can I upload a .txt file?", a: "No. The tool works from the text box. Open the .txt file in any editor, copy its content, and paste it into the box on this page." },
            { q: "Which fonts can I choose?", a: "Helvetica, Times New Roman, and Courier. All three are standard PDF fonts, which keeps the file size small." },
            { q: "Why did PDF creation fail on my text?", a: "The standard fonts only support basic Latin characters. Emoji, non-Latin scripts, or tab characters can trigger the failure message; remove them and try again." },
            { q: "What paper size and margins are used?", a: "You choose A4 or Letter, and the margin is one inch on all sides. The margin cannot be changed in this tool." },
            { q: "Is my text sent to a server?", a: "No. The text is processed in your browser, so personal notes never leave your device." },
            { q: "What if I leave the font size empty?", a: "An empty or invalid Font Size is treated as 12." },
        ],
        related: ['add-page-numbers', 'add-header-footer', 'edit', 'encrypt'],
    },
};
