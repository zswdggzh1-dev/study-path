/*
 * Stage 2 — fetch and verify each candidate program page.
 *
 * For every candidate link this fetches the official page and:
 *   - confirms the page really is a master's program page (degree token in the
 *     page's own heading/title);
 *   - confirms the heading matches the advertised program title;
 *   - extracts only fields stated unambiguously on the page.
 *
 * Output is one JSON object per line in data/collection/details.jsonl,
 * appended as it goes, so an interrupted run resumes where it stopped.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { fetchPage } = require('./lib/http.cjs');
const { isMasterTitle, detectDegree, classifyDirections } = require('./lib/classify.cjs');
const P = require('./lib/parse.cjs');

const ROOT = path.resolve(__dirname, '..', '..');
const DATA = path.join(ROOT, 'data', 'collection');
const CANDIDATES = path.join(DATA, 'candidates.jsonl');
const DETAILS = path.join(DATA, 'details.jsonl');

const today = () => new Date().toISOString().slice(0, 10);

function readJsonl(file) {
  if (!fs.existsSync(file)) return [];
  const out = [];
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t) continue;
    try {
      out.push(JSON.parse(t));
    } catch {
      /* ignore truncated line from an interrupted run */
    }
  }
  return out;
}

/** Keep the program title, drop the trailing "- University of X" boilerplate. */
function cleanHeading(title, institution) {
  if (!title) return '';
  let t = title.split(/\s+[|–—]\s+/)[0].trim();
  if (institution) {
    const rx = new RegExp(`\\s*[-–—:]\\s*${institution.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}.*$`, 'i');
    t = t.replace(rx, '');
  }
  return t.replace(/\s+/g, ' ').trim();
}

async function verifyCandidate(cand) {
  const page = await fetchPage(cand.url, { timeout: 20000, retries: 1 });
  const rec = {
    institutionId: cand.institutionId,
    country: cand.country,
    institution: cand.institution,
    candidateTitle: cand.title,
    url: cand.url,
    httpStatus: page.status,
    blocked: !!page.blocked,
    checkedAt: today(),
    identity: 'unverified',
    name: null,
    fields: {},
  };
  if (!page.html) {
    rec.reason = page.reason || page.error || 'no-html';
    return rec;
  }

  const titles = P.pickTitle(page.html);
  const text = P.textOf(page.html);

  // A page carries several headings (site masthead, section title, program
  // title). Pick the one that is both a master's degree label and the closest
  // match to the advertised title.
  const pool = titles.candidates
    .map((t) => cleanHeading(t, cand.institution))
    .filter(Boolean);
  let heading = '';
  let bestScore = -1;
  let headingIsMaster = false;
  for (const t of pool) {
    const isM = isMasterTitle(t);
    const ov = P.tokenOverlap(cand.title, t);
    const score = ov + (isM ? 0.6 : 0);
    if (score > bestScore) {
      bestScore = score;
      heading = t;
      headingIsMaster = isM;
    }
  }

  // 1. Is this a master's program page at all?
  const bodyHasDegree = /\b(MSc|MA|MEng|MS|MBA|MPhil|MRes|MPA|MPP|LLM|MFA|MDes|MEd)\b/.test(
    text.slice(0, 6000)
  );

  // 2. Does the page heading correspond to the advertised title?
  //
  // Many official pages title the program without the award ("Global Health"),
  // leaving the degree to a subtitle, while the official listing page writes
  // "Global Health MSc". Identity is accepted when the official listing title
  // carries the award AND the page heading matches it closely AND the page body
  // itself still speaks about a master's award.
  const overlap = P.tokenOverlap(cand.title, heading);
  const listingIsMaster = isMasterTitle(cand.title);
  let grade;
  let basis = null;
  if (headingIsMaster && overlap >= 0.5) {
    grade = 'confirmed';
    basis = 'page-heading';
  } else if (listingIsMaster && overlap >= 0.6 && bodyHasDegree) {
    grade = 'confirmed';
    basis = 'listing-title+page-heading';
  } else if (headingIsMaster) {
    grade = 'weak';
  } else {
    grade = 'rejected';
  }

  rec.pageHeading = heading;
  rec.headingOverlap = Number(overlap.toFixed(2));
  // When the award only appears on the listing title, that title is the more
  // complete official name — keep it.
  rec.name =
    basis === 'listing-title+page-heading'
      ? cand.title.replace(/\s+/g, ' ').trim()
      : heading || cand.title;
  rec.identity = grade;
  rec.identityBasis = basis;
  rec.degree = detectDegree(rec.name);
  rec.directions = classifyDirections(rec.name);

  if (grade === 'rejected') {
    rec.reason = bodyHasDegree ? 'heading-not-masters' : 'not-a-program-page';
    return rec;
  }

  // 3. Field extraction — only unambiguous statements.
  const mode = P.parseMode(text);
  if (mode.mode) rec.fields.mode = mode.mode;
  const tuition = P.parseTuition(text);
  if (tuition) rec.fields.tuition = tuition;
  // A page offering both full- and part-time states several durations; without
  // a clear per-mode breakdown the figure is not attributable.
  if (!mode.ambiguous) {
    const duration = P.parseDuration(text);
    if (duration) rec.fields.duration = duration;
  }
  const ielts = P.parseIelts(text);
  if (ielts) rec.fields.ielts = ielts;
  const deadlines = P.parseDeadlines(text);
  if (deadlines) rec.fields.deadlines = deadlines;
  const entryYear = P.parseEntryYear(text);
  if (entryYear) rec.fields.entryYear = entryYear;
  rec.fieldsComplete = Object.keys(rec.fields).length;
  return rec;
}

