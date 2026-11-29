/*
 * Stage 1 — discovery of candidate program pages.
 *
 * Strategy (per institution):
 *   1. fetch the homepage and collect same-host links that look like
 *      postgraduate course listings;
 *   2. add a set of conventional catalog paths as fallbacks;
 *   3. fetch each candidate and score it by how many degree-bearing links it
 *      contains; keep the best pages;
 *   4. follow simple pagination on the best pages.
 *
 * Only links are gathered here. Nothing is a catalog record until stage 2
 * fetches the detail page and confirms identity.
 *
 * Resumable: data/collection/state.json + on-disk HTTP cache.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { fetchPage, extractLinks } = require('./lib/http.cjs');
const { isMasterTitle } = require('./lib/classify.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const DATA = path.join(ROOT, 'data', 'collection');
const CANDIDATES = path.join(DATA, 'candidates.jsonl');
const STATE = path.join(DATA, 'state.json');

const LIST_HINT = /(postgraduate|post-graduate|masters|master's|graduate|taught|pg-?taught)/i;
const BAD_URL =
  /(\/profiles?\/|\/people\/|\/staff\/|\/news\/|\/events?\/|\/blog\/|\/alumni\/|\/research-groups?\/|\/jobs?\/|\/about\/|\/contact\/|\.(pdf|jpe?g|png|gif|svg|zip|docx?|xlsx?)($|\?))/i;
const COURSE_URL =
  /(course|courses|programme|programmes|program|programs|degree|degrees|masters|postgrad|graduate|study)/i;

const GUESS_PATHS = [
  '/postgraduate/taught/',
  '/postgraduate/courses/',
  '/postgraduate/course/',
  '/postgraduate/',
  '/postgrad/',
  '/study/postgraduate/',
  '/study/postgraduate/taught/courses/',
  '/study/postgraduate/taught/',
  '/courses/postgraduate/',
  '/courses/postgraduate-2027/taught-postgraduate-courses/',
  '/courses/postgraduate-2026/taught-postgraduate-courses/',
  '/courses/',
  '/masters/',
  '/masters/courses/',
  '/graduate/programs/',
  '/graduate/programmes/',
  '/graduate/',
  '/programmes/',
  '/en/masters/masters-programmes/',
  '/academics/graduate/',
  '/study/courses/',
  '/pg/',
];

const MAX_CANDIDATE_PAGES = 22;
const MAX_KEEP = 3;
const MAX_PAGES_PER_LISTING = 4;
const PAGINATION = /(page=|\/page\/|\?start=|\/p\/\d|next)/i;
const RETRY_BELOW = 3;

function loadState() {
  try {
    return JSON.parse(fs.readFileSync(STATE, 'utf8'));
  } catch {
    return { done: {} };
  }
}
function saveState(s) {
  fs.writeFileSync(STATE, JSON.stringify(s, null, 1));
}

function programLinks(html, pageUrl) {
  const seen = new Set();
  const out = [];
  for (const link of extractLinks(html, pageUrl)) {
    if (link.url === pageUrl) continue;
    if (BAD_URL.test(link.url)) continue;
    if (!isMasterTitle(link.text)) continue;
    if (!COURSE_URL.test(link.url)) continue;
    if (seen.has(link.url)) continue;
    seen.add(link.url);
    out.push({ title: link.text.replace(/\s+/g, ' ').trim(), url: link.url, from: pageUrl });
  }
  return out;
}

async function discoverInstitution(inst) {
  const base = new URL(inst.homepage);
  const res = {
    institutionId: inst.id,
    homepageStatus: null,
    blocked: false,
    reason: null,
    listings: [],
    programs: [],
  };

  const home = await fetchPage(inst.homepage, { timeout: 18000, retries: 1 });
  res.homepageStatus = home.status;
  if (home.blocked) {
    res.blocked = true;
    res.reason = home.reason;
    return res;
  }

  const candidates = [];
  const seen = new Set();
  const push = (url) => {
    const k = url.replace(/\/$/, '');
    if (seen.has(k)) return;
    seen.add(k);
    candidates.push(url);
  };

  // Explicit, hand-checked catalog URLs take priority over anything guessed.
  for (const seed of inst.seeds || []) push(seed);
  // Subdomain catalogs (courses.<domain>) are common and cheap to try.
  if (base.host.startsWith('www.')) {
    for (const sub of ['courses.', 'study.', 'programmes.'])
      push(`https://${sub}${base.host.slice(4)}/`);
  }
  if (home.html) {
    for (const l of extractLinks(home.html, inst.homepage)) {
      let host;
      try {
        host = new URL(l.url).host;
      } catch {
        continue;
      }
      if (host !== base.host) continue;
      if (BAD_URL.test(l.url)) continue;
      if (LIST_HINT.test(l.url) || LIST_HINT.test(l.text)) push(l.url);
    }
  }
  for (const p of GUESS_PATHS) push(inst.homepage.replace(/\/$/, '') + p);

  const scored = [];
  const visitedPages = [];
  async function scorePage(url) {
    const page = await fetchPage(url, { timeout: 18000, retries: 1 });
    if (!page.html) return null;
    visitedPages.push(page);
    const links = programLinks(page.html, page.finalUrl || url);
    res.listings.push({ url, status: page.status, links: links.length });
    const entry = { url, page, links };
    if (links.length >= 3) scored.push(entry);
    return entry;
  }

  for (const url of candidates.slice(0, MAX_CANDIDATE_PAGES)) await scorePage(url);

  // Wave 2: several sites route the catalog two hops down (topic page ->
  // course finder). If no page yielded a real catalog yet, descend one level.
  const best = () => (scored.length ? Math.max(...scored.map((s) => s.links.length)) : 0);
  if (best() < 20) {
    const deep = [];
    const seenDeep = new Set();
    for (const page of visitedPages) {
      for (const l of extractLinks(page.html, page.finalUrl || page.url)) {
        let host;
        try {
          host = new URL(l.url).host;
        } catch {
          continue;
        }
        if (host !== base.host) continue;
        if (BAD_URL.test(l.url)) continue;
        if (!COURSE_URL.test(l.url)) continue;
        if (!/(course|programme|masters|postgraduate|taught|graduate)/i.test(l.url)) continue;
        if (seen.has(l.url.replace(/\/$/, ''))) continue;
        const k = l.url;
        if (seenDeep.has(k)) continue;
        seenDeep.add(k);
        deep.push(k);
      }
    }
    for (const url of deep.slice(0, 10)) await scorePage(url);
  }

  scored.sort((a, b) => b.links.length - a.links.length);

  for (const k of scored.slice(0, MAX_KEEP)) {
    res.programs.push(...k.links);
    const paged = [];
    for (const l of extractLinks(k.page.html, k.page.finalUrl || k.url)) {
      if (!PAGINATION.test(l.url)) continue;
      try {
        if (new URL(l.url).host !== base.host) continue;
      } catch {
        continue;
      }
      if (/\/(news|events|blog)\//.test(l.url)) continue;
      paged.push(l.url);
    }
    for (const p of [...new Set(paged)].slice(0, MAX_PAGES_PER_LISTING - 1)) {
      const page = await fetchPage(p, { timeout: 15000, retries: 1 });
      if (!page.html) continue;
      const links = programLinks(page.html, page.finalUrl || p);
      if (links.length) {
        res.programs.push(...links);
        res.listings.push({ url: p, status: page.status, links: links.length, page: true });
      }
    }
  }

  // Wave 3: sitemap fallback. Many catalogs are rendered client-side, so the
  // listing HTML carries no links. Official sitemaps still enumerate the real
  // course URLs, which stage 2 verifies page by page.
  if (best() < 20 && res.programs.length < 20) {
    const sitemapLinks = await discoverFromSitemaps(inst, base.host);
    res.listings.push({ url: 'sitemap', links: sitemapLinks.length });
    res.programs.push(...sitemapLinks);
  }

  const byUrl = new Map();
  for (const p of res.programs) if (!byUrl.has(p.url)) byUrl.set(p.url, p);
  res.programs = [...byUrl.values()];
  return res;
}

function courseUrlScore(url) {
  let score = 0;
  if (/\/courses?\//i.test(url)) score += 2;
  if (/(postgraduate|postgrad|masters|graduate|pg)/i.test(url)) score += 3;
  if (/(programme|program|degree)/i.test(url)) score += 1;
  if (/\.(pdf|jpe?g|png|gif|svg|zip|docx?|xlsx?)(\?|$)/i.test(url)) score -= 5;
  return score;
}

async function discoverFromSitemaps(inst, host) {
  const origin = new URL(inst.homepage).origin;
  const sitemaps = [];
  const robots = await fetchPage(origin + '/robots.txt', { timeout: 12000, retries: 1 });
  if (robots.html || robots.status === 200) {
    for (const line of String(robots.html || '').split('\n')) {
      const m = line.match(/^\s*sitemap\s*:\s*(\S+)/i);
      if (m) sitemaps.push(m[1].trim());
    }
  }
  for (const p of ['/sitemap.xml', '/sitemap_index.xml', '/sitemap-index.xml'])
    sitemaps.push(origin + p);

  const queue = [...new Set(sitemaps)].slice(0, 3);
  const seenSm = new Set();
  const urls = [];
  let fetched = 0;

  while (queue.length && fetched < 10 && urls.length < 900) {
    const sm = queue.shift();
    if (seenSm.has(sm)) continue;
    seenSm.add(sm);
    const page = await fetchPage(sm, { timeout: 20000, retries: 1 });
    fetched++;
    const body = page.html;
    if (!body) continue;
    const locs = [...body.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) =>
      m[1].replace(/&amp;/g, '&')
    );
    if (/<sitemapindex/i.test(body)) {
      const children = locs
        .filter((u) => /course|programme|program|study|degree|postgrad|graduate|masters/i.test(u))
        .slice(0, 8);
      queue.push(...children);
      continue;
    }
    for (const u of locs) {
      if (courseUrlScore(u) < 3) continue;
      if (BAD_URL.test(u)) continue;
      try {
        if (new URL(u).host !== host) continue;
      } catch {
        continue;
      }
      urls.push(u);
    }
  }

  const out = [];
  const seen = new Set();
  for (const u of urls) {
    if (seen.has(u)) continue;
    seen.add(u);
    const slug = u
      .replace(/[?#].*$/, '')
      .replace(/\/$/, '')
      .split('/')
      .pop()
      .replace(/[-_]+/g, ' ')
      .trim();
    out.push({ title: slug, url: u, from: 'sitemap', titleSource: 'url-slug' });
  }
  return out.sort((a, b) => courseUrlScore(b.url) - courseUrlScore(a.url)).slice(0, 400);
}

async function main() {
  const only = process.argv.slice(2).filter((a) => !a.startsWith('-'));
  const limitArg = process.argv.find((a) => a.startsWith('--limit='));
  const limit = limitArg ? Number(limitArg.split('=')[1]) : 0;
  const unis = JSON.parse(fs.readFileSync(path.join(DATA, 'universities.json'), 'utf8'));
  // Optional per-institution catalog seeds, keyed by institution id.
  try {
    const overlay = JSON.parse(fs.readFileSync(path.join(DATA, 'seeds.json'), 'utf8')).seeds || {};
    for (const u of unis) if (overlay[u.id]) u.seeds = overlay[u.id];
  } catch {
    /* seeds are optional */
  }
  const targets = only.length ? unis.filter((u) => only.includes(u.id)) : unis;
  const state = loadState();
  // A site that yielded almost nothing is retried on the next run (template set
  // may have grown); a site that produced a real catalog is not refetched.
  const todo = targets
    .filter((u) => {
      const d = state.done[u.id];
      return !d || (d.links || 0) < RETRY_BELOW;
    })
    .slice(0, limit || undefined);
  console.log(
    `discovery: ${todo.length} to scan, ${Object.keys(state.done).length} already done, ${targets.length} targeted`
  );

  const stream = fs.createWriteStream(CANDIDATES, { flags: 'a' });
  let idx = 0;
  let inFlight = 0;
  let total = 0;

  await new Promise((resolve) => {
    const pump = () => {
      if (idx >= todo.length && inFlight === 0) return resolve();
      while (inFlight < 24 && idx < todo.length) {
        const inst = todo[idx++];
        inFlight++;
        discoverInstitution(inst)
          .then((r) => {
            state.done[inst.id] = {
              at: new Date().toISOString().slice(0, 10),
              links: r.programs.length,
              blocked: r.blocked,
              status: r.homepageStatus,
            };
            total += r.programs.length;
            for (const p of r.programs)
              stream.write(
                JSON.stringify({
                  institutionId: inst.id,
                  country: inst.country,
                  institution: inst.name,
                  title: p.title,
                  url: p.url,
                  from: p.from,
                }) + '\n'
              );
            const flag = r.blocked ? 'BLOCKED' : String(r.homepageStatus);
            console.log(`  ${inst.id.padEnd(32)} ${flag.padEnd(8)} ${String(r.programs.length).padStart(4)}`);
            saveState(state);
          })
          .catch((e) => console.log(`  ${inst.id} FAILED ${e.message}`))
          .finally(() => {
            inFlight--;
            pump();
          });
      }
    };
    pump();
  });

  stream.end();
  console.log(`\n${total} candidate links -> ${CANDIDATES}`);
  process.exit(0);
}

main();
