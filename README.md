# Website SMAN 12 GALAXY

Website statis (HTML, CSS, JavaScript) tanpa proses build. Siap dipasang di **GitHub Pages** dan **Vercel**.

## Isi folder

| Berkas / folder | Fungsi |
|---|---|
| `index.html` | Halaman utama (teks dan struktur) |
| `css/style.css` | Semua tampilan (warna, animasi, tampilan HP) |
| `js/script.js` | Semua fungsi (efek, slider, galeri, menu, mode gelap, layar pembuka) |
| `images/` | Foto, logo, ikon, dan gambar pratinjau media sosial |
| `404.html` | Halaman "tidak ditemukan" |
| `favicon.ico`, `manifest.webmanifest` | Ikon tab browser dan ikon aplikasi di HP |
| `robots.txt`, `sitemap.xml` | Untuk Google |
| `vercel.json` | Pengaturan Vercel (header keamanan dan cache) |
| `.nojekyll` | Agar GitHub Pages menyajikan berkas apa adanya |

---

## LANGKAH 1 (wajib) — Ganti alamat domain

Beberapa berkas memuat tulisan `GANTI-DENGAN-DOMAIN-ANDA`. Tulisan ini harus diganti dengan alamat website Anda **setelah Anda tahu alamatnya**, supaya pratinjau saat link dibagikan (WhatsApp, Facebook) dan Google bekerja benar.

Berkas yang terkait: `index.html`, `robots.txt`, `sitemap.xml`.

Cara di Sublime Text: tekan **Ctrl+Shift+F** (Find in Files), lalu:

- **Find:** `GANTI-DENGAN-DOMAIN-ANDA`
- **Replace:** alamat Anda **tanpa** `https://` dan **tanpa** garis miring di akhir
- Klik **Replace**

Contoh isi Replace:

| Dipasang di | Isi Replace |
|---|---|
| Domain sendiri | `sman12galaxy.sch.id` |
| Vercel | `nama-proyek.vercel.app` |
| GitHub Pages (situs proyek) | `username.github.io/nama-repo` |
| GitHub Pages (repo bernama `username.github.io`) | `username.github.io` |

> Jika alamat belum diketahui, deploy dulu, catat alamatnya, ganti tulisan di atas, lalu unggah ulang berkas yang berubah.

---

## LANGKAH 2 — Unggah ke GitHub

1. Buat akun di https://github.com lalu klik **New repository**. Beri nama, misalnya `sman12galaxy`. Pilih **Public**.
2. Cara termudah (tanpa Git): klik **uploading an existing file**, lalu seret **isi** folder `sman12galaxy` (bukan folder luarnya) ke halaman itu. Pastikan `index.html` berada di tingkat paling atas repositori. Klik **Commit changes**.
   - Berkas yang namanya diawali titik (`.nojekyll`, `.gitignore`) kadang tidak ikut terseret dari Windows. Tidak apa-apa jika `.gitignore` tertinggal, tetapi usahakan `.nojekyll` ikut.
3. Cara dengan Git (untuk yang sudah memasangnya), jalankan di dalam folder proyek:

```bash
git init
git add .
git commit -m "Website SMAN 12 GALAXY"
git branch -M main
git remote add origin https://github.com/USERNAME/sman12galaxy.git
git push -u origin main
```

## LANGKAH 3a — Aktifkan GitHub Pages

1. Di repositori, buka **Settings → Pages**.
2. **Source:** pilih **Deploy from a branch**.
3. **Branch:** pilih `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu 1–3 menit. Alamatnya muncul di bagian atas halaman itu:
   `https://USERNAME.github.io/sman12galaxy/`

## LANGKAH 3b — Pasang di Vercel

1. Buka https://vercel.com dan masuk dengan akun GitHub.
2. Klik **Add New → Project**, lalu **Import** repositori `sman12galaxy`.
3. Pada pengaturan:
   - **Framework Preset:** `Other`
   - **Build Command:** kosongkan
   - **Output Directory:** kosongkan
4. Klik **Deploy**. Dalam sekitar satu menit website aktif di `https://nama-proyek.vercel.app`.
5. Setiap kali Anda mengunggah perubahan ke GitHub, Vercel memperbarui website secara otomatis.