async function main() {
  const limitArg = process.argv.find((a) => a.startsWith('--limit='));
  const limit = limitArg ? Number(limitArg.split('=')[1]) : 0;
  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  const only = onlyArg ? onlyArg.split('=')[1].split(',').filter(Boolean) : null;
  const cands = readJsonl(CANDIDATES);
  const done = new Set(readJsonl(DETAILS).map((d) => d.url));

  // Dedupe candidate URLs, keeping the first sighting. Links that carried a
  // real anchor title are verified first: sitemap-derived URLs are only a
  // fallback and have a much lower precision.
  const byUrl = new Map();
  for (const c of cands) if (!byUrl.has(c.url)) byUrl.set(c.url, c);
  const ordered = [...byUrl.values()].sort(
    (a, b) => (a.titleSource === 'url-slug' ? 1 : 0) - (b.titleSource === 'url-slug' ? 1 : 0)
  );
  const todo = ordered.filter(
    (c) => !done.has(c.url) && (!only || only.includes(c.institutionId))
  );
  const batch = todo.slice(0, limit || undefined);
  console.log(
    `detail: ${batch.length} to verify (${done.size} already done, ${byUrl.size} unique candidates)`
  );

  let idx = 0;
  let inFlight = 0;
  const tally = { confirmed: 0, weak: 0, rejected: 0, blocked: 0 };
  // Written synchronously so a hard kill never loses buffered results.
  const emit = (rec) => fs.appendFileSync(DETAILS, JSON.stringify(rec) + '\n');

  await new Promise((resolve) => {
    const pump = () => {
      if (idx >= batch.length && inFlight === 0) return resolve();
      while (inFlight < 20 && idx < batch.length) {
        const cand = batch[idx++];
        inFlight++;
        verifyCandidate(cand)
          .then((rec) => {
            emit(rec);
            if (rec.blocked) tally.blocked++;
            else tally[rec.identity] = (tally[rec.identity] || 0) + 1;
          })
          .catch((e) => console.log(`  ERR ${cand.url} ${e.message}`))
          .finally(() => {
            inFlight--;
            if ((tally.confirmed + tally.weak + tally.rejected + tally.blocked) % 50 === 0)
              console.log(
                `  progress confirmed=${tally.confirmed} weak=${tally.weak} rejected=${tally.rejected} blocked=${tally.blocked}`
              );
            pump();
          });
      }
    };
    pump();
  });

  console.log(
    `\nconfirmed=${tally.confirmed} weak=${tally.weak} rejected=${tally.rejected} blocked=${tally.blocked}`
  );
  process.exit(0);
}

main();
