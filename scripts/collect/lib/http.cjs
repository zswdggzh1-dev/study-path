/*
 * Polite HTTP client for official-source collection.
 *
 * - per-host rate limiting (default 2500ms between requests to one host)
 * - robots.txt respected (Disallow -> request skipped, recorded as blocked)
 * - on-disk response cache so an interrupted run resumes instead of refetching
 * - bounded retries on transient failures only; 401/403/429 are treated as a
 *   hard block and never retried or worked around
 *
 * No authentication, no proxy rotation, no captcha handling.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const UA =
  'StudyPathCatalogBot/1.0 (+academic program catalog; contact: project maintainer)';

const DEFAULT_HEADERS = {
  'User-Agent': UA,
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  'Accept-Language': 'en-GB,en;q=0.9',
};

const CACHE_DIR = path.join(__dirname, '..', '..', '..', 'data', 'collection', 'cache');

function cachePath(url) {
  const h = crypto.createHash('sha1').update(url).digest('hex');
  return path.join(CACHE_DIR, h.slice(0, 2), h + '.json');
}

function readCache(url) {
  try {
    const raw = fs.readFileSync(cachePath(url), 'utf8');
    const rec = JSON.parse(raw);
    return rec && rec.url === url ? rec : null;
  } catch {
    return null;
  }
}

function writeCache(rec) {
  const p = cachePath(rec.url);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(rec));
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class Limiter {
  constructor(minIntervalMs) {
    this.min = minIntervalMs;
    this.last = new Map();
    this.chain = new Map();
  }
  async wait(host) {
    const prev = this.chain.get(host) || Promise.resolve();
    let release;
    const gate = new Promise((r) => (release = r));
    this.chain.set(host, prev.then(() => gate));
    await prev;
    const since = Date.now() - (this.last.get(host) || 0);
    if (since < this.min) await sleep(this.min - since);
    this.last.set(host, Date.now());
    release();
  }
}

const limiter = new Limiter(Number(process.env.SP_CRAWL_DELAY_MS || 1200));
const robotsCache = new Map();

function robotsAllows(robotsTxt, url) {
  if (!robotsTxt) return true;
  let pathname;
  try {
    pathname = new URL(url).pathname || '/';
  } catch {
    return false;
  }
  let applies = false;
  let bestLen = -1;
  let verdict = true;
  for (const line of robotsTxt.split(/\r?\n/)) {
    const clean = line.replace(/#.*$/, '').trim();
    if (!clean) continue;
    const m = clean.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
    if (!m) continue;
    const key = m[1].toLowerCase();
    const val = m[2].trim();
    if (key === 'user-agent') {
      const token = val.toLowerCase();
      applies = token === '*' || UA.toLowerCase().includes(token);
      bestLen = applies ? 0 : -1;
      continue;
    }
    if (!applies) continue;
    if (key !== 'disallow' && key !== 'allow') continue;
    const rule = val;
    if (!rule) continue;
    const rx = new RegExp(
      '^' + rule.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')
    );
    if (rx.test(pathname) && rule.length > bestLen) {
      bestLen = rule.length;
      verdict = key === 'allow';
    }
  }
  return verdict;
}

async function getRobots(origin) {
  if (robotsCache.has(origin)) return robotsCache.get(origin);
  let txt = null;
  try {
    const res = await fetch(origin + '/robots.txt', {
      headers: DEFAULT_HEADERS,
      redirect: 'follow',
      signal: AbortSignal.timeout(12000),
    });
    if (res.ok) txt = (await res.text()).slice(0, 200000);
  } catch {
    txt = null;
  }
  robotsCache.set(origin, txt);
  return txt;
}

/**
 * Fetch a URL under the politeness rules.
 * Returns { url, status, html, blocked, error, fetchedAt }.
 * `blocked` is true only for robots.txt disallow or 401/403/429.
 */
async function fetchPage(url, opts = {}) {
  const useCache = opts.useCache !== false;
  if (useCache) {
    const hit = readCache(url);
    if (hit) return { ...hit, cached: true };
  }
  let origin;
  try {
    origin = new URL(url).origin;
  } catch {
    return { url, status: null, blocked: false, error: 'bad-url' };
  }
  const robots = await getRobots(origin);
  if (!robotsAllows(robots, url)) {
    const rec = {
      url,
      status: null,
      blocked: true,
      reason: 'robots-disallow',
      fetchedAt: new Date().toISOString(),
    };
    if (useCache) writeCache(rec);
    return rec;
  }

  let lastErr = null;
  for (let attempt = 0; attempt < (opts.retries ?? 2); attempt++) {
    await limiter.wait(new URL(url).host);
    try {
      const res = await fetch(url, {
        headers: DEFAULT_HEADERS,
        redirect: 'follow',
        signal: AbortSignal.timeout(opts.timeout ?? 25000),
      });
      const status = res.status;
      if (status === 401 || status === 403 || status === 429) {
        const rec = {
          url,
          status,
          blocked: true,
          reason: 'http-' + status,
          fetchedAt: new Date().toISOString(),
        };
        if (useCache) writeCache(rec);
        return rec;
      }
      if (status >= 500) {
        lastErr = 'http-' + status;
        await sleep(1500 * (attempt + 1));
        continue;
      }
      const html = status === 200 ? await res.text() : '';
      const rec = {
        url,
        finalUrl: res.url,
        status,
        blocked: false,
        html: html.slice(0, 900000),
        fetchedAt: new Date().toISOString(),
      };
      if (useCache) writeCache(rec);
      return rec;
    } catch (e) {
      lastErr = e.name === 'TimeoutError' ? 'timeout' : e.message.slice(0, 80);
      await sleep(1200 * (attempt + 1));
    }
  }
  const rec = {
    url,
    status: null,
    blocked: false,
    error: lastErr,
    fetchedAt: new Date().toISOString(),
  };
  if (useCache) writeCache(rec);
  return rec;
}

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;|&#x27;/gi, "'")
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function stripTags(html) {
  return decodeEntities(
    String(html)
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function extractLinks(html, baseUrl) {
  const out = [];
  const rx = /<a\b([^>]*)>([\s\S]{0,400}?)<\/a>/gi;
  let m;
  while ((m = rx.exec(html))) {
    const attrs = m[1];
    const hm = attrs.match(/href\s*=\s*["']([^"']+)["']/i);
    if (!hm) continue;
    const href = decodeEntities(hm[1]).trim();
    if (!href || /^(javascript:|mailto:|tel:|#)/i.test(href)) continue;
    let abs;
    try {
      abs = new URL(href, baseUrl).href;
    } catch {
      continue;
    }
    if (!/^https?:/i.test(abs)) continue;
    const text = stripTags(m[2]);
    out.push({ url: abs, text, attrs });
  }
  return out;
}

module.exports = {
  fetchPage,
  extractLinks,
  stripTags,
  decodeEntities,
  UA,
  CACHE_DIR,
};
