/*
 * Stage 4 — merge verified records into the shipped catalog.
 *
 * - existing program ids are never rewritten
 * - a program already in the catalog is not added twice
 * - data/coverage-summary.json is regenerated from the data, never hand-edited
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');
const DATA = path.join(ROOT, 'data');
const COLL = path.join(DATA, 'collection');

const catalog = JSON.parse(fs.readFileSync(path.join(DATA, 'catalog.json'), 'utf8'));
const additions = JSON.parse(fs.readFileSync(path.join(COLL, 'catalog-additions.json'), 'utf8'));

const existingIds = new Set(catalog.programs.map((p) => p.id));
// Existing hand-reviewed records are authoritative: additions never overwrite
// them, they only add programs the catalog did not have.
const fresh = additions.filter((r) => !existingIds.has(r.id));

const programs = [...catalog.programs, ...fresh];
catalog.programs = programs;
catalog.checkedAt = new Date().toISOString().slice(0, 10);

fs.writeFileSync(path.join(DATA, 'catalog.json'), JSON.stringify(catalog, null, 1));

// Dynamic coverage summary.
const reviewed = programs.filter((p) => p.verification === 'reviewed');
const byCountry = {};
const byGroup = {};
const byUniversity = {};
const fields = { identity: reviewed.length, duration: 0, tuition: 0, ielts: 0, deadlines: 0, intakeYear: 0 };
const directionToGroup = {};
for (const g of catalog.taxonomy) for (const d of g.directions) directionToGroup[d] = g.id;

for (const p of reviewed) {
  byCountry[p.country] = (byCountry[p.country] || 0) + 1;
  byUniversity[p.institution] = (byUniversity[p.institution] || 0) + 1;
  const groups = new Set((p.directions || []).map((d) => directionToGroup[d]).filter(Boolean));
  for (const g of groups) byGroup[g] = (byGroup[g] || 0) + 1;
  if (p.duration) fields.duration++;
  if (p.tuition) fields.tuition++;
  if (p.requirements && p.requirements.ielts) fields.ielts++;
  if (p.deadlines && p.deadlines.length) fields.deadlines++;
  if (p.entryYear) fields.intakeYear++;
}

const summary = {
  count: reviewed.length,
  countries: byCountry,
  groups: byGroup,
  fields,
  universities: Object.keys(byUniversity).length,
  programsPerUniversity: byUniversity,
  latest: reviewed.map((p) => p.checkedAt).filter(Boolean).sort().at(-1) || null,
  identityVerified: reviewed.filter((p) => p.verificationLevel === 'identity').length,
  requirementsVerified: reviewed.filter((p) => !p.verificationLevel || p.verificationLevel === 'requirements').length,
};
fs.writeFileSync(path.join(DATA, 'coverage-summary.json'), JSON.stringify(summary, null, 1));

console.log(`catalog programs : ${programs.length} (added ${fresh.length})`);
console.log(`universities     : ${summary.universities}`);
console.log(`countries        : ${JSON.stringify(byCountry)}`);
console.log(`fields           : ${JSON.stringify(fields)}`);
