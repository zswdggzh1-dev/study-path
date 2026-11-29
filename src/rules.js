/* Pure rule engine: status codes and message IDs only. Facts never depend on locale. */
(function(root){
'use strict';
const known=v=>v!==''&&v!==null&&v!==undefined&&Number.isFinite(Number(v));
const classes={'first':3,'2:1':2,'2:2':1,'third':0};
function evaluate(p,u){
 const checks=[],hard=[],preferences=[];const q=p.requirements||{};
 const add=(key,status,message,params={},source=null)=>checks.push({key,status,message,params,source});
 add('level',u.degree===p.degree?'met':'unmet',u.degree===p.degree?'rule.levelMet':'rule.levelUnmet');
 if(!q.degree)add('degree','unknown','rule.degreeUnknown');
 else if(u.hasBachelor==='yes')add('degree','met','rule.degreeMet');
 else if(u.hasBachelor==='no')add('degree','unmet','rule.degreeUnmet');
 else add('degree','unknown','rule.degreePending');
 const g=q.grade;
 if(!g)add('grade','unknown','rule.gradeUnrecorded');
 else if(g.kind==='china-range'&&u.qualificationSystem==='china'&&u.gradeScale==='100'&&known(u.grade)){
   if(Number(u.grade)<g.minimum)add('grade','unmet','rule.gradeBelow',{score:u.grade,min:g.minimum},g.source);
   else add('grade','unknown','rule.gradeRange',{score:u.grade,min:g.minimum,max:g.upper},g.source);
 }else if(g.kind==='uk-class'&&u.qualificationSystem==='uk'&&Object.hasOwn(classes,u.ukClass)){
   if(classes[u.ukClass]>=classes[g.minimum])add('grade','met','rule.ukMet',{required:g.minimum},g.source);
   else if((p.id==='glasgow-sd-2027'&&u.ukClass==='2:2')||g.exceptionsPossible)add('grade','unknown','rule.experienceException',{},g.source);
   else add('grade','unmet','rule.ukUnmet',{required:g.minimum},g.source);
 }else add('grade','unknown','rule.noConversion');
 const subject=q.subject;
 if(!subject)add('subject','unknown','rule.subjectUnknown');
 else if(subject.kind==='any')add('subject','met','rule.anySubject',{},subject.source);
 else if(subject.kind==='computing-share-below')add('subject',!known(u.computingShare)?'unknown':Number(u.computingShare)<subject.maxExclusive?'met':'unmet','rule.computingShare',{max:subject.maxExclusive,value:known(u.computingShare)?u.computingShare:'?'},subject.source);
 else if(subject.kind==='computing-share-at-least')add('subject',!known(u.computingShare)?'unknown':Number(u.computingShare)>=subject.minimum?'met':'unmet','rule.computingAtLeast',{min:subject.minimum,value:known(u.computingShare)?u.computingShare:'?'},subject.source);
 else if(subject.kind==='related'){
   if(subject.accepted.includes(u.majorCategory))add('subject','met','rule.relatedSubject',{},subject.source);
   else add('subject','unknown','rule.relatedReview',{},subject.source);
 }
 const hasExemption=Array.isArray(u.exemptions)&&u.exemptions.includes(p.id);
 if(hasExemption)add('language','na','rule.exemption');
 else if(u.languageType==='ielts'&&q.ielts){
   if(!known(u.languageScore))add('language','unknown','rule.languageMissing');
   else add('language',Number(u.languageScore)>=q.ielts.overall?'met':'unmet','rule.ieltsTotal',{score:u.languageScore,min:q.ielts.overall},q.ielts.source);
   const attempts=q.ielts.alternatives||[];const scores=u.subscores||{};
   const verdict=attempts.map(a=>Object.entries(a).map(([key,min])=>!known(scores[key])?'unknown':Number(scores[key])>=min?'met':'unmet'));
   const componentStatus=verdict.some(a=>a.every(x=>x==='met'))?'met':verdict.length&&verdict.every(a=>a.includes('unmet'))?'unmet':'unknown';
   add('subscores',componentStatus,'rule.subscores',{},q.ielts.source);
 }else if(p.id==='hkust-it-2027'&&['toefl-new','toefl-old'].includes(u.languageType)){
   const threshold=u.languageType==='toefl-new'?4.5:80,cutoff='2026-01-21';
   const validDate=u.testDate&&(u.languageType==='toefl-new'?u.testDate>=cutoff:u.testDate<cutoff);
   if(!validDate)add('language','unknown','rule.toeflDate');
   else if(!known(u.languageScore))add('language','unknown','rule.languageMissing');
   else add('language',Number(u.languageScore)>=threshold?'met':'unmet','rule.toeflTotal',{score:u.languageScore,min:threshold},'ust');
 }else add('language','unknown',u.languageType==='unknown'?'rule.languageMissing':'rule.testUnrecorded');
 if(!hasExemption){
   if(p.id==='hkust-it-2027')add('testMode',u.testMode==='home'?'unmet':u.testMode==='centre'?'met':'unknown','rule.testMode',{},'ust');
   add('validity','unknown','rule.validity');
 }
 if(q.courses===null||q.courses===undefined)add('courses','unknown','rule.courseUnknown');
 else if(!q.courses.length)add('courses',p.id==='glasgow-sd-2027'?'na':'unknown',p.id==='glasgow-sd-2027'?'rule.courseNA':'rule.courseUnknown');
 else for(const c of q.courses){const choice=(u.courses||{})[c.id];add('course:'+c.id,choice==='yes'?'met':choice==='no'?'unmet':'unknown','rule.course',{course:c.id,state:choice||'unknown'},c.source);}
 if(q.work)add('work',!known(u.workYears)?'unknown':Number(u.workYears)>=q.work.minimumYears?'met':'unmet','rule.workYears',{min:q.work.minimumYears},q.work.source);
 add('institution','unknown','rule.institution');
 add('review','unknown',p.verification==='reviewed'?'rule.manual':'rule.imported');
 const status=checks.some(c=>c.status==='unmet')?'unmet':checks.some(c=>c.status==='unknown')?'unknown':checks.every(c=>c.status==='na')?'na':'met';
 function constraint(key,status,message,params,mode){(mode==='hard'?hard:preferences).push({key,status,message,params:params||{}});}
 let budget={status:'na',tuitionCny:null,estimatedTotal:null,userRate:null};
 if(known(u.budget)){
   const rate=p.tuition?.currency==='CNY'?1:Number(u.fx?.[p.tuition?.currency]);
   if(!p.tuition||!Number.isFinite(rate)||rate<=0)budget.status='unknown';
   else{budget.userRate=rate;budget.tuitionCny=p.tuition.amount*rate;
     if(p.tuition.scope==='annual'&&p.duration&&p.duration.min===p.duration.max)budget.tuitionCny*=p.duration.max;
     if(budget.tuitionCny>Number(u.budget)*10000)budget.status='unmet';
     else if(known(u.livingBudget)){budget.estimatedTotal=budget.tuitionCny+Number(u.livingBudget)*10000;budget.status=budget.estimatedTotal>Number(u.budget)*10000?'unmet':'unknown';}
     else budget.status='unknown';
   }
   constraint('budget',budget.status,budget.status==='unmet'?'rule.budgetUnmet':'rule.budgetUnknown',{},u.budgetMode);
 }
 if(u.duration&&u.duration!=='any')constraint('duration',!p.duration?'unknown':p.duration.min>Number(u.duration)?'unmet':p.duration.requiresAssessment?'unknown':p.duration.max<=Number(u.duration)?'met':'unknown','rule.duration',{},u.durationMode);
 if((u.city||'').trim()){const aliases={Bath:['bath','巴斯'],Glasgow:['glasgow','格拉斯哥'],Southampton:['southampton','南安普顿'],'Hong Kong':['hong kong','香港'],Melbourne:['melbourne','墨尔本']};const match=(aliases[p.city]||[p.city.toLowerCase()]).includes(u.city.trim().toLowerCase());constraint('city',!p.city?'unknown':match?'met':'unmet','rule.city',{city:p.city},u.cityMode);}
 if(u.teachingLanguage&&u.teachingLanguage!=='any')constraint('teachingLanguage',!p.teachingLanguage?'unknown':p.teachingLanguage===u.teachingLanguage?'met':'unmet','rule.teaching',{},u.teachingMode);
 if(u.goal&&u.goal!=='any')preferences.push({key:'goal',status:'unknown',message:'rule.goal',params:{}});
 const hardStatus=hard.some(c=>c.status==='unmet')?'unmet':hard.some(c=>c.status==='unknown')?'unknown':'met';
 return {program:p,checks,status,hard,hardStatus,preferences,preferenceScore:preferences.filter(c=>c.status==='met').length,budget};
}
/* Ties keep their rank but rotate across institutions, otherwise alphabetical IDs
   (prefixed by institution slug) fill whole pages with a single university. */
function interleave(ranked){
 const out=[],key=r=>r.hardStatus+'|'+r.status+'|'+r.preferenceScore;
 let i=0;
 while(i<ranked.length){
  let j=i+1;while(j<ranked.length&&key(ranked[j])===key(ranked[i]))j++;
  const buckets=new Map();
  for(let k=i;k<j;k++){const name=ranked[k].program.institution;if(!buckets.has(name))buckets.set(name,[]);buckets.get(name).push(ranked[k]);}
  const queues=[...buckets.values()];
  let moved=true;while(moved){moved=false;for(const q of queues)if(q.length){out.push(q.shift());moved=true;}}
  i=j;
 }
 return out;
}
function recommend(programs,u){const states={met:0,unknown:1,na:2,unmet:3};const ranked=programs.filter(p=>p.degree===u.degree&&(!u.countries?.length||u.countries.includes(p.country))&&(!u.directions?.length||p.directions.some(d=>u.directions.includes(d)))&&(u.entryYear==='any'||!u.entryYear||p.entryYear===null||String(p.entryYear)===u.entryYear)).map(p=>evaluate(p,u)).sort((a,b)=>states[a.hardStatus]-states[b.hardStatus]||states[a.status]-states[b.status]||b.preferenceScore-a.preferenceScore||a.program.id.localeCompare(b.program.id));return interleave(ranked);}
root.MatchEngine={evaluate,recommend,knownNumber:known};
})(globalThis);
