/*
 * Field extraction for official program pages.
 *
 * Everything here is deliberately conservative: a field is only emitted when
 * the page states it in a form that can be re-checked by hand. Anything
 * ambiguous is left null so the record shows "unknown" instead of a guess.
 */
'use strict';

const { stripTags, decodeEntities } = require('./http.cjs');

const MONTHS = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
};

const CURRENCY = [
  ['GBP', /£|GBP\b/i],
  ['HKD', /HK\$|HKD\b/i],
  ['SGD', /S\$|SGD\b/i],
  ['AUD', /A\$|AUD\b/i],
  ['CAD', /C\$|CAD\b/i],
  ['USD', /US\$|USD\b/i],
  ['EUR', /€|EUR\b/i],
];

function textOf(html) {
  return stripTags(html).replace(/\u00a0/g, ' ');
}

function pickTitle(html) {
  const clean = (s) =>
    s ? decodeEntities(stripTags(s)).replace(/\s+/g, ' ').trim() : null;
  const all = (rx) => {
    const out = [];
    let m;
    while ((m = rx.exec(html))) {
      const v = clean(m[1]);
      if (v) out.push(v);
      if (out.length > 12) break;
    }
    return out;
  };
  const h1s = all(/<h1\b[^>]*>([\s\S]{0,300}?)<\/h1>/gi);
  const h2s = all(/<h2\b[^>]*>([\s\S]{0,300}?)<\/h2>/gi);
  const og = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i);
  const title = html.match(/<title\b[^>]*>([\s\S]{0,300}?)<\/title>/i);
  const ogTitle = clean(og && og[1]);
  const docTitle = clean(title && title[1]);
  return {
    h1: h1s[0] || null,
    h1s,
    h2s,
    ogTitle,
    docTitle,
    candidates: [...h1s, ...h2s, ogTitle, docTitle].filter(Boolean),
  };
}

const STOP = new Set(
  `a an the and or of in for to with at on by from is are be as that this your you our we it its
   online course courses programme programmes program programs postgraduate postgrad graduate
   graduates masters master study studying degree degrees university school college faculty
   department entry requirements home page find search browse explore view all more details
   information apply application overview about us contact news events students international
   taught research part time full`
    .split(/\s+/)
    .filter(Boolean)
);

/** Content words only: generic navigation vocabulary must not create a match. */
function contentTokens(s) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, ' ')
    .split(/\s+/)
    .filter((t) => t && t.length > 1 && !STOP.has(t));
}

/**
 * Compare a listing title with a page heading.
 * Returns 0 when nothing meaningful is shared, so that two unrelated
 * navigation strings cannot be "confirmed" against each other.
 */
function tokenOverlap(a, b) {
  const A = new Set(contentTokens(a));
  const B = new Set(contentTokens(b));
  if (!A.size || !B.size) return 0;
  let hit = 0;
  for (const t of A) if (B.has(t)) hit++;
  if (!hit) return 0;
  const min = Math.min(A.size, B.size);
  // A single shared word is only enough when one side is genuinely a one-word
  // program name (e.g. "MBA").
  if (hit < 2 && !(min === 1 && A.size + B.size <= 5)) return 0;
  return hit / min;
}

function parseMoney(text) {
  const found = [];
  for (const [code, rx] of CURRENCY) {
    // The currency alternative must be grouped, otherwise the alternation
    // swallows the amount capture and `m[1]` comes back undefined.
    const g = new RegExp(`(?:${rx.source})\\s?([0-9]{1,3}(?:,[0-9]{3})+|[0-9]{4,6})`, 'gi');
    let m;
    while ((m = g.exec(text))) {
      const amount = Number(String(m[1]).replace(/,/g, ''));
      if (!Number.isFinite(amount) || amount < 1000 || amount > 250000) continue;
      found.push({ currency: code, amount, index: m.index });
    }
  }
  return found;
}

function scopeNear(text, index) {
  const window = text.slice(Math.max(0, index - 180), index + 180).toLowerCase();
  if (/(per year|per annum|each year|\/\s?year|annual|a year|pa\b|yearly)/.test(window))
    return 'per-year';
  if (/(total|whole (?:programme|program)|entire (?:programme|program)|programme fee|tuition total)/.test(window))
    return 'full-program';
  return null;
}

/**
 * Tuition: needs a currency amount AND a statement of whether it is per year
 * or for the whole program. Otherwise no tuition is recorded.
 */
