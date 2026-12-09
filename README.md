# Inka – Japanese Flashcards

PWA flashcard offline-first (React + Vite + IndexedDB) dengan penjadwalan spaced repetition **FSRS** (`ts-fsrs`).

## Menjalankan
```bash
npm install
npm run dev      # development
npm run build    # production (tsc + vite)
npm run lint     # linter (oxlint)
npm test         # unit test (vitest + fake-indexeddb)
```

## Fitur belajar
- **Layar Daftar Deck**: menampilkan seluruh deck beserta jumlah kartu **Baru / Belajar / Review**; mendukung hierarki sub-deck (`A::B` / `parentId`) di mana belajar deck induk otomatis mencakup sub-decknya.
- **Penjadwalan FSRS**: berbasis tanggal jatuh tempo, learning/relearning steps, target retensi, serta dukungan preset opsi per deck (`DeckPreset`).
- **Antrean**: Baru / Belajar / Review dengan batas harian, jam pergantian hari, dan sibling burying otomatis (kartu lain dari note yang sama disembunyikan sementara).
- **Kontrol Kartu**: preview interval di tiap tombol jawaban, Undo (maks 50), Suspend, Bury, Flag warna (1–7), Mark (`*`), dan auto-suspend leech.
- **Ketuk untuk Membalik**: opsi **Ketuk kartu untuk membalik flashcard** (`tapToFlip`) dapat diaktifkan di **Pengaturan**; secara default kartu dibalik lewat tombol **Tampilkan Jawaban** atau keyboard.
- **Shortcut**:
  - `Spasi` / `Enter`: tampilkan jawaban / jawab **Bagus (Good)**
  - `1–4` (saat jawaban tampil): jawab (Ulang, Sulit, Bagus, Mudah)
  - `1–7` (saat sisi depan tampil): sematkan / hapus flag warna
  - `*`: tandai kartu (*Marked*)
  - `Z`: undo, `S`: suspend, `B`: bury, `R`: suara
- **Suara (TTS) & SFX**: pembacaan kata Jepang lewat Web Speech API (otomatis saat dibalik bila diaktifkan) dan 18 efek suara tombol Web Audio bertema lonceng kaca pentatonik.
- **Statistik**: heatmap aktivitas, streak, distribusi tombol jawaban, jadwal review mendatang, pola jam belajar, dsb.

## Browser Kartu (Kelola Deck)
- **Sintaks Pencarian**: mendukung `tag:`, `is:due`, `is:new`, `is:suspended`, `is:learn`, `is:review`, `is:marked`, `flag:1-7`, `prop:ivl>30` / `prop:ivl<10`, serta pencarian teks bebas.
- **Pengurutan & Aksi Massal**: urutkan berdasarkan *Depan*, *Status / Due*, atau *Created*; pilih banyak kartu untuk tangguhkan/aktifkan, reset menjadi baru, sematkan flag warna, atau hapus massal.

## Model Data & Template
- Database IndexedDB bernama `recallio_db` (**v4**, nama lama dipertahankan agar data pengguna tidak hilang).
- Arsitektur terpisah: **Note** (`notes`), **NoteType** (`noteTypes`), dan **Card** (`cards` dengan index `by-deck`, `by-note`, `by-due`, `by-state`).
- Note Type bawaan: `Basic`, `Basic (and reversed card)`, `Basic (optional reversed card)`, `Cloze`, dan `Japanese Vocab`.
- Template engine mendukung `{{Field}}`, `{{#Field}}...{{/Field}}`, `{{^Field}}...{{/Field}}`, `{{FrontSide}}`, dan Cloze (`{{cloze:Field}}` / `{{c1::...}}`).
- Pengguna lama: riwayat review dan kartu lama dimigrasi otomatis ke model Note/Card bertipe `Japanese Vocab` saat aplikasi dibuka.

## Data & Backup
- **Pengaturan → Unduh Cadangan Lengkap** menyimpan kartu + progres + riwayat + pengaturan. Bila ada media, backup berupa `.zip` (`backup.json` + `media/`); pemulihan menerima `.json` lama maupun `.zip`.
- Impor JSON (`recallio.deck-bundle`) bersifat idempoten: deck dicocokkan lewat id/nama, kartu ber-`id` diperbarui di tempat, duplikat dilewati. Impor CSV/TSV (termasuk ekspor teks Anki) ke deck terpilih.

## Impor Anki (.apkg / .colpkg)
**Kelola Deck → Impor Anki (.apkg)**. Semua diproses di perangkat; tidak ada yang diunggah.
- Format: Anki terbaru (`collection.anki21b`, zstd), `anki21`, dan `anki2` lama. Paket "stub" tanpa isi ditolak dengan pesan jelas.
- Mempertahankan Note Type asli Anki di `noteTypes`, mendukung pemetaan field per tipe catatan, Cloze (`{{c1::...}}`), kartu kebalikan, serta struktur hierarki deck (`A::B`).
- Progres: jadwal Anki diubah ke status FSRS (memakai memori FSRS asli Anki bila ada, selain itu diperkirakan dari interval dan ease), riwayat review ikut dibawa.
- Media (gambar, audio, video) disimpan di IndexedDB (store `media`), dirender tanpa `innerHTML`; HTML dari paket disaring dengan whitelist.
- Aman diulang: id kartu deterministik dari GUID Anki; kartu yang sudah ada dilewati, riwayat dan media tidak digandakan.
- Tidak didukung: topeng Image Occlusion (hanya gambarnya), add-on, `type in the answer`.
- Bersihkan media yatim di **Pengaturan → Media kartu**.

## Tes
`npm test` menjalankan 9 suite unit & integrasi (121 tes), termasuk pengujian paket Anki asli di `src/services/anki/__fixtures__`, template engine, search parser, FSRS, dan migrasi IndexedDB v4.

## Penyimpanan dan backup
- Aplikasi meminta **penyimpanan permanen** (`navigator.storage.persist`) saat dibuka; statusnya terlihat di Pengaturan, lengkap dengan tombol meminta ulang.
- **Pengingat backup**: banner muncul bila sudah 14 hari sejak backup terakhir (atau sejak pertama dipakai) dan ada kartu. "Ingatkan nanti" menunda 3 hari; mengunduh backup mereset hitungan.
- Media yang tak dirujuk kartu mana pun **dihapus otomatis** setelah menghapus kartu/deck dan setelah memulihkan backup.

## Suara (TTS)
Tombol suara dan pembacaan otomatis hanya aktif bila teks mengandung huruf Jepang (bacaan, lalu sisi depan, lalu arti untuk kartu kebalikan).

## Bahasa
Antarmuka tersedia dalam **Bahasa Indonesia** dan **English** (diatur dari menu **Pengaturan**), mencakup navigasi, badge kartu (*Depan/Belakang* vs *Front/Back*), tombol aksi (*Batal/Tangguhkan/Sembunyikan* vs *Undo/Suspend/Bury*), 4 tombol jawaban (*Ulang/Sulit/Bagus/Mudah* vs *Again/Hard/Good/Easy*), serta seluruh pesan sistem di `src/services/messages.ts` dan `src/services/i18n.ts`.
