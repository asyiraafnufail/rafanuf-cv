---
title: "Building rafanuf.cv: An Editorial Static Site at Rp0 Hosting Cost"
titleId: "Membangun rafanuf.cv: Situs Editorial Statis dengan Biaya Hosting Rp0"
date: "2026-12"
category: "Web / Architecture"
categoryId: "Web / Arsitektur"
summary: "Notes on choosing Astro static output, pure custom CSS, self-hosted fonts, and Cloudflare Pages Free for a personal editorial space."
summaryId: "Catatan memilih Astro statis, custom CSS murni, font self-hosted, dan Cloudflare Pages Free untuk ruang editorial personal."
isPlaceholder: false
---

## Why Static First

A personal website does not need a database, heavy JavaScript bundle, or monthly server bill. With **Astro** outputting pure static HTML and **Cloudflare Pages Free** handling builds directly from GitHub, the hosting cost stays at Rp0 while keeping page loads fast.

## Design System Without Frameworks

Instead of pulling in a large UI framework, `rafanuf.cv` relies on three small custom CSS files (`tokens.css`, `global.css`, `components.css`) built around four colors—**Paper** (`#F1EEE7`), **Ink** (`#191919`), **Signal** (`#C65A3A`), and **Concrete** (`#AAA69D`)—paired with self-hosted **Space Grotesk**, **Inter**, and **IBM Plex Mono**.

## Bilingual by Structure

Both English (`/`) and Indonesian (`/id/...`) routes share the exact same reusable page templates and Markdown content collections, so adding a new project or note updates both languages cleanly without duplicating layout code.
