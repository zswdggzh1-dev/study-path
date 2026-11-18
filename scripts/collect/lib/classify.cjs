/*
 * Program identity helpers: degree detection, direction classification,
 * de-duplication keys.
 *
 * Classification is keyword-based and deliberately conservative: if a program
 * name does not clearly match a direction it falls back to the broadest
 * plausible bucket instead of inventing a specific one.
 */
'use strict';

const DEGREE_TOKENS = [
  ['MBA', /\bMBA\b/],
  ['MPA', /\bMPA\b/],
  ['MPP', /\bMPP\b/],
  ['MPhil', /\bMPhil\b/],
  ['MRes', /\bMRes\b/],
  ['MFA', /\bMFA\b/],
  ['MDes', /\bMDes\b/],
  ['MMus', /\bMMus\b/],
  ['MEd', /\bMEd\b/],
  ['LLM', /\bLLM\b/],
  ['MEng', /\bMEng\b/],
  ['MSc', /\bMSc\b|\bM\.Sc\b|\bMSci?\b|\bMaster of Science\b/i],
  ['MA', /\bMA\b|\bM\.A\b|\bMaster of Arts\b/],
  ['MS', /\bMS\b|\bM\.S\.\b/],
];

// Only these are admitted into the catalog; the site is master's only.
const MASTER_TOKENS =
  /\b(MSc|M\.Sc|MA|M\.A|MEng|M\.Eng|MS|M\.S\.|MBA|MPhil|MRes|MPA|MPP|LLM|MMus|MFA|MDes|MEd|Master(?:'s)?(?: of| in)?)\b/i;

const NON_MASTER =
  /\b(PhD|Ph\.D|DPhil|Doctor|Doctorate|BSc|BA|BEng|MBBCh|Foundation|Pre-master|Pre-Master|Summer School|Short Course|Certificate of|Undergraduate)\b/i;

const DIRECTION_RULES = [
  ['cybersecurity', /\b(cyber|information security|network security|security studies)\b/i],
  ['ai', /\b(artificial intelligence|machine learning|deep learning|robotics|computer vision|nlp|natural language)\b/i],
  ['data-science', /\b(data science|data analytics|big data|analytics|data engineering|applied statistics)\b/i],
  ['business-analytics', /\b(business analytics|analytics and management)\b/i],
  ['hci', /\b(human[- ]computer interaction|interaction design|ux|user experience)\b/i],
  ['software-engineering', /\b(software engineering|software development|software systems)\b/i],
  ['information-systems', /\b(information systems|information management|digital transformation)\b/i],
  ['computer-science', /\b(computer science|computing|informatics|computer engineering)\b/i],
  ['finance', /\b(finance|financial|fintech|investment|banking|accounting)\b/i],
  ['marketing', /\b(marketing|brand|advertising|consumer)\b/i],
  ['management', /\b(management|business administration|mba|leadership|entrepreneur|operations|supply chain|human resource|project management)\b/i],
  ['economics', /\b(economics|econometrics|economic policy)\b/i],
  ['digital-innovation', /\b(digital innovation|digital business|innovation and technology|digital media management)\b/i],
  ['civil-engineering', /\b(civil engineering|structural engineering|transport engineering|geotechnical)\b/i],
  ['electrical-engineering', /\b(electrical engineering|electronic engineering|power engineering|communications engineering|telecommunication)\b/i],
  ['mechanical-engineering', /\b(mechanical engineering|aerospace|automotive|manufacturing engineering|mechatronic)\b/i],
  ['engineering', /\b(engineering|engineering management|materials|biomedical engineering|chemical engineering)\b/i],
  ['media-communication', /\b(media|communication|journalism|public relations|publishing|strategic communication)\b/i],
  ['film-media', /\b(film|cinema|television|screen|animation|documentary)\b/i],
  ['design', /\b(design|design innovation|industrial design|graphic|product design|architecture)\b/i],
  ['fine-art', /\b(fine art|painting|sculpture|curator|curating|contemporary art|art history)\b/i],
  ['public-policy', /\b(public policy|public administration|governance|policy)\b/i],
  ['international-relations', /\b(international relations|international affairs|diplomacy|global affairs|area studies)\b/i],
  ['sociology', /\b(sociology|social research|social work|criminology|anthropology|psychology)\b/i],
  ['social-sciences', /\b(social science|social policy|development studies|gender|education|teaching|pedagogy|law|legal|history|philosophy|literature|language|linguistics|theology|archaeology|heritage|museum|politics|political|public health|health policy|international development)\b/i],
  ['biological-sciences', /\b(biology|biomedical|biotechnology|genomics|neuroscience|molecular|biochemistry|microbiology|immunology|clinical|nursing|medicine|medical|health|pharmacy|pharmacology|dental|dentistry|veterinary|physiotherapy|radiotherapy|oncology|nutrition|sport|exercise)\b/i],
  ['environmental-science', /\b(environment|climate|sustainability|ecology|conservation|energy)\b/i],
  ['physical-sciences', /\b(physics|chemistry|astronomy|mathematics|mathematical|geology|earth science)\b/i],
];

function detectDegree(text) {
  for (const [label, rx] of DEGREE_TOKENS) if (rx.test(text)) return label;
  return null;
}

// Navigation/marketing strings that happen to contain a degree word but are not
// program names. Without this, listing-page boilerplate ("online masters and
// postgraduate courses in ...") is mistaken for a program title.
const BOILERPLATE =
  /^(online|find|search|browse|explore|view|all|more|discover|learn|why|how|study|studying|you can|we offer|our)\b|\b(courses? in|and postgraduate|postgraduate courses|masters courses|course search|study at|you can|open day|apply now|book a|request|contact us|about us|fees?)\b/i;

function isMasterTitle(text) {
  if (!text || text.length < 5 || text.length > 220) return false;
  if (NON_MASTER.test(text)) return false;
  if (BOILERPLATE.test(text)) return false;
  return MASTER_TOKENS.test(text);
}

function classifyDirections(name) {
  const out = [];
  for (const [id, rx] of DIRECTION_RULES) if (rx.test(name)) out.push(id);
  // No match means no classification. Defaulting unmatched programs into a
  // broad bucket would silently mislabel them (a materials programme is not
  // "social sciences"), so an empty list is the honest answer.
  if (!out.length) return [];
  // Drop broad buckets that are implied by a narrower match.
  const narrow = new Set(out);
  if (narrow.has('computer-science') && (narrow.has('ai') || narrow.has('data-science')))
    narrow.delete('computer-science');
  if (narrow.has('engineering') && [...narrow].some((d) => /engineering$/.test(d) && d !== 'engineering'))
    narrow.delete('engineering');
  if (narrow.has('management') && narrow.has('business-analytics')) narrow.delete('management');
  return [...narrow].slice(0, 3);
}

function normaliseName(name) {
  return String(name)
    .toLowerCase()
    .replace(/&amp;/g, '&')
    .replace(/[–—]/g, '-')
    .replace(/\((?:full|part)[- ]time\)/gi, '')
    .replace(/\b(msc|m\.sc|ma|m\.a|meng|ms|mba|mphil|mres|mpa|mpp|llm|mdes|mfa|mmed|med)\b/gi, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Dedupe key: institution + normalised title + campus + mode. Year is NOT part of it. */
function dedupeKey(institutionId, name, campus, mode) {
  return [institutionId, normaliseName(name), (campus || '').toLowerCase(), mode || 'full-time']
    .join('|')
    .replace(/\s+/g, ' ');
}

/** Stable slug id, preserving existing ids when the same key already exists. */
function slugId(institutionId, name) {
  const prefix = `${institutionId}-`;
  const room = Math.max(8, 78 - prefix.length);
  const slug = normaliseName(name)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, room)
    .replace(/-+$/, '');
  return `${prefix}${slug || 'program'}`;
}

module.exports = {
  detectDegree,
  isMasterTitle,
  classifyDirections,
  normaliseName,
  dedupeKey,
  slugId,
};
