/* Pure, deterministic matching engine; no UI or storage dependencies. */
(function(root){
  const knownNumber = v => v !== '' && v !== null && v !== undefined && Number.isFinite(Number(v));
  function evaluate(program, profile){
    const checks=[];
    const add=(key,status,text)=>checks.push({key,status,text});
    const req=program.requirements;
    if(!knownNumber(profile.grade)) add('grade','unknown','未填写成绩，无法核对学术门槛。');
    else if(profile.gradeScale!==req.grade.scale) add('grade','unknown','成绩量表不同：未使用未经核实的 GPA 换算。');
    else add('grade',Number(profile.grade)>=req.grade.minimum?'met':'unmet',`你的成绩 ${profile.grade} / ${profile.gradeScale}；演示最低要求 ${req.grade.minimum} / ${req.grade.scale}。`);
    if(!['ielts','toefl'].includes(profile.languageType)||!knownNumber(profile.languageScore)) add('language','unknown','尚未考试或成绩不完整，语言条件待确认。');
    else { const minimum=req.language[profile.languageType];
      if(minimum==null) add('language','unknown','项目未提供该考试的可核对要求。');
      else add('language',Number(profile.languageScore)>=minimum?'met':'unmet',`${profile.languageType==='ielts'?'雅思':'托福（传统 0–120 量表）'}总分 ${profile.languageScore}；演示最低要求 ${minimum}。`);
    }
    add('subscores','unknown','演示数据未提供语言单项要求，需核实。');
    for(const course of req.courses){
      const state=(profile.courses||{})[course];
      add('course:'+course,state==='yes'?'met':state==='no'?'unmet':'unknown',`${course}：${state==='yes'?'已修读（依据你的填写）':state==='no'?'明确未修读':'是否修读待确认'}。`);
    }
    add('institution','unknown','本科学校名单与专业背景政策尚未录入，不能自动判定。');
    add('experience','unknown','科研、实习及工作经历需人工评估，不因填写经历自动加分。');
    const status=checks.some(x=>x.status==='unmet')?'unmet':checks.some(x=>x.status==='unknown')?'unknown':'met';
    const hard=[]; const preferences=[];
    const total=program.tuitionCnyWan+program.livingCnyWan;
    function preference(key,condition,mode,yes,no){
      if(mode==='hard') hard.push({key,met:condition,text:condition?yes:no});
      else preferences.push({key,met:condition,text:condition?yes:no});
    }
    if(knownNumber(profile.budget)) preference('budget',total<=Number(profile.budget),profile.budgetMode,`演示费用 ${total} 万元，在预算内。`,`演示费用 ${total} 万元，超过预算 ${profile.budget} 万元。`);
    if(profile.duration && profile.duration!=='any') preference('duration',program.durationYears<=Number(profile.duration),profile.durationMode,'学制满足你的上限。','学制超过你设置的上限。');
    const cityAliases={'Cape City':'海岬城','Whitestone':'白石城','Star Bay':'星湾城','Southfield':'南原城','Cloud Harbour':'云港城','Greyrock':'灰岩城','Mirror Lake':'镜湖城'};
    const cityInput=(profile.city||'').trim();
    const canonicalCity=Object.entries(cityAliases).find(([name])=>name.toLowerCase()===cityInput.toLowerCase())?.[1]||cityInput;
    if(cityInput) preference('city',program.city.includes(canonicalCity),profile.cityMode,'城市符合你的选择。','城市不符合你填写的偏好。');
    if(profile.goal && profile.goal!=='any') preferences.push({key:'goal',met:profile.goal===program.goal,text:profile.goal===program.goal?'项目路线与你的就业 / 科研目标一致。':'项目路线与你的目标不同，可进一步评估。'});
    const preferenceScore=preferences.filter(x=>x.met).length;
    const risks=['虚构演示项目，不可用于真实申请。','资格检查不代表录取结论；预算为不完整估算。'];
    if(!program.officialSources.length) risks.push('尚无官方来源，所有要求待真实数据核实。');
    return {program,checks,status,hard,hardPass:hard.every(x=>x.met),preferences,preferenceScore,total,risks};
  }
  function recommend(programs,profile){
    const scoped=programs.filter(p=>p.degree===profile.degree&&(!(profile.countries||[]).length||profile.countries.includes(p.country))&&(!(profile.directions||[]).length||profile.directions.includes(p.direction)));
    // Eligibility groups first; preferences only order within the same eligibility/constraint group.
    const rank={met:0,unknown:1,unmet:2};
    return scoped.map(p=>evaluate(p,profile)).sort((a,b)=>Number(b.hardPass)-Number(a.hardPass)||rank[a.status]-rank[b.status]||b.preferenceScore-a.preferenceScore||a.program.id.localeCompare(b.program.id));
  }
  root.MatchEngine={evaluate,recommend,knownNumber};
})(globalThis);
