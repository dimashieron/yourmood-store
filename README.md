# yourmood — Katalog Harga Akun Premium

# yourmood — Katalog & Layanan

Website statis (HTML/CSS/JS murni, tanpa build tool) dengan 3 halaman:

1. **`index.html`** — Katalog Akun Premium (Netflix, Spotify, ChatGPT, X Premium, dll.)
   - Dashboard ringkasan (total produk, kategori, harga termurah)
   - Filter mood (Santai, Chill, Fokus, Kreatif, Tenang, Eksis)
   - Search produk & paket dengan highlight
   - Kartu expand/collapse berisi daftar paket, durasi, harga, dan fitur (kalau ada)
2. **`joki-tugas.html`** — Katalog Joki Tugas (ketik dokumen, PPT, formatting, CV, karya tulis, desain)
   - Search layanan
   - Kartu rekomendasi (PPT Sidang)
   - Grid keunggulan (Aman & Terpercaya, dll.)
   - Tombol chat WhatsApp langsung
3. **`jasa-website.html`** — Jasa pembuatan website (harga custom, contact-only)
   - 6 jenis layanan website
   - Checklist yang perlu disiapkan sebelum konsultasi
   - Tombol chat WhatsApp langsung

Semua halaman pakai nav yang sama, desain minimalis warna gradient ungu mengikuti logo yourmood.

## Struktur file

```
index.html            → Katalog Akun Premium
joki-tugas.html        → Katalog Joki Tugas
jasa-website.html      → Halaman Jasa Website
css/style.css          → semua styling (dipakai bersama)
js/app.js               → logic halaman Akun Premium
js/joki.js               → logic halaman Joki Tugas
js/website.js            → logic halaman Jasa Website
data/catalog.json      → data akun premium (edit di sini kalau mau update harga/produk)
data/joki-tugas.json    → data harga joki tugas + nomor WA
assets/                 → logo & favicon
```

## Cara update harga / produk

### Akun Premium
Buka `data/catalog.json`, edit langsung. Struktur per produk:

```json
{
  "produk": "Netflix",
  "kategori": "Streaming & Hiburan",
  "mood": "Santai",
  "hargaMulai": 12000,
  "fitur": ["opsional, daftar fitur ditampilkan sebagai checklist"],
  "paket": [
    {
      "nama": "Sharing 1P2U",
      "items": [
        { "durasi": "3 Hari", "harga": 12000 }
      ]
    }
  ]
}
```

Kategori & mood yang sudah ada: `Streaming & Hiburan` (Santai), `Musik & Audio` (Chill), `Desain & Editing` (Kreatif), `AI & Produktivitas` (Fokus), `Baca & Cerita` (Tenang), `Media Sosial` (Eksis). Kalau nambah kategori baru, tambahkan juga di `categories` (bagian atas file JSON) dan di `CAT_COLORS` pada `js/app.js` biar dapat warna aksen sendiri.

### Joki Tugas
Buka `data/joki-tugas.json` — tinggal edit `kategori[].item[]` (nama + harga sebagai teks bebas, misal `"Rp2.000/lembar"`), atau ubah nomor WhatsApp di `kontak.wa` (format: `62851...` tanpa tanda `+`/spasi/strip).

### Jasa Website
Konten ada langsung di `js/website.js` (array `WEB_TYPES`, `TRUST`, `PREP`) karena isinya pendek dan jarang berubah — edit array-nya langsung.

Tidak perlu build/compile apa pun — cukup save file, refresh browser.

## Deploy ke GitHub Pages (langsung online, gratis)

1. Buat repo baru di GitHub (public), misal `yourmood-katalog`.
2. Di folder ini, jalankan:
   ```bash
   git init
   git add .
   git commit -m "Initial catalog site"
   git branch -M main
   git remote add origin https://github.com/USERNAME/yourmood-katalog.git
   git push -u origin main
   ```
3. Di GitHub: buka repo → **Settings** → **Pages** (menu kiri).
4. Di bagian **Build and deployment** → **Source**, pilih **Deploy from a branch**.
5. Di **Branch**, pilih `main` dan folder `/ (root)` → **Save**.
6. Tunggu 1-2 menit, GitHub akan kasih URL live-nya, biasanya:
   `https://USERNAME.github.io/yourmood-katalog/`

Setiap kali `git push` update baru (misal update harga di `catalog.json`), situs otomatis ke-update dalam 1-2 menit — tidak perlu setup ulang.

## Custom domain (opsional)

Kalau punya domain sendiri (misal `katalog.yourmood.id`), tinggal tambah file `CNAME` isinya domain tersebut di root folder, lalu arahkan DNS domain ke GitHub Pages (`A record` ke IP GitHub Pages atau `CNAME` ke `USERNAME.github.io`). Detail lengkap: https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site

