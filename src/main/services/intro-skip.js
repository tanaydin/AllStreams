// Finds a visible "Skip intro / recap / credits" button in a frame and clicks it (once per
// element). A plain "Skip" is not enough: that is usually an ad's skip button.
const SKIP_TEXT = /\bskip\s*(the\s*)?(intro|recap|opening|op|outro|credits|ending)\b|intro\s*überspringen|vorspann\s*überspringen|[iİ]ntro(yu)?\s*atla|tanıtımı\s*atla|jeneriği\s*atla|passer\s*(l['’]\s*)?(intro|générique|récap)|saltar\s*(la\s*)?(intro|introducción|resumen)|salta\s*(l['’]\s*)?(intro|sigla|riassunto)|pular\s*(a\s*)?(abertura|intro|recapitulação)|пропустить\s*(заставку|интро|титры)|オープニングをスキップ|イントロをスキップ|跳过片头|跳過片頭|인트로\s*건너뛰기/i;
const SKIP_ATTR = /skip[-_ ]?(intro|recap|opening|op|outro|credits)|intro[-_ ]?skip/i;

const skipIntroScript = `(() => {
  const textRe = ${SKIP_TEXT};
  const attrRe = ${SKIP_ATTR};
  const els = document.querySelectorAll('button, a, [role="button"], div[class*="skip" i], span[class*="skip" i]');
  for (const el of els) {
    if (el.dataset.asSkipped) continue;
    const text = (el.innerText || el.textContent || '').trim().slice(0, 60);
    const attrs = [el.id, el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className,
      el.getAttribute('aria-label'), el.getAttribute('title'), el.getAttribute('data-testid')].join(' ');
    if (!textRe.test(text) && !textRe.test(attrs) && !attrRe.test(attrs)) continue;
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    if (r.width < 8 || r.height < 8 || cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) < 0.1) continue;
    el.dataset.asSkipped = '1';
    el.click();
    return text || 'skip';
  }
  return null;
})()`;

module.exports = { skipIntroScript, SKIP_TEXT, SKIP_ATTR };
