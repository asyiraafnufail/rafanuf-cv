# RAFA. — rafanuf.cv

> *"Making things. Making sounds. Making sense."*

Personal digital space at the intersection of technology, music, and creative exploration.

## Stack

- **Framework:** Astro (static output)
- **Styling:** Custom CSS (no UI framework)
- **Fonts:** Self-hosted Space Grotesk, Inter, IBM Plex Mono (`@fontsource`)
- **Hosting:** Cloudflare Pages Free (GitHub `main` integration)

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build static site to dist/
npm run preview  # Preview production build locally
```

## Project Structure

```text
public/
  images/        # Abstract photography & visual studies
  favicon.svg
src/
  components/    # Navbar, Footer, SectionLabel, ProjectCard, LanguageSwitch
  content/
    projects/    # Markdown project entries
    notes/       # Markdown notes & journal entries
  layouts/       # BaseLayout.astro
  pages/         # Routes (/, /about, /work, /music, /notes, /contact)
  styles/        # tokens.css, global.css, components.css
```

## Deployment (Cloudflare Pages)

- **Production branch:** `main`
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Custom domain:** `rafanuf.cv`

> **Domain separation:** `cankz.web.id` is a dedicated artist/DJ portfolio and must remain completely independent. Do not alter `cankz.web.id` DNS or deployment settings when configuring RAFA.

## Roadmap Status

- **Phase 0 (Project setup):** Complete
- **Phase 1 (Design foundation):** Complete
- **Phase 2 (Homepage MVP):** Complete
- **Phase 3 (Content pages & bilingual EN/ID):** Complete
- **Phase 4 (Quality, accessibility, SEO, sitemap & robots):** Complete
- **Phase 5 (Free deployment):** Next
