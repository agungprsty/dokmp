// Wave 2 SEO copy, batch A (Indonesian + English). Pure data, safe at build time.
// Rule: describe only what the tool really does; no copy-paste across tools.
import type { ToolContent } from './tools-id.js';

export const contentId: Record<string, ToolContent> = {
    edit: {
        title: 'Edit PDF Online: Anotasi, Sorot, Gambar | Merah Putih',
        description:
            'Beri anotasi, sorot teks, menggambar, tambah komentar dan bentuk, atau sensor bagian PDF lewat editor di browser. Berkas dibuka dari perangkat Anda.',
        h1: 'Edit PDF Online',
        intro:
            'Edit PDF membuka ruang kerja bernama PDF Studio untuk menandai dan mengoreksi dokumen: menyorot kalimat penting, menggambar, memberi komentar, menambah bentuk, menyensor bagian tertentu, sampai mengambil tangkapan layar. Cocok saat Anda perlu memberi catatan pada draf kontrak atau laporan sebelum dikirim kembali.',
        steps: [
            'Pilih satu berkas PDF dari perangkat Anda, atau tarik langsung ke kotak unggah.',
            'Tunggu sampai panel editor muncul di bawah kotak unggah. Editor dimuat saat alat dibuka, jadi perangkat perlu tersambung ke internet.',
            'Pilih perkakas di toolbar editor, misalnya sorot, gambar, komentar, bentuk, atau sensor, lalu tandai bagian dokumen yang Anda inginkan.',
            'Setelah selesai, simpan atau unduh hasilnya lewat menu di dalam editor.',
        ],
        sections: [
            {
                heading: 'Apa saja yang tersedia di PDF Studio',
                body: 'Menurut deskripsi alatnya, editor ini mencakup anotasi, menggambar, menyorot, menyensor, komentar, bentuk, tangkapan layar, dan mode lihat PDF. Tampilan toolbar sepenuhnya diatur oleh editor, sehingga letak tombolnya bisa berbeda dari gambaran di sini. Bila yang Anda butuhkan hanya mengisi kolom formulir bawaan, alat Isi Formulir PDF lebih langsung.',
            },
            {
                heading: 'Catatan privasi yang perlu Anda ketahui',
                body: 'Berbeda dari alat lain di situs ini yang seluruh kodenya berjalan lokal, editor ini adalah komponen pihak ketiga (EmbedPDF) yang skripnya diambil dari snippet.embedpdf.com saat alat dibuka. Berkas PDF diteruskan ke editor lewat alamat blob lokal di perangkat Anda, bukan diunggah oleh Dokumen Merah Putih. Untuk dokumen yang sangat rahasia, pertimbangkan alat lain yang seluruh prosesnya lokal.',
            },
            {
                heading: 'Tips saat menyensor dan menandai',
                body: 'Setelah menyensor atau menggambar di atas teks, buka berkas hasil unduhan dan coba blok teks di area itu untuk memastikan isinya benar-benar tidak lagi terbaca. Pakai warna sorotan yang kontras agar tetap jelas saat dicetak hitam putih. Simpan salinan asli dokumen, karena hasil unduhan adalah berkas baru dan perubahan di dalamnya sulit ditarik kembali.',
            },
        ],
        faq: [
            { q: 'Apakah berkas saya diunggah ke server?', a: 'Dokumen Merah Putih tidak mengirim berkas Anda ke server. PDF dibuka lewat alamat blob lokal di perangkat. Yang diambil dari internet adalah skrip editornya (snippet.embedpdf.com), sehingga alat ini butuh koneksi saat dibuka.' },
            { q: 'Apakah editor ini bekerja tanpa internet?', a: 'Tidak sepenuhnya. Skrip editor dimuat dari luar saat alat dibuka, jadi sambungan internet diperlukan pada saat itu. Alat lain di situs ini tidak punya ketergantungan seperti ini.' },
            { q: 'Apakah saya bisa mengisi formulir PDF di sini?', a: 'Untuk kolom formulir bawaan seperti teks, kotak centang, dan menu pilihan, gunakan alat Isi Formulir PDF yang menampilkan semua kolom di panel samping beserta pratinjaunya.' },
            { q: 'Bagaimana cara membubuhkan tanda tangan?', a: 'Gunakan alat Tanda Tangan PDF yang memang dirancang untuk itu. Perlu diingat, tanda tangan gambar di PDF tidak otomatis dianggap sah secara hukum; keabsahannya tergantung ketentuan pihak penerima.' },
            { q: 'PDF saya diproteksi password dan tidak terbuka. Bagaimana?', a: 'Buka kuncinya terlebih dahulu dengan alat Buka Kunci PDF, lalu muat hasilnya di editor ini.' },
        ],
        related: ['sign-pdf', 'form-filler', 'remove-annotations', 'flatten'],
    },

    'add-watermark': {
        title: 'Tambah Watermark PDF: Teks atau Gambar | Merah Putih',
        description:
            'Pasang watermark teks atau gambar PNG/JPG di setiap halaman PDF. Atur ukuran font, warna, transparansi, dan sudut. Diproses di browser tanpa upload.',
        h1: 'Tambah Watermark ke PDF',
        intro:
            'Watermark berguna untuk menandai dokumen sebagai DRAFT, RAHASIA, atau salinan khusus untuk satu penerima. Pilih teks atau gambar, atur tampilannya, dan alat ini menempelkannya di tengah setiap halaman PDF Anda langsung di browser.',
        steps: [
            'Pilih berkas PDF dari perangkat Anda.',
            'Pilih jenis watermark: Teks atau Gambar.',
            'Untuk Teks, isi Teks Watermark lalu atur Ukuran Font, Warna Teks, Transparansi, dan Sudut. Untuk Gambar, pilih berkas PNG atau JPG lewat Pilih Gambar Watermark, lalu atur Transparansi dan Sudut.',
            'Tekan Pasang Watermark & Unduh dan simpan hasilnya.',
        ],
        sections: [
            {
                heading: 'Watermark teks dan gambar',
                body: 'Watermark teks memakai huruf Helvetica dengan ukuran awal 72, warna hitam, dan transparansi 0,3. Karena fontnya bawaan, karakter di luar huruf Latin dasar sebaiknya dihindari. Watermark gambar menerima PNG atau JPG dan ditampilkan separuh dari ukuran aslinya di tengah halaman, jadi logo beresolusi besar akan tampil besar pula.',
            },
            {
                heading: 'Sudut dan transparansi',
                body: 'Slider Sudut berkisar dari -180 sampai 180 derajat; isi 45 atau -45 bila Anda ingin tulisan miring seperti cap diagonal. Transparansi rendah membuat isi dokumen tetap terbaca, sedangkan transparansi tinggi lebih sulit diabaikan. Alat ini tidak menampilkan pratinjau, jadi periksa halaman pertama hasil unduhan dan ulangi dengan nilai lain bila posisinya kurang pas.',
            },
            {
                heading: 'Hal yang perlu diperhatikan',
                body: 'Watermark ditambahkan di setiap halaman tanpa opsi memilih rentang halaman, dan diletakkan di atas isi dokumen. Alat ini tidak menjamin watermark mustahil dihapus oleh orang yang memang berniat melakukannya, jadi anggap ini sebagai penanda, bukan pengaman. Bila Anda perlu membatasi penyalinan atau pencetakan, kombinasikan dengan alat pengaturan izin akses.',
            },
        ],
        faq: [
            { q: 'Apakah dokumen saya diunggah ke server?', a: 'Tidak. Watermark dipasang di browser Anda, sehingga dokumen dan gambar watermark tidak meninggalkan perangkat.' },
            { q: 'Format gambar apa yang bisa dipakai sebagai watermark?', a: 'Hanya PNG dan JPG. Format lain, misalnya WebP, akan ditolak dengan pesan kesalahan. Konversikan dulu bila perlu.' },
            { q: 'Bisakah watermark hanya dipasang di halaman tertentu?', a: 'Tidak. Watermark selalu dipasang di semua halaman. Bila perlu hanya sebagian, pisahkan halaman itu terlebih dahulu, beri watermark, lalu gabungkan kembali.' },
            { q: 'Kenapa teks watermark saya tidak tampil dengan benar?', a: 'Alat ini memakai font bawaan Helvetica yang hanya mendukung huruf Latin dasar. Emoji atau aksara non-Latin tidak didukung.' },
            { q: 'Apakah hasilnya masih bisa dipilih teksnya?', a: 'Ya. Watermark ditambahkan di atas halaman asli, tanpa mengubah halaman menjadi gambar, sehingga teks dokumen aslinya tetap utuh.' },
        ],
        related: ['add-header-footer', 'add-page-numbers', 'change-permissions', 'compress'],
    },

    'add-header-footer': {
        title: 'Tambah Header dan Footer PDF Online | Merah Putih',
        description:
            'Tambahkan teks di margin atas dan bawah PDF: kiri, tengah, atau kanan. Mendukung {page} dan {total}, rentang halaman, ukuran dan warna font.',
        h1: 'Tambah Header & Footer ke PDF',
        intro:
            'Header dan footer membantu dokumen terlihat resmi: nama perusahaan di pojok atas, nomor proyek di tengah, atau "Halaman 3 dari 12" di bawah. Isi enam posisi teks yang tersedia, tentukan halaman mana yang diubah, dan hasilnya langsung dibuat di browser Anda.',
        steps: [
            'Pilih berkas PDF dari perangkat Anda. Jumlah halaman akan ditampilkan di bawah kolom Rentang Halaman.',
            'Isi satu atau lebih kolom: Header Kiri, Header Tengah, Header Kanan, Footer Kiri, Footer Tengah, atau Footer Kanan.',
            'Atur Ukuran Font dan Warna Font. Isi Rentang Halaman, misalnya 1-3, 5, bila hanya halaman itu yang ingin diberi teks; kosongkan untuk semua halaman.',
            'Tekan Terapkan Header & Footer, lalu unduh hasilnya.',
        ],
        sections: [
            {
                heading: 'Teks dinamis dengan {page} dan {total}',
                body: 'Di dalam kolom mana pun, tulis {page} untuk nomor halaman yang sedang diproses dan {total} untuk jumlah seluruh halaman. Contohnya, "Hal. {page}/{total}" menjadi "Hal. 4/20" di halaman keempat. Nomor yang tercetak mengikuti urutan halaman asli di berkas, meskipun Anda hanya memilih sebagian halaman lewat Rentang Halaman.',
            },
            {
                heading: 'Letak dan batasan tampilan',
                body: 'Teks diletakkan dengan jarak tetap 40 poin dari tepi halaman, dan memakai font Helvetica satu ukuran serta satu warna untuk semua kolom. Tidak ada pilihan huruf tebal atau lain-lain, serta karakter di luar huruf Latin dasar tidak didukung. Teks yang terlalu panjang pada kolom kiri dan kanan bisa saling bertumpuk, jadi periksa hasilnya.',
            },
            {
                heading: 'Kapan memakai alat ini',
                body: 'Cocok untuk laporan, proposal, atau berkas lampiran yang perlu identitas tetap di setiap lembar, misalnya nomor kontrak atau tanda "Lampiran A". Bila Anda hanya butuh nomor halaman, alat Nomor Halaman memberi opsi yang lebih khusus. Teks ditambahkan di atas isi halaman, sehingga tidak menggeser tata letak aslinya.',
            },
        ],
        faq: [
            { q: 'Apakah berkas saya dikirim ke server?', a: 'Tidak. Teks ditambahkan di browser Anda dan dokumen tetap berada di perangkat.' },
            { q: 'Bagaimana membuat teks "Halaman 1 dari 10"?', a: 'Tulis "Halaman {page} dari {total}" pada salah satu kolom header atau footer. Alat akan mengganti {page} dan {total} di tiap halaman.' },
            { q: 'Bisakah header hanya muncul di halaman tertentu?', a: 'Bisa. Isi Rentang Halaman dengan format seperti 1-3, 5. Bila rentangnya tidak valid, alat akan menampilkan pesan kesalahan dan tidak membuat berkas.' },
            { q: 'Apakah font dan posisinya bisa diubah?', a: 'Yang bisa diatur hanya Ukuran Font dan Warna Font. Jenis font (Helvetica) dan jarak 40 poin dari tepi tidak dapat diubah.' },
            { q: 'Apakah isi halaman asli berubah?', a: 'Tidak. Teks baru digambar di atas halaman tanpa mengubahnya menjadi gambar, sehingga teks asli tetap bisa dipilih dan dicari.' },
        ],
        related: ['add-page-numbers', 'add-watermark', 'merge', 'edit'],
    },

    cropper: {
        title: 'Potong PDF Online: Pangkas Margin Halaman | Merah Putih',
        description:
            'Potong area halaman PDF secara visual dengan pratinjau langsung. Pilih mode biasa atau destruktif, dan terapkan ke satu atau semua halaman.',
        h1: 'Potong PDF Online',
        intro:
            'Pemotong PDF memungkinkan Anda memangkas margin kosong, membuang header yang tidak perlu, atau mengambil satu bagian saja dari halaman. Geser kotak potong di atas gambar halaman, lalu pilih apakah bagian di luar kotak hanya disembunyikan atau dibuang sungguhan.',
        steps: [
            'Pilih berkas PDF dari perangkat Anda. Halaman pertama langsung tampil sebagai gambar dengan kotak potong.',
            'Geser dan ubah ukuran kotak potong. Pindah halaman dengan tombol panah, atau centang Terapkan ke semua halaman untuk memakai kotak pada halaman yang sedang tampil ke seluruh dokumen.',
            'Pilih mode: biarkan Aktifkan Pemotongan Destruktif tidak tercentang untuk mode biasa, atau centang bila ingin bagian luar kotak dibuang permanen.',
            'Tekan Potong & Unduh dan simpan hasilnya.',
        ],
        sections: [
            {
                heading: 'Mode biasa dan mode destruktif',
                body: 'Mode biasa (bawaan) hanya mengatur batas tampilan halaman, jadi teks dan data di luar kotak sebenarnya masih ada di dalam berkas dan teks tetap bisa dipilih. Mode destruktif menggambar ulang area yang dipotong menjadi gambar dan membuang sisanya, sehingga isi di luar kotak benar-benar hilang. Harganya, halaman yang dipotong tidak lagi memiliki teks yang bisa dipilih atau dicari.',
            },
            {
                heading: 'Pilih mode sesuai tujuan',
                body: 'Bila tujuan Anda hanya merapikan tampilan, mode biasa sudah cukup dan kualitas teks tetap tajam. Bila potongan itu menyembunyikan informasi pribadi sebelum berkas dibagikan, gunakan mode destruktif agar orang lain tidak bisa memulihkan bagian tersembunyi. Setelah itu buka hasilnya dan pastikan area yang dimaksud memang sudah hilang.',
            },
            {
                heading: 'Cara kerja kotak potong per halaman',
                body: 'Setiap halaman menyimpan kotak potongnya sendiri saat Anda berpindah halaman. Perhatikan bahwa halaman yang sekadar Anda lewati juga menyimpan kotak bawaannya, sehingga ikut terpotong bila Terapkan ke semua halaman tidak dicentang. Untuk dokumen dengan tata letak seragam, mengatur satu halaman lalu mencentang opsi tersebut paling praktis.',
            },
        ],
        faq: [
            { q: 'Apakah PDF saya diunggah ke server?', a: 'Tidak. Halaman digambar dan dipotong di browser Anda, tanpa pengiriman berkas ke server.' },
            { q: 'Apa bedanya pemotongan biasa dan destruktif?', a: 'Mode biasa hanya menyembunyikan bagian luar kotak dengan mengubah batas halaman, sedangkan mode destruktif membuangnya permanen dan mengubah halaman yang dipotong menjadi gambar sehingga teksnya tidak bisa dipilih lagi.' },
            { q: 'Bisakah bagian yang dipotong dikembalikan?', a: 'Pada mode biasa, data di luar kotak masih tersimpan di berkas sehingga secara teknis bisa dipulihkan oleh orang lain. Pada mode destruktif, bagian itu hilang dari berkas hasil. Keduanya tidak mengubah berkas asli Anda.' },
            { q: 'Bagaimana memotong semua halaman dengan ukuran yang sama?', a: 'Atur kotak potong pada satu halaman, centang Terapkan ke semua halaman, lalu tekan Potong & Unduh.' },
            { q: 'Kenapa teks tidak bisa dipilih setelah dipotong?', a: 'Itu terjadi pada mode destruktif, karena halaman yang dipotong diubah menjadi gambar. Gunakan mode biasa, atau jalankan OCR sesudahnya untuk mendapatkan lapisan teks kembali.' },
        ],
        related: ['split-in-half', 'rotate', 'fix-dimensions', 'page-dimensions'],
    },

    'form-filler': {
        title: 'Isi Formulir PDF Online dengan Pratinjau | Merah Putih',
        description:
            'Isi kolom teks, kotak centang, pilihan, dan dropdown pada formulir PDF interaktif dengan pratinjau langsung, lalu unduh. Diproses di browser Anda.',
        h1: 'Isi Formulir PDF Online',
        intro:
            'Banyak formulir resmi, aplikasi, dan surat pernyataan dibagikan sebagai PDF interaktif. Alat ini membaca kolom yang ada di dalamnya, menampilkannya sebagai daftar isian di samping, dan memperbarui pratinjau halaman setiap kali Anda mengetik.',
        steps: [
            'Pilih PDF formulir dari perangkat Anda. Alat akan menganalisis kolom formulir di dalamnya.',
            'Isi kolom di panel kiri: kolom teks, kotak centang, pilihan radio, atau dropdown. Pratinjau di sebelah kanan ikut berubah.',
            'Gunakan tombol panah untuk pindah halaman dan tombol zoom untuk memperbesar atau memperkecil pratinjau.',
            'Tekan Simpan & Unduh untuk mendapatkan PDF yang sudah terisi.',
        ],
        sections: [
            {
                heading: 'Jenis kolom yang didukung',
                body: 'Alat ini menangani kolom teks, kotak centang, grup radio, dropdown, dan daftar pilihan ganda. Kolom tanda tangan dan tombol hanya ditampilkan sebagai keterangan karena tidak bisa diisi di sini. Label setiap isian diambil dari nama kolom di dalam PDF, jadi kadang berupa nama teknis seperti "nama_lengkap" yang perlu Anda cocokkan dengan tampilan halaman.',
            },
            {
                heading: 'Hanya untuk formulir yang punya kolom',
                body: 'Alat ini mengisi kolom formulir interaktif yang sudah ada, bukan menaruh teks bebas di sembarang tempat. Bila PDF Anda hasil pindai atau tidak memiliki kolom, alat akan menyatakan bahwa tidak ada kolom formulir ditemukan. Dalam kasus itu, gunakan alat Edit PDF untuk menambahkan teks atau anotasi di atas halaman.',
            },
            {
                heading: 'Sebelum mengirim formulir',
                body: 'Periksa seluruh halaman di pratinjau, terutama kolom bertanda bintang merah yang berarti wajib diisi. Bila formulir akan diserahkan ke instansi atau perusahaan, tanyakan apakah PDF yang terisi dan belum ditandatangani diterima, sebab ketentuan tiap pihak berbeda. Setelah isian final, Anda bisa melanjutkan ke alat tanda tangan atau meratakan formulir agar isian tidak mudah diubah.',
            },
        ],
        faq: [
            { q: 'Apakah data yang saya ketik dikirim ke server?', a: 'Tidak. Pengisian dan pratinjau terjadi sepenuhnya di browser Anda, jadi nama, nomor identitas, dan data lain tidak meninggalkan perangkat.' },
            { q: 'Kenapa muncul pesan bahwa PDF tidak memiliki kolom formulir?', a: 'PDF tersebut kemungkinan hanya gambar atau dokumen biasa tanpa kolom interaktif. Gunakan Edit PDF untuk menambahkan teks di atas halaman.' },
            { q: 'Bisakah saya menandatangani lewat alat ini?', a: 'Kolom tanda tangan digital tidak dapat diisi di sini. Gunakan alat Tanda Tangan PDF untuk menempelkan tanda tangan gambar.' },
            { q: 'Apakah isian saya masih bisa diubah setelah diunduh?', a: 'Ya, kolom pada hasil unduhan tetap berupa kolom formulir yang bisa diedit. Bila Anda ingin mengunci isiannya, ratakan formulir dengan alat Ratakan PDF.' },
            { q: 'Kenapa pratinjau sedikit lambat saat saya mengetik?', a: 'Pratinjau dirender ulang sebentar setelah Anda berhenti mengetik, dan pada dokumen besar proses ini memerlukan beberapa saat.' },
        ],
        related: ['sign-pdf', 'flatten', 'edit', 'compress'],
    },

    'remove-annotations': {
        title: 'Hapus Anotasi PDF: Sorotan, Komentar, Tautan | Merah Putih',
        description:
            'Hapus anotasi dari PDF berdasarkan jenis, seperti sorotan, coretan, catatan, tinta, stempel, atau tautan, di semua halaman atau rentang tertentu.',
        h1: 'Hapus Anotasi dari PDF',
        intro:
            'PDF hasil review sering penuh sorotan, coretan, dan komentar rekan kerja yang tidak lagi diperlukan. Alat ini membersihkannya berdasarkan jenis anotasi yang Anda centang, jadi Anda bisa membuang komentar saja tetapi mempertahankan tautan, atau sebaliknya.',
        steps: [
            'Pilih berkas PDF dari perangkat Anda.',
            'Pada langkah 1, pilih Semua Halaman atau Halaman Tertentu lalu isi rentang seperti 1-3, 5, 8.',
            'Pada langkah 2, centang jenis anotasi yang ingin dihapus, atau gunakan Pilih / Batalkan Semua.',
            'Tekan Hapus Anotasi Terpilih, lalu unduh hasilnya.',
        ],
        sections: [
            {
                heading: 'Jenis anotasi yang bisa dipilih',
                body: 'Daftar mencakup Sorot, Coret, Garis bawah, Garis bergelombang, Tinta / Gambar, Poligon, Persegi, Lingkaran, Garis / Panah, Polyline, Tautan, Teks (Catatan), Teks Bebas, Popup / Komentar, Stempel, Tanda sisip, dan Lampiran berkas. Anda tidak harus menghapus semuanya; centang hanya yang ingin dibuang. Jenis yang tidak Anda centang tetap berada di dokumen.',
            },
            {
                heading: 'Hati-hati dengan tautan dan komentar',
                body: 'Jenis Tautan menghapus area klik di dalam dokumen, misalnya daftar isi atau URL yang bisa diklik, meskipun teks biru bergarisnya tetap tampil. Komentar yang berupa catatan biasanya terdiri dari ikon Teks (Catatan) dan kotak Popup / Komentar, jadi untuk membersihkan komentar sepenuhnya centang keduanya. Kolom formulir bukan bagian dari daftar ini sehingga tidak ikut terhapus.',
            },
            {
                heading: 'Batas yang perlu dipahami',
                body: 'Alat ini hanya menghapus objek anotasi. Coretan atau tulisan yang sudah menyatu dengan halaman, misalnya hasil pindai atau PDF yang telah diratakan, bukan anotasi dan tidak bisa dihapus di sini. Untuk dokumen yang akan dikirim keluar, simpan salinan berkomentar terpisah agar riwayat review tidak hilang.',
            },
        ],
        faq: [
            { q: 'Apakah PDF saya diunggah ke server?', a: 'Tidak. Anotasi dihapus langsung di browser Anda, dan berkas tidak dikirim ke mana pun.' },
            { q: 'Apakah teks asli dokumen ikut terhapus?', a: 'Tidak. Hanya objek anotasi dengan jenis yang Anda centang yang dihapus. Isi teks dan gambar halaman tidak diubah.' },
            { q: 'Bisakah saya menghapus anotasi hanya di halaman tertentu?', a: 'Bisa. Pilih Halaman Tertentu dan isi rentang seperti 1-3, 5, 8. Rentang yang melewati jumlah halaman dilewati, dan bila tidak ada halaman valid alat akan menampilkan pesan kesalahan.' },
            { q: 'Kenapa sorotan masih terlihat setelah saya hapus?', a: 'Kemungkinan sorotan itu bukan anotasi, melainkan bagian dari gambar halaman atau PDF yang sudah diratakan. Jenis seperti itu tidak bisa dihapus dengan alat ini.' },
            { q: 'Apakah ada pilihan untuk menghapus semua jenis sekaligus?', a: 'Ada. Centang Pilih / Batalkan Semua pada langkah 2 untuk memilih seluruh jenis anotasi.' },
        ],
        related: ['flatten', 'edit', 'remove-metadata', 'compress'],
    },

    'remove-blank-pages': {
        title: 'Hapus Halaman Kosong PDF Otomatis | Merah Putih',
        description:
            'Deteksi dan buang halaman kosong atau hampir kosong dari PDF otomatis. Atur sensitivitas, lihat pratinjau halaman yang dihapus, lalu unduh.',
        h1: 'Hapus Halaman Kosong dari PDF',
        intro:
            'Hasil pindai dua sisi atau dokumen yang dicetak bolak-balik sering menyisakan halaman kosong di sela-sela isi. Alat ini memeriksa tiap halaman, menandai yang dianggap kosong, dan membuat PDF baru tanpa halaman tersebut, semuanya di browser Anda.',
        steps: [
            'Pilih berkas PDF dari perangkat Anda. Alat langsung menganalisis semua halaman.',
            'Atur slider Sensitivitas (80 sampai 100 persen, bawaan 99). Bagian Hasil Analisis menampilkan nomor dan gambar mini halaman yang akan dihapus.',
            'Perhatikan gambar mini tersebut dan sesuaikan sensitivitas bila ada halaman yang salah terdeteksi.',
            'Tekan Hapus Halaman Kosong & Unduh untuk mendapatkan PDF baru.',
        ],
        sections: [
            {
                heading: 'Cara alat menentukan halaman kosong',
                body: 'Setiap halaman dirender kecil, lalu dihitung berapa persen pikselnya yang hampir putih. Halaman dianggap kosong bila persentase itu mencapai nilai sensitivitas. Pada 100 persen halaman harus benar-benar bersih, sedangkan nilai lebih rendah membolehkan sedikit noda, bintik hasil pindai, atau goresan tipis tetap dianggap kosong.',
            },
            {
                heading: 'Menyetel sensitivitas dengan aman',
                body: 'Mulailah dari nilai bawaan 99, lihat gambar mini halaman yang akan dibuang, lalu geser bila perlu. Turunkan sensitivitas bila halaman pindai kosong ternyata masih berbintik. Naikkan bila halaman yang hanya berisi sedikit teks, seperti halaman yang hanya memuat satu baris atau nomor halaman, ikut terdeteksi sebagai kosong.',
            },
            {
                heading: 'Batas dan hal yang perlu dicek',
                body: 'Halaman dengan latar berwarna atau gambar samar tidak dianggap kosong karena pikselnya bukan putih. Karena halaman diperiksa dalam resolusi kecil, tulisan yang sangat tipis bisa lolos sebagai kosong; selalu cek gambar mini sebelum mengunduh. Hasil dibuat sebagai dokumen baru dari halaman yang dipertahankan, jadi elemen tingkat dokumen seperti bookmark tidak dijamin ikut terbawa.',
            },
        ],
        faq: [
            { q: 'Apakah berkas saya diunggah?', a: 'Tidak. Analisis dan pembuatan PDF baru dilakukan di browser Anda.' },
            { q: 'Apa arti angka sensitivitas?', a: 'Angka itu adalah persentase minimal bagian halaman yang harus berwarna hampir putih agar halaman dianggap kosong. Semakin tinggi angkanya, semakin ketat penilaian, sehingga hanya halaman yang benar-benar bersih yang dibuang.' },
            { q: 'Bagaimana jika semua halaman terdeteksi kosong?', a: 'Alat tidak membuat berkas baru dan menampilkan pemberitahuan. Coba naikkan sensitivitas bila itu keliru.' },
            { q: 'Bagaimana jika tidak ada halaman yang terdeteksi?', a: 'Alat memberi tahu bahwa tidak ada halaman yang dihapus dan tidak mengunduh berkas. Anda bisa menurunkan sensitivitas untuk menjaring halaman yang berbintik.' },
            { q: 'Bisakah saya memilih sendiri halaman yang dibuang?', a: 'Alat ini bekerja otomatis berdasarkan sensitivitas. Untuk memilih halaman secara manual, gunakan alat Hapus Halaman.' },
        ],
        related: ['delete-pages', 'organize', 'compress', 'extract-pages'],
    },

    'invert-colors': {
        title: 'Balik Warna PDF ke Mode Gelap Online | Merah Putih',
        description:
            'Balik warna PDF menjadi mode gelap: latar putih jadi hitam, teks hitam jadi putih. Nyaman dibaca malam hari. Diproses di browser, tanpa upload.',
        h1: 'Balik Warna PDF (Mode Gelap)',
        intro:
            'Membaca PDF berlatar putih di ruangan gelap bisa melelahkan mata. Balik Warna PDF membalik setiap warna di halaman, sehingga kertas putih menjadi hitam dan tulisan hitam menjadi putih. Prosesnya berlangsung di browser Anda, tanpa mengunggah berkas.',
        steps: [
            'Pilih berkas PDF dari perangkat Anda.',
            'Tekan tombol Balik Warna & Unduh.',
            'Tunggu hingga semua halaman selesai diproses, lalu simpan berkas inverted.pdf.',
        ],
        sections: [
            {
                heading: 'Apa yang sebenarnya terjadi pada PDF',
                body: 'Setiap halaman digambar ke kanvas dengan skala 1,5, setiap piksel dibalik nilai warnanya, lalu hasilnya ditempelkan ke PDF baru sebagai gambar PNG. Karena itu, halaman hasil berupa gambar: teks tidak bisa lagi dipilih, disalin, atau dicari. Ukuran berkas juga cenderung lebih besar daripada aslinya.',
            },
            {
                heading: 'Dokumen yang cocok dan tidak cocok',
                body: 'Hasil terbaik didapat pada dokumen teks dan gambar sederhana, seperti buku, jurnal, atau catatan kuliah. Foto dan gambar berwarna akan berubah menjadi tampak seperti negatif film, sehingga warnanya terlihat aneh. Untuk dokumen yang perlu dicetak, pembalikan warna biasanya tidak diinginkan karena menghabiskan banyak tinta.',
            },
            {
                heading: 'Alternatif bila teks harus tetap bisa dipilih',
                body: 'Bila Anda butuh teks tetap bisa disalin, jangan jadikan hasil ini berkas utama; simpan PDF asli dan pakai versi gelap hanya untuk dibaca. Anda juga bisa menjalankan OCR pada hasilnya untuk membuat lapisan teks baru. Bila yang Anda inginkan hanya warna latar tertentu tanpa membalik semuanya, coba alat Ubah Warna Latar.',
            },
        ],
        faq: [
            { q: 'Apakah PDF saya diunggah ke server?', a: 'Tidak. Semua halaman diproses di browser Anda, sehingga dokumen tidak meninggalkan perangkat.' },
            { q: 'Kenapa teks pada hasil tidak bisa dipilih?', a: 'Alat ini mengubah setiap halaman menjadi gambar sebelum membalik warnanya. Gunakan OCR PDF bila Anda perlu teks yang bisa dicari.' },
            { q: 'Apakah gambar dan foto dalam PDF juga terbalik?', a: 'Ya. Semua warna dibalik, termasuk foto, sehingga foto tampak seperti negatif. Alat ini paling cocok untuk dokumen yang didominasi teks.' },
            { q: 'Apakah kualitas hasilnya turun?', a: 'Halaman dirender pada skala 1,5 dan disimpan sebagai gambar, jadi teks yang sangat kecil bisa tampak kurang tajam bila diperbesar dibanding PDF asli yang berbasis vektor.' },
            { q: 'Bisakah saya memilih halaman tertentu saja?', a: 'Tidak. Semua halaman dibalik. Pisahkan halaman yang diperlukan lebih dulu bila hanya sebagian yang ingin diproses.' },
        ],
        related: ['pdf-to-greyscale', 'change-background-color', 'change-text-color', 'compress'],
    },

    'change-background-color': {
        title: 'Ubah Warna Latar PDF Online Gratis | Merah Putih',
        description:
            'Beri warna latar baru pada setiap halaman PDF dengan pemilih warna, misalnya krem atau abu-abu lembut. Hasil tetap vektor. Tanpa upload ke server.',
        h1: 'Ubah Warna Latar PDF',
        intro:
            'Latar putih terang tidak selalu nyaman di mata. Dengan alat ini Anda memilih satu warna, misalnya krem hangat atau abu-abu lembut, lalu warna itu dipasang di belakang setiap halaman PDF. Semua dikerjakan di browser Anda.',
        steps: [
            'Pilih berkas PDF dari perangkat Anda.',
            'Klik kotak Pilih Warna Latar dan tentukan warna yang diinginkan. Nilai bawaannya putih (#FFFFFF).',
            'Tekan Terapkan Warna & Unduh dan simpan berkas background-changed.pdf.',
        ],
        sections: [
            {
                heading: 'Cara kerjanya: lapisan warna di belakang halaman',
                body: 'Alat ini membuat halaman baru berukuran sama, mengisinya dengan persegi berwarna penuh, lalu menempelkan halaman asli di atasnya. Karena tidak menjadikan halaman gambar, teks dan grafik vektor tetap tajam dan ukuran berkas tidak membengkak. Warna terlihat pada area halaman yang transparan.',
            },
            {
                heading: 'Kapan warnanya tidak terlihat',
                body: 'Bila halaman asli sudah memiliki latar yang digambar sendiri, misalnya hasil pindai, foto penuh, atau kotak putih seukuran halaman, lapisan baru akan tertutup dan warna tidak tampak. Kasus ini umum pada PDF dari pemindai. Untuk dokumen seperti itu, alat Balik Warna atau Ubah Warna Teks mungkin lebih cocok.',
            },
            {
                heading: 'Hal yang perlu diperhatikan',
                body: 'Setiap halaman dibangun ulang sebagai halaman baru yang menyematkan halaman asli, sehingga tautan, komentar, atau kolom formulir interaktif pada berkas asal mungkin tidak ikut terbawa. Periksa hasilnya sebelum dibagikan. Pilih warna latar yang cukup terang agar teks hitam tetap kontras dan nyaman dibaca saat dicetak.',
            },
        ],
        faq: [
            { q: 'Apakah dokumen saya diunggah?', a: 'Tidak. Warna latar dipasang di browser Anda dan berkas tidak dikirim ke server.' },
            { q: 'Apakah teks pada hasil masih bisa dipilih?', a: 'Alat ini tidak mengubah halaman menjadi gambar, jadi teks vektor tetap menjadi teks. Berbeda dengan alat Balik Warna yang menghasilkan gambar.' },
            { q: 'Kenapa warna latar tidak muncul pada PDF saya?', a: 'Halaman asli kemungkinan punya latar putih atau gambar yang menutupi seluruh halaman, seperti pada hasil pindai. Lapisan warna berada di belakang halaman, sehingga tertutup.' },
            { q: 'Bisakah memberi warna berbeda untuk tiap halaman?', a: 'Tidak. Satu warna dipakai untuk semua halaman. Bila perlu variasi, pisahkan halaman, proses dengan warna berbeda, lalu gabungkan.' },
            { q: 'Apakah ukuran berkas menjadi jauh lebih besar?', a: 'Biasanya tidak, karena yang ditambahkan hanya persegi warna di tiap halaman dan bukan gambar. Ukuran akhir tetap bergantung pada berkas asalnya.' },
        ],
        related: ['invert-colors', 'change-text-color', 'pdf-to-greyscale', 'add-watermark'],
    },

    'change-text-color': {
        title: 'Ubah Warna Teks PDF Online | Merah Putih',
        description:
            'Ubah warna teks gelap pada PDF menjadi warna pilihan Anda dengan pratinjau sebelum dan sesudah. Hasil berupa gambar, tanpa upload ke server.',
        h1: 'Ubah Warna Teks PDF',
        intro:
            'Ingin mengganti tulisan hitam di PDF menjadi biru tua, merah, atau warna lain agar lebih mudah dibaca atau dibedakan? Pilih warna, lihat perbandingan halaman pertama sebelum dan sesudah, lalu unduh hasilnya. Seluruh pemrosesan terjadi di browser Anda.',
        steps: [
            'Pilih berkas PDF dari perangkat Anda. Halaman pertama muncul pada panel Asli dan Pratinjau.',
            'Klik Pilih Warna Teks dan tentukan warna baru. Nilai bawaannya merah, dan Pratinjau diperbarui sesaat setelah Anda memilih.',
            'Bila hasil pratinjau sudah sesuai, tekan Terapkan Warna & Unduh.',
            'Tunggu semua halaman selesai diproses, lalu simpan berkas text-color-changed.pdf.',
        ],
        sections: [
            {
                heading: 'Piksel gelap yang diganti',
                body: 'Alat ini merender setiap halaman sebagai gambar pada skala 2, lalu mengganti piksel yang cukup gelap, yaitu nilai merah, hijau, dan birunya semuanya di bawah 120, dengan warna pilihan Anda. Akibatnya bukan hanya teks yang berubah, tetapi juga garis tabel dan bagian gelap pada gambar. Piksel yang lebih terang, termasuk tepi huruf yang agak abu-abu, tidak ikut diganti.',
            },
            {
                heading: 'Teks tidak lagi bisa dipilih',
                body: 'Hasilnya adalah PDF yang tiap halamannya berupa gambar. Teks tidak bisa disalin atau dicari, dan ukuran berkas bisa lebih besar. Bila Anda butuh teks yang bisa dicari lagi, jalankan OCR PDF pada hasilnya. Simpan juga PDF asli sebagai arsip.',
            },
            {
                heading: 'Menilai hasil lewat pratinjau',
                body: 'Pratinjau hanya menampilkan halaman pertama, jadi periksa bagian halaman lain yang berbeda gaya, misalnya halaman bergambar. Warna yang terlalu terang di atas latar putih akan sulit dibaca, jadi pilih warna yang tetap kontras. Bila Anda ingin mengubah latar, bukan teks, alat Ubah Warna Latar tidak mengubah halaman menjadi gambar.',
            },
        ],
        faq: [
            { q: 'Apakah PDF saya diunggah ke server?', a: 'Tidak. Halaman dirender dan diwarnai di browser Anda, tanpa pengiriman berkas.' },
            { q: 'Kenapa gambar dan garis tabel ikut berubah warna?', a: 'Alat mengganti semua piksel yang cukup gelap tanpa membedakan teks dari objek lain. Bagian gelap pada foto dan garis tabel pun terpengaruh.' },
            { q: 'Apakah teks hasilnya bisa disalin?', a: 'Tidak, karena halaman diubah menjadi gambar. Gunakan OCR PDF bila Anda perlu lapisan teks kembali.' },
            { q: 'Apakah ada pilihan untuk halaman tertentu?', a: 'Tidak. Semua halaman diproses dengan warna yang sama, dan pratinjau hanya menunjukkan halaman pertama.' },
            { q: 'Mengapa tepi huruf tampak agak gelap?', a: 'Tepi huruf yang halus memiliki warna abu-abu yang lebih terang dari batas 120, sehingga tidak ikut diganti. Efeknya sedikit bingkai gelap di sekitar huruf, terutama pada warna terang.' },
        ],
        related: ['change-background-color', 'invert-colors', 'pdf-to-greyscale', 'ocr-pdf'],
    },
};

