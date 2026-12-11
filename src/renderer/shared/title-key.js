// Same film on different sites: compare titles without case, accents, years, punctuation and
// filler words ("watch", "online", "HD"...). Used by the search page; also loaded by unit tests.
(function (root) {
  const FILLER = /\b(watch|online|free|full|movie|film|hd|hdrip|bluray|webrip|1080p|720p|480p|4k|stream(ing)?|subbed|dubbed|eng(lish)? sub)\b/g;
  const titleKey = (t) => String(t).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/\(?\b(19|20)\d\d\b\)?/g, ' ').replace(FILLER, ' ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  // Release year written in a title ("Dune (2021)", "Dune 2021"), or 0
  const yearOf = (t) => {
    const m = String(t).match(/(?:^|[^\d])((?:19|20)\d\d)(?:[^\d]|$)/);
    return m ? Number(m[1]) : 0;
  };
  // How well a site result matches a film:
  //   3 same title, same year (± 1, release dates differ between countries) or no year known
  //   2 same title, another year (remake / other version: "Dune (1984)")
  //   1 title starts with the film's title (sequel / part: "Dune Part Two"); film title ≥ 3 chars
  //   0 no match
  const filmMatch = (resultTitle, film) => {
    const k = titleKey(resultTitle);
    if (!k) return 0;
    const keys = [film.title, film.original].filter(Boolean).map(titleKey).filter(Boolean);
    if (keys.includes(k)) {
      const a = yearOf(resultTitle), b = Number(film.year) || 0;
      return !a || !b || Math.abs(a - b) <= 1 ? 3 : 2;
    }
    return keys.some((f) => f.length >= 3 && k.startsWith(f + ' ')) ? 1 : 0;
  };
  const matchesFilm = (resultTitle, film) => filmMatch(resultTitle, film) > 0;
  const api = { titleKey, yearOf, filmMatch, matchesFilm };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else Object.assign(root, api);
})(this);
