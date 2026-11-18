/*
 * Merge collected institution-policy pages into data/institution-list.json.
 *
 * Rules that keep the asset honest:
 *  - only pages that actually answered are added;
 *  - a page is added with rows ONLY when a real transcribed list exists
 *    (currently Sheffield). Everything else keeps an empty rows array and is
 *    labelled by what the page really is, so the UI never implies that a
 *    missing program/university was judged "not recognised".
 *  - a page that could not be read is NOT added as if it were coverage.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');
const DATA = path.join(ROOT, 'data');
const COLL = path.join(DATA, 'collection');

const list = JSON.parse(fs.readFileSync(path.join(DATA, 'institution-list.json'), 'utf8'));
const collected = JSON.parse(fs.readFileSync(path.join(COLL, 'institution-policies.json'), 'utf8'));

const existingIds = new Set(list.policies.map((p) => p.id));
const added = [];

for (const rec of collected) {
  if (rec.httpStatus !== 200 || rec.blocked) continue;
  if (existingIds.has(rec.id)) continue;

  const kind = rec.kind === 'ranking-rule' ? 'ranking-rule' : 'official-list-page';
  const entry = {
    id: rec.id,
    nameZh: rec.nameZh,
    nameEn: rec.nameEn,
    kind,
    entryYear: null,
    coverage: rec.kind === 'ranking-rule' ? 'rule' : 'link',
    scopeZh:
      rec.kind === 'ranking-rule'
        ? '官方按 211/985/双一流等分组表述入学要求，需按分组核对，不能据此自动判定个案。'
        : '官方入学要求页面；本次未逐条转录院校名单，查询结果仅供参考。',
    scopeEn:
      rec.kind === 'ranking-rule'
        ? 'Official requirements are stated by 211/985/Double First Class groupings; each case needs individual checking.'
        : 'Official entry-requirement page; the institution list was not transcribed in this pass.',
    url: rec.url,
    policyUrl: rec.url,
    checkedAt: rec.checkedAt,
    rows: [],
    note:
      rec.namedInstitutions > 0
        ? `页面出现 ${rec.namedInstitutions} 所中国院校名称，但未逐条转录。`
        : '未发布可逐条核对的院校名单。',
  };
  added.push(entry);
  existingIds.add(rec.id);
}

list.policies.push(...added);
list.checkedAt = new Date().toISOString().slice(0, 10);

fs.writeFileSync(path.join(DATA, 'institution-list.json'), JSON.stringify(list, null, 1));

// The app consumes a JS copy; keep the two identical.
fs.writeFileSync(
  path.join(ROOT, 'src', 'institution-list-data.js'),
  '/* Generated from data/institution-list.json. Facts are independent of UI language. */\nglobalThis.InstitutionListData = ' +
    JSON.stringify(list, null, 2) +
    ';\n'
);

const withRows = list.policies.filter((p) => p.rows.length);
console.log(`policies: ${list.policies.length} (added ${added.length})`);
console.log(`with transcribed rows: ${withRows.length} -> ${withRows.map((p) => p.id).join(', ')}`);
console.log(`total rows: ${list.policies.reduce((n, p) => n + p.rows.length, 0)}`);