export const contentEn: Record<string, ToolContent> = {
    edit: {
        title: 'Edit PDF Online: Annotate, Highlight, Draw | Merah Putih',
        description:
            'Annotate, highlight, draw, add comments and shapes, or redact parts of a PDF in an in-browser editor. Your file is opened from your own device.',
        h1: 'Edit PDF Online',
        intro:
            'Edit PDF opens a workspace called PDF Studio for marking up documents: highlight key sentences, draw, leave comments, add shapes, redact sections, or take a screenshot. It suits the moment you need to annotate a contract draft or a report before sending it back.',
        steps: [
            'Choose one PDF from your device, or drag it onto the upload box.',
            'Wait for the editor panel to appear under the upload box. The editor is loaded when the tool opens, so your device needs an internet connection.',
            'Pick a tool from the editor toolbar, such as highlight, draw, comment, shape, or redact, and mark up the page where you need it.',
            'When you are done, save or download the result from the menu inside the editor.',
        ],
        sections: [
            {
                heading: 'What PDF Studio offers',
                body: 'According to the tool description, the editor covers annotations, drawing, highlighting, redaction, comments, shapes, screenshots, and a plain PDF viewer. The toolbar layout is controlled by the editor itself, so button positions may differ from what we describe here. If all you need is to fill in existing form fields, the Form Filler tool is more direct.',
            },
            {
                heading: 'A privacy note worth reading',
                body: 'Unlike most tools on this site, whose code runs entirely locally, this editor is a third-party component (EmbedPDF) whose script is fetched from snippet.embedpdf.com when the tool opens. Your PDF is handed to the editor through a local blob address on your device; Dokumen Merah Putih does not upload it. For highly confidential documents, consider a tool whose whole process stays local.',
            },
            {
                heading: 'Tips for redacting and marking up',
                body: 'After redacting or drawing over text, open the downloaded file and try selecting text in that area to confirm the information really cannot be read any more. Choose highlight colors with good contrast so they survive a black-and-white printout. Keep an untouched copy of the original, since the download is a new file and edits inside it are hard to undo.',
            },
        ],
        faq: [
            { q: 'Is my file uploaded to a server?', a: 'Dokumen Merah Putih does not send your file to a server. The PDF is opened through a local blob address on your device. What does come from the internet is the editor script itself (snippet.embedpdf.com), so a connection is needed when the tool opens.' },
            { q: 'Does the editor work offline?', a: 'Not entirely. The editor script is loaded from an outside server when the tool opens, so you need a connection at that moment. Other tools on this site do not have that dependency.' },
            { q: 'Can I fill in a PDF form here?', a: 'For built-in fields such as text boxes, checkboxes, and dropdowns, use the Form Filler tool, which lists every field in a side panel with a live preview.' },
            { q: 'How do I add a signature?', a: 'Use the Sign PDF tool, which is built for that. Keep in mind that an image of a signature is not automatically legally binding; acceptance depends on the rules of whoever receives the document.' },
            { q: 'My PDF is password-protected and will not open. What now?', a: 'Remove the password first with the Decrypt tool, then load the unlocked copy into this editor.' },
        ],
        related: ['sign-pdf', 'form-filler', 'remove-annotations', 'flatten'],
    },

    'add-watermark': {
        title: 'Add a Watermark to PDF: Text or Image | Merah Putih',
        description:
            'Stamp a text or PNG/JPG image watermark on every PDF page. Set font size, color, opacity, and angle. Runs in your browser with no upload.',
        h1: 'Add a Watermark to PDF',
        intro:
            'A watermark tells readers a file is a DRAFT, CONFIDENTIAL, or a copy prepared for one specific recipient. Choose text or an image, tune how it looks, and this tool places it in the middle of every page right in your browser.',
        steps: [
            'Choose a PDF from your device.',
            'Pick the watermark type: Text or Image.',
            'For Text, enter the watermark text, then set Font Size, Text Color, Opacity, and Angle. For Image, pick a PNG or JPG file, then set Opacity and Angle.',
            'Press Apply Watermark & Download and save the result.',
        ],
        sections: [
            {
                heading: 'Text versus image stamps',
                body: 'A text watermark uses the Helvetica typeface, starting at size 72 in black at 0.3 opacity. Because it is a built-in font, anything beyond basic Latin letters, such as emoji, should be avoided. An image watermark accepts PNG or JPG and is drawn at half its original pixel size in the middle of the page, so a very large logo file will appear large.',
            },
            {
                heading: 'Angle and opacity in practice',
                body: 'The angle slider runs from -180 to 180 degrees; try 45 or -45 for the classic diagonal stamp look. Low opacity keeps the page content readable, while higher values are harder to ignore. There is no live preview, so open the first page of the download and run it again with different values if the placement is off.',
            },
            {
                heading: 'What to keep in mind',
                body: 'The watermark goes on every page, with no option to pick a range, and it sits on top of the page content. Do not treat it as a security measure: it marks a file but cannot stop someone determined to remove it. If you need to restrict copying or printing, pair it with the permissions tool.',
            },
        ],
        faq: [
            { q: 'Does my document get uploaded?', a: 'No. The watermark is applied in your browser, so neither the PDF nor your watermark image leaves your device.' },
            { q: 'Which image formats work for a watermark?', a: 'Only PNG and JPG. Other formats, such as WebP, are rejected with an error message, so convert them first if needed.' },
            { q: 'Can I watermark only some pages?', a: 'No, every page is stamped. If you need only certain pages, split them out, watermark that file, and merge it back.' },
            { q: 'Why does my watermark text look wrong?', a: 'The tool uses the built-in Helvetica font, which covers basic Latin characters only. Emoji and non-Latin scripts are not supported.' },
            { q: 'Can I still select text in the result?', a: 'Yes. The watermark is added on top of the original pages without turning them into images, so the underlying text stays intact.' },
        ],
        related: ['add-header-footer', 'add-page-numbers', 'change-permissions', 'compress'],
    },

    'add-header-footer': {
        title: 'Add Headers and Footers to a PDF Online | Merah Putih',
        description:
            'Put custom text in the top and bottom margins of a PDF: left, center, or right. Supports {page} and {total}, page ranges, font size, and color.',
        h1: 'Add Headers & Footers to PDF',
        intro:
            'Headers and footers make a document look finished: a company name in the top corner, a case number in the middle, or "Page 3 of 12" along the bottom. Fill in any of the six available slots, decide which pages get them, and the file is built in your browser.',
        steps: [
            'Choose a PDF from your device. The page count appears under the Page Range field.',
            'Fill in one or more of the six boxes: Header Left, Header Center, Header Right, Footer Left, Footer Center, or Footer Right.',
            'Set Font Size and Font Color. Type something like 1-3, 5 in Page Range to stamp only those pages, or leave it empty for all of them.',
            'Press Apply Header & Footer and download the result.',
        ],
        sections: [
            {
                heading: 'Dynamic text with {page} and {total}',
                body: 'In any box, type {page} for the number of the page being stamped and {total} for the document page count. For example, "Pg. {page}/{total}" becomes "Pg. 4/20" on the fourth page. The number printed follows the page position in the original file, even when you limit the stamp to a few pages with Page Range.',
            },
            {
                heading: 'Placement and limits',
                body: 'Text sits a fixed 40 points from the page edge, and all six boxes share one size and one color in the Helvetica typeface. There is no bold option, and characters outside basic Latin are not supported. Long text in the left and right boxes can overlap in the middle, so check the output.',
            },
            {
                heading: 'When this is the right tool',
                body: 'It works well for reports, proposals, and exhibits that need a fixed label on every sheet, such as a contract reference or an "Exhibit A" tag. If you only want page numbers, the Add Page Numbers tool offers more specific options. The text is drawn over the page, so the original layout does not shift.',
            },
        ],
        faq: [
            { q: 'Is my file sent to a server?', a: 'No. The text is added in your browser and the document stays on your device.' },
            { q: 'How do I print "Page 1 of 10"?', a: 'Type "Page {page} of {total}" into any header or footer box. The tool swaps in the right numbers on each page.' },
            { q: 'Can the header appear on certain pages only?', a: 'Yes. Enter a Page Range such as 1-3, 5. If the range is invalid, the tool shows an error and no file is created.' },
            { q: 'Can I change the font or the position?', a: 'Only Font Size and Font Color are adjustable. The Helvetica typeface and the 40-point distance from the edge are fixed.' },
            { q: 'Does it change the original page content?', a: 'No. The new text is drawn on top without flattening the page into an image, so the existing text stays selectable and searchable.' },
        ],
        related: ['add-page-numbers', 'add-watermark', 'merge', 'edit'],
    },

    cropper: {
        title: 'Crop PDF Pages Online: Trim Margins Visually | Merah Putih',
        description:
            'Crop PDF pages visually with a live preview. Choose a standard or destructive crop and apply it to a single page or to every page in the file.',
        h1: 'Crop PDF Online',
        intro:
            'The PDF cropper trims wide margins, cuts off a stray header, or keeps just one region of a page. Drag a crop box over the page image, then decide whether everything outside the box is merely hidden or really thrown away.',
        steps: [
            'Choose a PDF from your device. The first page appears as an image with a crop box on it.',
            'Drag and resize the crop box. Move between pages with the arrow buttons, or tick Apply to all pages to reuse the box from the page on screen across the whole document.',
            'Choose the mode: leave Enable Destructive Crop unticked for the standard crop, or tick it to permanently remove what lies outside the box.',
            'Press Crop & Download and save the result.',
        ],
        sections: [
            {
                heading: 'Standard versus destructive crop',
                body: 'The standard crop (the default) only changes the visible boundary of each page, so text and data outside the box are still inside the file and text stays selectable. The destructive crop redraws the selected area as an image and discards the rest, so content outside the box is truly gone. The price is that cropped pages no longer have selectable or searchable text.',
            },
            {
                heading: 'Choosing a mode for your goal',
                body: 'If you only want a tidier page, the standard crop is enough and keeps text sharp. If the crop hides personal details before you share a file, use the destructive mode so nobody can bring the hidden part back. Either way, open the result afterward and confirm the unwanted area is really gone.',
            },
            {
                heading: 'How per-page boxes work',
                body: 'Each page remembers its own crop box as you move between pages. Note that a page you merely scroll past also stores its default box, so it will be cropped too unless Apply to all pages is ticked. For documents with a consistent layout, setting one page and ticking that option is the quickest route.',
            },
        ],
        faq: [
            { q: 'Is my PDF uploaded anywhere?', a: 'No. Pages are drawn and cropped in your browser, and the file is never sent to a server.' },
            { q: 'What is the difference between standard and destructive cropping?', a: 'Standard cropping hides what lies outside the box by changing the page boundary, whereas destructive cropping removes it permanently and turns the cropped pages into images, so their text can no longer be selected.' },
            { q: 'Can the cropped-away area be recovered?', a: 'With a standard crop, the data outside the box is still stored in the file, so someone else could technically restore it. With a destructive crop it is gone from the output. Neither changes your original file.' },
            { q: 'How do I crop every page to the same size?', a: 'Set the crop box on one page, tick Apply to all pages, then press Crop & Download.' },
            { q: 'Why can I not select text after cropping?', a: 'That happens with the destructive mode, because the cropped pages become images. Use the standard mode instead, or run OCR on the result to get a text layer back.' },
        ],
        related: ['split-in-half', 'rotate', 'fix-dimensions', 'page-dimensions'],
    },

    'form-filler': {
        title: 'Fill Out PDF Forms Online with Live Preview | Merah Putih',
        description:
            'Complete text fields, checkboxes, radio buttons, and dropdowns in an interactive PDF form with a live preview, then download it. Runs in your browser.',
        h1: 'Fill PDF Forms Online',
        intro:
            'Applications, onboarding packets, and declarations are often shared as interactive PDFs. This tool reads the fields inside the file, lists them in a side panel, and refreshes the page preview each time you type.',
        steps: [
            'Choose the form PDF from your device. The tool scans it for form fields.',
            'Fill in the fields in the left panel: text boxes, checkboxes, radio options, or dropdowns. The preview on the right updates as you go.',
            'Use the arrow buttons to change pages and the zoom buttons to enlarge or shrink the preview.',
            'Press Save & Download to get the completed PDF.',
        ],
        sections: [
            {
                heading: 'Field types it handles',
                body: 'Text fields, checkboxes, radio groups, dropdowns, and multi-select lists are all supported. Signature fields and buttons are only shown as notes because they cannot be filled here. Each input is labeled with the field name stored in the PDF, so you may see technical names such as "full_name" that you match to what appears on the page.',
            },
            {
                heading: 'Only for forms that have fields',
                body: 'The tool fills existing interactive fields; it does not drop free text anywhere on a page. If your PDF is a scan or has no fields, the panel says that no form fields were found. In that case, use the Edit PDF tool to place text or annotations on top of the page.',
            },
            {
                heading: 'Before you submit the form',
                body: 'Scroll through every page of the preview, especially fields marked with a red asterisk, which means required. If the form goes to an employer, school, or agency, ask whether an unsigned filled PDF is accepted, since rules differ between recipients. Once the answers are final, you can move on to signing or flatten the form so the entries are harder to alter.',
            },
        ],
        faq: [
            { q: 'Is what I type sent to a server?', a: 'No. Filling and previewing happen entirely in your browser, so names, ID numbers, and other details stay on your device.' },
            { q: 'Why does it say the PDF has no form fields?', a: 'The file is probably a plain document or a scan without interactive fields. Use Edit PDF to place text over the page instead.' },
            { q: 'Can I sign the form with this tool?', a: 'Digital signature fields cannot be filled here. Use the Sign PDF tool to place a signature image.' },
            { q: 'Can the answers still be edited after I download?', a: 'Yes, the fields in the download remain live form fields. If you want to lock the answers in, flatten the form with the Flatten PDF tool.' },
            { q: 'Why does the preview lag slightly while I type?', a: 'The preview is re-rendered shortly after you stop typing, and on large documents that takes a moment.' },
        ],
        related: ['sign-pdf', 'flatten', 'edit', 'compress'],
    },

    'remove-annotations': {
        title: 'Remove PDF Annotations: Comments, Highlights, Links | Merah Putih',
        description:
            'Strip annotations from a PDF by type, including highlights, strikeouts, notes, ink, stamps, or links, on all pages or a chosen range. Runs locally.',
        h1: 'Remove Annotations from PDF',
        intro:
            'A PDF that came back from review is often covered in highlights, scribbles, and colleagues’ comments you no longer need. This tool cleans it up by the annotation types you tick, so you can drop the comments while keeping links, or the other way around.',
        steps: [
            'Choose a PDF from your device.',
            'In step 1, pick All Pages or Specific Pages, then enter a range such as 1-3, 5, 8.',
            'In step 2, tick the annotation types you want removed, or use Select / Deselect All.',
            'Press Remove Selected Annotations and download the result.',
        ],
        sections: [
            {
                heading: 'Annotation types you can choose',
                body: 'The list covers Highlight, Strikeout, Underline, Squiggly line, Ink / Drawing, Polygon, Square, Circle, Line / Arrow, Polyline, Link, Text (Note), Free Text, Popup / Comment, Stamp, Caret, and File Attachment. You never have to remove them all; tick only what you want gone. Types you leave unticked stay in the document untouched.',
            },
            {
                heading: 'Take care with links and comments',
                body: 'The Link type deletes clickable areas such as table-of-contents entries or URLs, even though the blue underlined text remains visible. A sticky-note comment usually consists of a Text (Note) icon plus a Popup / Comment box, so tick both to clear it completely. Form fields are not part of this list and are left alone.',
            },
            {
                heading: 'Limits to understand',
                body: 'The tool removes annotation objects only. Marks that are baked into the page, such as ink on a scanned sheet or a PDF that has already been flattened, are not annotations and cannot be removed here. If you are sending the file outside your team, keep a separate copy with comments so the review history is not lost.',
            },
        ],
        faq: [
            { q: 'Is my PDF uploaded to a server?', a: 'No. Annotations are removed in your browser and the file never leaves your device.' },
            { q: 'Does the actual document text get deleted?', a: 'No. Only annotation objects of the types you tick are removed. The page text and images are not changed.' },
            { q: 'Can I clean annotations on certain pages only?', a: 'Yes. Choose Specific Pages and enter a range such as 1-3, 5, 8. Numbers outside the page count are skipped, and if no valid page remains the tool shows an error.' },
            { q: 'Why is a highlight still visible after removal?', a: 'It is probably not an annotation but part of the page image, or the PDF was flattened. Such marks cannot be removed with this tool.' },
            { q: 'Is there a one-click way to remove every type?', a: 'Yes. Tick Select / Deselect All in step 2 to choose all annotation types at once.' },
        ],
        related: ['flatten', 'edit', 'remove-metadata', 'compress'],
    },

    'remove-blank-pages': {
        title: 'Remove Blank Pages from PDF Automatically | Merah Putih',
        description:
            'Detect and delete blank or nearly blank pages from a PDF. Adjust the sensitivity, check thumbnails of what will go, then download a clean file.',
        h1: 'Remove Blank Pages from PDF',
        intro:
            'Double-sided scans and duplex printouts often leave empty sheets scattered through the file. This tool inspects every page, flags the ones that look blank, and builds a new PDF without them, all inside your browser.',
        steps: [
            'Choose a PDF from your device. The tool analyzes all pages right away.',
            'Adjust the Sensitivity slider (80 to 100 percent, default 99). The Analysis Results area lists the page numbers and thumbnails that will be removed.',
            'Look over those thumbnails and tweak the sensitivity if a page was flagged wrongly.',
            'Press Remove Blank Pages & Download to get the new PDF.',
        ],
        sections: [
            {
                heading: 'How a page counts as blank',
                body: 'Each page is rendered at a small size, and the tool measures what share of its pixels are close to white. A page is treated as blank when that share reaches your sensitivity value. At 100 percent a page must be perfectly clean, while lower values let a little noise, scanner speckle, or a faint line still count as blank.',
            },
            {
                heading: 'Tuning the slider safely',
                body: 'Start at the default of 99, review the thumbnails of pages to be dropped, then adjust. Lower the value if a blank scanned sheet still has specks and is being kept. Raise it if a page holding only a line of text or a page number is wrongly caught as blank.',
            },
            {
                heading: 'Limits and what to double-check',
                body: 'Pages with a colored background or a faint watermark image are not treated as blank because their pixels are not white. Since pages are checked at low resolution, very thin writing can slip through as empty, so always check the thumbnails before downloading. The output is built as a new document from the pages that remain, so document-level extras such as bookmarks are not guaranteed to carry over.',
            },
        ],
        faq: [
            { q: 'Is my file uploaded?', a: 'No. Analysis and the creation of the new PDF both happen in your browser.' },
            { q: 'What does the sensitivity number mean?', a: 'It is the minimum percentage of a page that must be near-white for the page to count as blank. The higher the number, the stricter the test, so only truly clean pages are removed.' },
            { q: 'What happens if every page looks blank?', a: 'No new file is created and you get a notice instead. Try raising the sensitivity if that result looks wrong.' },
            { q: 'What if nothing is detected?', a: 'The tool tells you that no pages were removed and does not download anything. You can lower the sensitivity to catch pages that carry a little noise.' },
            { q: 'Can I choose pages to delete by hand?', a: 'This tool works automatically from the sensitivity setting. To pick pages yourself, use the Delete Pages tool.' },
        ],
        related: ['delete-pages', 'organize', 'compress', 'extract-pages'],
    },

    'invert-colors': {
        title: 'Invert PDF Colors for Dark Mode Reading | Merah Putih',
        description:
            'Flip PDF colors into a dark mode look: white paper turns black and black text turns white. Easier on the eyes at night. No upload, runs in your browser.',
        h1: 'Invert PDF Colors (Dark Mode)',
        intro:
            'A bright white PDF can be tiring to read in a dark room. Invert PDF Colors reverses every color on the page, so white paper becomes black and black text becomes white. It all happens in your browser, and the file is never uploaded.',
        steps: [
            'Choose a PDF from your device.',
            'Press the Invert Colors & Download button.',
            'Wait for all pages to finish processing, then save the inverted.pdf file.',
        ],
        sections: [
            {
                heading: 'What really happens to your PDF',
                body: 'Each page is drawn onto a canvas at 1.5 times its size, every pixel has its color values reversed, and the result is placed into a new PDF as a PNG image. That means the output pages are pictures: text can no longer be selected, copied, or searched. The file is also likely to be larger than the original.',
            },
            {
                heading: 'Which documents suit it',
                body: 'It works best on text-heavy documents and simple graphics, such as e-books, journal articles, or lecture notes. Photos and colorful images turn into something resembling film negatives, which looks odd. For anything you plan to print, inversion is rarely what you want because it uses a great deal of ink.',
            },
            {
                heading: 'If you still need selectable text',
                body: 'Keep the original PDF as your master copy and treat the dark version as a reading copy only. You can also run OCR on the result to build a fresh text layer. If you merely want a different page tint without flipping everything, try the Change Background Color tool.',
            },
        ],
        faq: [
            { q: 'Is my PDF sent to a server?', a: 'No. Every page is processed in your browser, so the document stays on your device.' },
            { q: 'Why can I not select text in the output?', a: 'The tool turns each page into an image before reversing the colors. Run OCR PDF if you need searchable text again.' },
            { q: 'Are photos inside the PDF inverted too?', a: 'Yes. Every color is flipped, photos included, so pictures look like negatives. The tool is best for documents made mostly of text.' },
            { q: 'Does quality drop?', a: 'Pages are rendered at 1.5 times scale and saved as images, so very small text can look softer when zoomed in compared with a vector original.' },
            { q: 'Can I invert only some pages?', a: 'No, every page is inverted. Split out the pages you need first if only part of the file should be processed.' },
        ],
        related: ['pdf-to-greyscale', 'change-background-color', 'change-text-color', 'compress'],
    },

    'change-background-color': {
        title: 'Change PDF Background Color Online | Merah Putih',
        description:
            'Give every PDF page a new background color with a color picker, such as cream or soft grey. Pages stay vector, and nothing is uploaded to a server.',
        h1: 'Change PDF Background Color',
        intro:
            'Stark white is not always easy on the eyes. Pick one color, perhaps a warm cream or a soft grey, and this tool sets it behind every page of your PDF. The work is done locally in your browser.',
        steps: [
            'Choose a PDF from your device.',
            'Click the Choose Background Color box and select your color. The default is white (#FFFFFF).',
            'Press Apply Color & Download and save the background-changed.pdf file.',
        ],
        sections: [
            {
                heading: 'How it works: a color layer behind the page',
                body: 'The tool creates a new page of the same size, fills it with a solid colored rectangle, and then places the original page on top. Because pages are not turned into images, text and vector graphics stay sharp and the file does not balloon. The color shows through wherever the original page is transparent.',
            },
            {
                heading: 'When the color will not show',
                body: 'If the original page already paints its own background, such as a scan, a full-page photo, or a white box the size of the page, the new layer is hidden underneath and you will not see the color. This is common with scanner output. For documents like that, Invert Colors or Change Text Color may fit better.',
            },
            {
                heading: 'Worth knowing before you share',
                body: 'Every page is rebuilt as a new page embedding the original, so links, comments, or interactive form fields in the source file may not survive. Check the result before sending it on. Pick a background light enough that black text keeps its contrast, especially if the file will be printed.',
            },
        ],
        faq: [
            { q: 'Is my document uploaded?', a: 'No. The background is applied in your browser and the file is never sent to a server.' },
            { q: 'Is the text in the result still selectable?', a: 'The tool does not turn pages into images, so vector text remains text. This differs from the Invert Colors tool, which outputs images.' },
            { q: 'Why does my PDF show no color change?', a: 'The original pages probably have a white background or an image covering the full page, as scans do. The color layer sits behind the page, so it is hidden.' },
            { q: 'Can each page get a different color?', a: 'No, one color is used for every page. For variety, split the file, process each part with a different color, and merge them again.' },
            { q: 'Does the file size grow a lot?', a: 'Usually not, since all that is added is a colored rectangle per page rather than an image. The final size still depends on the source file.' },
        ],
        related: ['invert-colors', 'change-text-color', 'pdf-to-greyscale', 'add-watermark'],
    },

    'change-text-color': {
        title: 'Change PDF Text Color Online with Preview | Merah Putih',
        description:
            'Recolor the dark text in a PDF to any color you pick, with a before and after preview. The result is made of images, and nothing is uploaded.',
        h1: 'Change PDF Text Color',
        intro:
            'Want black body text turned into navy, red, or another shade so it reads better or stands out? Pick a color, compare the first page before and after, and download the result. All processing happens in your browser.',
        steps: [
            'Choose a PDF from your device. Its first page shows up in the Original and Preview panels.',
            'Click Choose Text Color and select the new shade. It defaults to red, and the Preview refreshes shortly after you pick.',
            'Once the preview looks right, press Apply Color & Download.',
            'Wait while every page is processed, then save the text-color-changed.pdf file.',
        ],
        sections: [
            {
                heading: 'Which pixels get replaced',
                body: 'The tool renders each page as an image at 2 times scale and replaces any pixel that is dark enough, meaning its red, green, and blue values are all below 120, with your chosen color. That means more than just text can change: table borders and dark parts of pictures are recolored too. Lighter pixels, including the soft grey edges of letters, are left as they are.',
            },
            {
                heading: 'Text becomes part of the picture',
                body: 'The output is a PDF in which every page is an image. You cannot copy or search the text, and the file may be larger than the source. If you need searchable text again, run OCR on the result, and keep your original PDF as an archive copy.',
            },
            {
                heading: 'Judging the result from the preview',
                body: 'The preview shows page one only, so check other pages that look different, such as ones with pictures. A very light color on a white page will be hard to read, so choose something with solid contrast. If you want to change the page tint rather than the text, the Change Background Color tool does not flatten pages into images.',
            },
        ],
        faq: [
            { q: 'Is my PDF uploaded to a server?', a: 'No. Pages are rendered and recolored in your browser, and the file is never sent anywhere.' },
            { q: 'Why did images and table lines change color too?', a: 'The tool swaps every sufficiently dark pixel without telling text apart from other objects, so dark areas of photos and table borders are affected as well.' },
            { q: 'Can I copy the text from the result?', a: 'No, because the pages are converted to images. Use OCR PDF if you need a text layer back.' },
            { q: 'Can I recolor only some pages?', a: 'No. Every page gets the same color, and the preview shows page one only.' },
            { q: 'Why do letter edges look slightly dark?', a: 'Smooth letter edges are lighter grey than the 120 cutoff, so they are not replaced. This leaves a faint dark outline around letters, most visible with bright colors.' },
        ],
        related: ['change-background-color', 'invert-colors', 'pdf-to-greyscale', 'ocr-pdf'],
    },
};
