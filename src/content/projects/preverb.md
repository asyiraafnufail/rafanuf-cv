---
title: "PreVerb"
titleId: "PreVerb"
category: "Audio / C++20"
categoryId: "Audio / C++20"
year: "2026"
summary: "Auto reverse reverb swell (pre-verb) VST3 & Standalone audio plugin for FL Studio on Windows x64, built with C++20 and JUCE 8."
summaryId: "Plugin audio VST3 & Standalone untuk auto reverse reverb swell (pre-verb) di FL Studio Windows x64, dibangun dengan C++20 dan JUCE 8."
image: "/images/project-preverb.webp"
imageAlt: "PreVerb plugin icon on dark editorial canvas"
featured: false
order: 4
isPlaceholder: false
status: "v1.0.0"
stack: ["C++20", "JUCE 8", "VST3", "DSP"]
repoUrl: "https://github.com/asyiraafnufail/Preverb"
sectionsId:
  - heading: "Ringkasan"
    paragraphs:
      - "PreVerb mengotomatisasi efek reverse reverb swell (pre-verb) dari suku kata pembuka trek vokal tanpa perlu merekam, membalik, memfilter, dan meratakan timeline secara manual di Edison."
      - "Dibangun dengan C++20 dan JUCE 8 untuk berjalan dengan zero allocations dan zero locks pada real-time audio thread."
  - heading: "Alur Kerja"
    bullets:
      - "Pasang PreVerb pada slot Mixer vokal di FL Studio."
      - "Klik ARM lalu tekan Play sebelum vokal masuk (atau klik NOW untuk menangkap langsung)."
      - "Opsional: beralih ke tampilan RAW untuk menyesuaikan tangkapan sebelum digunakan."
  - heading: "Format & Lisensi"
    bullets:
      - "Platform: Windows x64."
      - "Format: VST3 dan Standalone."
      - "Lisensi: GPL-3.0."
---

## Overview

PreVerb automates reverse reverb swells (pre-verbs) from the opening syllable of a vocal track without manual Edison recording, reversing, filtering, or timeline alignment.

Built with **C++20** and **JUCE 8**, it runs with zero allocations and zero locks on the real-time audio thread.

## Workflow

- Insert **PreVerb** on a vocal Mixer slot in FL Studio.
- Click **`ARM`** and press **Play** before the vocal enters (or click **`NOW`** to capture immediately).
- Optionally switch to **`RAW`** view to refine the capture.

## Format & License

- **Platform:** Windows x64.
- **Format:** VST3 & Standalone.
- **License:** GPL-3.0.
