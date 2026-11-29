/*
 * Source URL normalisation.
 *
 * Collection follows each site's own links, and a few institutions still
 * publish plain http:// course URLs. The catalog contract requires https, so a
 * record whose page also answers over https is rewritten to the https form
 * (after checking that it really answers); a record that only works over http
 * is dropped rather than dressed up.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { fetchPage } = require('./lib/http.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const DATA = path.join(ROOT, 'data');
const catalog = JSON.parse(fs.readFileSync(path.join(DATA, 'catalog.json'), 'utf8'));

function httpsVariant(url) {
  try {
    const u = new URL(url);
    if (u.protocol === 'https:') return null;
    u.protocol = 'https:';
    return u.href;
  } catch {
    return null;
  }
}

(async () => {
  const targets = [];
  for (const p of catalog.programs) {
    for (const s of p.sources || []) {
      const alt = httpsVariant(s.url);
      if (alt) targets.push({ program: p, source: s, alt });
    }
  }
  const unique = [...new Set(targets.map((t) => t.alt))];
  console.log(`${targets.length} source URLs over http, ${unique.length} distinct hosts/paths to check`);

  const ok = new Map();
  for (const url of unique) {
    const res = await fetchPage(url, { timeout: 15000, retries: 1 });
    ok.set(url, res.status === 200 && !res.blocked);
  }

  const keep = [];
  let upgraded = 0;
  let dropped = 0;
  for (const p of catalog.programs) {
    const sources = (p.sources || []).map((s) => {
      const alt = httpsVariant(s.url);
      if (alt && ok.get(alt)) {
        upgraded++;
        return { ...s, url: alt };
      }
      return s;
    });
    const stillHttp = sources.some((s) => !/^https:/.test(s.url));
    if (stillHttp) {
      dropped++;
      continue;
    }
    keep.push({ ...p, sources });
  }

  catalog.programs = keep;
  fs.writeFileSync(path.join(DATA, 'catalog.json'), JSON.stringify(catalog, null, 1));
  console.log(`upgraded ${upgraded} URLs; dropped ${dropped} records that only answer over http; programs now ${keep.length}`);
  process.exit(0);
})();
