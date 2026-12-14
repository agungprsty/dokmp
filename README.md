# Dokumen Merah Putih

> Berbasis [BentoPDF](https://github.com/alam00000/bentopdf) (Apache 2.0). Proyek independen, tidak berafiliasi dengan instansi pemerintah mana pun.

**Dokumen Merah Putih (DOKMP)** adalah toolkit PDF yang mengutamakan privasi: 57 alat untuk menggabung, memisah, mengompres, menandatangani, OCR, dan mengonversi PDF, semuanya berjalan **100% di browser**. Berkas tidak pernah diunggah ke server.

Situs ini adalah situs statis (Astro) dengan satu halaman per alat dalam dua bahasa, Indonesia (`/id/`) dan Inggris (`/en/`).

---

## ✨ Mengapa Dokumen Merah Putih?

-   **Privasi nomor satu**: seluruh pemrosesan terjadi di browser. Berkas Anda tidak pernah meninggalkan perangkat.
-   **Tanpa batas**: tanpa akun, tanpa kuota, tanpa watermark.
-   **Cepat dan ringan**: halaman hanya memuat kode alat yang sedang dipakai (JS awal ±150 kB per halaman alat).
-   **Gratis digunakan**: seluruh fitur dapat dipakai tanpa biaya.

Daftar lengkap alat ada di [`src/tools/catalogue.ts`](src/tools/catalogue.ts): Kelola, Edit, Konversi, Optimasi, dan Keamanan.

---

## 🚀 Memulai

### Prasyarat
-   [Node.js](https://nodejs.org/) 22 atau lebih baru
-   [pnpm](https://pnpm.io/) (versi dikunci di `package.json` lewat `packageManager`; aktifkan dengan `corepack enable`)
-   [Docker](https://www.docker.com/) (opsional, untuk menjalankan hasil build lewat nginx)

### Pengembangan

```bash
pnpm install
pnpm dev          # http://localhost:4321  (halaman: /id/ dan /en/)
```

| Perintah | Fungsi |
|---|---|
| `pnpm dev` | Server pengembangan Astro |
| `pnpm build` | Build statis ke `dist/` |
| `pnpm preview` | Menyajikan `dist/` |
| `pnpm check` | `astro check` (tipe dan templat) |
| `pnpm test:run` | Seluruh tes Vitest sekali jalan |
| `pnpm check:i18n` | Setelah `pnpm build`: hreflang timbal balik, sitemap = halaman build, tidak ada teks Indonesia di `/en/` |

Sebelum PR, jalankan `pnpm check && pnpm test:run && pnpm build && pnpm check:i18n`.

### Variabel lingkungan

| Nama | Fungsi |
|---|---|
| `SITE_URL` | Origin publik (mis. `https://contoh.id`). Dipakai untuk canonical, `hreflang`, sitemap, dan `robots.txt`. Bawaan `http://localhost:4321`; **wajib diisi saat build produksi**. |

### Docker

```bash
SITE_URL=https://contoh.id docker compose up --build -d   # http://localhost:3000
```

`Dockerfile` membangun situs lalu menyajikannya dengan nginx (`nginx.conf` menyertakan redirect 301 dari URL lama dan halaman 404). Jika memakai Cloudflare Pages atau Netlify, gunakan `pnpm build` dan unggah `dist/`; `public/_redirects` dan `public/_headers` sudah disiapkan.

---

## 🧱 Struktur proyek

```text
src/
  pages/            id/ dan en/: beranda, [slug].astro (satu halaman per alat), halaman statis; 404, sitemap.xml, robots.txt
  layouts/Base.astro  <head>: canonical, hreflang, Open Graph, JSON-LD
  components/       Header, Footer, ToolCard, ToolWorkspace, HomePage, ToolPage, StaticPage
  tools/
    catalogue.ts    data mentah alat (id, nama, ikon, kategori)
    registry.ts     SUMBER KEBENARAN: slug per bahasa, LIVE_TOOLS, helper URL/lokalisasi
  i18n/
    id.ts, en.ts          kamus UI
    tools-id.ts, tools-en.ts, content-w2-*.ts   konten SEO per alat
    tool-meta-en.ts       nama/subjudul alat dalam bahasa Inggris
    messages-en.ts        terjemahan string `t()` (hanya dimuat di /en/)
    runtime.ts            fungsi t() bergaya gettext
  js/
    toolTemplates.ts      HTML templat tiap alat (murni, tanpa document/window)
    logic/                logika tiap alat, dimuat lazy lewat logic/index.ts
    handlers/, ui.ts, main.ts, tool-page.ts   kode klien
  tests/            Vitest
public/             favicon, _headers, _redirects
```

Aturan penting: berkas yang diimpor Astro saat build (`tools/`, `i18n/`, `toolTemplates.ts`) harus aman dijalankan di Node: **tanpa `document`/`window`**.

---

## ➕ Menambah alat baru

1.  **Katalog**: tambahkan `{ id, name, icon, subtitle }` ke kategori yang sesuai di `src/tools/catalogue.ts`. Ikon `lucide` yang baru juga harus didaftarkan di `src/js/lib/icons.ts` (tes `icons.test.ts` akan mengingatkan).
2.  **Templat**: tambahkan fungsi templat `'id-alat': () => ...` (template literal) di `src/js/toolTemplates.ts`. Bungkus semua teks yang terlihat dengan `t('teks Indonesia')`. Pertahankan `id` elemen karena logika memakai `getElementById`.
3.  **Logika**: buat `src/js/logic/<id-alat>.ts` yang mengekspor fungsi `process` (dan opsional `setup`), lalu daftarkan loader dinamis di `src/js/logic/index.ts`. Jika alat memerlukan alur unggah khusus, lihat `src/js/config/pdf-tools.ts` dan `handlers/fileHandler.ts`.
4.  **Slug**: tambahkan di `SLUGS` pada `src/tools/registry.ts` (`id` dan `en`). **Jangan ubah slug setelah rilis.** Alat otomatis ikut `LIVE_TOOLS`, halaman, kartu beranda, sitemap, dan hreflang.
5.  **Konten SEO**: tambahkan entri `ToolContent` Indonesia dan Inggris (≥300 kata unik, 3–5 langkah, 4–6 FAQ) di `src/i18n/tools-id.ts` / `tools-en.ts` (atau berkas `content-w2-*.ts`), dan nama/subjudul Inggris di `tool-meta-en.ts`.
6.  **Terjemahan UI**: tambahkan setiap string `t('...')` baru ke `src/i18n/messages-en.ts`.
7.  **Verifikasi**: `pnpm test:run` (tes cakupan terjemahan, kebocoran teks Indonesia, dan checklist SEO akan menunjukkan apa yang kurang), lalu `pnpm build && pnpm check:i18n`. Coba alatnya dengan berkas nyata di kedua bahasa.

Menambah bahasa baru: duplikasi `en.ts`, `tool-meta-en.ts`, `tools-en.ts`, dan `messages-en.ts` untuk bahasa tersebut, lalu tambahkan locale di `astro.config.mjs` dan `src/tools/registry.ts`.

---

## 🛠️ Tech Stack

-   **[Astro](https://astro.build/)** (`output: 'static'`, i18n): HTML statis per halaman.
-   **TypeScript** dan **Tailwind CSS v4**.
-   **pdf-lib**, **pdf.js**, **PDFKit**, **Tesseract.js** dan pustaka lain, semuanya dimuat per alat (code splitting).
-   **Vitest** untuk tes.

---

## Ucapan Terima Kasih

Proyek ini tidak mungkin ada tanpa pustaka sumber terbuka berikut:

- **[pdf-lib](https://pdf-lib.js.org/)**: manipulasi PDF di sisi klien.
- **[PDF.js](https://mozilla.github.io/pdf.js/)**: mesin render PDF di browser.
- **[PDFKit](https://pdfkit.org/)**: pembuatan dan enkripsi PDF.
- **[EmbedPDF](https://github.com/embedpdf/embed-pdf-viewer)**: penyunting PDF tertanam.
- **[Cropper.js](https://fengyuanchen.github.io/cropperjs/)**: pemotongan gambar.
- **[Astro](https://astro.build/)** dan **[Vite](https://vitejs.dev/)**: kerangka dan perkakas build.
- **[Tailwind CSS](https://tailwindcss.com/)**: gaya antarmuka.

## 📜 Lisensi

Apache 2.0. Lihat berkas [LICENSE](LICENSE).
