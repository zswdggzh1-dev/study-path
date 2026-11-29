/* View/controller layer. All UI copy uses semantic I18n message IDs. */
(function(root){
'use strict';
const R=root.Repository,E=root.MatchEngine,I=root.I18n;
const t=(key,params)=>I.t(key,params),e=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(key,params)=>e(t(key,params)),c=value=>e(I.content(value));
let state=R.loadUser(),filter=state.ui.filter||'all',search=state.ui.search||'',region=state.ui.region||'all',countryFilter=state.ui.countryFilter||'all',subjectFilter=state.ui.subjectFilter||'all',resultPage=1,noticeTimer;
const $=s=>document.querySelector(s);

// SIMPLE_WIZARD_V1
const SIMPLE_STEPS = [
  'simple.level', 'simple.background', 'simple.subject',
  'simple.language', 'simple.experience',
  'simple.budget', 'simple.review'
];

function prepareSimpleProfile() {
  const u = state.profile;
  if (u.simpleVersion !== '1') {
    u.languageTaken = ['ielts','toefl-old','toefl-new']
      .includes(u.languageType) ? 'yes' : 'no';
    u.schoolTier = 'unknown';
    u.researchCount = 'unknown';
    u.internshipCount = 'unknown';
    u.workCount = 'unknown';
    const years = Number(u.workYears);
    u.workYearsChoice = u.workYears !== '' && Number.isFinite(years)
      ? years >= 5 ? '5+' : years === 0 ? '0'
        : years < 1 ? '<1' : String(Math.floor(years))
      : 'unknown';
    u.simpleVersion = '1';
    state.step = 0;
  }
  // FIX: 旧资料可能存有 unknown / 已下线的量表，回收为可用选项，避免校验死锁。
  if (!['100','4','5'].includes(u.gradeScale)) u.gradeScale = '100';
  if (!['unknown','yes','no'].includes(u.languageTaken)) u.languageTaken = 'no';
  u.degree = 'master';
  state.step = Math.max(0, Math.min(6, Number(state.step) || 0));
}
prepareSimpleProfile();

/* Removed inputs never silently influence current recommendations.
   Historical values remain stored for backup compatibility. */
function effectiveProfile() {
  const u = {
    ...state.profile,
    degree: 'master',
    qualificationSystem: 'china',
    hasBachelor: 'unknown',
    ukClass: 'unknown',
    computingShare: '',
    majorCategory: 'unknown',
    courses: {},
    testDate: '',
    testMode: 'unknown',
    languageExemption: 'unknown',
    city: '',
    cityMode: 'soft',
    goal: 'any',
    teachingLanguage: 'any',
    teachingMode: 'soft',
    entryYear: 'any',
    budget: '',
    budgetMode: 'soft',
    livingBudget: '',
    fx: {},
    durationMode: 'soft',
    workYears: ''
  };
  if (u.languageTaken !== 'yes') {
    u.languageType = 'unknown';
    u.languageScore = '';
    u.subscores = {};
    u.exemptions = [];
  }
  // Exact whole years are usable. Open-ended ranges remain unknown.
  if (/^[0-4]$/.test(u.workYearsChoice || '')) {
    u.workYears = u.workYearsChoice;
  }
  return u;
}

function choiceButtons(name, values, current) {
  return '<div class="simple-options">' + values.map(([value,key]) =>
    '<label class="simple-choice"><input type="radio" name="' +
    e(name) + '" value="' + e(value) + '" ' +
    (current === value ? 'checked' : '') + '><span>' +
    txt(key) + '</span></label>'
  ).join('') + '</div>';
}

function simpleLevel() {
  return '<div class="simple-options degree-options">' +
    ['bachelor','master','phd'].map(value =>
      '<button type="button" ' +
      (value === 'master' ? 'class="selected" aria-pressed="true"' :
       'disabled aria-disabled="true"') + '>' +
      txt('degree.' + value) +
      (value === 'master' ? '' :
       '<small>' + txt('simple.unavailable') + '</small>') +
      '</button>'
    ).join('') + '</div>';
}

function simpleBackground() {
  const u = state.profile;
  return '<fieldset><legend>' + txt('simple.schoolTier') +
    '</legend>' + choiceButtons('schoolTier', [
      ['985','simple.tier985'], ['211','simple.tier211'],
      ['first','simple.tierFirst'], ['second','simple.tierSecond'],
      ['third','simple.tierThird'], ['private','simple.tierPrivate'],
      ['other','simple.tierOther'], ['unknown','simple.unsure']
    ], u.schoolTier) + '</fieldset><div class="fields">' +
    select('gradeScale','form.scale',[
      ['100','scale.100'],['4','scale.4'],['5','scale.5']
    ]) +
    input('grade','form.grade','number','min="0" max="100" step="0.01"') +
    input('major','form.major') + '</div>';
}

function simpleSubject() {
  const u = state.profile;
  return '<fieldset><legend>' + txt('wizard.country') +
    '</legend><p class="hint">' + txt('simple.optionalScope') + '</p>' +
    [...new Set(R.countries.map(x => x.region))].map(region =>
      '<div class="branch"><h3>' + txt('region.' + region) +
      '</h3><div class="choices">' +
      R.countries.filter(x => x.region === region).map(x =>
        checkbox('countries',x.id,I.content(x.name),
          u.countries.includes(x.id))
      ).join('') + '</div></div>'
    ).join('') + btn('wizard.clear','clear-countries') +
    '</fieldset><fieldset><legend>' + txt('wizard.subject') +
    '</legend><p class="hint">' + txt('simple.optionalScope') + '</p>' +
    R.taxonomy.map(group =>
      '<details class="branch"><summary>' + txt('group.' + group.id) +
      '</summary><div class="choices">' + group.directions.map(id =>
        checkbox('directions',id,t('dir.' + id),
          u.directions.includes(id))
      ).join('') + '</div></details>'
    ).join('') + btn('wizard.clear','clear-directions') + '</fieldset>';
}

function simpleLanguage() {
  const u = state.profile;
  return choiceButtons('languageTaken',[
    ['yes','simple.taken'],['no','simple.notTaken']
  ], u.languageTaken) +
    (u.languageTaken !== 'yes' ? '' :
      '<div class="fields">' +
      select('languageType','form.language',[
        ['ielts','test.ielts'],
        ['toefl-old','simple.toefl120'],
        ['toefl-new','simple.toefl6']
      ]) +
      input('languageScore','form.score','number',
        'min="0" max="120" step="0.5"') +
      '</div><h3>' + txt('form.subscores') + '</h3>' +
      '<div class="fields four">' +
      ['listening','reading','writing','speaking'].map(id =>
        input('sub:' + id,'sub.' + id,'number',
          'min="0" max="30" step="0.5"')
      ).join('') + '</div>');
}

function simpleExperience() {
  const counts = [
    ['unknown','simple.unsure'],['0','simple.none'],
    ['1','simple.one'],['2','simple.two'],['3+','simple.threePlus']
  ];
  return '<div class="fields">' +
    select('researchCount','form.research',counts) +
    select('internshipCount','form.internship',counts) +
    select('workCount','form.work',counts) +
    select('workYearsChoice','form.workYears',[
      ['unknown','simple.unsure'],['0','simple.none'],
      ['<1','simple.underYear'],['1','simple.year1'],
      ['2','simple.year2'],['3','simple.year3'],
      ['4','simple.year4'],['5+','simple.year5Plus']
    ]) + '</div>';
}

function simpleBudget() {
  return '<div class="fields">' +
    input('budget','budget.cap','number',
      'min="0" max="10000" step="0.1"') +
    select('duration','budget.duration',[
      ['any','common.any'],['1','duration.1'],
      ['1.5','duration.15'],['2','duration.2']
    ]) + '</div><p class="hint">' +
    txt('simple.budgetNote') + '</p>';
}

function simpleReview() {
  const u = state.profile;
  const tierKey = {
    '985':'simple.tier985','211':'simple.tier211',
    first:'simple.tierFirst',second:'simple.tierSecond',
    third:'simple.tierThird',private:'simple.tierPrivate',
    other:'simple.tierOther',unknown:'simple.unsure'
  };
  return '<dl>' +
    kv('wizard.level',txt('degree.master')) +
    kv('simple.schoolTier',txt(tierKey[u.schoolTier] || 'simple.unsure')) +
    kv('form.grade',e(u.grade === '' ? t('common.unknown') :
      u.grade + ' / ' + u.gradeScale)) +
    kv('form.major',e(u.major || t('common.unknown'))) +
    kv('wizard.country',e(u.countries.map(countryName).join(' / ') ||
      t('common.any'))) +
    kv('wizard.subject',e(u.directions.map(id => t('dir.' + id))
      .join(' / ') || t('common.any'))) +
    kv('form.language',u.languageTaken === 'yes'
      ? txt('test.' + u.languageType) + ' ' + e(u.languageScore)
      : txt('simple.notTaken')) +
    kv('budget.cap',u.budget === '' ? txt('common.any') :
      e(u.budget) + ' ' + txt('simple.tenThousand')) +
    kv('budget.duration',u.duration === 'any' ? txt('common.any') :
      e(u.duration) + ' ' + txt('simple.years')) +
    '</dl><p class="hint">' + txt('review.notice') + '</p>';
}

const persist=()=>R.saveUser(state);
const saveUI=()=>{state.ui={...state.ui,filter,search,region,countryFilter,subjectFilter};persist();};
const country=id=>R.countries.find(x=>x.id===id);
const countryName=id=>I.content(country(id)?.name)||id;
const all=()=>R.programs(),matches=()=>E.recommend(all(),effectiveProfile());
const statusKey=status=>'common.'+({unknown:'unknown',met:'met',unmet:'unmet',na:'na'}[status]||'unknown');
const badge=status=>'<span class="badge '+e(status)+'">'+txt(statusKey(status))+'</span>';
function option(value,label,selected){return '<option value="'+e(value)+'" '+(String(value)===String(selected)?'selected':'')+'>'+e(label)+'</option>';}
function select(name,label,choices,value=state.profile[name]){return '<label class="field">'+txt(label)+'<select name="'+e(name)+'">'+choices.map(([v,key])=>option(v,t(key),value)).join('')+'</select></label>';}
function input(name,label,type='text',extra='',hint=''){const value=name.startsWith('sub:')?state.profile.subscores[name.slice(4)]:name.startsWith('fx:')?state.profile.fx[name.slice(3)]:state.profile[name];return '<label class="field">'+txt(label)+'<input name="'+e(name)+'" type="'+type+'" value="'+e(value)+'" '+extra+'>'+ (hint?'<span class="hint">'+txt(hint)+'</span>':'')+'</label>';}
function area(name,label){return '<label class="field wide">'+txt(label)+'<textarea name="'+name+'" rows="3">'+e(state.profile[name])+'</textarea></label>';}
function checkbox(name,value,label,checked){return '<label class="choice"><input type="checkbox" name="'+name+'" value="'+e(value)+'" '+(checked?'checked':'')+'><span>'+e(label)+'</span></label>';}
const btn=(key,action,id,extra='')=>'<button type="button" data-action="'+action+'" '+(id?'data-id="'+e(id)+'"':'')+' '+extra+'>'+txt(key)+'</button>';
const link=(key,href,cls='button')=>'<a class="'+cls+'" href="'+e(href)+'">'+txt(key)+'</a>';
function notify(key,params){$('#toast').textContent=t(key,params);$('#toast').classList.add('visible');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3500);}
function head(title,intro,actions=''){return '<section class="page-head"><div><span class="eyebrow">STUDY PATH / '+e(R.version)+'</span><h1>'+txt(title)+'</h1><p>'+txt(intro)+'</p></div><div class="actions">'+actions+'</div></section>';}
const duration=p=>p.duration?txt(p.duration.min===p.duration.max?'common.year':'common.range',p.duration):txt('common.unknown');
const money=p=>p.tuition?e(p.tuition.currency)+' '+e(I.number(p.tuition.amount))+txt(p.tuition.scope==='annual'?'fee.annual':'fee.program')+(p.tuition.provisional?' *':''):txt('common.unknown');
const verified=p=>'<span class="badge '+(p.verification==='reviewed'?'source':'unknown')+'">'+txt(p.verification==='reviewed'?'common.reviewed':'common.imported')+'</span>';
function officialLink(p){const url=p.sources?.[0]?.url;return R.safeUrl(url)?'<a class="button secondary" href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+txt('common.official')+' ↗</a>':'';}
function actions(p){return '<div class="actions card-actions">'+link('common.detail','#/project/'+p.id,'button secondary')+btn(state.saved.includes(p.id)?'common.unsave':'common.save','save',p.id,'aria-pressed="'+state.saved.includes(p.id)+'"')+btn(state.compare.includes(p.id)?'common.uncompare':'common.compare','compare',p.id,'aria-pressed="'+state.compare.includes(p.id)+'"')+'</div>';}
function home() {
 return '<section class="minimal-home"><div class="home-content"><h1 class="home-keywords">'+['simple','free','fast','clear'].map(key=>'<span>'+txt('home.word.'+key)+'</span>').join('')+'</h1><div class="actions">'+link('home.start','#/wizard','button primary')+link('glass.browse','#/results','button secondary')+'</div><section class="list-home"><h2>'+txt('list.title')+'</h2><div class="list-entry-grid">'+[['mine','list.questionMine','list.helpMine'],['target','list.questionTarget','list.helpTarget'],['sources','list.questionSources','list.helpSources']].map(([id,title,help])=>'<a class="list-entry" href="#/list/'+id+'"><strong>'+txt(title)+' ↗</strong><small>'+txt(help)+'</small></a>').join('')+'</div></section></div></section>';

}

function kv(label,value){return '<div class="kv"><dt>'+txt(label)+'</dt><dd>'+value+'</dd></div>';}

function wizard() {
  const step = state.step;
  const views = [
    simpleLevel, simpleBackground, simpleSubject, simpleLanguage,
    simpleExperience, simpleBudget, simpleReview
  ];
  return '<div class="wizard-layout simple-wizard">' +
    '<aside class="steps">' + SIMPLE_STEPS.map((key,index) =>
      '<button type="button" data-action="step" data-step="' +
      index + '" class="' + (index === step ? 'active' : '') + '" ' +
      (index === step ? 'aria-current="step"' : '') + '><span>' +
      String(index + 1).padStart(2,'0') + '</span>' +
      txt(key) + '</button>'
    ).join('') + '</aside><section class="panel wizard-panel">' +
    '<div class="wizard-title"><h1>' + txt(SIMPLE_STEPS[step]) +
    '</h1></div><div class="progress" role="progressbar" ' +
    'aria-valuenow="' + (step + 1) +
    '" aria-valuemin="0" aria-valuemax="7" aria-label="' +
    txt('wizard.progress') + '"><span style="width:' +
    ((step + 1) / 7 * 100) + '%"></span></div>' +
    '<form id="profile-form" novalidate>' + views[step]() +
    '<div id="form-error" class="error" role="alert"></div>' +
    '<div class="form-bottom"><div class="actions">' +
    (step ? btn('common.previous','previous') : '') +
    '<button class="primary" type="submit">' +
    txt(step === 6 ? 'common.generate' : 'common.next') +
    ' →</button></div><span id="save-status" class="hint">' +
    txt(R.storageOK ? 'save.ok' : 'save.fail') +
    '</span></div></form></section></div>';
}
function explain(check){const params={...check.params};if(check.key.startsWith('course:')){params.course=t('course.'+params.course);params.state=t('course.'+params.state);}return txt(check.message,params);}
function checkList(list){return '<ul class="check-list">'+list.map(check=>'<li><div class="check-heading"><strong>'+txt(check.key.startsWith('course:')?'check.courses':'check.'+check.key)+'</strong>'+badge(check.status)+'</div><p>'+explain(check)+'</p></li>').join('')+'</ul>';}

// GLASS_RESULTS_V1

const INSTITUTION_ZH = {
  'University of Bath':'巴斯大学',
  'University of Glasgow':'格拉斯哥大学',
  'University of Southampton':'南安普顿大学',
  'The University of Hong Kong':'香港大学',
  'University of Hong Kong':'香港大学',
  'The Hong Kong University of Science and Technology':'香港科技大学',
  'Hong Kong University of Science and Technology':'香港科技大学',
  'The University of Melbourne':'墨尔本大学',
  'University of Melbourne':'墨尔本大学',
  'UNSW Sydney':'新南威尔士大学',
  'UNSW':'新南威尔士大学',
  'University of New South Wales':'新南威尔士大学',
  'Nanyang Technological University':'南洋理工大学',
  'Columbia University':'哥伦比亚大学',
  'The University of British Columbia':'不列颠哥伦比亚大学',
  'University of British Columbia':'不列颠哥伦比亚大学',
  'Technical University of Munich':'慕尼黑工业大学',
  'Utrecht University':'乌得勒支大学',
  'Sciences Po':'巴黎政治学院',
  'University of Sussex':'萨塞克斯大学',
  'University of Exeter':'埃克塞特大学',
  'University of York':'约克大学',
  'Swansea University':'斯旺西大学',
  'Lancaster University':'兰卡斯特大学',
  'University of Birmingham':'伯明翰大学',
  'Loughborough University':'拉夫堡大学',
  'University of Manchester':'曼彻斯特大学',
  'University of Sheffield':'谢菲尔德大学',
  'Aston University':'阿斯顿大学',
  'London School of Economics':'伦敦政治经济学院',
  'University of Surrey':'萨里大学',
  'Royal Holloway, University of London':'伦敦大学皇家霍洛威学院',
  'University of Bristol':'布里斯托大学',
  'Brunel University London':'布鲁内尔大学',
  'Newcastle University':'纽卡斯尔大学',
  'Heriot-Watt University':'赫瑞-瓦特大学',
  'University of Warwick':'华威大学',
  'University of Leeds':'利兹大学',
  'Birkbeck, University of London':'伦敦大学伯贝克学院',
  'University of St Andrews':'圣安德鲁斯大学',
  'University of Aberdeen':'阿伯丁大学',
  'Swinburne University of Technology':'斯威本科技大学',
  'Lingnan University':'岭南大学',
  'The University of Sydney':'悉尼大学',
  'University of Sydney':'悉尼大学',
  'University of Nottingham':'诺丁汉大学',
  'King\'s College London':'伦敦国王学院',
  'University of Hull':'赫尔大学',
  'University of Brighton':'布莱顿大学',
  'Coventry University':'考文垂大学',
  'University of Plymouth':'普利茅斯大学',
  'Middlesex University':'密德萨斯大学',
  'Goldsmiths, University of London':'伦敦大学金史密斯学院',
  'Keele University':'基尔大学',
  'Oxford Brookes University':'牛津布鲁克斯大学',
  'De Montfort University':'德蒙福特大学',
  'Queen Margaret University':'玛格丽特皇后大学',
  'University of Liverpool':'利物浦大学',
  'Birmingham City University':'伯明翰城市大学',
  'Northumbria University':'诺森比亚大学',
  'University of Kent':'肯特大学',
  'Singapore Institute of Technology':'新加坡理工大学',
  'Leeds Beckett University':'利兹贝克特大学',
  'Edinburgh Napier University':'爱丁堡龙比亚大学',
  'Flinders University':'弗林德斯大学',
  'University of Stirling':'斯特灵大学',
  'University of the West of Scotland':'西苏格兰大学',
  'Concordia University':'康考迪亚大学',
  'University of Bradford':'布拉德福德大学',
  'University of Derby':'德比大学',
  'University of Sunderland':'桑德兰大学',
  'Cardiff Metropolitan University':'卡迪夫都会大学',
  'Staffordshire University':'斯塔福德郡大学',
  'Bangor University':'班戈大学',
  'University of Northampton':'北安普顿大学',
  'University of Greenwich':'格林威治大学',
  'Teesside University':'提赛德大学'
};

/* ADAPTATION: the current catalog has no institutionZh field; the mapping above
   covers every institution in the catalog. Chinese names are hidden in English
   locale so the bilingual regression scan stays clean. */
function displayInstitution(p) {
  const translated = p.institutionZh || INSTITUTION_ZH[p.institution];
  const zh = I18n.locale === 'zh-CN' && translated
    ? '<strong class="school-zh">' + e(translated) + '</strong>' : '';
  return zh + '<span class="school-en" lang="en">' + e(p.institution) + '</span>';
}

/* Only show a sourced QS world-university overall ranking.
   ADAPTATION: the current catalog has no qs field, so this yields '' today. */
function displayQs(p) {
  const q = p.qs;
  if (!q || q.verified !== true ||
      q.type !== 'world-university-overall' ||
      !Number.isInteger(q.year) ||
      typeof q.rank !== 'string' ||
      !q.checkedAt || !R.safeUrl(q.sourceUrl)) return '';
  let host;
  try { host = new URL(q.sourceUrl).hostname; } catch { return ''; }
  if (!(host === 'topuniversities.com' ||
        host.endsWith('.topuniversities.com'))) return '';
  return '<a class="qs-note" href="' + e(q.sourceUrl) +
    '" target="_blank" rel="noopener noreferrer">' +
    txt('glass.qs',{year:q.year,rank:q.rank}) + '</a>';
}

/* ADAPTATION: officialUrl is absent in the current catalog; fall back to the
   first reviewed official source, which every record has. */
function directProgramLink(p) {
  const url = p.officialUrl || p.sources?.[0]?.url;
  if (!R.safeUrl(url)) return '';
  return '<a class="button primary" href="' + e(url) +
    '" target="_blank" rel="noopener noreferrer">' +
    txt('glass.official') + ' ↗</a>';
}

function simpleActions(p) {
  return '<div class="actions card-actions">' +
    directProgramLink(p) +
    btn(state.saved.includes(p.id) ? 'common.unsave' :
      'common.save','save',p.id,
      'aria-pressed="' + state.saved.includes(p.id) + '"') +
    btn(state.compare.includes(p.id) ? 'common.uncompare' :
      'common.compare','compare',p.id,
      'aria-pressed="' + state.compare.includes(p.id) + '"') +
    '</div>';
}

function readableMatch(r) {
  const gaps = r.checks.filter(x => x.status === 'unmet');
  const unknown = r.checks.some(x => x.status === 'unknown');
  const languageKeys = ['language','subscores','testMode','validity'];

  const label = key => key.startsWith('course:') ?
    t('check.courses') : t('check.' + key);

  let html = '<div class="readable-match">';
  if (gaps.length) {
    const languageOnly = gaps.every(x => languageKeys.includes(x.key));
    html += '<strong>' + txt(languageOnly ?
      'glass.languageGap' : 'glass.requirementGap') + '</strong>';

    html += '<ul>' + gaps.map(check => {
      const params = check.params || {};
      if (check.key === 'language' &&
          ['rule.ieltsTotal','rule.toeflTotal'].includes(check.message)) {
        const test = check.message === 'rule.ieltsTotal' ?
          t('test.ielts') : t('glass.toefl');
        return '<li>' + txt('glass.scoreGap',{
          test,score:params.score,min:params.min
        }) + '</li>';
      }
      return '<li><span>' + e(label(check.key)) + '：</span>' +
        explain(check) + '</li>';
    }).join('') + '</ul>';

    if (unknown) html += '<p class="hint">' +
      txt('glass.checkOfficial') + '</p>';
    else html += '<p>' + txt('glass.otherMet') + '</p>';
  } else {
    html += '<p>' + txt(unknown ?
      'glass.noKnownGap' : 'glass.recordedMet') + '</p>';
    if (unknown) html += '<p class="hint">' +
      txt('glass.checkOfficial') + '</p>';
  }
  return html + '</div>';
}

function programCard(r) {
  const p = r.program;
  const titleZh = p.nameZh ?
    '<p class="program-zh">' + e(p.nameZh) + '</p>' : '';
  /* ADAPTATION: keep the detail entry point from the previous card. */
  return '<article class="panel glass-program">' +
    '<div class="school-heading"><div>' + displayInstitution(p) +
    '</div>' + displayQs(p) + '</div>' +
    '<h2 lang="en"><a class="text-link" href="#/project/' + e(p.id) + '">' +
    e(p.name) + '</a></h2>' + titleZh +
    '<p class="destination-label">' +
    e(countryName(p.country)) + '</p>' +
    '<div class="essential-facts"><div><span>' +
    txt('detail.tuition') + '</span><strong>' +
    (p.tuition ? money(p) : txt('glass.feeOfficial')) +
    '</strong></div><div><span>' + txt('detail.duration') +
    '</span><strong>' +
    (p.duration ? duration(p) : txt('glass.durationOfficial')) +
    '</strong></div></div>' +
    readableMatch(r) + simpleActions(p) + '</article>';
}
function results() {
  const shown = resultCandidates();
  const pages = Math.max(1,Math.ceil(shown.length / 12));
  resultPage = Math.max(1,Math.min(resultPage,pages));
  const visible = shown.slice((resultPage - 1) * 12,resultPage * 12);

  return '<section class="simple-result-head"><h1>' +
    txt('glass.programs') + '</h1>' +
    '<div class="actions">'+link('common.edit','#/wizard','button secondary')+exportButtons('results')+'</div>' +
    '</section><label class="search-box simple-search">' +
    '<input id="result-search" value="' + e(search) +
    '" placeholder="' + txt('glass.search') +
    '" aria-label="' + txt('glass.search') + '"></label>' +
    (shown.length ?
      '<div class="glass-result-list">' +
      visible.map(programCard).join('') + '</div>' +
      '<div class="pagination">' +
      btn('common.previous','page-previous',null,
        resultPage <= 1 ? 'disabled' : '') +
      '<span>' + txt('results.page',{
        page:resultPage,pages,total:shown.length
      }) + '</span>' +
      btn('common.next','page-next',null,
        resultPage >= pages ? 'disabled' : '') +
      '</div>' :
      empty('results.empty','results.emptyText',
        'common.edit','#/wizard'));
}
function sourceList(p){return '<div class="source-list">'+(p.sources||[]).map(s=>'<article><a href="'+e(R.safeUrl(s.url)?s.url:'#/data')+'" target="_blank" rel="noopener noreferrer">'+e(new URL(s.url).hostname)+' ↗</a><p class="hint">'+txt('detail.sourceFields',{fields:(s.fields||[]).map(key=>t('field.'+key)).join(', ')})+'</p><small>'+txt('common.checked',{date:s.checkedAt?I.date(s.checkedAt):t('common.unknown')})+'</small>'+(s.directHttpStatus===403?'<p class="hint warning">'+txt('source.blocked')+'</p>':'')+'</article>').join('')+'</div>';}
function requirementSummary(p){const q=p.requirements||{};let grade=txt('common.unknown'),subject=txt('common.unknown'),language=txt('common.unknown');if(q.grade?.kind==='china-range')grade=txt('requirements.gradeRange',{min:q.grade.minimum,max:q.grade.upper});if(q.grade?.kind==='uk-class')grade=txt('requirements.gradeUK',{required:q.grade.minimum});if(q.subject?.kind==='any')subject=txt('requirements.subjectAny');if(q.subject?.kind==='computing-share-below')subject=txt('requirements.subjectShare',{max:q.subject.maxExclusive});if(q.subject?.kind==='computing-share-at-least')subject=txt('requirements.subjectMinimumShare',{min:q.subject.minimum});if(q.subject?.kind==='related')subject=txt('requirements.subjectRelated',{subjects:q.subject.accepted.map(id=>t('dir.'+id)).join(', ')});if(q.ielts)language=txt('requirements.ielts',{score:q.ielts.overall})+'<ul>'+q.ielts.alternatives.map(combo=>'<li>'+Object.entries(combo).map(([key,value])=>txt('sub.'+key)+' '+e(value)).join(' / ')+'</li>').join('<li class="hint">'+txt('requirements.or')+'</li>')+'</ul>'+(q.toeflNew?'<p>'+txt('requirements.toeflNew')+'</p>':'');return '<dl>'+kv('check.degree',q.degree?txt('requirements.degree'):txt('common.unknown'))+kv('check.grade',grade)+kv('check.subject',subject)+kv('check.language',language)+kv('check.courses',q.courses?.length?q.courses.map(x=>txt('course.'+x.id)).join(', '):txt('requirements.coursesNone'))+(q.work?kv('check.work',txt('rule.workYears',{min:q.work.minimumYears})):'')+'</dl>';}
function detail(id){const p=R.find(id);if(!p)return notFound();const r=E.evaluate(p,effectiveProfile());const q=p.requirements||{};return '<section class="page-head detail-head"><div><div class="badge-row">'+verified(p)+'</div><p class="institution" lang="en">'+e(p.institution)+'</p><h1 lang="en">'+e(p.name)+'</h1><p>'+e(countryName(p.country))+' · '+e(p.city)+'</p></div><div class="actions">'+link('nav.results','#/results','button secondary')+officialLink(p)+'</div></section><div class="detail-layout"><section><div class="panel"><p class="editorial-label">'+txt('common.nonofficial')+'</p><p class="program-summary">'+c(p.summary)+'</p><dl>'+kv('detail.duration',duration(p))+kv('detail.entry',p.entryYear?e(p.entryYear):txt('detail.current'))+kv('detail.tuition',money(p)+(p.tuition?'<small>'+e(p.tuition.year)+' · '+e(p.tuition.feeStatus)+'</small>':'')+(p.tuition?.provisional?'<small>'+txt('detail.provisional')+'</small>':''))+kv('detail.living',txt('common.unknown'))+kv('budget.teaching',p.teachingLanguage?e(p.teachingLanguage):txt('common.unknown'))+kv('detail.scholarship',txt('detail.scholarshipUnknown'))+kv('detail.curriculum',c(p.curriculum))+'</dl><h3>'+txt('detail.requirements')+'</h3>'+requirementSummary(p)+'<h3>'+txt('detail.notes')+'</h3><p>'+c(p.notes)+'</p><h3>'+txt('detail.deadlines')+'</h3>'+(p.deadlines?.length?'<ul class="deadline-list">'+p.deadlines.map(d=>'<li><strong>'+e(I.date(d.date))+'</strong> '+c(d.label)+(d.date.includes('T')?'<small> Asia/Hong_Kong</small>':'')+'</li>').join('')+'</ul>':'<p>'+txt('common.unknown')+'</p>')+'<p class="hint">'+txt('detail.deadlineNote')+'</p></div><div class="panel"><h2>'+txt('detail.checks')+'</h2>'+checkList(r.checks)+'<h3>'+txt('check.hard')+'</h3>'+(r.hard.length?checkList(r.hard):'<p>'+txt('common.na')+'</p>')+'<h3>'+txt('check.preferences')+'</h3>'+(r.preferences.length?checkList(r.preferences):'<p>'+txt('common.na')+'</p>')+(r.budget.tuitionCny!==null?'<div class="notice">'+txt('detail.budgetValue',{amount:I.number(r.budget.tuitionCny)})+'</div>':'')+'</div><div class="panel"><h2>'+txt('common.sources')+'</h2>'+sourceList(p)+'</div></section><aside><div class="panel sticky"><h3>'+txt('nav.saved')+'</h3>'+actions(p)+'<label class="field note-field">'+txt('common.note')+'<textarea data-note="'+e(p.id)+'" placeholder="'+txt('common.notePlaceholder')+'">'+e(state.notes[p.id]||'')+'</textarea></label><label class="choice exemption"><input type="checkbox" data-exemption="'+e(p.id)+'" '+((state.profile.exemptions||[]).includes(p.id)?'checked':'')+'><span>'+txt('form.exemptionApproved')+'</span></label><p class="hint">'+txt('form.exemptionNote')+'</p><p class="hint">'+txt('results.risk')+'</p>'+link('nav.compare','#/compare','button secondary')+'</div></aside></div>';}
function empty(title,description,button,href){return '<div class="empty panel"><span class="empty-icon">⌕</span><h2>'+txt(title)+'</h2><p>'+txt(description)+'</p>'+link(button,href,'button primary')+'</div>';}
function saved(){return '<div class="shortlist-tools">'+link('nav.compare','#/compare','button secondary')+'</div>'+head('saved.title','saved.intro',exportButtons('saved'))+(state.saved.length?'<div class="saved-grid">'+state.saved.map(id=>{const p=R.find(id);return '<article class="panel saved-card">'+(p?verified(p)+'<p class="institution" lang="en">'+e(p.institution)+'</p><h2 lang="en">'+e(p.name)+'</h2><p>'+duration(p)+' · '+money(p)+'</p>':'<h2>'+txt('saved.missing',{id})+'</h2><p>'+txt('saved.missingText')+'</p>')+'<label class="field">'+txt('common.note')+'<textarea data-note="'+e(id)+'">'+e(state.notes[id]||'')+'</textarea></label>'+(p?actions(p):btn('common.unsave','save',id))+'</article>';}).join('')+'</div>':empty('saved.empty','saved.emptyText','home.browse','#/results'))+'<section class="panel settings-panel"><details><summary>'+txt('export.backupTitle')+'</summary><p class="hint">'+txt('saved.exportNotice')+'</p><div class="actions"><label class="button secondary">'+txt('saved.import')+'<input type="file" id="import-user" accept="application/json,.json" hidden></label>'+btn('saved.clear','clear-user')+'</div></details></section>';}
function compare(){const ps=state.compare.map(id=>R.find(id)).filter(Boolean);const rows=[['wizard.country',p=>e(countryName(p.country))+' / '+e(p.city)],['detail.entry',p=>p.entryYear||txt('detail.current')],['detail.duration',duration],['detail.tuition',money],['detail.living',()=>txt('common.unknown')],['check.grade',p=>explain(E.evaluate(p,effectiveProfile()).checks.find(x=>x.key==='grade'))],['check.language',p=>explain(E.evaluate(p,effectiveProfile()).checks.find(x=>x.key==='language'))],['detail.checks',p=>badge(E.evaluate(p,effectiveProfile()).status)],['check.hard',p=>badge(E.evaluate(p,effectiveProfile()).hardStatus)],['detail.deadlines',p=>p.deadlines?.map(d=>e(I.date(d.date))).join('<br>')||txt('common.unknown')],['common.checked',p=>p.checkedAt?e(I.date(p.checkedAt)):txt('common.unknown')],['common.source',officialLink],['common.note',p=>e(state.notes[p.id]||'')]];return head('compare.title','compare.intro',link('home.browse','#/results','button secondary'))+(ps.length?'<div class="table-wrap" tabindex="0" aria-label="'+txt('nav.compare')+'"><table><thead><tr><th scope="col">'+txt('compare.criteria')+'</th>'+ps.map(p=>'<th scope="col"><p class="institution" lang="en">'+e(p.institution)+'</p><a class="text-link" href="#/project/'+e(p.id)+'" lang="en">'+e(p.name)+'</a><div>'+btn('common.uncompare','compare',p.id)+'</div></th>').join('')+'</tr></thead><tbody>'+rows.map(([label,fn])=>'<tr><th scope="row">'+txt(label,label==='common.checked'?{date:''}:undefined)+'</th>'+ps.map(p=>'<td '+(label==='common.note'?'data-user-content':'')+'>'+fn(p)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="hint">'+txt('compare.scroll')+'</p>':empty('compare.empty','compare.emptyText','home.browse','#/results'))+(state.compare.some(id=>!R.find(id))?'<div class="notice">'+txt('saved.missingText')+' '+state.compare.filter(id=>!R.find(id)).map(id=>'<span>'+e(id)+' '+btn('common.uncompare','compare',id)+'</span>').join('')+'</div>':'');}
function explore(id){const list=R.countries.filter(x=>(!id||x.id===id)&&(region==='all'||id||x.region===region));return head('explore.title','explore.intro')+'<div class="toolbar"><select id="region" aria-label="'+txt('explore.region')+'">'+[['all','common.any'],...[...new Set(R.countries.map(c=>c.region))].map(id=>[id,'region.'+id])].map(([v,key])=>option(v,t(key),region)).join('')+'</select></div><div class="destination-grid">'+list.map(x=>'<article class="panel destination"><div class="destination-art '+x.id+'"><span>'+e(x.id.toUpperCase())+'</span><small>'+txt('region.'+x.region)+'</small></div><div class="destination-body"><h2>'+c(x.name)+'</h2><p>'+c(x.summary)+'</p><p class="hint">'+txt('explore.count',{count:all().filter(p=>p.country===x.id&&p.verification==='reviewed').length})+' · '+e(I.date(x.checkedAt))+'</p><a class="text-link" href="'+e(x.source)+'" target="_blank" rel="noopener noreferrer">'+txt('explore.source')+' ↗</a><div class="actions">'+btn('explore.start','country',x.id)+link('explore.view','#/country/'+x.id,'button secondary')+'</div></div></article>').join('')+'</div><p class="hint">'+txt('explore.disclaimer')+'</p>'+(id?'<section class="country-programs">'+all().filter(p=>p.country===id).map(p=>programCard(E.evaluate(p,effectiveProfile()))).join('')+'</section>':'');}
function coverageTable(){const records=all().filter(p=>p.verification==='reviewed');const rows=[['stats.programs',records.length],['detail.duration',records.filter(p=>p.duration).length],['detail.tuition',records.filter(p=>p.tuition).length],['check.language',records.filter(p=>p.requirements.ielts).length],['detail.deadlines',records.filter(p=>p.deadlines?.length).length],['detail.entry',records.filter(p=>p.entryYear!==null).length]];return '<div class="coverage-fields">'+rows.map(([key,n])=>'<div><span>'+txt(key)+'</span><strong>'+n+' / '+records.length+'</strong></div>').join('')+'</div><p class="hint">'+txt('data.fieldCoverageNote')+'</p>';}
function dataPage(){return head('data.title','data.intro')+'<div class="detail-layout"><section><div class="panel"><h2>'+txt('data.coverage')+'</h2><p>'+txt('data.coverageText',{count:R.stats().count,countries:R.stats().countries,groups:R.taxonomy.length})+'</p><p>'+txt('home.coverage')+'</p>'+coverageTable()+'<p class="hint">'+e(R.version)+' · '+txt('common.checked',{date:I.date(R.checkedAt)})+'</p></div><div class="panel"><h2>'+txt('data.ruleTitle')+'</h2><ol class="rule-list">'+[1,2,3,4].map(n=>'<li>'+txt('data.rule'+n)+'</li>').join('')+'</ol></div><div class="panel"><h2>'+txt('data.sourceLog')+'</h2>'+all().map(p=>'<details class="source-details"><summary lang="en">'+e(p.institution)+' / '+e(p.name)+'</summary>'+sourceList(p)+'</details>').join('')+'</div></section><aside><div class="panel"><h2>'+txt('data.privacyTitle')+'</h2><p>'+txt('data.privacy')+'</p>'+link('nav.saved','#/saved','button secondary')+'</div><div class="panel"><h2>'+txt('data.catalogTitle')+'</h2><p class="hint">'+txt('data.catalogNote')+'</p><div class="actions vertical">'+btn('data.export','export-catalog')+'<label class="button secondary">'+txt('data.import')+'<input type="file" id="import-catalog" accept="application/json,.json" hidden></label>'+btn('data.clear','clear-catalog')+'</div></div></aside></div>';}
function notFound(){return empty('error.page','error.pageText','nav.home','#/');}
function render(focus=true){try{filter='all';countryFilter='all';subjectFilter='all';prepareSimpleProfile();document.body.classList.toggle('is-simple-home',!location.hash||location.hash==='#/'||location.hash==='#');const route=(location.hash.slice(1)||'/').split('/'),page=route[1],id=route[2];const views={'':home,wizard,results,project:()=>updatedDetail(id),list:()=>root.InstitutionListView.render(['mine','target','sources'].includes(id)?id:'mine'),saved,compare,explore:()=>explore(),country:()=>country(id)?explore(id):notFound(),data:dataPage,rules:dataPage};$('#main').innerHTML=(views[page]||notFound)();$('#saved-count').textContent=state.saved.length;$('#compare-count').textContent=state.compare.length;$('#coverage-banner').textContent=t('banner',{count:R.stats().count,countries:R.stats().countries});I.apply();document.querySelectorAll('nav a').forEach(a=>{if(a.getAttribute('href')==='#/'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});if(!R.storageOK)$('#main').insertAdjacentHTML('afterbegin','<p class="notice warning">'+txt('save.fail')+'</p>');if(focus){$('#main').focus({preventScroll:true});window.scrollTo(0,0);}root.AppDebug={get state(){return state;},results:matches,validate};}catch(error){console.error(error);$('#main').innerHTML='<div class="empty panel"><h1>'+txt('error.app')+'</h1>'+link('nav.home','#/','button primary')+'</div>';}}
function validate() {
  const u = state.profile;
  const valid = (value,min,max,step) =>
    E.knownNumber(value) && Number(value) >= min &&
    Number(value) <= max &&
    Math.abs(Number(value) / step -
      Math.round(Number(value) / step)) < 0.000001;
  if (u.grade !== '' &&
      !valid(u.grade,0,Number(u.gradeScale),0.01))
    return 'error.invalidGrade';
  if (u.budget !== '' && !valid(u.budget,0,10000,0.1))
    return 'error.number';
  if (u.languageTaken === 'yes') {
    const range = {
      ielts:[0,9,0.5],
      'toefl-old':[0,120,1],
      'toefl-new':[1,6,0.5]
    }[u.languageType];
    if (!range) return 'error.invalidScore';
    if (u.languageScore !== '' &&
        !valid(u.languageScore,...range)) return 'error.invalidScore';
    for (const value of Object.values(u.subscores || {})) {
      if (value !== '' &&
          !valid(value,range[0],
            u.languageType === 'toefl-old' ? 30 : range[1],range[2]))
        return 'error.subscore';
    }
  }
  return null;
}
function showError(key){const el=$('#form-error');if(el){el.textContent=t(key);el.scrollIntoView({block:'center'});}else notify(key);}
function goStep(step){if(step>state.step){const error=validate();if(error){showError(error);return;}}state.step=Math.max(0,Math.min(6,step));persist();render();}
function update(el){const name=el.name;if(!name)return;if(['countries','directions'].includes(name)){state.profile[name]=[...document.querySelectorAll('input[name="'+name+'"]:checked')].map(x=>x.value);}else if(name.startsWith('sub:'))state.profile.subscores[name.slice(4)]=el.value;else if(name.startsWith('fx:'))state.profile.fx[name.slice(3)]=el.value;else if(name.startsWith('course:'))state.profile.courses[name.slice(7)]=el.value;else state.profile[name]=el.value;persist();const status=$('#save-status');if(status)status.textContent=t(R.storageOK?'save.ok':'save.fail');}
/* Document exports share the exact recommendation query, not the page slice. */
function resultCandidates(){
 const query=search.trim().toLowerCase();return matches().filter(r=>{const p=r.program;return !query||[p.institution,p.institutionZh,INSTITUTION_ZH[p.institution],p.name,p.nameZh,p.city,countryName(p.country),...p.directions.map(id=>t('dir.'+id))].filter(Boolean).join(' ').toLowerCase().includes(query);});
}
function exportButtons(scope){return '<div class="export-control"><button type="button" data-action="choose-export" data-id="'+scope+'">'+txt(scope==='saved'?'export.saved':'export.results')+'</button><small>'+txt('export.hint')+'</small></div>';}
function makeReport(scope){
 const ps=scope==='saved'?state.saved.map(id=>R.find(id)).filter(Boolean):resultCandidates().map(r=>r.program);
 const plain=html=>{const el=document.createElement('div');el.innerHTML=html;return el.textContent;};
 const fallback=()=>t('detail.visitOfficial');
 const title=t(scope==='saved'?'export.saved':'export.results');
 const summary=[t('export.conditions'),t('wizard.country')+': '+(state.profile.countries.map(countryName).join(' / ')||t('common.any')),t('wizard.subject')+': '+(state.profile.directions.map(id=>t('dir.'+id)).join(' / ')||t('common.any')),t('form.grade')+': '+(state.profile.grade||t('common.any'))+' / '+state.profile.gradeScale,t('form.major')+': '+(state.profile.major||t('common.any')),t('budget.cap')+': '+(state.profile.budget?state.profile.budget+' '+t('simple.tenThousand'):t('common.any'))];
 const rows=[],programs=[];
 for(const p of ps){
  const school=[p.institutionZh||INSTITUTION_ZH[p.institution],p.institution].filter(Boolean).join(' / '),fee=p.tuition?plain(money(p)):fallback(),years=p.duration?plain(duration(p)):fallback(),r=E.evaluate(p,effectiveProfile()),reason=plain(readableMatch(r)),qs=plain(displayQs(p));
  rows.push([school,p.name,qs||'—',fee,years]);
  const lines=[t('detail.tuition')+': '+fee,t('detail.duration')+': '+years,t('detail.checks')+': '+reason,t('common.note')+': '+(state.notes[p.id]||'—'),t('common.checked',{date:p.checkedAt||fallback()})];
  for(const check of r.checks.filter(x=>x.status==='met'||x.status==='unmet'))lines.push(t(check.key.startsWith('course:')?'check.courses':'check.'+check.key)+': '+plain(explain(check)));
  if(qs)lines.unshift(qs);
  programs.push({title:school+' — '+p.name,lines,sources:[...new Set((p.sources||[]).map(s=>s.url).filter(R.safeUrl))]});
 }
 return {locale:I.locale,title,meta:t('export.meta',{count:ps.length,date:new Date().toLocaleDateString(I.locale)}),summary,headers:[t('form.school'),t('wizard.subject'),t('export.qs'),t('detail.tuition'),t('detail.duration')],rows,programs,printLabel:t('export.print')};
}
function openExport(scope){
 const report=makeReport(scope);if(!report.programs.length)return notify('export.empty');
 let modal=document.querySelector('#export-dialog');if(modal)modal.remove();modal=document.createElement('dialog');modal.id='export-dialog';
 modal.innerHTML='<h2>'+e(report.title)+'</h2><p>'+txt('export.meta',{count:report.programs.length,date:new Date().toLocaleDateString(I.locale)})+'</p><p class="hint">'+txt('export.pdfNote')+'</p><div class="actions"><button type="button" data-export-format="pdf">PDF</button><button type="button" data-export-format="docx">Word (.docx)</button><button type="button" data-export-close>'+txt('export.cancel')+'</button></div>';
 document.body.append(modal);modal.showModal();modal.querySelector('[data-export-close]').onclick=()=>modal.close();
 modal.querySelectorAll('[data-export-format]').forEach(button=>button.onclick=()=>{
  if(button.dataset.exportFormat==='docx'){root.DocumentExport.save(root.DocumentExport.docx(report),'study-path-'+scope+'.docx');modal.close();}
  else{const preview=window.open('','_blank');if(!preview)return notify('export.popup');preview.opener=null;preview.document.open();preview.document.write(root.DocumentExport.html(report));preview.document.close();preview.document.querySelector('#print').onclick=()=>preview.print();modal.close();}
 });modal.addEventListener('close',()=>modal.remove(),{once:true});
}
let returnRoute='#/results';
function detailBack(){return '<button type="button" data-action="detail-back" class="secondary">← '+txt('detail.back')+'</button>';}
function detailFallback(value){return value==null||value===''?'<a class="text-link" href="'+e(R.safeUrl(root.__detailOfficialUrl)?root.__detailOfficialUrl:'#/results')+'" target="_blank" rel="noopener noreferrer">'+txt('detail.visitOfficial')+' ↗</a>':c(value);}
function updatedDetail(id){
 const p=R.find(id);if(!p)return notFound();const r=E.evaluate(p,effectiveProfile());root.__detailOfficialUrl=p.sources?.[0]?.url;
 const sourceLink=detailFallback(null);
 const knownDate=p.entryYear?e(p.entryYear):sourceLink;
 const facts=kv('detail.duration',p.duration?duration(p):sourceLink)+kv('detail.tuition',p.tuition?money(p):sourceLink)+kv('detail.entry',knownDate)+kv('detail.scholarship',p.scholarship?detailFallback(p.scholarship):sourceLink)+kv('detail.curriculum',detailFallback(p.curriculum));
 return '<section class="page-head detail-head"><div>'+displayInstitution(p)+'<h1 lang="en">'+e(p.name)+'</h1><p>'+e(countryName(p.country))+' · '+e(p.city)+'</p></div><div class="actions">'+detailBack()+directProgramLink(p)+'</div></section><div class="detail-layout"><section><div class="panel"><p>'+detailFallback(p.summary)+'</p><dl>'+facts+'</dl><h2>'+txt('detail.checks')+'</h2>'+readableMatch(r)+'<ul class="check-list">'+r.checks.filter(x=>['met','unmet'].includes(x.status)).map(x=>'<li>'+explain(x)+'</li>').join('')+'</ul><h3>'+txt('detail.deadlines')+'</h3>'+(p.deadlines?.length?'<ul>'+p.deadlines.map(d=>'<li>'+e(I.date(d.date))+' '+c(d.label)+'</li>').join('')+'</ul>':sourceLink)+'<p class="hint">'+txt('glass.checkOfficial')+'</p></div><div class="panel"><h2>'+txt('common.sources')+'</h2>'+sourceList(p)+'</div></section><aside><div class="panel sticky">'+simpleActions(p)+'<label class="field">'+txt('common.note')+'<textarea data-note="'+e(p.id)+'">'+e(state.notes[p.id]||'')+'</textarea></label></div></aside></div>';
}

function download(filename,data){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download=filename;anchor.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
document.addEventListener('input',event=>{const el=event.target;if(el.closest('#profile-form'))update(el);if(el.dataset.note){state.notes[el.dataset.note]=el.value;persist();}if(el.id==='result-search'){search=el.value;resultPage=1;saveUI();const start=el.selectionStart;render(false);const fresh=$('#result-search');fresh.focus();fresh.setSelectionRange(start,start);}});
document.addEventListener('change',async event=>{const el=event.target;if(el.closest('#profile-form')){update(el);if(el.name==='languageTaken'||el.name==='languageType'){if(el.name==='languageTaken'&&el.value==='yes'&&!['ielts','toefl-old','toefl-new'].includes(state.profile.languageType)){state.profile.languageType='ielts';}if(el.name==='languageType'){state.profile.languageScore='';state.profile.subscores={listening:'',reading:'',writing:'',speaking:''};}persist();render(false);}}if(el.id==='result-filter'){filter=el.value;resultPage=1;saveUI();render(false);}if(el.id==='result-country'){countryFilter=el.value;resultPage=1;saveUI();render(false);}if(el.id==='result-subject'){subjectFilter=el.value;resultPage=1;saveUI();render(false);}if(el.id==='region'){region=el.value;saveUI();render(false);}if(el.dataset.exemption){const list=state.profile.exemptions||[];state.profile.exemptions=el.checked?[...new Set([...list,el.dataset.exemption])]:list.filter(id=>id!==el.dataset.exemption);persist();render(false);}
 if(['import-user','import-catalog'].includes(el.id)&&el.files[0]){try{if(el.files[0].size>2000000)throw Error();const data=JSON.parse(await el.files[0].text());if(el.id==='import-catalog'){const count=R.importCatalog(data);render(false);notify('data.imported',{count});}else{if(data.format!=='study-path-backup'||data.version!==2||!data.state||!Array.isArray(data.state.saved)||!Array.isArray(data.state.compare)||!data.state.profile||typeof data.state.profile!=='object')throw Error();const p=data.state.profile;if(!Array.isArray(p.countries)||!Array.isArray(p.directions)||!p.countries.every(x=>typeof x==='string')||!p.directions.every(x=>typeof x==='string')||Object.entries(R.defaults()).some(([k,v])=>typeof v==='string'&&p[k]!==undefined&&typeof p[k]!=='string'))throw Error();state={...state,profile:{...R.defaults(),...p,courses:p.courses&&typeof p.courses==='object'?p.courses:{},subscores:{...R.defaults().subscores,...p.subscores},fx:{...R.defaults().fx,...p.fx}},saved:data.state.saved.filter(x=>typeof x==='string'),compare:data.state.compare.filter(x=>typeof x==='string').slice(0,3),notes:data.state.notes&&typeof data.state.notes==='object'?data.state.notes:{},completed:!!data.state.completed};if(!Array.isArray(state.profile.countries)||!Array.isArray(state.profile.directions))throw Error();persist();render(false);notify('saved.imported');}}catch{notify('error.file');}}
});
document.addEventListener('submit',event=>{if(event.target.id!=='profile-form')return;event.preventDefault();const error=validate();if(error)return showError(error);if(state.step<6)goStep(state.step+1);else{state.completed=true;persist();location.hash='/results';}});
document.addEventListener('click',event=>{const el=event.target.closest('[data-action]');if(!el)return;const action=el.dataset.action,id=el.dataset.id;
 if(action==='choose-export')openExport(id);if(action==='detail-back')location.hash=returnRoute;
 if(action==='locale'){document.querySelector('#export-dialog')?.close();saveUI();I.setLocale(el.dataset.locale);render(false);}
 if(action==='page-next'){resultPage++;render();}if(action==='page-previous'){resultPage--;render();}if(action==='reset-filters'){filter='all';search='';countryFilter='all';subjectFilter='all';state.profile.countries=[];state.profile.directions=[];state.profile.entryYear='any';resultPage=1;saveUI();render(false);}
 if(action==='step')goStep(Number(el.dataset.step));if(action==='previous')goStep(state.step-1);
 if(action==='clear-countries'||action==='clear-directions'){state.profile[action==='clear-countries'?'countries':'directions']=[];persist();render(false);}
 if(action==='save'||action==='compare'){const key=action==='save'?'saved':'compare';if(state[key].includes(id))state[key]=state[key].filter(x=>x!==id);else{if(key==='compare'&&state.compare.length>=3)return notify('compare.limit');state[key].push(id);}persist();render(false);notify(action==='save'?'saved.updated':'compare.updated');}
 if(action==='country'){state.profile.countries=[id];state.step=0;persist();location.hash='/wizard';}
 if(action==='export-user'){download('study-path-personal-backup.json',{format:'study-path-backup',version:2,exportedAt:new Date().toISOString(),state});notify('saved.exported');}
 if(action==='export-catalog')download('study-path-catalog.json',R.exportCatalog());
 if(action==='clear-catalog'){R.clearImports();render(false);notify('data.reset');}
 if(action==='clear-user'&&confirm(t('saved.clearConfirm'))){state={version:2,profile:R.defaults(),saved:[],compare:[],notes:{},step:0,completed:false,ui:{}};filter='all';search='';region='all';countryFilter='all';subjectFilter='all';resultPage=1;persist();render(false);notify('saved.cleared');}
});
document.addEventListener('click',event=>{const a=event.target.closest('a[href^="#/project/"]');if(a){state.ui.detailScroll=window.scrollY;persist();}});
window.addEventListener('hashchange',event=>{const oldHash=new URL(event.oldURL).hash;if(location.hash.startsWith('#/project/')&&!oldHash.startsWith('#/project/')&&oldHash.startsWith('#/'))returnRoute=oldHash;render();if(location.hash===returnRoute){const scroll=state.ui.detailScroll;if(Number.isFinite(scroll))window.scrollTo(0,scroll);}});render();
})(globalThis);
