/*
 * Report generator. Every number here is computed from the shipped data and the
 * collection logs — nothing is hard-coded, so the documents cannot drift.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');
const DATA = path.join(ROOT, 'data');
const COLL = path.join(DATA, 'collection');
const DOCS = path.join(ROOT, 'docs');

const readJson = (f, fb) => {
  try {
    return JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch {
    return fb;
  }
};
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

const catalog = readJson(path.join(DATA, 'catalog.json'), { programs: [], taxonomy: [] });
const list = readJson(path.join(DATA, 'institution-list.json'), { policies: [] });
const universities = readJson(path.join(COLL, 'universities.json'), []);
const state = readJson(path.join(COLL, 'state.json'), { done: {} });
const details = readJsonl(path.join(COLL, 'details.jsonl'));
const policies = readJson(path.join(COLL, 'institution-policies.json'), []);

const programs = catalog.programs || [];
const directionGroup = {};
for (const g of catalog.taxonomy || []) for (const d of g.directions) directionGroup[d] = g.id;
const countryLabel = {};
for (const c of catalog.countries || []) countryLabel[c.id] = (c.name && (c.name['zh-CN'] || c.name.en)) || c.id;
const groupLabel = {
  computing: '计算机',
  business: '商科',
  engineering: '工程',
  media: '传媒',
  arts: '艺术设计',
  social: '社会科学',
  science: '自然环境科学',
};
const unclassified = (programs || []).filter((p) => !(p.directions || []).length).length;

const byCountry = {};
const byUniversity = {};
const byGroup = {};
const completeness = { identity: programs.length, duration: 0, tuition: 0, ielts: 0, deadlines: 0, entryYear: 0, grade: 0, subject: 0 };
for (const p of programs) {
  byCountry[p.country] = (byCountry[p.country] || 0) + 1;
  byUniversity[p.institution] = (byUniversity[p.institution] || 0) + 1;
  for (const g of new Set((p.directions || []).map((d) => directionGroup[d]).filter(Boolean)))
    byGroup[g] = (byGroup[g] || 0) + 1;
  if (p.duration) completeness.duration++;
  if (p.tuition) completeness.tuition++;
  if (p.requirements && p.requirements.ielts) completeness.ielts++;
  if (p.deadlines && p.deadlines.length) completeness.deadlines++;
  if (p.entryYear) completeness.entryYear++;
  if (p.requirements && p.requirements.grade) completeness.grade++;
  if (p.requirements && p.requirements.subject) completeness.subject++;
}

const identityOnly = programs.filter((p) => p.verificationLevel === 'identity').length;
const fullyChecked = programs.length - identityOnly;

const attempts = Object.entries(state.done || {});
const blocked = attempts.filter(([, v]) => v.blocked).map(([id]) => id);
const produced = attempts.filter(([, v]) => (v.links || 0) >= 3).length;

const detailTally = details.reduce((a, r) => ((a[r.identity] = (a[r.identity] || 0) + 1), a), {});

const listKinds = list.policies.reduce((a, p) => ((a[p.kind] = (a[p.kind] || 0) + 1), a), {});
const listRows = list.policies.reduce((n, p) => n + (p.rows ? p.rows.length : 0), 0);
const reachablePolicies = policies.filter((p) => p.httpStatus === 200).length;

const pct = (n) => `${Math.round((n / Math.max(1, programs.length)) * 100)}%`;

const report = {
  generatedAt: new Date().toISOString(),
  catalog: {
    programs: programs.length,
    universities: Object.keys(byUniversity).length,
    countries: Object.keys(byCountry).length,
    byCountry,
    byGroup,
    byUniversity,
    completeness,
    identityVerified: identityOnly,
    requirementsVerified: fullyChecked,
  },
  collection: {
    institutionsTargeted: universities.length,
    institutionsScanned: attempts.length,
    institutionsWithCatalog: produced,
    institutionsBlocked: blocked.length,
    blockedList: blocked,
    candidateLinks: readJsonl(path.join(COLL, 'candidates.jsonl')).length,
    detailsChecked: details.length,
    detailTally,
  },
  institutionList: {
    policies: list.policies.length,
    kinds: listKinds,
    transcribedRows: listRows,
    reachablePolicyPages: reachablePolicies,
    checkedPages: policies.length,
  },
};

fs.writeFileSync(path.join(DOCS, 'collection-report.json'), JSON.stringify(report, null, 1));

const lines = [];
lines.push('# 数据扩充报告（自动生成）');
lines.push('');
lines.push(`生成时间：${report.generatedAt}`);
lines.push('');
lines.push('## 目录现状');
lines.push('');
lines.push(`- 硕士项目：**${programs.length}** 条`);
lines.push(`- 大学：**${report.catalog.universities}** 所`);
lines.push(`- 国家/地区：**${report.catalog.countries}** 个`);
lines.push(`- 仅项目身份已核实（申请条件未逐项复核）：${identityOnly} 条`);
lines.push(`- 申请条件已完整复核：${fullyChecked} 条`);
lines.push('');
lines.push('### 国家分布');
lines.push('');
lines.push('| 国家/地区 | 项目数 |');
lines.push('| --- | --- |');
for (const [k, v] of Object.entries(byCountry).sort((a, b) => b[1] - a[1]))
  lines.push(`| ${countryLabel[k] || k} | ${v} |`);
lines.push('');
lines.push('### 学科分布');
lines.push('');
lines.push('| 学科组 | 项目数 |');
lines.push('| --- | --- |');
for (const [k, v] of Object.entries(byGroup).sort((a, b) => b[1] - a[1]))
  lines.push(`| ${groupLabel[k] || k} | ${v} |`);
lines.push(`| 未归类（项目名未命中任何专业规则） | ${unclassified} |`);
lines.push('');
lines.push('### 字段完整度');
lines.push('');
lines.push('| 字段 | 已核实条数 | 占比 |');
lines.push('| --- | --- | --- |');
const labels = { duration: '学制', tuition: '学费', ielts: '雅思', deadlines: '截止日期', entryYear: '入学年份', grade: '成绩要求', subject: '专业背景' };
for (const k of ['duration', 'tuition', 'ielts', 'deadlines', 'entryYear', 'grade', 'subject'])
  lines.push(`| ${labels[k]} | ${completeness[k]} | ${pct(completeness[k])} |`);
lines.push('');
lines.push('## 采集覆盖');
lines.push('');
lines.push(`- 目标机构：${universities.length} 所`);
lines.push(`- 已扫描官网：${attempts.length} 所，其中产出可用目录的 ${produced} 所`);
lines.push(`- 被官网拒绝（401/403/429 或 robots 禁止）：${blocked.length} 所`);
lines.push(`- 候选课程链接：${readJsonl(path.join(COLL, 'candidates.jsonl')).length} 条`);
lines.push(`- 逐页核实：${details.length} 页（确认 ${detailTally.confirmed || 0}、弱匹配 ${detailTally.weak || 0}、非项目页 ${detailTally.rejected || 0}、不可读 ${detailTally.unverified || 0}）`);
lines.push('');
lines.push('## 本科院校认可 List');
lines.push('');
lines.push(`- 收录政策条目：${list.policies.length} 条`);
lines.push(`- 可逐条转录的名单行：${listRows} 行`);
lines.push(`- 覆盖类型：${JSON.stringify(listKinds)}`);
lines.push(`- 本次实际读取成功的官方政策页：${reachablePolicies} / ${policies.length}`);
lines.push('');
lines.push('## 未达成的目标与原因');
lines.push('');
lines.push('目标为 200 所大学 / 3000 个项目 / 50 所 List 覆盖。实际结果见上表。主要缺口原因：');
lines.push('');
lines.push('1. **官网硬拦截**：多所目标大学（含 Oxford、UCL、Melbourne、Monash、Columbia、Toronto 等）对自动化访问返回 403，按规则不做绕过，直接记录为未采集。');
lines.push('2. **目录为前端渲染**：部分大学（多数香港、澳洲、北美站点）的课程目录由 JavaScript 动态加载，静态抓取拿不到逐条链接；sitemap 兜底能拿到 URL，但其中大量是新闻/主题页，逐页核实后被判为非项目页。');
lines.push('3. **认可名单不公开**：多数英国大学只发布入学要求说明，不发布可逐条比对的中国院校名单；按规则不能被记作"可自动判断"，因此只登记为官方查询链接。');
lines.push('');
fs.writeFileSync(path.join(DOCS, 'DATA-EXPANSION.md'), lines.join('\n'));

// Keep the README coverage block in sync with the data.
const readmePath = path.join(ROOT, 'README.md');
if (fs.existsSync(readmePath)) {
  const readme = fs.readFileSync(readmePath, 'utf8');
  const block = [];
  block.push('## 当前真实覆盖');
  block.push('');
  block.push(
    `**${programs.length} 个真实硕士项目，${report.catalog.universities} 所大学，${report.catalog.countries} 个国家/地区。** 每项均逐页访问校方官方项目页确认项目身份与链接；字段核对范围单独记录，不等于全部申请要求已核实。`
  );
  block.push('');
  block.push('| 国家/地区 | 项目数 |');
  block.push('| --- | ---: |');
  for (const [k, v] of Object.entries(byCountry).sort((a, b) => b[1] - a[1]))
    block.push(`| ${countryLabel[k] || k} | ${v} |`);
  block.push('');
  block.push(
    `专业类（可多标签，不相加当总数）：${Object.entries(byGroup)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `${groupLabel[k] || k} ${v}`)
      .join('、')}；另有 ${unclassified} 条项目名未命中任何专业规则，未强行归类。`
  );
  block.push('');
  block.push(
    `字段覆盖：身份/官方链接 ${programs.length}，学制 ${completeness.duration}，明确口径学费 ${completeness.tuition}，雅思 ${completeness.ielts}，明确截止日期 ${completeness.deadlines}，明确入学年份 ${completeness.entryYear}，成绩要求 ${completeness.grade}，专业背景 ${completeness.subject}。其余字段显示待确认；未明确年份不自动补成最新年份。`
  );
  block.push('');
  block.push(
    `核实层级：项目身份已核实 ${identityOnly} 条；申请条件已完整复核 ${fullyChecked} 条。详细缺口见 docs/DATA-EXPANSION.md。`
  );
  block.push('');
  block.push('本区块由 `scripts/collect/report.cjs` 依据实际数据生成，请勿手工修改。');
  const next = readme.replace(
    /<!-- coverage:start -->[\s\S]*?<!-- coverage:end -->/,
    `<!-- coverage:start -->\n${block.join('\n')}\n<!-- coverage:end -->`
  );
  fs.writeFileSync(readmePath, next);
}

console.log(`programs=${programs.length} universities=${report.catalog.universities} countries=${report.catalog.countries}`);
console.log(`identity-only=${identityOnly} fully-checked=${fullyChecked}`);
console.log(`list policies=${list.policies.length} rows=${listRows} kinds=${JSON.stringify(listKinds)}`);
console.log(`blocked hosts=${blocked.length} scanned=${attempts.length}`);
