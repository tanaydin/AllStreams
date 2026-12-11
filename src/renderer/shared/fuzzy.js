// Fuzzy matching for the command palette: every query character must appear in order.
// Matches at word starts and consecutive runs score higher. Also loaded by unit tests.
(function (root) {
  const fold = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '');

  // Score of text for query; -1 = no match. Returns { score, hits } (hit indexes for highlighting).
  function fuzzyMatch(query, text) {
    const q = fold(query).replace(/\s+/g, '');
    const t = fold(text);
    if (!q) return { score: 0, hits: [] };
    const hits = [];
    let score = 0, ti = 0, prev = -2;
    for (const ch of q) {
      const i = t.indexOf(ch, ti);
      if (i < 0) return { score: -1, hits: [] };
      const wordStart = i === 0 || /[\s\-_.:/(]/.test(t[i - 1]);
      score += 1 + (wordStart ? 8 : 0) + (i === prev + 1 ? 5 : 0);
      hits.push(i);
      prev = i; ti = i + 1;
    }
    // Prefer shorter texts and earlier first hits
    score -= Math.min(10, t.length / 10) + hits[0] * 0.5;
    if (t.startsWith(q)) score += 15;
    return { score, hits };
  }

  // Filter and sort items { label, sub?, rank? } by query
  function fuzzyFilter(query, items, limit = 50) {
    if (!String(query).trim()) return items.slice(0, limit).map((item) => ({ item, hits: [] }));
    const out = [];
    for (const item of items) {
      const m = fuzzyMatch(query, item.label);
      const ms = item.sub ? fuzzyMatch(query, item.sub) : { score: -1 };
      const best = Math.max(m.score, ms.score - 10);
      if (best >= 0) out.push({ item, hits: m.score >= 0 ? m.hits : [], score: best + (item.rank || 0) });
    }
    return out.sort((a, b) => b.score - a.score).slice(0, limit);
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { fuzzyMatch, fuzzyFilter };
  else Object.assign(root, { fuzzyMatch, fuzzyFilter });
})(this);
