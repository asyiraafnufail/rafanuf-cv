export type Lang = 'en' | 'id';

export const navLabels: Record<Lang, { about: string; work: string; music: string; notes: string; contact: string }> = {
  en: {
    about: 'About',
    work: 'Work',
    music: 'Music',
    notes: 'Notes',
    contact: 'Contact',
  },
  id: {
    about: 'Tentang',
    work: 'Karya',
    music: 'Musik',
    notes: 'Catatan',
    contact: 'Kontak',
  },
};

export const uiStrings = {
  en: {
    skipToContent: 'Skip to content',
    brandLine: 'Making things. Making sounds. Making sense.',
    spaceSubtitle: 'rafanuf.cv — Personal Digital Space',
    navHeading: 'Navigation',
    elsewhereHeading: 'Elsewhere',
    cankzLinkLabel: 'CANkZ (Music / DJ) ↗',
    hostedNote: 'Built with Astro · Hosted on Cloudflare Pages Free',
    menu: 'Menu',
    close: 'Close',
    backToWork: '← Back to Work',
    backToNotes: '← Back to Notes',
    placeholderNotice: 'Placeholder content — pending owner confirmation.',
  },
  id: {
    skipToContent: 'Langsung ke konten',
    brandLine: 'Making things. Making sounds. Making sense.',
    spaceSubtitle: 'rafanuf.cv — Ruang Digital Personal',
    navHeading: 'Navigasi',
    elsewhereHeading: 'Tautan Lain',
    cankzLinkLabel: 'CANkZ (Musik / DJ) ↗',
    hostedNote: 'Dibangun dengan Astro · Dihosting di Cloudflare Pages Free',
    menu: 'Menu',
    close: 'Tutup',
    backToWork: '← Kembali ke Karya',
    backToNotes: '← Kembali ke Catatan',
    placeholderNotice: 'Konten placeholder — menunggu konfirmasi pemilik.',
  },
} as const;

export function stripLangPrefix(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/id') return '/';
  if (cleaned.startsWith('/id/')) return cleaned.slice(3) || '/';
  if (cleaned === '/en') return '/';
  if (cleaned.startsWith('/en/')) return cleaned.slice(3) || '/';
  return cleaned;
}

export function localizePath(path: string, lang: Lang): string {
  const base = stripLangPrefix(path);
  if (lang === 'id') {
    return base === '/' ? '/id' : `/id${base}`;
  }
  return base;
}

export function getAlternatePath(currentPath: string, targetLang: Lang): string {
  const base = stripLangPrefix(currentPath);
  if (base === '/404' || base === '/404.html') {
    return targetLang === 'id' ? '/id' : '/';
  }
  return localizePath(currentPath, targetLang);
}
