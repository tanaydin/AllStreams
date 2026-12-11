// Google Analytics 4 (Measurement Protocol) settings.
//
// The values are NOT stored in git. They come from, in order:
//   1) environment variables ALLSTREAMS_GA_ID and ALLSTREAMS_GA_SECRET
//   2) src/data/analytics.local.json  { "measurementId": "G-…", "apiSecret": "…" }  (git-ignored;
//      the CI build writes it from repository secrets)
// GA4: Admin → Data streams → (stream) → Measurement ID, and "Measurement Protocol API secrets".
// Empty values = analytics fully off.
let local = {};
try { local = require('./analytics.local.json'); } catch { /* not configured */ }

module.exports = {
  measurementId: process.env.ALLSTREAMS_GA_ID || local.measurementId || '',
  apiSecret: process.env.ALLSTREAMS_GA_SECRET || local.apiSecret || '',
};
