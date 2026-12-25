---
title: "Building rafanuf.cv: An Editorial Static Site at Rp0 Hosting Cost"
titleId: "Membangun rafanuf.cv: Situs Editorial Statis dengan Biaya Hosting Rp0"
date: "2026-12"
category: "Web / Architecture"
categoryId: "Web / Arsitektur"
summary: "Notes on choosing Astro static output, pure custom CSS, self-hosted fonts, and Cloudflare Pages Free for a personal editorial space."
summaryId: "Catatan memilih Astro statis, custom CSS murni, font self-hosted, dan Cloudflare Pages Free untuk ruang editorial personal."
isPlaceholder: false
sectionsId:
  - heading: "Mengapa Static First"
    paragraphs:
      - "Situs personal tidak selalu membutuhkan database, bundle JavaScript besar, atau biaya server bulanan. Dengan Astro yang menghasilkan HTML statis murni dan Cloudflare Pages Free yang membangun langsung dari GitHub, biaya hosting tetap Rp0 dan halaman tetap ringan."
  - heading: "Design System Tanpa Framework"
    paragraphs:
      - "Alih-alih memasang UI framework besar, rafanuf.cv hanya memakai tiga file CSS kustom (tokens.css, global.css, components.css) berbasis empat warna—Paper (#F1EEE7), Ink (#191919), Signal (#C65A3A), dan Concrete (#AAA69D)—dipadukan dengan font self-hosted Space Grotesk, Inter, dan IBM Plex Mono."
  - heading: "Dwibahasa Secara Struktural"
    paragraphs:
      - "Rute Bahasa Inggris (/) dan Bahasa Indonesia (/id/...) berbagi template halaman reusable dan koleksi Markdown yang sama, sehingga menambah proyek atau catatan baru otomatis rapi di kedua bahasa."
---

## Why Static First

A personal website does not need a database, heavy JavaScript bundle, or monthly server bill. With **Astro** outputting pure static HTML and **Cloudflare Pages Free** handling builds directly from GitHub, the hosting cost stays at Rp0 while keeping page loads fast.

## Design System Without Frameworks

Instead of pulling in a large UI framework, `rafanuf.cv` relies on three small custom CSS files (`tokens.css`, `global.css`, `components.css`) built around four colors—**Paper** (`#F1EEE7`), **Ink** (`#191919`), **Signal** (`#C65A3A`), and **Concrete** (`#AAA69D`)—paired with self-hosted **Space Grotesk**, **Inter**, and **IBM Plex Mono**.

## Bilingual by Structure

Both English (`/`) and Indonesian (`/id/...`) routes share the exact same reusable page templates and Markdown content collections, so adding a new project or note updates both languages cleanly without duplicating layout code.
