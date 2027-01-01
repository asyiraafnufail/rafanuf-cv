---
title: "DJNeed"
titleId: "DJNeed"
category: "Mobile / Music"
categoryId: "Mobile / Musik"
year: "2026"
summary: "Minimalist, 100% offline-first DJ companion for harmonic mixing (24-key Camelot wheel) and quick song capture, built with Flutter, Riverpod, and Drift."
summaryId: "Aplikasi pendamping DJ minimalis 100% offline-first untuk harmonic mixing (Camelot Wheel 24-key) dan pencatatan lagu cepat, dibangun dengan Flutter, Riverpod, dan Drift."
image: "/images/project-djneed.webp"
imageAlt: "DJNeed app icon on dark editorial canvas"
featured: false
order: 5
isPlaceholder: false
status: "v1.0.0"
stack: ["Flutter", "Dart", "Riverpod", "Drift (SQLite)"]
repoUrl: "https://github.com/asyiraafnufail/DJ-Need"
sectionsId:
  - heading: "Ringkasan"
    paragraphs:
      - "DJNeed adalah aplikasi pendamping DJ minimalis yang 100% offline-first untuk membantu harmonic mixing dan pencatatan ide lagu dengan cepat. Dirancang tanpa login, tanpa iklan, dan berjalan lokal di Android maupun iOS."
  - heading: "Camelot Wheel"
    bullets:
      - "Camelot Wheel 24-key interaktif (CustomPainter, 60 fps) dengan ring minor (1A–12A) dan major (1B–12B)."
      - "Mode Safe (Selected, +1 Energy, -1 Energy, Relative Major/Minor) dan mode Pro (+2 Boost, +1 Semitone, Parallel Major/Minor, Mood Shift)."
      - "Menampilkan Camelot + Standard Key, Traktor Open Key, serta 7 nada tangga nada diatonis."
      - "Shortcut bookmark 1 ketukan untuk langsung menyimpan lagu dengan key aktif."
  - heading: "Library Offline"
    bullets:
      - "Pencatatan cepat: cukup isi judul lagu; artis, tag, key, BPM, dan catatan bersifat opsional."
      - "Status checklist lagu (All, To Add, Added) serta pencarian dan filter berdasarkan status atau tag."
      - "Backup dan restore lokal menggunakan file .json tanpa bergantung pada server."
  - heading: "Arsitektur"
    bullets:
      - "Dibangun dengan Flutter 3.38.10 (Dart 3.10.9), Riverpod, dan Drift (SQLite) yang berjalan di background isolate."
      - "Biaya operasional Rp0 permanen karena seluruh data tersimpan lokal di perangkat."
---

## Overview

DJNeed is a minimalist, 100% offline-first DJ companion built for harmonic mixing and fast song capture—with no login, no ads, and zero server cost on Android and iOS.

## Camelot Wheel

- Interactive 24-key Camelot Wheel (`CustomPainter`, 60 fps) with inner minor (`1A–12A`) and outer major (`1B–12B`) rings.
- Sliding **Safe** (`Selected`, `+1 Energy`, `-1 Energy`, `Relative Major/Minor`) and **Pro** (`+2 Boost`, `+1 Semitone`, `Parallel Major/Minor`, `Mood Shift`) modes.
- Displays Camelot + Standard Key, Traktor Open Key, and all 7 diatonic scale notes.
- One-tap bookmark shortcut to open Add Song with the active Camelot key pre-filled.

## Offline Library

- Fast capture where only **Song Title** is required (`Artist`, `Tag`, `Key`, `BPM`, and `Notes` are optional).
- Checklist status tracking (`All` | `To Add` | `Added`) with search and status/tag filters.
- Local `.json` backup and restore preserving all library fields.

## Architecture

- Built with **Flutter** `3.38.10` (**Dart** `3.10.9`), **Riverpod**, and **Drift (SQLite)** running in a background isolate.
- Permanently Rp0 to run because all data stays local on-device.
