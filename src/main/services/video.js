// Finding the main <video> of a page. Players usually live in cross-origin iframes,
// but the main process can run scripts in every frame.

// Longest video over one minute in a frame; returns its position, or seeks it first.
const videoScript = (seekTo) => `(() => {
    let best = null;
    for (const v of document.querySelectorAll('video')) {
      if (isFinite(v.duration) && v.duration > 60 && (!best || v.duration > best.duration)) best = v;
    }
    if (!best) return null;
    ${seekTo === undefined ? '' : `best.currentTime = ${Number(seekTo)};`}
    return { t: best.currentTime, d: best.duration, paused: best.paused };
  })()`;

// Toggle picture-in-picture for the main video of a frame: 'none' | 'ok' | 'exit' | 'fail'
const pipScript = `(async () => {
    let best = null;
    for (const v of document.querySelectorAll('video')) {
      if (isFinite(v.duration) && v.duration > 60 && (!best || v.duration > best.duration)) best = v;
    }
    if (!best) return 'none';
    try {
      if (document.pictureInPictureElement) { await document.exitPictureInPicture(); return 'exit'; }
      best.disablePictureInPicture = false;
      await best.requestPictureInPicture();
      return 'ok';
    } catch { return 'fail'; }
  })()`;

// Volume above 100% and levelling run through Web Audio, built on a video only when asked for.
// Chromium silences a cross-origin video without CORS once it is routed through Web Audio, so
// such players are left alone (asAudio returns null). The graph stays on the element:
// source -> [compressor] -> gain -> speakers.
const MAX_BOOST = 3;
const LEVEL_GAIN = 1.6; // make-up gain after the compressor
const AUDIO_HELPER = `
  const asAudio = (v) => {
    if (v.__asAudio) return v.__asAudio;
    const src = v.currentSrc || v.src || '';
    let same = /^(blob|data|mediastream):/i.test(src) || v.crossOrigin != null;
    if (!same) { try { same = new URL(src, location.href).origin === location.origin; } catch { same = false; } }
    if (!same) return null;
    try {
      const ctx = new AudioContext();
      const source = ctx.createMediaElementSource(v);
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -30; comp.knee.value = 20; comp.ratio.value = 4; comp.attack.value = 0.005; comp.release.value = 0.3;
      const gain = ctx.createGain();
      gain.connect(ctx.destination);
      source.connect(gain);
      v.__asAudio = { ctx, source, comp, gain, boost: 1, level: false };
      return v.__asAudio;
    } catch { return null; }
  };
  const asApply = (a) => {
    try { a.source.disconnect(); a.comp.disconnect(); } catch {}
    if (a.level) { a.source.connect(a.comp); a.comp.connect(a.gain); } else a.source.connect(a.gain);
    a.gain.gain.value = a.boost * (a.level ? ${LEVEL_GAIN} : 1);
    if (a.ctx.state !== 'running') a.ctx.resume().catch(() => {});
  };`;

// Turn volume levelling on / off for the main video of a frame: 'on' | 'off' | 'fail' | null (no video)
const levelScript = (on) => `(() => {
    let best = null;
    for (const v of document.querySelectorAll('video')) {
      if (isFinite(v.duration) && v.duration > 60 && (!best || v.duration > best.duration)) best = v;
    }
    if (!best) return null;
    ${AUDIO_HELPER}
    const a = ${on ? 'asAudio(best)' : 'best.__asAudio'};
    if (!a) return ${on ? "'fail'" : "'off'"};
    if (a.level !== ${!!on}) { a.level = ${!!on}; asApply(a); }
    return ${on ? "'on'" : "'off'"};
  })()`;

// Keyboard player controls for the main video: seek, volume, rate, play
// Returns { t, d, volume, rate, paused, boostFail? } after the change, or null when there is no video.
// Volume: Ctrl+Up at 100% boosts further (up to 300%), Ctrl+Down takes the boost back first.
const controlScript = (action, value) => `(() => {
    let best = null;
    for (const v of document.querySelectorAll('video')) {
      if (isFinite(v.duration) && v.duration > 60 && (!best || v.duration > best.duration)) best = v;
    }
    if (!best) return null;
    const v = best, n = ${Number(value) || 0};
    ${AUDIO_HELPER}
    let boostFail = false;
    switch (${JSON.stringify(String(action))}) {
      case 'seek': v.currentTime = Math.max(0, Math.min(v.duration - 1, v.currentTime + n)); break;
      case 'volume': {
        v.muted = false;
        const cur = v.__asAudio;
        if (n > 0 && v.volume >= 0.999) {
          const a = asAudio(v);
          if (!a) { boostFail = true; break; }
          a.boost = Math.min(${MAX_BOOST}, Math.round((a.boost + 0.25) * 100) / 100);
          asApply(a);
        } else if (n < 0 && cur && cur.boost > 1) {
          cur.boost = Math.max(1, Math.round((cur.boost - 0.25) * 100) / 100);
          asApply(cur);
        } else v.volume = Math.max(0, Math.min(1, Math.round((v.volume + n) * 10) / 10));
        break;
      }
      case 'rate': v.playbackRate = Math.max(0.25, Math.min(3, Math.round((v.playbackRate + n) * 100) / 100)); break;
      case 'rateReset': v.playbackRate = 1; break;
      case 'toggle': if (v.paused) v.play().catch(() => {}); else v.pause(); break;
      case 'pause': v.pause(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); break;
    }
    const boost = v.__asAudio ? v.__asAudio.boost : 1;
    return { t: v.currentTime, d: v.duration, volume: v.volume * boost, rate: v.playbackRate, paused: v.paused, boostFail };
  })()`;

// Run code in each frame until one returns a value accepted by isHit; frames can vanish at any time.
// Timers (intro skip, next episode, sleep timer) can still fire while the app closes, after the
// page is destroyed: then there is nothing to look in.
async function inFrames(wc, code, isHit, userGesture = false) {
  let frames;
  try {
    if (!wc || wc.isDestroyed()) return null;
    frames = wc.mainFrame.framesInSubtree;
  } catch { return null; }
  for (const frame of frames) {
    let r = null;
    try { r = await frame.executeJavaScript(code, userGesture); } catch { /* frame gone */ }
    if (isHit(r)) return { frame, result: r };
  }
  return null;
}

async function findVideo(wc) {
  const hit = await inFrames(wc, videoScript(), (r) => !!r);
  return hit && { frame: hit.frame, ...hit.result };
}

const controlVideo = async (wc, action, value) => {
  const hit = await inFrames(wc, controlScript(action, value), (r) => !!r, true);
  return hit ? hit.result : null;
};

const togglePip = async (wc) => {
  const hit = await inFrames(wc, pipScript, (r) => r && r !== 'none', true);
  return hit ? hit.result : 'none';
};

// Volume levelling on the active video: 'on' | 'off' | 'fail' | 'none'
const setLevelling = async (wc, on) => {
  const hit = await inFrames(wc, levelScript(on), (r) => !!r, true);
  return hit ? hit.result : 'none';
};

module.exports = { videoScript, findVideo, togglePip, controlVideo, inFrames, setLevelling, levelScript, MAX_BOOST };
