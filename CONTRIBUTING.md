# Contributing to Inka

Terima kasih telah tertarik berkontribusi pada **Inka**!

## Persiapan Pengembangan
1. Pastikan Node.js (v20+) dan npm sudah terpasang.
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```

## Standar Kode & Pengujian
Sebelum mengajukan Pull Request, pastikan semua pemeriksaan berikut lulus:
- **Linting**: `npm run lint`
- **Unit & Integration Tests**: `npm test`
- **Production Build**: `npm run build`
- Gunakan konfigurasi Prettier (`.prettierrc`) untuk menjaga konsistensi format kode.

## Konvensi Commit
Proyek ini mengikuti gaya [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` untuk fitur baru
- `fix:` untuk perbaikan bug
- `refactor:` untuk perapihan kode tanpa mengubah perilaku
- `docs:` untuk pembaruan dokumentasi
