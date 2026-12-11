# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-11
### Added
- Model data terpisah **Note**, **NoteType**, dan **Card** dengan migrasi IndexedDB v4.
- Template engine (`{{Field}}`, kondisional `{{#Field}}`/`{{^Field}}`, `{{FrontSide}}`, dan Cloze `{{c1::...}}`).
- Dukungan hierarki sub-deck (`A::B` / `parentId`) dan preset opsi per deck (`DeckPreset`).
- Layar daftar deck dengan jumlah kartu Baru / Belajar / Review.
- Browser kartu dengan sintaks pencarian ala Anki (`tag:`, `is:`, `flag:`, `prop:ivl`), pengurutan kolom, dan aksi massal.
- Shortcut keyboard untuk Flag warna (`1-7`) dan Mark (`*`), serta pengaturan `tapToFlip`.
- Lokalisasi penuh Bahasa Indonesia & English untuk UI belajar dan pengaturan.
