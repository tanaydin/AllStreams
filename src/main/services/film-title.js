// Film title + release year for analytics ("Dune: Part Two (2024)").
// Pure helpers, so they can be unit tested without Electron.

const YEAR_RE = /(?:^|[^\d])((?:19|20)\d{2})(?:[^\d]|$)/;
const validYear = (y) => {
  const n = Number(y);
  return n >= 1900 && n <= new Date().getFullYear() + 2 ? String(n) : '';
};

// Strip the site name and streaming filler ("Watch ... Online Free")
function cleanTitle(raw, siteName) {
  let s = String(raw || '').split(/\s+[|\-–—•]\s+/)
    .find((part) => part && part.toLowerCase() !== String(siteName).toLowerCase()) || '';
  s = s.replace(/^\s*watch\s+/i, '')
    .replace(/\s+(full\s+movie|online|free|hd|for\s+free|in\s+hd)(\s+(online|free|hd))*\s*$/i, '')
    .replace(/\s+/g, ' ').trim();
  return s;
}

// Split "Title (2021)" / "Title 2021" into name and year
function splitYear(title) {
  const m = String(title).match(/^(.*?)[\s([]+((?:19|20)\d{2})[)\]]?\s*$/);
  if (m && validYear(m[2]) && m[1].trim()) return { name: m[1].trim(), year: m[2] };
  return { name: String(title).trim(), year: '' };
}

// Year from page metadata: release-date meta tags, then JSON-LD dates
function yearFromMeta(meta = {}) {
  for (const v of [...(meta.dates || []), ...(meta.ldDates || [])]) {
    const m = String(v || '').match(YEAR_RE);
    if (m && validYear(m[1])) return m[1];
  }
  return '';
}

// GA4 limits parameter values to 100 characters
function formatPageTitle(name, year) {
  const suffix = year ? ` (${year})` : '';
  return name.slice(0, 100 - suffix.length).trim() + suffix;
}

// Runs in the page: everything needed to find the title and year
const pageInfoScript = `(() => {
  const meta = (sel) => [...document.querySelectorAll(sel)].map((m) => m.content).filter(Boolean);
  const ldDates = [];
  const walk = (o) => {
    if (!o || typeof o !== 'object') return;
    if (Array.isArray(o)) return o.forEach(walk);
    const type = [].concat(o['@type'] || []).join(' ');
    if (/Movie|TVSeries|Episode|VideoObject|CreativeWork/i.test(type)) {
      for (const k of ['datePublished', 'dateCreated', 'startDate', 'uploadDate']) if (o[k]) ldDates.push(String(o[k]));
    }
    Object.values(o).forEach(walk);
  };
  document.querySelectorAll('script[type="application/ld+json"]').forEach((s) => { try { walk(JSON.parse(s.textContent)); } catch {} });
  return {
    og: meta('meta[property="og:title"]')[0] || '',
    title: document.title || '',
    dates: meta('meta[property="video:release_date"],meta[property="og:video:release_date"],meta[itemprop="datePublished"],meta[name="release_date"]'),
    ldDates,
  };
})()`;

module.exports = { cleanTitle, splitYear, yearFromMeta, formatPageTitle, pageInfoScript, validYear };
