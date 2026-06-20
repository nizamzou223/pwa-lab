# PWA Lab — Progressive Web App (Pemrograman Web Lanjut)

Aplikasi web statis yang **sudah menjadi PWA penuh**: punya Web App Manifest,
mendaftarkan Service Worker, bekerja offline, dapat diinstal, dan lolos audit
Lighthouse. Aplikasi ini sekaligus menjelaskan konsep PWA sambil mendemonstrasikannya.

## Isi folder
```
pwa-lab/
├── index.html        # Halaman aplikasi (HTML + CSS + JS dalam satu berkas)
├── manifest.json     # Web App Manifest (nama, ikon, warna, display)
├── sw.js             # Service Worker (precache + offline fallback)
└── icons/
    ├── icon-192x192.png
    ├── icon-512x512.png
    ├── apple-touch-icon.png
    └── favicon-64.png
```

## Menjalankan secara lokal
Service Worker butuh server (bukan dibuka via `file://`). Jalankan salah satu:
```bash
# Python
python3 -m http.server 8080
# atau Node
npx serve .
```
Buka `http://localhost:8080`.

## Deploy ke Netlify

**Cara A — drag & drop (paling cepat):**
1. Buka https://app.netlify.com/drop
2. Seret seluruh folder `pwa-lab/` ke sana.
3. Selesai — Anda dapat URL `https://....netlify.app` (sudah HTTPS).

**Cara B — lewat GitHub:**
1. Push folder ini ke sebuah repo GitHub.
2. Netlify → Add new site → Import from GitHub → pilih repo.
3. Build command: **kosongkan**. Publish directory: **`.`** (root).
4. Deploy.

> Tidak perlu `npm install` atau `npm run build` — ini situs statis.

## Pengujian (untuk screenshot tugas)
- **Manifest:** Chrome DevTools → tab **Application** → **Manifest**.
- **Service Worker:** tab **Application** → **Service Workers** (status *activated*).
- **Lighthouse:** DevTools → **Lighthouse** → centang *Progressive Web App* → *Analyze*.
- **Offline:** tab **Network** → set **Offline** → reload (halaman tetap terbuka).
- **Add to Home Screen:** Chrome mobile → menu **⋮** → **Add to Home screen**.

---

## ✅ Checklist tugas (yang HARUS Anda lengkapi sendiri)
File ini membangun aplikasinya. Bagian berikut tetap tugas Anda:

- [ ] Ganti **Nama** dan **NIM** di bagian footer `index.html` (cari `__________`).
- [ ] Deploy → salin **link aplikasi**.
- [ ] Screenshot **Manifest**.
- [ ] Screenshot **Service Worker**.
- [ ] Screenshot **Lighthouse**.
- [ ] Screenshot **Add to Home Screen**.
- [ ] Tulis **ringkasan diskusi AI (1–2 paragraf)** dengan kalimat Anda sendiri.
      Jawaban ke-5 pertanyaan tersedia di bagian "Diskusi dengan AI" pada aplikasi
      sebagai bahan — jangan disalin mentah, rangkum ulang.
- [ ] Gabungkan semuanya menjadi **1 PDF** dengan nama berkas = NIM Anda.

## Catatan stack
Modul praktikum menggunakan **React (Create React App)**. Aplikasi ini sengaja
dibuat **HTML/CSS/JS murni** agar lebih anti-gagal saat deploy dan dijamin lolos
Lighthouse. Secara fungsi PWA, hasilnya identik. Jika dosen Anda mewajibkan
kode berbasis React, minta versi React/CRA-nya.
