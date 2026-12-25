# MotionLab AI Backend — Starter

Paket ini adalah kerangka backend Node.js untuk aplikasi MotionLab AI.

## Status saat ini
- `GET /api/health`: memeriksa server.
- `POST /api/generate`: menerima prompt dan pilihan video.
- Belum membuat video sungguhan karena belum ada provider AI video/API yang dipilih.
- Jangan pernah memasukkan API key ke file HTML.

## Menjalankan lokal
Butuh Node.js 20 atau lebih baru.

```bash
npm install
cp .env.example .env
npm start
```

Tes:
- Buka `http://localhost:3000/api/health`
- Endpoint generate: `POST http://localhost:3000/api/generate`

## Deploy dari Android
1. Ekstrak ZIP ini.
2. Buat repository baru di GitHub dan upload isi folder ini.
3. Buka Render Dashboard, pilih New > Web Service.
4. Hubungkan repository GitHub.
5. Build Command: `npm install`
6. Start Command: `npm start`
7. Pilih Free untuk uji coba.
8. Setelah deploy, buka URL `https://NAMA-LAYANAN.onrender.com/api/health`.

Catatan: layanan gratis Render dapat tidur setelah 15 menit tanpa trafik dan butuh waktu untuk aktif kembali. Cocok untuk tes, bukan jaminan layanan selalu aktif.

## Setelah provider AI dipilih
Tambahkan `VIDEO_PROVIDER` dan `VIDEO_API_KEY` melalui menu Environment di hosting. Jangan commit `.env` atau membagikan API key.
Kode adapter resmi untuk `/api/generate` harus dibuat sesuai dokumentasi provider yang dipilih. Saat ini endpoint sengaja mengembalikan status 503/501 agar tidak berpura-pura menghasilkan video.
