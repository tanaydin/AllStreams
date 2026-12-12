// Finding the "next episode" link or button on a page.
//
// The two scoring functions are plain, self-contained functions: they are unit tested in Node
// and also injected (via toString) into the page frames by findNextScript().

// +5 when the candidate URL equals the current one with exactly one number increased by 1
// (e.g. /show/s1/e4 → /show/s1/e5, ?ep=4 → ?ep=5)
function urlStepScore(current, href) {
  try {
    const a = new URL(current), b = new URL(href, current);
    if (a.host !== b.host) return 0;
    const pa = a.pathname + a.search, pb = b.pathname + b.search;
    if (pa.replace(/\d+/g, '#') !== pb.replace(/\d+/g, '#')) return 0;
    const na = pa.match(/\d+/g) || [], nb = pb.match(/\d+/g) || [];
    let changed = -1;
    for (let i = 0; i < na.length; i++) {
      if (Number(na[i]) === Number(nb[i])) continue;
      if (changed >= 0) return 0; // more than one number changed
      changed = i;
    }
    return changed >= 0 && Number(nb[changed]) === Number(na[changed]) + 1 ? 5 : 0;
  } catch { return 0; }
}

// Score one candidate { text, meta, rel, href }; 5 or more = confident enough to use
function scoreNextCandidate(c, currentUrl) {
  const text = String(c.text || '').toLowerCase().replace(/\s+/g, ' ').trim();
  const meta = String(c.meta || '').toLowerCase();
  if (text.length > 60) return 0;
  const all = text + ' ' + meta;
  if (/\b(prev|previous)\b|önceki|zurück|précédent|anterior|предыдущ|上一|前の|이전/.test(all)) return 0;
  const NEXT = /\bnext\b|sonraki|nächste|naechste|suivant|siguiente|próximo|proximo|prossimo|volgende|następn|следующ|наступн|下一|次の|다음|berikutnya|tiếp/;
  const EPISODE = /episode|\bep\b|bölüm|folge|épisode|episodio|aflevering|odcinek|серия|епізод|集|話|화|tập/;
  let s = 0;
  if (c.rel === 'next') s += 3;
  // Icon-only buttons: "next" + "episode" in the class name is as strong as visible text
  if (NEXT.test(text)) s += 3; else if (NEXT.test(meta)) s += EPISODE.test(meta) ? 3 : 2;
  if (EPISODE.test(all)) s += 2;
  if (/^(›|»|→|>>|⏭|▶▶)$/.test(text)) s += 1;
  // "Next page" of a list is not the next episode
  if (/\bpage\b|sayfa|seite|pagination|pager|comment/.test(all) && !EPISODE.test(all)) s -= 4;
  if (c.href && currentUrl) s += urlStepScore(currentUrl, c.href);
  return s;
}

const MIN_SCORE = 5;

// Runs in a frame: best candidate { score, text, href?, clickId? } or null.
// The element is tagged with data-allstreams-next so it can be clicked later in its own frame.
const findNextScript = () => `(() => {
  ${urlStepScore.toString()}
  ${scoreNextCandidate.toString()}
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  document.querySelectorAll('[data-allstreams-next]').forEach((e) => e.removeAttribute('data-allstreams-next'));
  let best = null;
  const els = document.querySelectorAll('a[href], button, [role="button"], [class*="next" i], [id*="next" i]');
  for (const el of els) {
    if (!visible(el)) continue;
    const href = el.tagName === 'A' && !/^(javascript:|#)/i.test(el.getAttribute('href') || '') ? el.href : '';
    const c = {
      text: el.innerText || el.textContent || '',
      meta: [el.className, el.id, el.getAttribute('aria-label'), el.getAttribute('title'), el.getAttribute('data-tooltip')].filter((x) => typeof x === 'string').join(' '),
      rel: (el.getAttribute('rel') || '').toLowerCase(),
      href,
    };
    if (href && href.split('#')[0] === location.href.split('#')[0]) continue;
    const score = scoreNextCandidate(c, location.href);
    if (score >= ${MIN_SCORE} && (!best || score > best.score)) best = { score, el, text: c.text.trim().slice(0, 60), href };
  }
  if (!best) return null;
  best.el.setAttribute('data-allstreams-next', '1');
  return { score: best.score, text: best.text, href: best.href };
})()`;

// Clicks the element tagged by findNextScript
const clickNextScript = `(() => { const el = document.querySelector('[data-allstreams-next]'); if (el) { el.click(); return true; } return false; })()`;

// Seconds before the end at which the countdown may start. Episode pages use the user's choice
// (during the end credits); other videos, and any unknown value, only at the very end.
const END_SEC = 15;
const CREDITS_LEADS = [15, 30, 60, 90, 120];
function countdownStart(lead, isEpisode) {
  return isEpisode && CREDITS_LEADS.includes(Number(lead)) ? Number(lead) : END_SEC;
}

module.exports = { urlStepScore, scoreNextCandidate, findNextScript, clickNextScript, MIN_SCORE, countdownStart, CREDITS_LEADS };
