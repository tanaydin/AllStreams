// Video quality written in a result title: "Dune (2021) 1080p", "… HDCAM", "… 4K".
// rank: higher is better; CAM / telesync copies rank lowest. Also loaded by unit tests.
(function (root) {
  const RULES = [
    [/\b(2160p|4k|uhd)\b/i, '4K', 5],
    [/\b(1080p|fhd|full\s*hd)\b/i, '1080p', 4],
    [/\b(720p)\b/i, '720p', 3],
    [/\b(hd(?!cam|ts|tc|rip)|hdrip|web-?dl|webrip|bluray|blu-ray|brrip)\b/i, 'HD', 3],
    [/\b(480p|360p|sd|dvdrip|dvdscr)\b/i, 'SD', 2],
    [/\b(cam|camrip|hdcam|ts|hdts|telesync|tc|telecine)\b/i, 'CAM', 0],
  ];
  function qualityOf(title) {
    const t = String(title || '');
    // CAM wins over "HD" in titles like "HDCAM" / "HD TS"
    if (/\b(cam|camrip|hdcam|hdts|telesync|telecine)\b/i.test(t)) return { label: 'CAM', rank: 0 };
    for (const [re, label, rank] of RULES) if (re.test(t)) return { label, rank };
    return null;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { qualityOf };
  else root.qualityOf = qualityOf;
})(this);
