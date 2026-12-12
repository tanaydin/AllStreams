const test = require('node:test');
const assert = require('node:assert/strict');
const sub = require('../src/main/services/subtitles');

const SRT = '﻿1\r\n00:00:01,500 --> 00:00:03,000\r\n<font color="red">Hello</font> <i>there</i>\r\n\r\n2\r\n00:01:02,000 --> 00:01:04,250\r\n{\\an8}Second\r\nline\r\n\r\nbroken block\r\n';
const VTT = 'WEBVTT\n\nintro\n00:05.000 --> 00:07.500 align:start\nVTT cue\n\n01:00:00.000 --> 01:00:01.000\nLate\n';

test('SRT: times, tags and multi-line cues', () => {
  const c = sub.parseSubtitles(SRT);
  assert.equal(c.length, 2);
  assert.deepEqual(c[0], { start: 1.5, end: 3, text: 'Hello <i>there</i>' });
  assert.equal(c[1].start, 62);
  assert.equal(c[1].text, 'Second\nline');
});

test('WebVTT: short times, settings and hours', () => {
  const c = sub.parseSubtitles(VTT);
  assert.deepEqual(c.map((x) => [x.start, x.end, x.text]), [[5, 7.5, 'VTT cue'], [3600, 3601, 'Late']]);
});

test('legacy Turkish encoding is decoded', () => {
  const bytes = Uint8Array.from([0xde, 0x75, 0x20, 0xfd, 0x73, 0x69, 0xf0]); // "Şu ısiğ" in windows-1254
  assert.equal(sub.decodeSubtitle(bytes, 'tr'), 'Şu ısiğ');
  assert.equal(sub.decodeSubtitle(new TextEncoder().encode('çğü'), 'tr'), 'çğü');
  // Unknown language: Turkish and Cyrillic code pages are guessed
  assert.equal(sub.decodeSubtitle(Uint8Array.from([0xde, 0x69, 0x6d, 0x64, 0x69]), ''), 'Şimdi');
  assert.equal(sub.decodeSubtitle(Uint8Array.from([0xcf, 0xf0, 0xe8, 0xe2, 0xe5, 0xf2]), ''), 'Привет');
  assert.equal(sub.decodeSubtitle(Uint8Array.from([0x63, 0x61, 0x66, 0xe9]), ''), 'café');
});

test('OpenSubtitles results are mapped and sorted by downloads', async () => {
  const json = { data: [
    { attributes: { release: 'A.720p', language: 'tr', download_count: 10, files: [{ file_id: 1 }], feature_details: { title: 'Dune', year: 2021 } } },
    { attributes: { release: 'B.1080p', language: 'tr', download_count: 99, hearing_impaired: true, files: [{ file_id: 2 }], feature_details: {} } },
    { attributes: { release: 'no file', files: [] } },
  ] };
  let url = '';
  const fetchFn = async (u, o) => { url = u; assert.equal(o.headers['Api-Key'], 'k'); return { ok: true, status: 200, json: async () => json }; };
  const r = await sub.searchSubtitles({ query: 'Dune', year: 2021, lang: 'tr', key: 'k', fetchFn });
  assert.match(url, /languages=tr&query=Dune&year=2021/); // sorted, as the API asks
  assert.deepEqual(r.map((x) => [x.fileId, x.hi]), [[2, true], [1, false]]);
  await assert.rejects(sub.searchSubtitles({ query: 'x', lang: 'tr', key: 'bad', fetchFn: async () => ({ ok: false, status: 401 }) }), /key/);
});

test('language codes', () => {
  assert.equal(sub.osLang('pt'), 'pt-BR');
  assert.equal(sub.osLang('zh-TW'), 'zh-TW');
  assert.equal(sub.osLang('tr'), 'tr');
});
