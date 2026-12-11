# Inka Internal Services & Data API

Inka adalah aplikasi offline-first yang berjalan sepenuhnya di browser menggunakan IndexedDB (`recallio_db`, v4). Dokumen ini merangkum API internal utama di `src/services/`.

## 1. Database (`src/services/database.ts`)
- `getDB(): Promise<IDBPDatabase>` — Membuka/mengembalikan koneksi IndexedDB v4 (`decks`, `cards`, `notes`, `noteTypes`, `revlog`, `media`, `session_state`).
- `getAllDecks() / saveDeck(deck) / deleteDeck(deckId)` — Operasi CRUD deck.
- `getCardsByDeck(deckId)` — Mengambil kartu pada deck beserta seluruh sub-deck turunannya.
- `getAllNoteTypes() / saveNoteType(noteType) / getNote(id) / saveNote(note)` — Operasi Note & NoteType.
- `saveCardWithLog(card, log)` — Menyimpan perubahan jadwal kartu dan mencatat `ReviewLog` dalam satu transaksi atomik.
- `getDeckEffectiveSettings(deckId)` — Menggabungkan pengaturan global dengan `DeckPreset` milik deck terkait.

## 2. Spaced Repetition (`src/services/srs.ts`)
- `answerCard(card, rating, settings, now?)` — Menghitung jadwal FSRS berikutnya untuk rating `1` (Again), `2` (Hard), `3` (Good), `4` (Easy).
- `previewIntervals(card, settings, now?)` — Menghasilkan pratinjau interval untuk 4 tombol jawaban.

## 3. Antrean (`src/services/queue.ts`)
- `buildQueue(cards, ctx)` — Membangun antrean belajar harian (learning due → review → new → learning ahead) dengan dukungan sibling burying.

## 4. Template Engine (`src/services/template.ts`)
- `renderTemplate(template, fields, cardOrd?, isCloze?)` — Merender `{{Field}}`, blok kondisional, `{{FrontSide}}`, dan Cloze deletion.

## 5. Pencarian (`src/services/searchParser.ts`)
- `filterCardsByQuery(cards, query)` — Memfilter kartu berdasarkan sintaks `tag:`, `is:due|new|suspended|learn|review|marked`, `flag:1-7`, `prop:ivl>N`, serta teks bebas.