function parseTuition(text) {
  const all = parseMoney(text);
  if (!all.length) return null;
  const withScope = all
    .map((m) => ({ ...m, scope: scopeNear(text, m.index) }))
    .filter((m) => m.scope);
  if (!withScope.length) return null;
  // Prefer the international / overseas figure when the page mentions it.
  const intl = withScope.filter((m) =>
    /overseas|international/i.test(text.slice(Math.max(0, m.index - 260), m.index + 60))
  );
  const chosen = (intl.length ? intl : withScope).sort((a, b) => b.amount - a.amount)[0];
  return {
    amount: chosen.amount,
    currency: chosen.currency,
    scope: chosen.scope,
    feeStatus: intl.length ? 'international' : 'unspecified',
  };
}

function parseDuration(text) {
  // Only a duration attached to an explicit label counts. A bare "2 years"
  // elsewhere on the page (visa rules, part-time routes, "within 2 years of
  // graduating") is not the programme length.
  const LABEL =
    /(duration|length of (?:the )?(?:programme|program|study|course)|programme length|course length|study mode|full[- ]time|part[- ]time|years? of study)/i;
  const rx = /(\d+(?:\.\d+)?)\s*(?:-|–|to)?\s*(\d+(?:\.\d+)?)?\s*(years?|yrs?|months?)\b/gi;
  let m;
  while ((m = rx.exec(text))) {
    const around = text.slice(Math.max(0, m.index - 90), m.index + m[0].length + 60);
    if (!LABEL.test(around)) continue;
    const unit = m[3].toLowerCase();
    const toYears = (v) => (unit.startsWith('month') ? Math.round((Number(v) / 12) * 2) / 2 : Number(v));
    let min = toYears(m[1]);
    let max = m[2] ? toYears(m[2]) : min;
    if (!Number.isFinite(min) || min <= 0 || min > 8) continue;
    if (!Number.isFinite(max) || max < min) max = min;
    if (max > 8) continue;
    return { min, max };
  }
  return null;
}

function parseIelts(text) {
  const m =
    text.match(/IELTS[^0-9]{0,60}?([0-9](?:\.[05])?)/i) ||
    text.match(/([0-9](?:\.[05])?)\s*(?:overall\s*)?in\s*IELTS/i);
  if (!m) return null;
  const overall = Number(m[1]);
  if (!Number.isFinite(overall) || overall < 4 || overall > 9) return null;
  const sub = text.match(/no (?:less|lower) than\s*([0-9](?:\.[05])?)/i);
  const alt = sub ? { listening: Number(sub[1]), reading: Number(sub[1]), writing: Number(sub[1]), speaking: Number(sub[1]) } : null;
  return { overall, alternatives: alt ? [alt] : [] };
}

function isoFromMatch(day, monthName, year) {
  const key = monthName.slice(0, 3).toLowerCase();
  const mo = MONTHS[key];
  if (!mo) return null;
  const d = Number(day);
  const y = Number(year);
  if (!(d >= 1 && d <= 31) || !(y >= 2024 && y <= 2035)) return null;
  return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

function parseDeadlines(text) {
  const out = [];
  const rx =
    /(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(20\d\d)/gi;
  let m;
  while ((m = rx.exec(text))) {
    const near = text.slice(Math.max(0, m.index - 160), m.index + 40).toLowerCase();
    if (!/deadline|closing date|apply by|applications close|last date/.test(near)) continue;
    const date = isoFromMatch(m[1], m[2], m[3]);
    if (date) out.push({ date });
    if (out.length >= 3) break;
  }
  return out.length ? out : null;
}

function parseEntryYear(text) {
  const m =
    text.match(/(20\d\d)\s*[/-]\s*(\d\d)\s*(?:entry|intake|academic year)/i) ||
    text.match(/(?:entry|intake|starting|academic year)[^0-9]{0,30}(20\d\d)/i);
  if (!m) return null;
  const y = Number(m[1]);
  return y >= 2025 && y <= 2032 ? y : null;
}

function parseMode(text) {
  const ft = /\bfull[- ]time\b/i.test(text);
  const pt = /\bpart[- ]time\b/i.test(text);
  // If a page lists both, the duration figure is ambiguous between them.
  return { mode: ft ? 'full-time' : pt ? 'part-time' : null, ambiguous: ft && pt };
}

module.exports = {
  textOf,
  pickTitle,
  tokenOverlap,
  parseTuition,
  parseDuration,
  parseIelts,
  parseDeadlines,
  parseEntryYear,
  parseMode,
};
