/* Catalog repository + versioned local state. No network uploads. */
(function(root){
  'use strict';
  const USER_KEY='study-path.v1', IMPORT_KEY='study-path.catalog.v2';
  const clone=value=>JSON.parse(JSON.stringify(value));
  const defaults=()=>({degree:'master',countries:[],directions:[],school:'',major:'',majorCategory:'unknown',hasBachelor:'unknown',qualificationSystem:'china',gradeScale:'100',grade:'',ukClass:'unknown',computingShare:'',languageType:'unknown',languageScore:'',testDate:'',testMode:'unknown',languageExemption:'unknown',subscores:{listening:'',reading:'',writing:'',speaking:''},courses:{},research:'',internship:'',work:'',experience:'',workYears:'',budget:'',budgetMode:'soft',duration:'any',durationMode:'soft',city:'',cityMode:'soft',goal:'any',teachingLanguage:'any',teachingMode:'soft',entryYear:'any',fx:{GBP:'',HKD:'',AUD:'',USD:'',CAD:'',EUR:'',SGD:''},livingBudget:''});
  const oldDirections={'计算机科学':'computer-science','人工智能':'ai','数据科学':'data-science','信息系统':'information-systems','数字创新':'digital-innovation','商业分析':'business-analytics','人机交互':'hci','软件工程':'software-engineering'};
  const oldCourses={'编程基础':'programming','数据结构':'data-structures','线性代数':'linear-algebra','微积分':'calculus','统计学':'statistics'};
  let storageOK=true, imported=[];
  function get(key){try{return JSON.parse(localStorage.getItem(key));}catch{storageOK=false;return null;}}
  function put(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{storageOK=false;return false;}}
  function initial(){const raw=get(USER_KEY)||{};const p={...defaults(),...(raw.profile||{})};
    if(p.languageType==='toefl')p.languageType='toefl-old';
    p.exemptions=Array.isArray(p.exemptions)?p.exemptions.filter(x=>typeof x==='string'):[];
    for(const [key,value]of Object.entries(defaults()))if(typeof value==='string'&&typeof p[key]!=='string')p[key]=value;
    p.countries=Array.isArray(p.countries)?p.countries.filter(x=>root.CatalogData.countries.some(c=>c.id===x)):[];
    p.directions=Array.isArray(p.directions)?p.directions.map(x=>oldDirections[x]||x):[];
    p.courses=p.courses&&typeof p.courses==='object'?p.courses:{};for(const [key,id] of Object.entries(oldCourses))if(p.courses[key])p.courses[id]=p.courses[key];
    p.subscores={...defaults().subscores,...p.subscores};p.fx={...defaults().fx,...p.fx};
    return {version:2,profile:p,saved:Array.isArray(raw.saved)?raw.saved.filter(x=>typeof x==='string'):[],compare:Array.isArray(raw.compare)?raw.compare.filter(x=>typeof x==='string').slice(0,3):[],notes:raw.notes&&typeof raw.notes==='object'?raw.notes:{},step:Math.max(0,Math.min(6,Number(raw.step)||0)),completed:!!raw.completed,ui:raw.ui||{}};
  }
  const safeUrl=url=>{try{const u=new URL(url);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}};
  function validateCatalog(data){
    if(!data||data.schemaVersion!==2||!Array.isArray(data.programs)||data.programs.length>1000)throw Error('catalogFormat');
    const ids=new Set();
    for(const p of data.programs){
      if(!p||typeof p.id!=='string'||!/^[a-z0-9-]{2,80}$/.test(p.id)||ids.has(p.id)||typeof p.institution!=='string'||typeof p.name!=='string'||p.institution.length>300||p.name.length>300||p.degree!=='master'||!root.CatalogData.countries.some(c=>c.id===p.country)||!Array.isArray(p.directions)||!p.directions.every(x=>typeof x==='string')||!Array.isArray(p.sources)||!p.sources.length||!p.sources.every(s=>typeof s.id==='string'&&safeUrl(s.url)&&Array.isArray(s.fields))||!p.requirements||typeof p.requirements!=='object')throw Error('catalogFormat');
      if(p.tuition&&(!Number.isFinite(p.tuition.amount)||p.tuition.amount<0||!['GBP','HKD','AUD','CNY','USD','CAD','EUR','SGD'].includes(p.tuition.currency)))throw Error('catalogFormat');
      if(p.duration&&(!Number.isFinite(p.duration.min)||!Number.isFinite(p.duration.max)||p.duration.min<=0||p.duration.max<p.duration.min))throw Error('catalogFormat');
      if(p.requirements.courses!=null&&(!Array.isArray(p.requirements.courses)||!p.requirements.courses.every(c=>typeof c.id==='string')))throw Error('catalogFormat');
      if(p.requirements.ielts&&(!Number.isFinite(p.requirements.ielts.overall)||p.requirements.ielts.overall<0||p.requirements.ielts.overall>9||!Array.isArray(p.requirements.ielts.alternatives)||!p.requirements.ielts.alternatives.every(a=>a&&typeof a==='object'&&Object.entries(a).every(([k,v])=>['listening','reading','writing','speaking'].includes(k)&&Number.isFinite(v)&&v>=0&&v<=9))))throw Error('catalogFormat');
      const subject=p.requirements.subject;if(subject&&(!['any','related','computing-share-below','computing-share-at-least'].includes(subject.kind)||(subject.kind==='related'&&(!Array.isArray(subject.accepted)||!subject.accepted.every(x=>typeof x==='string')))))throw Error('catalogFormat');
      if(typeof p.city!=='string'||p.city.length>200)throw Error('catalogFormat');
      if(p.deadlines!=null&&(!Array.isArray(p.deadlines)||!p.deadlines.every(d=>typeof d.date==='string'&&Number.isFinite(Date.parse(d.date)))))throw Error('catalogFormat');
      ids.add(p.id);
    }
    return true;
  }
  const stored=get(IMPORT_KEY);if(stored){try{validateCatalog(stored);imported=stored.programs;}catch{imported=[];}}
  const base=root.CatalogData;
  const programs=()=>[...base.programs,...imported.filter(p=>!base.programs.some(b=>b.id===p.id))];
  root.Repository={defaults,loadUser:initial,saveUser:state=>put(USER_KEY,state),get storageOK(){return storageOK;},programs,find:id=>programs().find(p=>p.id===id),countries:base.countries,version:base.version,checkedAt:base.checkedAt,stats(){const list=programs().filter(p=>p.verification==='reviewed');return {count:list.length,countries:new Set(list.map(p=>p.country)).size,latest:list.map(p=>p.checkedAt).filter(Boolean).sort().at(-1)||null};},
    validateCatalog,importCatalog(data){validateCatalog(data);imported=data.programs.map(p=>({...clone(p),verification:'unreviewed',checkedAt:null,sources:p.sources.map(s=>({...s,checkedAt:null,access:'user-import-unverified'}))}));put(IMPORT_KEY,{schemaVersion:2,programs:imported});return imported.length;},clearImports(){imported=[];put(IMPORT_KEY,{schemaVersion:2,programs:[]});},exportCatalog:()=>({schemaVersion:2,version:base.version,programs:clone(programs())}),safeUrl,
    taxonomy:base.taxonomy,
    courses:['programming','data-structures','linear-algebra','calculus','statistics','quantitative','advanced-math']
  };
})(globalThis);
