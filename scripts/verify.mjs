import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const issues = [];

function fail(file, message) {
  issues.push({ file, message });
}

function walkHtml(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkHtml(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

// 1. Required output files
for (const rel of ['sitemap.xml', 'robots.txt', '_headers', 'favicon.svg', '404.html', 'images/og-image.png']) {
  if (!fs.existsSync(path.join(distDir, rel))) {
    fail(rel, 'missing required output file');
  }
}

const htmlFiles = walkHtml(distDir);
if (htmlFiles.length === 0) {
  fail('dist', 'no HTML files found');
}

// 2. Audit each HTML page
for (const file of htmlFiles) {
  const rel = path.relative(distDir, file);
  const html = fs.readFileSync(file, 'utf8');
  const is404 = rel === '404.html';

  // SEO & Metadata
  if (!/<title>[^<]+<\/title>/.test(html)) fail(rel, 'missing <title>');
  if (!/<meta name="description" content="[^"]+"/.test(html)) fail(rel, 'missing meta description');
  if (!/<link rel="canonical" href="https:\/\/rafanuf\.cv/.test(html)) fail(rel, 'missing canonical URL');
  for (const prop of ['og:title', 'og:description', 'og:url', 'og:image']) {
    if (!new RegExp(`<meta property="${prop}"`).test(html)) fail(rel, `missing ${prop}`);
  }
  for (const lang of ['en', 'id', 'x-default']) {
    if (!html.includes(`hreflang="${lang}"`)) fail(rel, `missing hreflang=${lang}`);
  }
  if (is404 && !/<meta name="robots" content="noindex/.test(html)) {
    fail(rel, '404 page missing noindex');
  }
  if (!is404) {
    if (!html.includes('<link rel="sitemap" href="/sitemap.xml"')) {
      fail(rel, 'missing sitemap discovery link');
    }
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!ldMatch) {
      fail(rel, 'missing JSON-LD structured data');
    } else {
      try {
        const parsed = JSON.parse(ldMatch[1]);
        if (parsed['@context'] !== 'https://schema.org') {
          fail(rel, 'JSON-LD missing @context schema.org');
        }
      } catch {
        fail(rel, 'invalid JSON-LD syntax');
      }
    }
  }

  // Accessibility & CLS
  const h1Matches = html.match(/<h1[\s>]/g) || [];
  if (h1Matches.length !== 1) fail(rel, `expected 1 <h1>, found ${h1Matches.length}`);

  for (const match of html.matchAll(/<img[^>]*>/g)) {
    const tag = match[0];
    if (!/alt="[^"]+"/.test(tag)) fail(rel, `img missing alt: ${tag}`);
    if (!/width="\d+"/.test(tag) || !/height="\d+"/.test(tag)) fail(rel, `img missing width/height: ${tag}`);
    const srcMatch = tag.match(/src="(\/[^"]+)"/);
    if (srcMatch) {
      const target = path.join(distDir, srcMatch[1].slice(1));
      if (!fs.existsSync(target)) fail(rel, `missing img asset: ${srcMatch[1]}`);
    }
  }

  // Content integrity
  if (/\[Placeholder/i.test(html)) fail(rel, 'contains [Placeholder text');

  // Links & Security
  for (const match of html.matchAll(/<a\b[^>]*>/g)) {
    const tag = match[0];
    const hrefMatch = tag.match(/href="([^"]*)"/);
    const href = hrefMatch ? hrefMatch[1] : '';

    if (href === '' || href === '#') {
      fail(rel, `dead link href="${href}"`);
    }
    if (href.startsWith('http://')) {
      fail(rel, `insecure http:// link: ${href}`);
    }
    if (/target="_blank"/.test(tag)) {
      const relMatch = tag.match(/rel="([^"]*)"/);
      const relVal = relMatch ? relMatch[1] : '';
      if (!relVal.includes('noopener') || !relVal.includes('noreferrer')) {
        fail(rel, `target="_blank" missing noopener noreferrer: ${href}`);
      }
    }
    if (href.startsWith('/') && !href.startsWith('/_astro/') && href !== '/favicon.svg') {
      const clean = href.replace(/\/+$/, '') || '/';
      const asIndex = clean === '/' ? path.join(distDir, 'index.html') : path.join(distDir, clean.slice(1), 'index.html');
      const asFile = path.join(distDir, clean.slice(1));
      if (!fs.existsSync(asIndex) && !fs.existsSync(asFile)) {
        fail(rel, `broken internal link: ${href}`);
      }
    }
  }

  // Unsafe JS patterns
  if (/\beval\s*\(/.test(html) || /\.innerHTML\s*=/.test(html)) {
    fail(rel, 'unsafe JS pattern detected (eval/innerHTML)');
  }
}

// 3. Sitemap parity
const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
const sitemapCount = (sitemap.match(/<loc>/g) || []).length;
const publicPages = htmlFiles.length - 1; // exclude 404.html
if (sitemapCount !== publicPages) {
  fail('sitemap.xml', `expected ${publicPages} URLs, found ${sitemapCount}`);
}
if (!sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"') || !sitemap.includes('hreflang="x-default"')) {
  fail('sitemap.xml', 'missing bilingual xhtml:link hreflang annotations');
}

const summary = {
  htmlPages: htmlFiles.length,
  publicPages,
  sitemapUrls: sitemapCount,
  issuesCount: issues.length,
  issues,
};

console.log(JSON.stringify(summary, null, 2));
if (issues.length > 0) process.exit(1);
