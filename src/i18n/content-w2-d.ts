// Wave 2 SEO copy, batch D. Describes only what each tool really does (checked against src/js/logic/*).
import type { ToolContent } from './tools-id.js';

export const contentId: Record<string, ToolContent> = {
    'alternate-merge': {
        title: 'Gabung PDF Selang-seling Online | Merah Putih',
        description:
            'Campur halaman dari dua PDF atau lebih secara bergantian: halaman 1 dokumen A, halaman 1 dokumen B, dan seterusnya. Diproses di browser tanpa upload.',
        h1: 'Gabung PDF Selang-seling',
        intro:
            'Selang-seling & Campur Halaman mengambil satu halaman dari tiap dokumen secara bergiliran, lalu mengulanginya sampai semua halaman terpakai. Cocok untuk menyatukan hasil pindai sisi depan dan sisi belakang yang tersimpan sebagai dua berkas terpisah. Seluruh proses berjalan di browser, jadi berkas tidak dikirim ke server.',
        steps: [
            'Pilih dua berkas PDF atau lebih dari perangkat Anda.',
            'Tarik ikon pegangan pada daftar berkas untuk mengatur urutan pencampuran. Berkas paling atas diambil lebih dulu pada setiap putaran.',
            'Periksa jumlah halaman yang tertera di samping nama setiap berkas.',
            'Tekan tombol Selang-seling & Campur PDF, lalu unduh berkas alternated-mixed.pdf.',
        ],
        sections: [
            {
                heading: 'Cara urutan halaman dibentuk',
                body: 'Alat ini membaca dokumen sesuai urutan daftar. Pada putaran pertama ia mengambil halaman 1 dari tiap dokumen, pada putaran kedua halaman 2, dan seterusnya. Bila halaman sebuah dokumen sudah habis, dokumen itu dilewati dan putaran berlanjut dengan dokumen yang masih punya halaman, sehingga dua berkas dengan jumlah halaman berbeda tetap bisa dicampur.',
            },
            {
                heading: 'Kasus umum: pindai dua sisi dari pemindai satu sisi',
                body: 'Pemindai dengan pengumpan kertas satu sisi sering menghasilkan satu berkas berisi semua sisi depan, lalu satu berkas lagi berisi sisi belakang. Gabungkan keduanya di sini agar urutan menjadi depan 1, belakang 1, depan 2, belakang 2. Bila sisi belakang terpindai dari halaman terakhir ke pertama, balik dulu urutannya dengan alat Balik Urutan Halaman.',
            },
            {
                heading: 'Hal yang perlu diperhatikan',
                body: 'Alat ini tidak memilih halaman tertentu, jadi seluruh halaman dari setiap berkas ikut masuk. Jika Anda hanya butuh sebagian, ambil halamannya dulu dengan alat Ekstrak Halaman. Berkas yang rusak atau dikunci password dapat gagal dimuat; buka kuncinya terlebih dahulu.',
            },
        ],
        faq: [
            { q: 'Apakah saya bisa mencampur lebih dari dua berkas?', a: 'Bisa. Anda dapat memilih dua berkas atau lebih, dan urutan pengambilan mengikuti urutan pada daftar. Tarik baris untuk mengubahnya sebelum menekan tombol proses.' },
            { q: 'Bagaimana bila jumlah halaman kedua berkas berbeda?', a: 'Dokumen yang halamannya sudah habis dilewati, lalu halaman sisa dari dokumen lain ditambahkan berurutan sampai selesai.' },
            { q: 'Berapa berkas minimal yang diperlukan?', a: 'Minimal dua. Jika hanya ada satu berkas, alat menampilkan pesan bahwa berkas kurang dan tidak membuat hasil.' },
            { q: 'Apakah berkas saya diunggah ke server?', a: 'Tidak. Halaman disalin dan disusun ulang di browser Anda, lalu hasilnya diunduh langsung dari perangkat.' },
            { q: 'Apa bedanya dengan Gabung PDF biasa?', a: 'Gabung PDF menyambung dokumen utuh satu demi satu. Alat ini mengambil satu halaman dari tiap dokumen secara bergantian, sehingga halaman-halaman terselip di antara dokumen.' },
        ],
        related: ['merge', 'reverse-pages', 'organize', 'extract-pages'],
    },

    'duplicate-organize': {
        title: 'Duplikat & Atur Halaman PDF Online | Merah Putih',
        description:
            'Susun ulang halaman PDF dengan tarik dan lepas, gandakan halaman tertentu, atau hapus yang tidak perlu. Gratis, diproses di browser tanpa upload.',
        h1: 'Duplikat & Atur Halaman PDF',
        intro:
            'Pengelola Halaman menampilkan setiap halaman PDF sebagai gambar mini yang bisa Anda geser, gandakan, atau hapus. Hasilnya disimpan sebagai PDF baru dengan urutan sesuai tampilan terakhir. Prosesnya berlangsung di browser Anda, jadi dokumen tetap berada di perangkat.',
        steps: [
            'Pilih satu berkas PDF dan tunggu pratinjau halaman dirender.',
            'Tarik gambar mini untuk memindahkan halaman ke urutan baru.',
            'Tekan ikon salin berwarna hijau untuk menggandakan halaman, atau ikon silang merah untuk menghapusnya.',
            'Tekan Simpan PDF Baru untuk mengunduh organized.pdf.',
        ],
        sections: [
            {
                heading: 'Menggandakan halaman dengan satu ketukan',
                body: 'Setiap kali Anda menekan ikon salin, salinan halaman muncul tepat di sebelah kanan aslinya dan nomor halaman diperbarui otomatis. Anda lalu bisa menggeser salinan itu ke posisi lain. Ini praktis untuk menyisipkan lembar pemisah yang sama, formulir yang perlu diisi beberapa kali, atau halaman sampul yang harus muncul berulang.',
            },
            {
                heading: 'Atur, gandakan, dan hapus dalam satu layar',
                body: 'Berbeda dengan alat yang hanya mengurutkan, di sini Anda sekaligus bisa membuang halaman dan memperbanyak halaman lain sebelum menyimpan. Perubahan baru diterapkan saat Anda menekan Simpan PDF Baru, sehingga berkas asli di perangkat tidak berubah. Halaman terakhir yang tersisa tidak dapat dihapus, karena PDF harus memiliki minimal satu halaman.',
            },
            {
                heading: 'Catatan untuk dokumen besar',
                body: 'Pratinjau dirender satu per satu di perangkat Anda, jadi PDF dengan ratusan halaman membutuhkan waktu dan memori lebih banyak, terutama di ponsel. Jika Anda hanya ingin membuang atau memotong halaman, alat Hapus Halaman atau Ekstrak Halaman lebih ringkas. PDF yang dikunci password harus dibuka kuncinya dulu.',
            },
        ],
        faq: [
            { q: 'Apakah salinan halaman menambah ukuran berkas dua kali lipat?', a: 'Tidak selalu. Ukuran akhir bergantung pada isi halaman dan cara PDF menyimpan sumber daya seperti gambar dan font. Periksa ukuran hasil unduhan, lalu gunakan Kompres PDF bila perlu.' },
            { q: 'Apakah berkas asli saya berubah?', a: 'Tidak. Alat ini membuat berkas baru bernama organized.pdf dan berkas asli tetap utuh.' },
            { q: 'Bisakah saya menghapus semua halaman?', a: 'Tidak. Halaman terakhir yang tersisa tidak bisa dihapus, dan alat akan menampilkan pesan peringatan.' },
            { q: 'Apakah ada tombol urungkan?', a: 'Tidak ada. Jika keliru, muat ulang berkas untuk memulai dari susunan awal.' },
            { q: 'Apa bedanya dengan alat Atur Halaman biasa?', a: 'Alat ini menambahkan tombol penggandaan halaman. Fungsi menggeser dan menghapus halaman tetap ada.' },
        ],
        related: ['organize', 'delete-pages', 'extract-pages', 'merge'],
    },

    'split-in-half': {
        title: 'Bagi Halaman PDF Jadi Dua Online | Merah Putih',
        description:
            'Potong setiap halaman PDF menjadi dua bagian, kiri dan kanan atau atas dan bawah. Cocok untuk hasil pindai dua halaman sekaligus. Tanpa upload.',
        h1: 'Bagi Halaman PDF Menjadi Dua',
        intro:
            'Alat ini memecah setiap halaman PDF menjadi dua halaman terpisah, dibelah di tengah secara vertikal atau horizontal. Biasanya dipakai untuk hasil pindai buku atau majalah yang memuat dua halaman dalam satu lembar. Semua dikerjakan di browser Anda tanpa mengirim berkas.',
        steps: [
            'Pilih berkas PDF yang halamannya ingin dibagi.',
            'Pada Pilih Jenis Pembagian, tentukan Bagi Vertikal (separuh kiri & kanan) atau Bagi Horizontal (separuh atas & bawah).',
            'Tekan tombol Pisah PDF dan tunggu semua halaman diproses.',
            'Unduh berkas split-half.pdf yang jumlah halamannya dua kali lipat dari aslinya.',
        ],
        sections: [
            {
                heading: 'Dua arah pembagian',
                body: 'Bagi Vertikal membelah halaman di garis tengah tegak, sehingga separuh kiri menjadi halaman pertama dan separuh kanan halaman kedua. Bagi Horizontal membelah di garis tengah mendatar, dengan separuh atas lebih dulu lalu separuh bawah. Setiap halaman asli selalu menghasilkan dua halaman, jadi dokumen 10 halaman menjadi 20 halaman.',
            },
            {
                heading: 'Kapan alat ini berguna',
                body: 'Pemindai datar sering menangkap dua halaman buku terbuka sebagai satu gambar lanskap. Dengan Bagi Vertikal, setiap halaman buku kembali menjadi halaman sendiri yang lebih mudah dibaca di ponsel dan dicetak. Bagi Horizontal membantu bila dua slide atau dua kupon tercetak bertumpuk dalam satu lembar.',
            },
            {
                heading: 'Batasan yang perlu diketahui',
                body: 'Pembagian selalu tepat di tengah dan tidak ada pengaturan geser garis potong. Alat ini menyempitkan area tampilan halaman, bukan menghapus isi lainnya dari berkas, jadi ukuran berkas tidak otomatis mengecil. Bila Anda perlu memotong dengan ukuran bebas, gunakan alat Pangkas PDF.',
            },
        ],
        faq: [
            { q: 'Apakah garis potong bisa digeser dari tengah?', a: 'Tidak. Pembagian dilakukan tepat di tengah halaman, baik secara vertikal maupun horizontal.' },
            { q: 'Berapa jumlah halaman hasilnya?', a: 'Dua kali jumlah halaman asli, karena setiap halaman menghasilkan dua halaman baru.' },
            { q: 'Apakah teks pada hasil masih bisa diseleksi?', a: 'Alat ini tidak mengubah halaman menjadi gambar. Jika berkas asli berisi teks, teks itu tetap ada. Hasil pindai berupa gambar tentu tetap berupa gambar.' },
            { q: 'Apakah ukuran berkas jadi lebih kecil?', a: 'Belum tentu. Setiap halaman hasil masih membawa isi halaman asli dan hanya area tampilannya yang dipersempit. Gunakan Kompres PDF bila ukuran menjadi masalah.' },
            { q: 'Apakah ini sama dengan Pisah PDF?', a: 'Berbeda. Pisah PDF mengambil halaman utuh dari dokumen, sedangkan alat ini membelah isi setiap halaman menjadi dua.' },
        ],
        related: ['split', 'cropper', 'rotate', 'extract-pages'],
    },

    'add-blank-page': {
        title: 'Sisipkan Halaman Kosong ke PDF Online | Merah Putih',
        description:
            'Tambahkan halaman kosong di awal, tengah, atau akhir dokumen PDF dengan menentukan nomor halaman. Gratis dan diproses di browser tanpa upload.',
        h1: 'Sisipkan Halaman Kosong ke PDF',
        intro:
            'Halaman Kosong menyisipkan satu lembar putih baru pada posisi yang Anda tentukan di dalam PDF. Berguna untuk memberi ruang catatan, memisahkan bab, atau menyesuaikan jumlah halaman sebelum dicetak bolak-balik. Prosesnya berjalan di browser Anda tanpa upload.',
        steps: [
            'Pilih berkas PDF Anda. Total halaman akan ditampilkan di layar.',
            'Isi kolom "Sisipkan halaman kosong setelah halaman nomor" dengan angka. Masukkan 0 untuk menambah di awal dokumen.',
            'Tekan Tambah Halaman & Unduh.',
            'Unduh berkas page-added.pdf dan periksa posisi halaman kosongnya.',
        ],
        sections: [
            {
                heading: 'Cara menentukan posisi',
                body: 'Angka yang Anda isi berarti halaman kosong dipasang setelah halaman bernomor itu. Angka 0 menaruhnya di paling depan, angka 3 menaruhnya di antara halaman 3 dan 4, dan angka yang sama dengan total halaman menaruhnya di paling belakang. Angka di luar rentang 0 sampai total halaman akan ditolak dengan pesan peringatan.',
            },
            {
                heading: 'Ukuran halaman kosong',
                body: 'Halaman baru dibuat berukuran sama dengan halaman pertama dokumen Anda. Jika dokumen berisi campuran ukuran atau orientasi, halaman kosong tetap mengikuti halaman pertama. Dalam kasus itu, periksa hasilnya dan sesuaikan dengan alat Samakan Ukuran Halaman bila perlu.',
            },
            {
                heading: 'Satu halaman per proses',
                body: 'Setiap kali dijalankan, alat ini menyisipkan satu halaman kosong. Untuk beberapa halaman kosong, ulangi proses dengan berkas hasil sebelumnya. Hasil berupa dokumen baru yang disusun dari salinan halaman, sehingga elemen tingkat dokumen seperti daftar isi interaktif tidak dijamin terbawa.',
            },
        ],
        faq: [
            { q: 'Bagaimana menambahkan halaman kosong di paling depan?', a: 'Isi kolom nomor halaman dengan 0, lalu tekan Tambah Halaman & Unduh.' },
            { q: 'Bagaimana menambahkan di paling belakang?', a: 'Isi kolom dengan angka yang sama dengan total halaman yang tertera di layar.' },
            { q: 'Bisakah saya menambah beberapa halaman sekaligus?', a: 'Tidak dalam satu proses. Alat menyisipkan satu halaman setiap kali, jadi ulangi dengan berkas hasil bila perlu lebih banyak.' },
            { q: 'Apakah halaman kosongnya berukuran sama dengan dokumen?', a: 'Ya, ukurannya mengikuti halaman pertama dokumen Anda.' },
            { q: 'Apakah berkas saya dikirim ke server?', a: 'Tidak. Halaman disisipkan di browser dan hasilnya langsung diunduh dari perangkat Anda.' },
        ],
        related: ['delete-pages', 'organize', 'duplicate-organize', 'add-page-numbers'],
    },

    'reverse-pages': {
        title: 'Balik Urutan Halaman PDF Online | Merah Putih',
        description:
            'Balik urutan semua halaman PDF sehingga halaman terakhir menjadi pertama. Berguna untuk hasil pindai terbalik. Gratis, diproses di browser tanpa upload.',
        h1: 'Balik Urutan Halaman PDF',
        intro:
            'Balik Urutan Halaman menyusun ulang seluruh dokumen dari belakang ke depan, sehingga halaman terakhir menjadi halaman pertama. Berguna ketika hasil pindai masuk dalam urutan terbalik. Alat ini berjalan sepenuhnya di browser Anda, tanpa mengirim berkas.',
        steps: [
            'Pilih berkas PDF yang urutannya ingin dibalik.',
            'Tekan tombol Balik Urutan & Unduh.',
            'Tunggu proses selesai, lalu unduh berkas reversed.pdf.',
            'Buka hasilnya dan pastikan halaman pertama kini berisi isi halaman terakhir dokumen asli.',
        ],
        sections: [
            {
                heading: 'Apa yang sebenarnya terjadi',
                body: 'Alat ini membuat dokumen baru lalu menyalin semua halaman dengan urutan mundur. Dokumen berhalaman 8 akan memiliki urutan 8, 7, 6, sampai 1. Isi dan arah setiap halaman tidak diubah; hanya posisinya dalam dokumen yang berpindah.',
            },
            {
                heading: 'Situasi yang cocok',
                body: 'Pemindai dengan pengumpan otomatis kadang menumpuk kertas dari bawah, sehingga halaman terakhir terpindai lebih dulu. Alat ini juga membantu menyiapkan sisi belakang untuk pindai dua sisi: balik dulu berkas sisi belakang, lalu campurkan dengan berkas sisi depan lewat Gabung PDF Selang-seling.',
            },
            {
                heading: 'Yang tidak dilakukan alat ini',
                body: 'Isi halaman tidak diputar atau dicerminkan, jadi teks tetap terbaca normal. Alat ini juga tidak bisa membalik sebagian halaman saja. Untuk urutan khusus, misalnya memindahkan satu halaman ke tengah, gunakan alat Atur Halaman. Bila ada halaman yang tampil miring, putar dulu dengan alat Putar PDF.',
            },
        ],
        faq: [
            { q: 'Apakah teks di dalam halaman ikut terbalik?', a: 'Tidak. Hanya urutan halaman yang dibalik. Isi setiap halaman tetap dalam arah semula.' },
            { q: 'Bisakah saya membalik hanya sebagian halaman?', a: 'Tidak. Alat ini membalik seluruh dokumen. Untuk urutan lain, gunakan Atur Halaman.' },
            { q: 'Apakah berkas saya diunggah ke server?', a: 'Tidak. Penyusunan ulang halaman dikerjakan di browser Anda.' },
            { q: 'Apakah kualitas halaman menurun?', a: 'Tidak, halaman disalin apa adanya ke dokumen baru tanpa dirender menjadi gambar.' },
            { q: 'Bagaimana jika PDF saya dikunci password?', a: 'Berkas terproteksi akan ditolak. Buka kuncinya dulu dengan alat Buka Kunci PDF, lalu ulangi.' },
            { q: 'Apakah hasilnya menimpa berkas asli?', a: 'Tidak. Hasil diunduh sebagai berkas baru bernama reversed.pdf, sedangkan berkas asli di perangkat Anda tetap utuh.' },
        ],
        related: ['organize', 'alternate-merge', 'rotate', 'duplicate-organize'],
    },

    'n-up': {
        title: 'PDF N-Up: Banyak Halaman dalam Satu Lembar | Merah Putih',
        description:
            'Susun 2, 4, 9, atau 16 halaman PDF dalam satu lembar untuk hemat kertas atau lembar contoh. Pilih ukuran kertas, orientasi, margin, dan bingkai.',
        h1: 'PDF N-Up: Banyak Halaman per Lembar',
        intro:
            'Susunan Halaman N-Up menaruh beberapa halaman PDF pada satu lembar kertas dalam bentuk grid. Cocok untuk mencetak materi kuliah agar hemat kertas atau membuat lembar contoh sebuah dokumen. Seluruh proses dilakukan di browser Anda tanpa upload.',
        steps: [
            'Pilih berkas PDF yang akan disusun.',
            'Pada Halaman per Lembar, pilih 2-Up, 4-Up (2x2), 9-Up (3x3), atau 16-Up (4x4).',
            'Atur Ukuran Halaman Hasil (Letter, Legal, Tabloid, A4, atau A3) dan Orientasi Hasil. Centang Tambahkan Margin & Jarak Antarhalaman atau Gambar Bingkai bila diperlukan.',
            'Tekan Buat PDF N-Up, lalu unduh hasilnya.',
        ],
        sections: [
            {
                heading: 'Cara grid dan orientasi ditentukan',
                body: 'Pilihan 2-Up menyusun dua halaman berdampingan, sedangkan 4, 9, dan 16 menyusun grid 2x2, 3x3, dan 4x4. Pada orientasi Otomatis, hasil dibuat lanskap hanya jika halaman pertama dokumen berorientasi lanskap dan grid-nya lebih lebar daripada tinggi; selain itu hasil berorientasi potret. Anda dapat memaksa Potret atau Lanskap sendiri.',
            },
            {
                heading: 'Margin, jarak, dan bingkai',
                body: 'Bila Tambahkan Margin & Jarak Antarhalaman dicentang, lembar diberi tepi kosong dan celah tipis antarhalaman. Jika dimatikan, halaman dirapatkan sampai ke tepi. Bingkai opsional menggambar garis tipis di sekeliling setiap halaman dengan warna pilihan Anda, berguna agar batas halaman tetap terlihat saat dicetak.',
            },
            {
                heading: 'Tentang keterbacaan saat dicetak',
                body: 'Setiap halaman diperkecil proporsional agar muat di selnya dan diletakkan di tengah. Karena itu 9-Up dan 16-Up menghasilkan tulisan yang sangat kecil, jadi cek dulu hasil cetaknya. Halaman tidak diubah menjadi gambar, sehingga teks pada hasil tetap berupa teks. Alat ini menyusun halaman berurutan di grid dan tidak mengatur urutan lipat buklet.',
            },
        ],
        faq: [
            { q: 'Pilihan N yang tersedia apa saja?', a: 'Ada 2-Up, 4-Up (2x2), 9-Up (3x3), dan 16-Up (4x4). Tidak ada pengaturan jumlah halaman bebas.' },
            { q: 'Apakah proporsi halaman asli tetap terjaga?', a: 'Ya. Setiap halaman diperkecil dengan rasio aspek tetap dan diletakkan di tengah selnya, sehingga bisa ada ruang kosong di sekitarnya.' },
            { q: 'Apakah alat ini membuat buklet siap lipat?', a: 'Tidak. Halaman disusun berurutan dalam grid, tanpa penyesuaian urutan untuk dilipat dan dijilid.' },
            { q: 'Apakah teks di hasil masih bisa dipilih?', a: 'Ya, karena halaman disematkan sebagai halaman PDF, bukan diubah menjadi gambar.' },
            { q: 'Bagaimana bila jumlah halaman tidak habis dibagi N?', a: 'Lembar terakhir hanya terisi halaman yang tersisa, dan sel lainnya dibiarkan kosong.' },
        ],
        related: ['posterize', 'combine-single-page', 'organize', 'fix-dimensions'],
    },

    'combine-single-page': {
        title: 'Gabung Semua Halaman PDF Jadi Satu Halaman | Merah Putih',
        description:
            'Sambung seluruh halaman PDF secara vertikal menjadi satu halaman panjang yang bisa digulir. Atur jarak, warna latar, dan garis pemisah. Tanpa upload.',
        h1: 'Gabung Halaman PDF Menjadi Satu Halaman',
        intro:
            'Gabung Menjadi Satu Halaman menyambung semua halaman PDF dari atas ke bawah dalam satu halaman panjang yang bisa digulir. Cocok untuk membaca dokumen tanpa batas halaman atau menyimpan struk, tangkapan percakapan, dan tabel panjang. Proses berlangsung di browser, tanpa upload.',
        steps: [
            'Pilih berkas PDF yang ingin disambung.',
            'Isi Jarak Antarhalaman (dalam poin). Nilai bawaannya 18.',
            'Pilih Warna Latar dan centang Gambar garis pemisah antarhalaman bila ingin ada garis tipis di antara halaman.',
            'Tekan Gabung Halaman, lalu unduh berkas combined-page.pdf.',
        ],
        sections: [
            {
                heading: 'Bagaimana halaman disusun',
                body: 'Lebar halaman hasil mengikuti halaman terlebar di dokumen, dan tinggi totalnya adalah jumlah tinggi semua halaman ditambah jarak antarhalaman. Halaman yang lebih sempit diletakkan di tengah. Urutan halaman dari atas ke bawah sama persis dengan urutan di dokumen asli.',
            },
            {
                heading: 'Warna latar dan garis pemisah',
                body: 'Warna latar mengisi ruang kosong di sekitar halaman, termasuk celah di antara halaman. Garis pemisah berupa garis abu-abu tipis yang digambar di tengah celah tersebut dan tidak muncul setelah halaman terakhir. Jika jarak diisi 0, halaman menempel tanpa celah.',
            },
            {
                heading: 'Pertimbangan sebelum mencetak',
                body: 'Halaman yang dihasilkan bisa sangat panjang pada dokumen dengan banyak halaman. Sebagian aplikasi pembaca atau printer mungkin kesulitan membuka atau mencetaknya, jadi uji dulu pada dokumen kecil. Karena halaman asli disematkan, teks tetap bisa diseleksi. Bila Anda butuh sebaliknya, yaitu satu halaman besar dipecah, pakai alat Posterize.',
            },
        ],
        faq: [
            { q: 'Apakah isi halaman diubah menjadi gambar?', a: 'Tidak. Halaman asli disematkan ke halaman panjang, sehingga teks tetap berupa teks.' },
            { q: 'Satuan apa yang dipakai pada jarak antarhalaman?', a: 'Poin. Nilai bawaannya 18, dan Anda bisa mengisi 0 agar halaman menempel.' },
            { q: 'Bagaimana jika halaman memiliki lebar berbeda?', a: 'Lebar hasil mengikuti halaman terlebar, dan halaman yang lebih sempit diletakkan di tengah.' },
            { q: 'Mengapa PDF hasil sulit dibuka di beberapa aplikasi?', a: 'Halaman yang sangat panjang dapat melebihi batas yang nyaman bagi sebagian pembaca PDF atau printer. Coba kurangi jumlah halaman yang digabung.' },
            { q: 'Apakah berkas saya dikirim ke server?', a: 'Tidak. Semua halaman disusun di browser Anda.' },
        ],
        related: ['merge', 'n-up', 'split', 'fix-dimensions'],
    },

    posterize: {
        title: 'Posterize PDF: Cetak Poster dari Banyak Lembar | Merah Putih',
        description:
            'Bagi satu halaman PDF menjadi grid baris dan kolom untuk dicetak di beberapa lembar kertas lalu dirakit menjadi poster. Pratinjau grid tersedia.',
        h1: 'Posterize PDF: Cetak Poster Beberapa Lembar',
        intro:
            'Posterize memotong halaman PDF menjadi grid petak sesuai jumlah baris dan kolom, dan tiap petak dicetak pada satu lembar kertas. Setelah dicetak, lembar-lembar itu dirakit menjadi poster besar. Pratinjau menampilkan garis grid secara langsung, dan semua proses berjalan di browser Anda.',
        steps: [
            'Pilih berkas PDF, lalu telusuri pratinjau halaman dengan tombol panah.',
            'Isi Baris dan Kolom pada Tata Letak Grid. Garis putus-putus merah di pratinjau akan mengikuti angka Anda.',
            'Atur Ukuran Halaman (A4, Letter, Legal, A3, atau A5), Orientasi, Penskalaan Konten, Tumpang Tindih, dan Rentang Halaman bila perlu.',
            'Tekan Posterize PDF, lalu unduh berkas posterized.pdf.',
        ],
        sections: [
            {
                heading: 'Opsi penskalaan dan tumpang tindih',
                body: 'Mode Sesuaikan menjaga seluruh isi petak tetap utuh dan bisa menyisakan margin tambahan. Mode Penuhi (Potong) memenuhi seluruh lembar, tetapi sebagian tepi petak dapat terpotong. Kolom Tumpang Tindih menambah area pinggir yang berulang di petak berdekatan dengan satuan poin, inci, atau mm, agar lebih mudah disejajarkan saat dirakit. Cetak satu lembar uji dulu untuk memastikan tumpang tindihnya sesuai keinginan.',
            },
            {
                heading: 'Hasilnya berupa gambar',
                body: 'Halaman dirender menjadi gambar, dipotong per petak, lalu tiap petak disimpan sebagai halaman PDF. Akibatnya teks pada hasil tidak bisa diseleksi atau dicari, dan ukuran berkas bisa jauh lebih besar dari aslinya bila banyak halaman diproses. Gunakan kolom Rentang Halaman seperti 1-3, 5 agar hanya halaman yang diperlukan yang dijadikan poster.',
            },
            {
                heading: 'Tips merakit poster',
                body: 'Pastikan pengaturan cetak printer di 100 persen atau ukuran sebenarnya agar petak tidak diperkecil lagi. Susun lembar dari kiri ke kanan, baris demi baris, sesuai urutan halaman hasil. Gunakan gambar atau desain beresolusi cukup, karena pembesaran akan memperlihatkan detail yang buram.',
            },
        ],
        faq: [
            { q: 'Berapa banyak baris dan kolom yang bisa dipilih?', a: 'Anda mengetik angka bebas minimal 1 pada kolom Baris dan Kolom. Jumlah petak adalah baris dikali kolom, tiap petak menjadi satu halaman.' },
            { q: 'Mengapa teks pada hasil tidak bisa diseleksi?', a: 'Karena halaman dirender menjadi gambar sebelum dipotong. Simpan PDF asli bila Anda masih memerlukan teksnya.' },
            { q: 'Apakah saya bisa memproses halaman tertentu saja?', a: 'Bisa. Isi Rentang Halaman, misalnya 1-3, 5. Jika dikosongkan, semua halaman diproses.' },
            { q: 'Apa bedanya Sesuaikan dan Penuhi (Potong)?', a: 'Sesuaikan menjaga seluruh isi petak terlihat, mungkin dengan margin tambahan. Penuhi memenuhi lembar tetapi sebagian isi dapat terpotong.' },
            { q: 'Apakah berkas saya diunggah ke server?', a: 'Tidak. Rendering dan pemotongan dikerjakan di browser Anda.' },
        ],
        related: ['n-up', 'split-in-half', 'cropper', 'fix-dimensions'],
    },

    'compare-pdfs': {
        title: 'Bandingkan Dua PDF Secara Visual Online | Merah Putih',
        description:
            'Bandingkan PDF asli dan revisi dengan tampilan tumpuk, kedip, atau berdampingan dengan gulir tersinkron. Diproses di browser, tanpa upload.',
        h1: 'Bandingkan Dua PDF Secara Visual',
        intro:
            'Bandingkan PDF menampilkan dokumen asli dan revisi pada layar yang sama agar perbedaannya mudah dilihat mata. Anda bisa menumpuknya dengan transparansi, menjalankan mode kedip, atau menaruh keduanya berdampingan. Kedua berkas dibaca di browser Anda dan tidak diunggah.',
        steps: [
            'Pilih PDF Asli pada kotak pertama dan PDF Revisi pada kotak kedua.',
            'Setelah keduanya dimuat, gunakan tombol panah untuk berpindah halaman.',
            'Pilih tampilan Tumpuk atau Berdampingan. Pada Tumpuk, geser Transparansi atau tekan Kedip untuk bergantian menampilkan versi revisi.',
            'Pada Berdampingan, biarkan Sinkronkan Gulir aktif agar kedua dokumen bergulir bersamaan.',
        ],
        sections: [
            {
                heading: 'Tiga cara melihat perbedaan',
                body: 'Mode Tumpuk menempatkan revisi di atas dokumen asli, lalu geseran Transparansi mengatur seberapa jelas revisi terlihat. Tombol Kedip menyalakan dan mematikan revisi bergantian, sehingga bagian yang berpindah atau berubah tampak berkedip. Mode Berdampingan menampilkan dua halaman sejajar, dan Sinkronkan Gulir menjaga posisi gulir keduanya tetap seirama.',
            },
            {
                heading: 'Perbandingan bersifat visual',
                body: 'Alat ini tidak menghitung selisih teks dan tidak menandai perubahan secara otomatis. Anda yang menilai perbedaan dengan mata. Halaman dibandingkan berdasarkan nomor yang sama, jadi jika sebuah revisi menyisipkan halaman di tengah, halaman berikutnya akan bergeser dan tampak berbeda semua. Alat ini juga tidak menghasilkan berkas untuk diunduh.',
            },
            {
                heading: 'Contoh pemakaian',
                body: 'Periksa kontrak versi akhir terhadap draf sebelumnya, cocokkan gambar teknis revisi dengan aslinya, atau pastikan hasil kompresi tidak mengubah tata letak. Untuk gambar yang sama tetapi ukuran berbeda, tampilan disesuaikan ke lebar kotak sehingga proporsinya tetap terlihat. Berkas yang diproteksi password perlu dibuka kuncinya terlebih dahulu.',
            },
        ],
        faq: [
            { q: 'Apakah alat ini menandai perubahan teks secara otomatis?', a: 'Tidak. Perbandingan sepenuhnya visual. Anda menilai perbedaannya lewat tampilan tumpuk, kedip, atau berdampingan.' },
            { q: 'Apakah hasil perbandingan bisa diunduh?', a: 'Tidak. Alat ini hanya menampilkan kedua dokumen di layar dan tidak membuat berkas baru.' },
            { q: 'Apa fungsi tombol Kedip?', a: 'Tombol itu bergantian menyembunyikan dan menampilkan halaman revisi di atas dokumen asli, sehingga perubahan mudah terlihat.' },
            { q: 'Bagaimana jika jumlah halaman kedua PDF berbeda?', a: 'Navigasi mengikuti jumlah halaman terbanyak. Untuk dokumen yang lebih pendek, halaman terakhirnya terus ditampilkan.' },
            { q: 'Apakah berkas saya diunggah ke server?', a: 'Tidak. Kedua berkas dirender di browser Anda.' },
        ],
        related: ['merge', 'view-metadata', 'page-dimensions', 'compress'],
    },

    'remove-metadata': {
        title: 'Hapus Metadata PDF Online Gratis | Merah Putih',
        description:
            'Kosongkan judul, penulis, subjek, kata kunci, pembuat, dan produser dari PDF sebelum dibagikan. Diproses di browser tanpa upload ke server.',
        h1: 'Hapus Metadata PDF',
        intro:
            'Hapus Metadata membersihkan informasi pengenal yang tersimpan di dalam berkas PDF, seperti judul, nama penulis, dan aplikasi pembuatnya. Berguna sebelum Anda membagikan dokumen ke pihak luar. Proses dilakukan di browser Anda, jadi berkas tidak dikirim ke server.',
        steps: [
            'Pilih berkas PDF yang ingin dibersihkan.',
            'Tekan tombol Hapus Metadata & Unduh.',
            'Unduh berkas metadata-removed.pdf.',
            'Periksa hasilnya dengan alat Lihat Metadata untuk memastikan kolomnya sudah kosong.',
        ],
        sections: [
            {
                heading: 'Apa yang dibersihkan',
                body: 'Alat ini menghapus semua entri pada kamus informasi dokumen PDF, lalu mengosongkan Judul, Penulis, Subjek, Kata Kunci, Pembuat, dan Produser. Itulah kolom yang biasa terlihat pada jendela properti dokumen di pembaca PDF. Isi halaman seperti teks, gambar, dan anotasi tidak diubah.',
            },
            {
                heading: 'Batasan yang perlu Anda ketahui',
                body: 'Alat ini bekerja pada kamus informasi dokumen. Kami tidak menjanjikan bahwa semua jejak lain hilang, misalnya metadata XMP yang ditanam sebagian aplikasi, nama pada komentar, atau nama penulis yang tertulis di dalam isi halaman. Untuk dokumen sensitif, periksa hasilnya dan tinjau juga isi halaman secara manual.',
            },
            {
                heading: 'Kapan sebaiknya dipakai',
                body: 'Bersihkan metadata sebelum mengirim lamaran, laporan, atau dokumen publik agar nama komputer, penulis internal, dan judul draf tidak ikut terbawa. Jika Anda justru ingin mengisi atau memperbaiki metadata, gunakan alat Ubah Metadata. Untuk melihat apa saja isinya lebih dulu, pakai Lihat Metadata.',
            },
        ],
        faq: [
            { q: 'Metadata apa saja yang dihapus?', a: 'Seluruh entri kamus informasi dokumen, dan kolom judul, penulis, subjek, kata kunci, pembuat, serta produser dikosongkan.' },
            { q: 'Apakah isi halaman ikut berubah?', a: 'Tidak. Teks, gambar, dan tata letak halaman tetap sama. Berkas asli di perangkat Anda juga tidak ditimpa karena hasilnya diunduh sebagai berkas baru.' },
            { q: 'Apakah semua jejak identitas pasti hilang?', a: 'Tidak dijamin. Data seperti XMP, komentar, atau nama di dalam isi halaman tidak ditangani alat ini, jadi periksa hasilnya sebelum dibagikan.' },
            { q: 'Bagaimana cara memastikan metadata sudah bersih?', a: 'Buka hasil unduhan dengan alat Lihat Metadata atau lewat properti dokumen di pembaca PDF Anda.' },
            { q: 'Apakah berkas saya diunggah ke server?', a: 'Tidak. Pembersihan dilakukan sepenuhnya di browser Anda.' },
        ],
        related: ['view-metadata', 'edit-metadata', 'flatten', 'encrypt'],
    },

    'change-permissions': {
        title: 'Ubah Izin Akses & Password PDF Online | Merah Putih',
        description:
            'Buka kunci PDF lalu simpan ulang dengan password pengguna, password pemilik, dan izin cetak, salin, atau ubah yang baru. Diproses di browser.',
        h1: 'Ubah Izin Akses & Password PDF',
        intro:
            'Ubah Izin Akses membuka PDF dengan password saat ini, lalu menyimpannya kembali dengan password pengguna, password pemilik, dan pembatasan izin yang baru. Anda bisa melarang cetak, salin, atau ubah dokumen. Seluruh proses dilakukan di browser Anda, jadi berkas dan password tidak dikirim ke mana pun.',
        steps: [
            'Pilih berkas PDF. Jika berkas sudah dikunci, isi Password Saat Ini (untuk membuka kunci).',
            'Isi Password Pengguna Baru (opsional) bila dokumen harus dibuka dengan password, dan Password Pemilik Baru (opsional) untuk menegakkan izin.',
            'Pada Izinkan pengguna untuk, centang atau kosongkan opsi seperti mencetak, menyalin, mengubah, memberi anotasi, mengisi formulir, aksesibilitas, dan menyusun dokumen.',
            'Tekan Simpan Izin Akses Baru dan unduh berkas permissions-changed.',
        ],
        sections: [
            {
                heading: 'Password pengguna dan password pemilik',
                body: 'Password pengguna dibutuhkan untuk membuka dokumen. Password pemilik adalah kunci admin yang mengabaikan pembatasan izin. Bila Anda mengosongkan izin tertentu atau mengisi password pengguna, password pemilik wajib diisi. Jika kedua kolom password dikosongkan dan semua izin dicentang, hasilnya PDF tanpa perlindungan.',
            },
            {
                heading: 'Hasilnya berupa gambar',
                body: 'Setiap halaman dirender menjadi gambar berkualitas JPEG, lalu disusun ulang menjadi PDF terenkripsi AES-256. Konsekuensinya teks tidak lagi bisa diseleksi atau dicari, tautan dan kolom formulir tidak berfungsi, dan ukuran berkas dapat berubah. Simpan berkas asli bila Anda masih memerlukan teks yang dapat dicari.',
            },
            {
                heading: 'Izin bersifat anjuran bagi pembaca PDF',
                body: 'Pembatasan seperti larangan cetak atau salin ditegakkan oleh aplikasi pembaca, dan tidak semua aplikasi mematuhinya. Jangan mengandalkannya sebagai satu-satunya pengaman untuk data rahasia. Yang benar-benar menghalangi pembukaan berkas adalah password pengguna yang kuat, dan password itu tidak bisa dipulihkan bila hilang.',
            },
        ],
        faq: [
            { q: 'Apakah saya perlu tahu password lama?', a: 'Ya, bila berkas dikunci untuk dibuka. Isi pada Password Saat Ini. Salah memasukkan password akan memunculkan pesan Password Salah.' },
            { q: 'Mengapa teks di hasil tidak bisa diseleksi?', a: 'Karena tiap halaman diubah menjadi gambar sebelum dienkripsi. Teks pada gambar tidak dapat dipilih.' },
            { q: 'Apakah izin dijamin tidak bisa dilewati?', a: 'Tidak. Izin dibaca dan ditegakkan oleh aplikasi pembaca, dan tidak semua aplikasi mematuhinya. Anggap izin sebagai pembatas, bukan pengaman mutlak.' },
            { q: 'Kapan password pemilik wajib diisi?', a: 'Jika Anda mengisi password pengguna atau menonaktifkan salah satu izin, password pemilik harus diisi supaya pengaturan itu berlaku.' },
            { q: 'Apakah password saya dikirim ke server?', a: 'Tidak. Semua pemrosesan dan enkripsi dilakukan di browser Anda.' },
        ],
        related: ['encrypt', 'decrypt', 'remove-metadata', 'flatten'],
    },
};