Alternatif lewat terminal (tanpa GitHub):

```bash
npm i -g vercel
vercel          # percobaan
vercel --prod   # rilis resmi
```

---

## Memakai domain sendiri (misalnya `.sch.id`)

- **Vercel:** Project → **Settings → Domains → Add**, lalu ikuti petunjuk DNS yang ditampilkan.
- **GitHub Pages:** Settings → Pages → **Custom domain**, lalu atur DNS ke GitHub sesuai petunjuk di halaman itu. Centang **Enforce HTTPS**.
- Setelah domain aktif, ulangi **Langkah 1** dengan domain baru, lalu unggah ulang.

## Setelah website online

- Daftarkan di **Google Search Console** (https://search.google.com/search-console), kirim `sitemap.xml`, lalu minta pengindeksan halaman utama.
- Buat atau klaim profil sekolah di **Google Maps (Google Business Profile)**.
- Uji pratinjau link di WhatsApp. Jika gambar lama masih muncul, itu karena cache WhatsApp; coba tambahkan `?v=2` di ujung link.

---

## Cara mengedit di Sublime Text

1. **File → Open Folder…** lalu pilih folder proyek.
2. Edit, simpan (**Ctrl+S**), lalu buka `index.html` di browser (klik dua kali) untuk melihat hasilnya. Refresh dengan **F5** atau **Ctrl+F5**.
3. Untuk menguji dengan server lokal: jalankan `python -m http.server 8000` di folder ini, lalu buka http://localhost:8000.

Bagian yang mudah diubah (cari dengan **Ctrl+F**):

- Warna: `css/style.css`, bagian `:root` (`--g` hijau, `--o` zaitun, `--t` teal, `--y` kuning, `--or` oranye)
- Foto: ganti berkas di `images/` dengan **nama yang sama** (`hero-sekolah.jpg`, `kampus.jpg`, `penghargaan.jpg`, `galeri-1.jpg` sampai `galeri-6.jpg`, dan seterusnya)
- Daftar fasilitas, ekstrakurikuler, galeri, statistik, penghargaan, alumni: `js/script.js`. Cari kata `Lab Komputer`, `Seni &amp; Kreativitas`, `const GP`, `9500`, `Juara 1 Olimpiade`, `Alexander`.
- Kata yang berganti di hero: cari `const W = [`

---

## Periksa dulu sebelum dipublikasikan

- [ ] Ganti `GANTI-DENGAN-DOMAIN-ANDA` (Langkah 1)
- [ ] Isi bagian **PPDB** (persyaratan, jadwal, biaya) dengan data resmi sekolah. Saat ini isinya contoh umum.
- [ ] Ganti nama dan kutipan **alumni** dengan alumni yang sebenarnya.
- [ ] Ganti tautan Instagram, YouTube, dan Facebook di footer (saat ini `#`).
- [ ] **Formulir kontak belum terhubung ke email.** Saat ini hanya menampilkan konfirmasi dan tidak menyimpan pesan. Hubungkan ke layanan formulir seperti Formspree atau Web3Forms agar pesan sampai ke sekolah.
- [ ] Pastikan semua foto boleh dipublikasikan (hak cipta dan izin orang yang tampil di foto).

## Jika ada masalah

| Masalah | Penyebab dan solusi |
|---|---|
| Tampilan polos tanpa warna atau foto | Susunan folder berubah. `index.html` harus sejajar dengan folder `css`, `js`, `images`. |
| Foto tidak muncul setelah di-hosting | Nama berkas harus persis sama, termasuk huruf besar dan kecil (server membedakannya). |
| Perubahan belum terlihat | Tekan **Ctrl+F5**, atau tunggu 1–3 menit sampai deploy selesai. |
| Layar pembuka tidak muncul lagi | Itu normal: hanya tampil sekali per kunjungan. Buka tab baru atau mode penyamaran. |
| Halaman GitHub Pages "404" | Pastikan `index.html` ada di akar repositori dan Pages memakai branch `main` folder `/ (root)`. |
