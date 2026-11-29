/*
 * Stage 3 — turn verified detail records into catalog records.
 *
 * Only `identity === 'confirmed'` details are admitted. A record states:
 *   verification: 'reviewed'        — the official page was fetched and read
 *   verificationLevel: 'identity'   — the program exists and is named correctly
 *                                     on the official page; per-field admission
 *                                     data is NOT fully cross-checked
 *
 * Programs already present in data/catalog.json keep their existing ids so
 * saved/compared references keep working.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { normaliseName, slugId, classifyDirections } = require('./lib/classify.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const DATA = path.join(ROOT, 'data');
const COLL = path.join(DATA, 'collection');

const readJsonl = (f) =>
  fs.existsSync(f)
    ? fs
        .readFileSync(f, 'utf8')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => {
          try {
            return JSON.parse(l);
          } catch {
            return null;
          }
        })
        .filter(Boolean)
    : [];

const institutions = JSON.parse(fs.readFileSync(path.join(COLL, 'universities.json'), 'utf8'));
const byId = new Map(institutions.map((u) => [u.id, u]));
const cities = (() => {
  try {
    return JSON.parse(fs.readFileSync(path.join(COLL, 'cities.json'), 'utf8'));
  } catch {
    return {};
  }
})();

const details = readJsonl(path.join(COLL, 'details.jsonl')).filter(
  (r) => r.identity === 'confirmed' && r.name && r.url
);
const catalog = JSON.parse(fs.readFileSync(path.join(DATA, 'catalog.json'), 'utf8'));

// Existing programs are matched on institution + normalised name so a
// re-collected program is not added twice and its id survives.
const existingByKey = new Map();
for (const p of catalog.programs) {
  existingByKey.set(`${normaliseName(p.institution)}|${normaliseName(p.name)}`, p);
}
const usedIds = new Set(catalog.programs.map((p) => p.id));

function fieldList(rec) {
  const out = ['name'];
  if (rec.fields.duration) out.push('duration');
  if (rec.fields.tuition) out.push('tuition');
  if (rec.fields.ielts) out.push('ielts');
  if (rec.fields.deadlines) out.push('deadlines');
  if (rec.fields.entryYear) out.push('entryYear');
  if (rec.fields.mode) out.push('mode');
  return out;
}

function build(rec) {
  const inst = byId.get(rec.institutionId);
  const country = rec.country || (inst && inst.country) || null;
  const city = cities[rec.institutionId] || (inst && inst.city) || '';
  const name = rec.name.replace(/\s+/g, ' ').trim();

  const key = `${normaliseName(rec.institution)}|${normaliseName(name)}`;
  const existing = existingByKey.get(key);

  let id = existing ? existing.id : slugId(rec.institutionId, name);
  if (!existing) {
    let n = 1;
    const base = id;
    while (usedIds.has(id)) id = `${base}-${++n}`;
    usedIds.add(id);
  }

  const requirements = {
    degree: 'bachelor',
    grade: null,
    subject: null,
    ielts: rec.fields.ielts || null,
    otherTests: 'manual',
    institutionReview: true,
    manualReview: true,
  };

  const tuition = rec.fields.tuition
    ? {
        amount: rec.fields.tuition.amount,
        currency: rec.fields.tuition.currency,
        scope: rec.fields.tuition.scope,
        feeStatus: rec.fields.tuition.feeStatus,
        year: rec.fields.entryYear ? `${rec.fields.entryYear}/${String((rec.fields.entryYear + 1) % 100).padStart(2, '0')}` : null,
        source: 'official-page',
        provisional: true,
      }
    : null;

  return {
    degree: 'master',
    mode: rec.fields.mode || 'full-time',
    verification: 'reviewed',
    verificationLevel: 'identity',
    identityBasis: rec.identityBasis || 'page-heading',
    checkedAt: rec.checkedAt,
    livingCost: null,
    scholarship: null,
    teachingLanguage: null,
    id,
    mergedFromExisting: !!existing,
    institution: rec.institution,
    name,
    country,
    city,
    // Recomputed from the official program name so the classification cannot
    // drift from whatever an earlier run happened to store.
    directions: classifyDirections(name),
    entryYear: rec.fields.entryYear || null,
    duration: rec.fields.duration || null,
    tuition,
    deadlines: rec.fields.deadlines
      ? rec.fields.deadlines.map((d) => ({
          date: d.date,
          label: { 'zh-CN': '官网所示申请截止日期', en: 'Application deadline stated on the official page' },
          source: 'official-page',
        }))
      : null,
    requirements,
    summary: null,
    curriculum: null,
    notes: null,
    sources: [
      {
        id: 'official-page',
        url: rec.url,
        fields: fieldList(rec),
        checkedAt: rec.checkedAt,
        access: 'readable-official-page',
        language: 'en',
        directHttpStatus: rec.httpStatus,
      },
    ],
  };
}

const out = [];
const seenKey = new Map();
for (const rec of details) {
  const r = build(rec);
  const k = `${normaliseName(r.institution)}|${normaliseName(r.name)}`;
  const prev = seenKey.get(k);
  if (!prev) {
    seenKey.set(k, r);
    out.push(r);
    continue;
  }
  // Same program seen twice: merge so no verified fact is thrown away.
  const a = prev;
  const b = r;
  const merged = {
    ...a,
    entryYear: a.entryYear || b.entryYear,
    duration: a.duration || b.duration,
    tuition: a.tuition || b.tuition,
    deadlines: a.deadlines || b.deadlines,
    requirements: { ...a.requirements, ielts: a.requirements.ielts || b.requirements.ielts },
    sources: [...a.sources, ...b.sources.filter((s) => s.url !== a.sources[0].url)],
  };
  seenKey.set(k, merged);
  const i = out.indexOf(a);
  out.splice(i, 1, merged);
}

const fresh = out.filter((r) => !r.mergedFromExisting);
// Internal bookkeeping only; it does not belong in the shipped record.
for (const r of out) delete r.mergedFromExisting;
const report = {
  generatedAt: new Date().toISOString(),
  confirmedDetails: details.length,
  records: out.length,
  newRecords: fresh.length,
  duplicatesOfExisting: out.length - fresh.length,
  universities: new Set(out.map((r) => r.institution)).size,
  countries: out.reduce((a, r) => ((a[r.country] = (a[r.country] || 0) + 1), a), {}),
  byUniversity: out.reduce((a, r) => ((a[r.institution] = (a[r.institution] || 0) + 1), a), {}),
  byDirection: out.reduce((a, r) => {
    for (const d of r.directions) a[d] = (a[d] || 0) + 1;
    return a;
  }, {}),
  completeness: {
    duration: out.filter((r) => r.duration).length,
    tuition: out.filter((r) => r.tuition).length,
    ielts: out.filter((r) => r.requirements.ielts).length,
    deadlines: out.filter((r) => r.deadlines).length,
    entryYear: out.filter((r) => r.entryYear).length,
  },
};

fs.writeFileSync(path.join(COLL, 'catalog-additions.json'), JSON.stringify(out, null, 1));
fs.writeFileSync(path.join(COLL, 'build-report.json'), JSON.stringify(report, null, 1));

console.log(`confirmed details : ${report.confirmedDetails}`);
console.log(`records produced  : ${report.records} (${report.newRecords} new, ${report.duplicatesOfExisting} already in catalog)`);
console.log(`universities      : ${report.universities}`);
console.log(`countries         : ${JSON.stringify(report.countries)}`);
console.log(`completeness      : ${JSON.stringify(report.completeness)}`);