export const contentEn: Record<string, ToolContent> = {
    'alternate-merge': {
        title: 'Alternate & Mix PDF Pages Online | Merah Putih',
        description:
            'Interleave pages from two or more PDFs: page 1 of A, page 1 of B, page 2 of A, and so on. Runs in your browser, so nothing is uploaded.',
        h1: 'Alternate & Mix PDF Pages',
        intro:
            'Alternate & Mix Pages takes one page from each document in turn and repeats until every page has been used. It is a quick fix when the front sides and back sides of a scan ended up in two separate files. Everything runs in your browser, so your files stay on your device.',
        steps: [
            'Choose two or more PDF files from your device.',
            'Drag the handle icon in the file list to set the mixing order. The top file is taken first in every round.',
            'Check the page count shown next to each file name.',
            'Press the Alternate & Mix PDF button and download alternated-mixed.pdf.',
        ],
        sections: [
            {
                heading: 'How the page order is built',
                body: 'The tool reads the documents in the order of your list. In round one it takes page 1 from each file, in round two page 2, and so on. When a document runs out of pages it is skipped and the rounds continue with whatever is left, so two files of different lengths can still be mixed.',
            },
            {
                heading: 'A common case: double-sided scans from a one-sided scanner',
                body: 'A scanner with a single-sided feeder often produces one file of all the fronts and another of all the backs. Mix them here to get front 1, back 1, front 2, back 2. If the backs were scanned from the last page to the first, reverse that file first with the Reverse Pages tool.',
            },
            {
                heading: 'Things to keep in mind',
                body: 'The tool does not pick individual pages, so every page of every file goes into the result. If you only need part of a file, extract those pages first with Extract Pages. Files that are damaged or locked with a password may fail to load, so unlock them beforehand.',
            },
        ],
        faq: [
            { q: 'Can I mix more than two files?', a: 'Yes. Choose two or more files, and the pickup order follows the order of the list. Drag a row to change it before you run the tool.' },
            { q: 'What if the files have different page counts?', a: 'A document that has run out of pages is skipped, and the remaining pages of the other files are added in order until nothing is left.' },
            { q: 'What is the minimum number of files?', a: 'Two. With a single file the tool shows a message asking for more files and creates nothing.' },
            { q: 'Are my files uploaded anywhere?', a: 'No. Pages are copied and reordered inside your browser, and the result is downloaded straight from your device.' },
            { q: 'How is this different from a normal merge?', a: 'A normal merge joins whole documents one after another. This tool takes a single page from each document in turn, so the pages end up interleaved.' },
        ],
        related: ['merge', 'reverse-pages', 'organize', 'extract-pages'],
    },

    'duplicate-organize': {
        title: 'Duplicate, Reorder & Delete PDF Pages | Merah Putih',
        description:
            'Rearrange PDF pages by dragging, duplicate any page with one click, or remove the ones you do not need. Free, and it runs in your browser.',
        h1: 'Duplicate & Organize PDF Pages',
        intro:
            'The Page Manager shows every page of your PDF as a thumbnail that you can drag, copy, or remove. When you are happy with the layout, it saves a new PDF in exactly that order. The work happens in your browser, so the document never leaves your device.',
        steps: [
            'Choose one PDF file and wait for the page previews to render.',
            'Drag a thumbnail to move that page to a new position.',
            'Click the green copy icon to duplicate a page, or the red cross icon to delete it.',
            'Press Save New PDF to download organized.pdf.',
        ],
        sections: [
            {
                heading: 'Duplicating a page in one click',
                body: 'Each time you press the copy icon, a duplicate appears right next to the original and the page numbers update. You can then drag the copy anywhere else. That is handy for repeating a divider sheet, a form that must be filled out several times, or a cover page that has to appear more than once.',
            },
            {
                heading: 'Reorder, duplicate, and delete on one screen',
                body: 'Unlike a tool that only sorts pages, you can drop pages and multiply others before saving. Nothing is applied until you press Save New PDF, and your original file on disk is never modified. The last remaining page cannot be deleted, because a PDF needs at least one page.',
            },
            {
                heading: 'Notes for large documents',
                body: 'Previews are rendered one by one on your device, so a PDF with hundreds of pages takes more time and memory, especially on a phone. If you only want to remove or extract pages, the Delete Pages or Extract Pages tools are simpler. A password-protected PDF has to be unlocked first.',
            },
        ],
        faq: [
            { q: 'Does a duplicated page double the file size?', a: 'Not necessarily. The final size depends on the page content and how the PDF stores shared resources such as images and fonts. Check the downloaded file, and use Compress PDF if you need it smaller.' },
            { q: 'Is my original file changed?', a: 'No. The tool writes a new file called organized.pdf and leaves your original untouched.' },
            { q: 'Can I delete every page?', a: 'No. The last remaining page cannot be removed, and a warning message appears if you try.' },
            { q: 'Is there an undo button?', a: 'There is none. If you make a mistake, reload the file to return to the original order.' },
            { q: 'How is this different from the regular page organizer?', a: 'This version adds a button that duplicates a page. Dragging and deleting pages work as they do there.' },
        ],
        related: ['organize', 'delete-pages', 'extract-pages', 'merge'],
    },

    'split-in-half': {
        title: 'Split PDF Pages in Half Online | Merah Putih',
        description:
            'Cut every PDF page into two halves, left and right or top and bottom. Ideal for scans that capture two pages on one sheet. No upload needed.',
        h1: 'Split PDF Pages in Half',
        intro:
            'This tool turns each page of a PDF into two separate pages, cut down the middle either vertically or horizontally. It is most useful for scans of books or magazines that show a two-page spread as one image. Everything runs in your browser and nothing is sent anywhere.',
        steps: [
            'Choose the PDF whose pages you want to split.',
            'Under Choose Split Type, pick Split Vertically (left and right halves) or Split Horizontally (top and bottom halves).',
            'Press the Split PDF button and wait while every page is processed.',
            'Download split-half.pdf, which has twice as many pages as the original.',
        ],
        sections: [
            {
                heading: 'Two ways to cut',
                body: 'A vertical split cuts along the centre line from top to bottom, so the left half becomes the first page and the right half the second. A horizontal split cuts across the middle, giving the top half first and then the bottom half. Every original page always yields exactly two new pages, so a 10-page file becomes 20 pages.',
            },
            {
                heading: 'When it helps',
                body: 'A flatbed scanner often captures both pages of an open book as one landscape image. A vertical split turns each book page back into its own page that is easier to read on a phone and to print. A horizontal split helps when two slides or two coupons were printed stacked on one sheet.',
            },
            {
                heading: 'Limits to know about',
                body: 'The cut is always exactly in the middle, and there is no setting to move the cut line. The tool narrows the visible area of each page rather than stripping out the rest of the content, so the file does not necessarily get smaller. If you need a freehand crop, use the Crop PDF tool instead.',
            },
        ],
        faq: [
            { q: 'Can I move the cut line away from the centre?', a: 'No. The split is made exactly at the middle of the page, either vertically or horizontally.' },
            { q: 'How many pages will the result have?', a: 'Twice the original count, because each page produces two new pages.' },
            { q: 'Can I still select text in the result?', a: 'The tool does not turn pages into images, so any real text in the original stays. A scan that is only an image will of course remain an image.' },
            { q: 'Will the file get smaller?', a: 'Not necessarily. Each resulting page still carries the original page content with only its visible area reduced. Use Compress PDF if size matters.' },
            { q: 'Is this the same as Split PDF?', a: 'No. Split PDF pulls whole pages out of a document, while this tool cuts the inside of every page into two halves.' },
        ],
        related: ['split', 'cropper', 'rotate', 'extract-pages'],
    },

    'add-blank-page': {
        title: 'Insert a Blank Page into a PDF Online | Merah Putih',
        description:
            'Add an empty page at the start, middle, or end of a PDF by choosing a page number. Free, and processed in your browser without any upload.',
        h1: 'Insert a Blank Page into a PDF',
        intro:
            'Blank Page inserts one clean white page at the position you choose inside a PDF. Use it to leave room for notes, to separate chapters, or to adjust the page count before double-sided printing. The work is done in your browser, so nothing is uploaded.',
        steps: [
            'Choose your PDF file. The total page count appears on screen.',
            'Fill in the field "Insert blank page after page number" with a number. Enter 0 to add the page at the very start.',
            'Press Add Page & Download.',
            'Download page-added.pdf and check where the blank page landed.',
        ],
        sections: [
            {
                heading: 'How the position works',
                body: 'The number you type means the blank page goes after that page. A 0 puts it at the very front, a 3 puts it between pages 3 and 4, and a number equal to the total page count puts it at the very end. Anything outside the range from 0 to the total is rejected with a warning.',
            },
            {
                heading: 'Size of the blank page',
                body: 'The new page is created at the same size as the first page of your document. If your file mixes page sizes or orientations, the blank page still follows the first page. In that case, check the result and fix sizes with the Standardize Page Size tool if needed.',
            },
            {
                heading: 'One page per run',
                body: 'Each run inserts a single blank page. For several blank pages, run the tool again on the file you just downloaded. The output is a new document assembled from copies of your pages, so document-level extras such as interactive bookmarks are not guaranteed to carry over.',
            },
        ],
        faq: [
            { q: 'How do I add a blank page at the very beginning?', a: 'Enter 0 in the page number field and press Add Page & Download.' },
            { q: 'How do I add one at the very end?', a: 'Enter the same number as the total page count shown on screen.' },
            { q: 'Can I add several blank pages at once?', a: 'Not in one run. The tool inserts one page each time, so repeat it with the output file if you need more.' },
            { q: 'Does the blank page match my document size?', a: 'Yes. Its dimensions are copied from the first page of your PDF.' },
            { q: 'Is my file sent to a server?', a: 'No. The page is inserted in your browser and the result downloads directly from your device.' },
        ],
        related: ['delete-pages', 'organize', 'duplicate-organize', 'add-page-numbers'],
    },

    'reverse-pages': {
        title: 'Reverse PDF Page Order Online | Merah Putih',
        description:
            'Flip the order of every page in a PDF so the last page comes first. Handy for scans that came out backwards. Free and runs in your browser.',
        h1: 'Reverse PDF Page Order',
        intro:
            'Reverse Pages rearranges a whole document from back to front, so the final page becomes page one. It is a quick fix when a scan came out in the wrong order. The tool runs entirely in your browser and never uploads your file.',
        steps: [
            'Choose the PDF whose order you want to flip.',
            'Press the Reverse Order & Download button.',
            'Wait for processing to finish, then download reversed.pdf.',
            'Open the result and confirm that page one now shows the last page of the original.',
        ],
        sections: [
            {
                heading: 'What actually happens',
                body: 'The tool creates a new document and copies every page into it in reverse order. A document of 8 pages ends up ordered 8, 7, 6, down to 1. The content and direction of each page are untouched; only its position in the document changes.',
            },
            {
                heading: 'Good moments to use it',
                body: 'Sheet feeders sometimes pull paper from the bottom of the stack, so the last page is scanned first. It also prepares the back sides of a double-sided scan: reverse the back-side file first, then interleave it with the front-side file using Alternate & Mix Pages.',
            },
            {
                heading: 'What it does not do',
                body: 'Page content is not rotated or mirrored, so text stays readable as before. It also cannot reverse only some of the pages. For a custom order, such as moving a single page to the middle, use the Organize tool instead.',
            },
        ],
        faq: [
            { q: 'Does the text inside each page get flipped too?', a: 'No. Only the order of the pages is reversed. Each page keeps its original direction.' },
            { q: 'Can I reverse just part of the document?', a: 'No, the tool reverses the whole file. Use Organize for any other ordering.' },
            { q: 'Is my file uploaded to a server?', a: 'No. Reordering happens in your browser.' },
            { q: 'Does it reduce page quality?', a: 'No. Pages are copied as they are into the new document and are not rendered to images.' },
            { q: 'What if my PDF is password-protected?', a: 'A protected file is rejected. Unlock it first with the Unlock PDF tool, then try again.' },
        ],
        related: ['organize', 'alternate-merge', 'rotate', 'duplicate-organize'],
    },

    'n-up': {
        title: 'N-Up PDF: Multiple Pages per Sheet | Merah Putih',
        description:
            'Place 2, 4, 9, or 16 PDF pages on one sheet to save paper or make a contact sheet. Choose paper size, orientation, margins, and borders.',
        h1: 'N-Up PDF: Multiple Pages per Sheet',
        intro:
            'N-Up Page Layout places several PDF pages on a single sheet of paper in a grid. It suits printing lecture slides on fewer sheets or building a quick overview of a long document. Everything runs inside your browser, with no upload.',
        steps: [
            'Choose the PDF you want to arrange.',
            'Under Pages per Sheet, pick 2-Up, 4-Up (2x2), 9-Up (3x3), or 16-Up (4x4).',
            'Set the Output Page Size (Letter, Legal, Tabloid, A4, or A3) and Output Orientation. Tick Add Margins & Spacing Between Pages or Draw a Border Around Each Page if you want them.',
            'Press Create N-Up PDF and download the result.',
        ],
        sections: [
            {
                heading: 'How the grid and orientation are decided',
                body: 'The 2-Up option puts two pages side by side, while 4, 9, and 16 make 2x2, 3x3, and 4x4 grids. With orientation on Auto, the sheet turns landscape only when the first page of your document is landscape and the grid is wider than it is tall; otherwise the sheet is portrait. You can also force Portrait or Landscape yourself.',
            },
            {
                heading: 'Margins, spacing, and borders',
                body: 'With the margin option ticked, the sheet gets an empty edge and a small gap between pages. Without it, pages are packed out to the edges. The optional border draws a thin line around each page in the colour you choose, which keeps page edges visible on paper.',
            },
            {
                heading: 'Readability once printed',
                body: 'Each page is scaled down proportionally to fit its cell and centred in it. That means 9-Up and 16-Up produce very small text, so test-print before committing to a large job. Pages are not converted to images, so text in the result remains real text. The tool lays pages out in reading order and does not reorder them for folded booklets.',
            },
        ],
        faq: [
            { q: 'Which layouts are available?', a: 'You can choose 2-Up, 4-Up (2x2), 9-Up (3x3), or 16-Up (4x4). A custom number of pages per sheet is not offered.' },
            { q: 'Are the original page proportions kept?', a: 'Yes. Each page is scaled with its aspect ratio unchanged and centred in its cell, so there may be some empty space around it.' },
            { q: 'Does this make a ready-to-fold booklet?', a: 'No. Pages are placed in sequence in the grid, without the reordering that folded and stapled booklets need.' },
            { q: 'Can I still select text in the output?', a: 'Yes, because pages are embedded as PDF pages rather than turned into pictures.' },
            { q: 'What if the page count does not divide evenly?', a: 'The last sheet only holds the leftover pages and the remaining cells stay empty.' },
        ],
        related: ['posterize', 'combine-single-page', 'organize', 'fix-dimensions'],
    },

    'combine-single-page': {
        title: 'Combine PDF Pages into One Long Page | Merah Putih',
        description:
            'Stack every page of a PDF vertically into one long scrollable page. Set spacing, background colour, and divider lines. No upload required.',
        h1: 'Combine PDF Pages into One Page',
        intro:
            'Combine to Single Page joins every page of a PDF from top to bottom into one long page you can scroll. It works well for reading without page breaks, or for keeping receipts, chat captures, and long tables together. Processing happens in your browser, with no upload.',
        steps: [
            'Choose the PDF you want to stitch together.',
            'Set the Page Spacing (in points). The default is 18.',
            'Pick a Background Colour, and tick the divider line option if you want a thin line between pages.',
            'Press Combine Pages and download combined-page.pdf.',
        ],
        sections: [
            {
                heading: 'How the pages are stacked',
                body: 'The width of the result matches the widest page in the document, and its height is the sum of all page heights plus the spacing between them. Narrower pages are centred. Pages run from top to bottom in exactly the same order as the original document.',
            },
            {
                heading: 'Background colour and divider lines',
                body: 'The background colour fills any empty space around the pages, including the gaps between them. The divider is a thin light-grey line drawn in the middle of each gap, and it is not drawn after the last page. If you set the spacing to 0, the pages touch with no gap.',
            },
            {
                heading: 'Think about this before printing',
                body: 'A document with many pages produces a very tall page. Some PDF viewers or printers may struggle to open or print it, so try it on a small file first. Because the original pages are embedded, their text stays selectable. If you need the opposite, one big page cut into several sheets, use the Posterize tool.',
            },
        ],
        faq: [
            { q: 'Are the pages turned into images?', a: 'No. The original pages are embedded in the long page, so text remains text.' },
            { q: 'What unit does the spacing use?', a: 'Points. The default is 18, and you can enter 0 to make pages touch.' },
            { q: 'What happens if the pages have different widths?', a: 'The result takes the width of the widest page, and narrower pages sit in the centre.' },
            { q: 'Why does the result open slowly in some apps?', a: 'A very tall page can exceed what some PDF readers or printers handle comfortably. Try combining fewer pages.' },
            { q: 'Is my file sent to a server?', a: 'No. All the pages are assembled in your browser.' },
        ],
        related: ['merge', 'n-up', 'split', 'fix-dimensions'],
    },

    posterize: {
        title: 'Posterize PDF: Print a Poster on Many Sheets | Merah Putih',
        description:
            'Cut one PDF page into a grid of rows and columns, print each tile on its own sheet, and assemble a large poster. Live grid preview included.',
        h1: 'Posterize PDF: Print a Poster on Multiple Sheets',
        intro:
            'Posterize cuts a PDF page into a grid of tiles based on the rows and columns you choose, and each tile fills one sheet of paper. Once printed, the sheets can be assembled into a large poster. A live preview draws the grid on your page, and the whole job runs in your browser.',
        steps: [
            'Choose a PDF file, then flip through the preview with the arrow buttons.',
            'Enter the Rows and Columns under Grid Layout. The dashed red lines in the preview follow your numbers.',
            'Set the Page Size (A4, Letter, Legal, A3, or A5), Orientation, Content Scaling, Overlap, and Page Range if you need them.',
            'Press Posterize PDF and download posterized.pdf.',
        ],
        sections: [
            {
                heading: 'Scaling and overlap options',
                body: 'Fit keeps the whole tile visible and may leave extra margin. Fill (Crop) covers the entire sheet, but part of a tile edge can be cut off. The Overlap field repeats a strip along the edges of neighbouring tiles, in points, inches, or millimetres, which makes the sheets easier to line up. Print one test sheet first to confirm the overlap looks the way you want.',
            },
            {
                heading: 'The result is made of images',
                body: 'Each page is rendered to an image, cut into tiles, and every tile is saved as a PDF page. As a result, text in the output cannot be selected or searched, and the file can be much larger than the original when many pages are processed. Use the Page Range field, for example 1-3, 5, to turn only the pages you need into posters.',
            },
            {
                heading: 'Tips for assembling the poster',
                body: 'Set your printer to 100 percent or actual size so the tiles are not shrunk a second time. Lay the sheets out from left to right, row by row, in the order of the result pages. Start from artwork with enough resolution, because enlarging reveals blurry detail.',
            },
        ],
        faq: [
            { q: 'How many rows and columns can I choose?', a: 'You type any whole number of at least 1 into Rows and Columns. The number of tiles is rows times columns, and each tile becomes one page.' },
            { q: 'Why can I not select text in the result?', a: 'Because each page is rendered to an image before it is cut into tiles. Keep the original PDF if you still need the text.' },
            { q: 'Can I process only certain pages?', a: 'Yes. Fill in Page Range, for example 1-3, 5. Leave it empty to process every page.' },
            { q: 'What is the difference between Fit and Fill (Crop)?', a: 'Fit keeps every part of a tile visible, possibly with extra margin. Fill covers the sheet completely, but some content may be cropped.' },
            { q: 'Is my file uploaded to a server?', a: 'No. Rendering and tiling both happen inside your browser.' },
        ],
        related: ['n-up', 'split-in-half', 'cropper', 'fix-dimensions'],
    },

    'compare-pdfs': {
        title: 'Compare Two PDFs Visually Online | Merah Putih',
        description:
            'Compare an original and a revised PDF with overlay, flicker, or side-by-side views and synced scrolling. Runs in your browser with no upload.',
        h1: 'Compare Two PDFs Visually',
        intro:
            'Compare PDFs shows an original and a revised document on the same screen so the differences are easy to spot by eye. You can lay one over the other with adjustable transparency, flicker between them, or view them side by side. Both files are read in your browser and never uploaded.',
        steps: [
            'Choose the Original PDF in the first box and the Revised PDF in the second box.',
            'Once both are loaded, use the arrow buttons to move between pages.',
            'Pick the Overlay or Side by Side view. In Overlay, drag the Opacity slider or press Flicker to alternate the revised version.',
            'In Side by Side, leave Sync Scroll on so both documents scroll together.',
        ],
        sections: [
            {
                heading: 'Three ways to spot a difference',
                body: 'Overlay places the revision on top of the original, and the opacity slider controls how strongly it shows through. Flicker toggles the revision on and off, so anything that moved or changed appears to blink. Side by Side shows two pages in parallel, and Sync Scroll keeps both panels moving together.',
            },
            {
                heading: 'The comparison is visual only',
                body: 'The tool does not calculate a text diff and does not mark changes automatically; you judge the differences with your own eyes. Pages are matched by page number, so if a revision inserts a page in the middle, every later page will look different. The tool also does not produce a file to download.',
            },
            {
                heading: 'Where it helps',
                body: 'Check a final contract against an earlier draft, match a revised technical drawing against the original, or confirm that compression did not alter the layout. Pages are fitted to the width of the viewing box so proportions stay visible. Password-protected files need to be unlocked first.',
            },
        ],
        faq: [
            { q: 'Does it highlight text changes automatically?', a: 'No. The comparison is purely visual. You spot differences through the overlay, flicker, or side-by-side views.' },
            { q: 'Can I download the comparison?', a: 'No. The tool only displays both documents on screen and does not create a new file.' },
            { q: 'What does the Flicker button do?', a: 'It alternately hides and shows the revised page over the original so that changes stand out.' },
            { q: 'What if the two PDFs have different page counts?', a: 'Navigation follows the longer document. For the shorter one, its last page stays on screen.' },
            { q: 'Are my files uploaded to a server?', a: 'No. Both files are rendered in your browser.' },
        ],
        related: ['merge', 'view-metadata', 'page-dimensions', 'compress'],
    },

    'remove-metadata': {
        title: 'Remove PDF Metadata Online, Free | Merah Putih',
        description:
            'Empty the title, author, subject, keywords, creator, and producer fields of a PDF before sharing it. Runs in your browser with no upload.',
        h1: 'Remove PDF Metadata',
        intro:
            'Remove Metadata clears the identifying details stored inside a PDF, such as its title, author name, and the software that created it. It is useful before you share a file with people outside your organisation. Processing happens in your browser, so the file is not sent to a server.',
        steps: [
            'Choose the PDF you want to clean.',
            'Press the Remove Metadata & Download button.',
            'Download metadata-removed.pdf.',
            'Check the result with the View Metadata tool to confirm the fields are empty.',
        ],
        sections: [
            {
                heading: 'What gets cleared',
                body: 'The tool deletes every entry in the document information dictionary of the PDF and then blanks the Title, Author, Subject, Keywords, Creator, and Producer fields. Those are the fields you normally see in the document properties window of a PDF reader. Page content such as text, images, and annotations is left as it is.',
            },
            {
                heading: 'Limits you should know about',
                body: 'The tool works on the document information dictionary. We do not promise that every other trace disappears, for example XMP metadata embedded by some applications, names inside comments, or an author name typed into the page content itself. For sensitive documents, inspect the output and review the page content manually as well.',
            },
            {
                heading: 'When to use it',
                body: 'Clean the metadata before sending an application, a report, or a public document so that computer names, internal authors, and draft titles do not travel with it. If you would rather fill in or correct metadata, use Edit Metadata. To see what a file currently contains, start with View Metadata.',
            },
        ],
        faq: [
            { q: 'Which metadata is removed?', a: 'Every entry in the document information dictionary, and the title, author, subject, keywords, creator, and producer fields are emptied.' },
            { q: 'Does the page content change?', a: 'No. Text, images, and layout stay the same.' },
            { q: 'Is every trace of identity guaranteed to be gone?', a: 'No. Items such as XMP data, comments, or names inside the page content are not handled by this tool, so check the result before sharing.' },
            { q: 'How can I confirm the metadata is clean?', a: 'Open the downloaded file in the View Metadata tool, or check the document properties in your PDF reader.' },
            { q: 'Is my file uploaded?', a: 'No. The cleaning happens entirely in your browser.' },
        ],
        related: ['view-metadata', 'edit-metadata', 'flatten', 'encrypt'],
    },

    'change-permissions': {
        title: 'Change PDF Permissions & Passwords Online | Merah Putih',
        description:
            'Unlock a PDF and save it again with new user and owner passwords and new print, copy, and edit permissions. Runs in your browser, no upload.',
        h1: 'Change PDF Permissions & Passwords',
        intro:
            'Change Permissions opens a PDF with its current password, then saves it again with a new user password, a new owner password, and new restrictions. You can switch off printing, copying, or editing. Everything runs in your browser, so neither the file nor the passwords are sent anywhere.',
        steps: [
            'Choose the PDF. If it is locked, type the Current Password (to unlock).',
            'Fill in New User Password (optional) if the file should require a password to open, and New Owner Password (optional) to enforce the permissions.',
            'Under Allow users to, tick or untick printing, copying, modifying, annotating, filling forms, accessibility, and document assembly.',
            'Press Save New Permissions and download the file named permissions-changed.',
        ],
        sections: [
            {
                heading: 'User password versus owner password',
                body: 'The user password is needed to open the document. The owner password is the admin key that overrides the permission restrictions. If you untick any permission or set a user password, the owner password must be filled in. If both password fields stay empty and every permission is ticked, the result is an unprotected PDF.',
            },
            {
                heading: 'The output is made of images',
                body: 'Each page is rendered to a JPEG-quality image and then rebuilt into an AES-256 encrypted PDF. This means text can no longer be selected or searched, links and form fields stop working, and the file size can change. Keep your original if you still need searchable text.',
            },
            {
                heading: 'Permissions rely on the PDF reader',
                body: 'Restrictions such as no printing or no copying are enforced by the reader application, and not every application honours them. Do not treat them as the only safeguard for confidential data. What actually keeps a file closed is a strong user password, and that password cannot be recovered if you lose it.',
            },
        ],
        faq: [
            { q: 'Do I need to know the old password?', a: 'Yes, if the file requires a password to open. Enter it in Current Password. A wrong password shows a Wrong Password message.' },
            { q: 'Why can I not select text in the result?', a: 'Each page is turned into an image before encryption, and text inside an image cannot be selected.' },
            { q: 'Are the permissions guaranteed to hold?', a: 'No. Readers read and apply them, and not all of them comply. Think of permissions as a barrier, not an absolute lock.' },
            { q: 'When is the owner password required?', a: 'If you set a user password or switch off any permission, the owner password must be filled in so the settings take effect.' },
            { q: 'Are my passwords sent to a server?', a: 'No. All processing and encryption happens in your browser.' },
        ],
        related: ['encrypt', 'decrypt', 'remove-metadata', 'flatten'],
    },
};
