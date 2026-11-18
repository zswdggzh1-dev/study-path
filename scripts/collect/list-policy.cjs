/*
 * Institution List collection (stage L).
 *
 * For each target university this reads the university's own China entry
 * requirement material and records what that material actually is:
 *
 *   named-list      — the page publishes an actual list of Chinese institutions
 *   partial-list    — a list exists but only for some faculties/programmes
 *   ranking-rule    — admission is stated by a published ranking/band rule
 *                     (211/985/Double First Class) rather than a named list
 *   official-link-only — only a general page exists; no automatic judgement is
 *                     possible from it
 *
 * A page is only classified as containing a list when it really names a
 * substantial number of Chinese institutions. Anything else is recorded as
 * official-link-only, never upgraded to look better.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { fetchPage, stripTags } = require('./lib/http.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const COLL = path.join(ROOT, 'data', 'collection');

const TARGETS = [
  ['birmingham', '伯明翰大学', 'University of Birmingham', 'https://www.birmingham.ac.uk/international/students/country/china'],
  ['bristol', '布里斯托大学', 'University of Bristol', 'https://www.bristol.ac.uk/international/countries/china.html'],
  ['cambridge', '剑桥大学', 'University of Cambridge', 'https://www.postgraduate.study.cam.ac.uk/international/china'],
  ['durham', '杜伦大学', 'Durham University', 'https://www.durham.ac.uk/study/international/country-information/china/'],
  ['edinburgh', '爱丁堡大学', 'University of Edinburgh', 'https://www.ed.ac.uk/studying/international/country/china'],
  ['exeter', '埃克塞特大学', 'University of Exeter', 'https://www.exeter.ac.uk/internationalstudents/countries/china/'],
  ['glasgow', '格拉斯哥大学', 'University of Glasgow', 'https://www.gla.ac.uk/international/country/china/'],
  ['kings', '伦敦国王学院', "King's College London", 'https://www.kcl.ac.uk/study/international/country/china'],
  ['lancaster', '兰卡斯特大学', 'Lancaster University', 'https://www.lancaster.ac.uk/study/international/china/'],
  ['leeds', '利兹大学', 'University of Leeds', 'https://www.leeds.ac.uk/international-country-china'],
  ['liverpool', '利物浦大学', 'University of Liverpool', 'https://www.liverpool.ac.uk/study/international/country/china/'],
  ['loughborough', '拉夫堡大学', 'Loughborough University', 'https://www.lboro.ac.uk/international/countries/china/'],
  ['manchester', '曼彻斯特大学', 'The University of Manchester', 'https://www.manchester.ac.uk/study/international/country/china/'],
  ['newcastle', '纽卡斯尔大学', 'Newcastle University', 'https://www.ncl.ac.uk/international/country/china/'],
  ['nottingham', '诺丁汉大学', 'University of Nottingham', 'https://www.nottingham.ac.uk/studywithus/international-applicants/country/china'],
  ['oxford', '牛津大学', 'University of Oxford', 'https://www.ox.ac.uk/admissions/graduate/applying-to-oxford/application-guide/qualifications'],
  ['qmul', '伦敦玛丽女王大学', 'Queen Mary University of London', 'https://www.qmul.ac.uk/international/country/china/'],
  ['sheffield', '谢菲尔德大学', 'The University of Sheffield', 'https://sheffield.ac.uk/international/entry-requirements/international-qualifications'],
  ['southampton', '南安普顿大学', 'University of Southampton', 'https://www.southampton.ac.uk/study/international/your-country/china'],
  ['st-andrews', '圣安德鲁斯大学', 'University of St Andrews', 'https://www.st-andrews.ac.uk/study/international/china/'],
  ['surrey', '萨里大学', 'University of Surrey', 'https://www.surrey.ac.uk/international/china'],
  ['sussex', '萨塞克斯大学', 'University of Sussex', 'https://www.sussex.ac.uk/international/country/china'],
  ['ucl', '伦敦大学学院', 'University College London', 'https://www.ucl.ac.uk/prospective-students/international/china'],
  ['warwick', '华威大学', 'University of Warwick', 'https://warwick.ac.uk/study/international/admissions/entry-requirements/china'],
  ['york', '约克大学', 'University of York', 'https://www.york.ac.uk/study/international/country/china/'],
  ['bath', '巴斯大学', 'University of Bath', 'https://www.bath.ac.uk/study/international/china/'],
  ['aberdeen', '阿伯丁大学', 'University of Aberdeen', 'https://www.abdn.ac.uk/study/international/country/china'],
  ['aston', '阿斯顿大学', 'Aston University', 'https://www.aston.ac.uk/international/china'],
  ['brunel', '布鲁内尔大学', 'Brunel University London', 'https://www.brunel.ac.uk/international/china'],
  ['heriot-watt', '赫瑞瓦特大学', 'Heriot-Watt University', 'https://www.hw.ac.uk/study/international/country/china'],
  ['royal-holloway', '皇家霍洛威学院', 'Royal Holloway, University of London', 'https://www.royalholloway.ac.uk/international/china/'],
  ['swansea', '斯旺西大学', 'Swansea University', 'https://www.swansea.ac.uk/international/country/china/'],
  ['hku', '香港大学', 'The University of Hong Kong', 'https://www.hku.hk/admissions/postgraduate'],
  ['cuhk', '香港中文大学', 'The Chinese University of Hong Kong', 'https://www.gs.cuhk.edu.hk/admissions/admission-requirements'],
  ['hkust', '香港科技大学', 'The Hong Kong University of Science and Technology', 'https://pg.ust.hk/admissions/entrance-requirements'],
  ['polyu', '香港理工大学', 'The Hong Kong Polytechnic University', 'https://www.polyu.edu.hk/study/pg/taught-postgraduate/admission-requirements'],
  ['cityu', '香港城市大学', 'City University of Hong Kong', 'https://www.cityu.edu.hk/pg/taught-postgraduate-programmes/admission-requirements'],
  ['hkbu', '香港浸会大学', 'Hong Kong Baptist University', 'https://gs.hkbu.edu.hk/admissions/taught-postgraduate/admission-requirements'],
  ['sydney', '悉尼大学', 'The University of Sydney', 'https://www.sydney.edu.au/study/how-to-apply/international-students/country/china.html'],
  ['unsw', '新南威尔士大学', 'UNSW Sydney', 'https://www.unsw.edu.au/study/international-students/country/china'],
  ['melbourne', '墨尔本大学', 'The University of Melbourne', 'https://study.unimelb.edu.au/apply/international-students/country-requirements/china'],
  ['monash', '莫纳什大学', 'Monash University', 'https://www.monash.edu/study/international/country/china'],
  ['adelaide', '阿德莱德大学', 'The University of Adelaide', 'https://www.adelaide.edu.au/international/country/china'],
  ['uq', '昆士兰大学', 'The University of Queensland', 'https://study.uq.edu.au/international-students/country/china'],
  ['anu', '澳大利亚国立大学', 'The Australian National University', 'https://www.anu.edu.au/study/international-students/country/china'],
  ['nus', '新加坡国立大学', 'National University of Singapore', 'https://www.nus.edu.sg/education/graduate/admission-requirements'],
  ['ntu-sg', '南洋理工大学', 'Nanyang Technological University', 'https://www.ntu.edu.sg/admissions/graduate/admission-requirements'],
  ['utoronto', '多伦多大学', 'University of Toronto', 'https://www.sgs.utoronto.ca/admissions/international-applicants/'],
  ['ubc', '英属哥伦比亚大学', 'The University of British Columbia', 'https://www.grad.ubc.ca/prospective-students/application-admission/international-students'],
  ['mcgill', '麦吉尔大学', 'McGill University', 'https://www.mcgill.ca/gradstudies/apply/international'],
];

// Names used to decide whether a page really publishes a list of Chinese
// institutions rather than merely talking about China.
const REFERENCE_NAMES = [
  'Peking University', 'Tsinghua University', 'Fudan University', 'Zhejiang University',
  'Shanghai Jiao Tong University', 'Nanjing University', 'Wuhan University',
  'Sun Yat-sen University', 'Sichuan University', 'Shandong University',
  'Xiamen University', 'Jilin University', 'Nankai University', 'Tianjin University',
  'Xi’an Jiaotong University', "Xi'an Jiaotong University", 'Harbin Institute of Technology',
  'Beihang University', 'Beijing Normal University', 'East China Normal University',
  'Tongji University', 'Southeast University', 'Huazhong University of Science and Technology',
  'Central South University', 'Hunan University', 'Chongqing University',
  'Dalian University of Technology', 'Northeastern University', 'Lanzhou University',
  'Soochow University', 'Zhengzhou University', 'Shenzhen University',
  'Beijing Institute of Technology', 'University of Science and Technology of China',
  'China Agricultural University', 'Renmin University of China', 'Beijing Jiaotong University',
];

const RANKING_HINTS = /\b(211|985|double first[- ]class|project 211|project 985|C9 league)\b/i;

function countNamedInstitutions(text) {
  let hits = 0;
  const found = [];
  for (const name of REFERENCE_NAMES) {
    if (text.includes(name)) {
      hits++;
      found.push(name);
    }
  }
  return { hits, found };
}

async function classify([id, nameZh, nameEn, url]) {
  let page = await fetchPage(url, { timeout: 20000, retries: 1 });
  let usedUrl = url;
  // The first URL is a best-known address; when it does not resolve, try the
  // conventional country-page patterns on the same host before giving up.
  if (!page.html || page.status !== 200) {
    let origin;
    try {
      origin = new URL(url).origin;
    } catch {
      origin = null;
    }
    if (origin) {
      for (const p of ['/international/country/china', '/international/china', '/study/international/country/china', '/international/countries/china']) {
        const alt = origin + p;
        const res = await fetchPage(alt, { timeout: 15000, retries: 1 });
        if (res.html && res.status === 200) {
          page = res;
          usedUrl = alt;
          break;
        }
      }
    }
  }
  const rec = {
    id,
    nameZh,
    nameEn,
    url: usedUrl,
    httpStatus: page.status,
    blocked: !!page.blocked,
    checkedAt: new Date().toISOString().slice(0, 10),
  };
  if (!page.html) {
    rec.kind = 'official-link-only';
    rec.reason = page.reason || page.error || 'unreachable';
    rec.note = '官方页面未能读取，仅保留链接。';
    return rec;
  }
  const text = stripTags(page.html);
  const { hits, found } = countNamedInstitutions(text);
  const ranking = RANKING_HINTS.test(text);
  const listish = /\b(institution|university|college)s?\b/i.test(text) && hits >= 5;

  rec.namedInstitutions = hits;
  rec.samples = found.slice(0, 5);

  if (hits >= 20 && listish) {
    rec.kind = 'named-list';
    rec.coverage = 'partial';
    rec.note =
      '页面列出中国院校名称；仅对明确列出的院校适用，未列出不等于不认可。';
  } else if (hits >= 5 && listish) {
    rec.kind = 'partial-list';
    rec.coverage = 'partial';
    rec.note = '页面出现部分中国院校名称，但无法确认是完整名单；未列出不等于不认可。';
  } else if (ranking) {
    rec.kind = 'ranking-rule';
    rec.coverage = 'rule';
    rec.note = '按 211/985/双一流等分组规则表述，需按分组核对，不能据此自动判定个案。';
  } else {
    rec.kind = 'official-link-only';
    rec.coverage = 'link';
    rec.note = '仅提供官方入学要求页面，未发布可判断的院校名单。';
  }
  return rec;
}

(async () => {
  const out = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (i < TARGETS.length) {
        const t = TARGETS[i++];
        try {
          out.push(await classify(t));
        } catch (e) {
          out.push({ id: t[0], nameEn: t[2], url: t[3], kind: 'official-link-only', reason: e.message });
        }
      }
    })
  );
  out.sort((a, b) => TARGETS.findIndex((t) => t[0] === a.id) - TARGETS.findIndex((t) => t[0] === b.id));
  fs.writeFileSync(path.join(COLL, 'institution-policies.json'), JSON.stringify(out, null, 1));
  const tally = out.reduce((a, r) => ((a[r.kind] = (a[r.kind] || 0) + 1), a), {});
  console.log('targets', out.length, tally);
  out.filter((r) => r.kind !== 'official-link-only').forEach((r) =>
    console.log(`  ${r.kind.padEnd(18)} ${r.nameEn} (${r.namedInstitutions || 0} names)`)
  );
  process.exit(0);
})();
