/* Runs both with Node (node tests/run.cjs) and the browser test runner. */
(function(root){
  function runTests(){
    const tests=[],E=root.MatchEngine,C=root.Catalog,p=C.programs[0];
    function test(name,fn){try{fn();tests.push({name,passed:true});}catch(e){tests.push({name,passed:false,error:e.message});}}
    function assert(condition,message){if(!condition)throw Error(message||'断言失败');}
    const profile=()=>({degree:'master',countries:[],directions:[],gradeScale:'100',grade:80,languageType:'ielts',languageScore:7,courses:{'编程基础':'yes'},budget:'',duration:'any',city:'',goal:'any'});
    const check=(r,key)=>r.checks.find(c=>c.key===key).status;
    test('成绩恰好达到边界时满足',()=>{const u=profile();u.grade=75;assert(check(E.evaluate(p,u),'grade')==='met');});
    test('成绩低于门槛时明确不符合',()=>{const u=profile();u.grade=74.99;assert(E.evaluate(p,u).status==='unmet');});
    test('GPA 与百分制不擅自换算',()=>{const u=profile();u.gradeScale='4';u.grade=3.9;assert(check(E.evaluate(p,u),'grade')==='unknown');});
    test('空成绩是未知而不是零分',()=>{const u=profile();u.grade='';assert(check(E.evaluate(p,u),'grade')==='unknown');});
    test('零分按已知成绩判断',()=>{const u=profile();u.grade=0;assert(check(E.evaluate(p,u),'grade')==='unmet');});
    test('未考试保持待确认',()=>{const u=profile();u.languageType='unknown';assert(check(E.evaluate(p,u),'language')==='unknown');});
    test('语言总分达到边界满足',()=>{const u=profile();u.languageScore=6.5;assert(check(E.evaluate(p,u),'language')==='met');});
    test('语言不达标明确不符合',()=>{const u=profile();u.languageScore=6;assert(check(E.evaluate(p,u),'language')==='unmet');});
    test('托福按自己的量表核对',()=>{const u=profile();u.languageType='toefl';u.languageScore=90;assert(check(E.evaluate(p,u),'language')==='met');});
    test('明确未修读先修课为不符合',()=>{const u=profile();u.courses['编程基础']='no';assert(check(E.evaluate(p,u),'course:编程基础')==='unmet');});
    test('不确定先修课不会误判不符合',()=>{const u=profile();u.courses={};assert(check(E.evaluate(p,u),'course:编程基础')==='unknown');});
    test('未知背景政策使总体资格保持未知',()=>{assert(E.evaluate(p,profile()).status==='unknown');});
    test('低于硬预算不改变学术资格',()=>{const u=profile();u.budget=20;u.budgetMode='hard';const r=E.evaluate(p,u);assert(!r.hardPass&&r.status==='unknown');});
    test('软预算仅影响偏好',()=>{const u=profile();u.budget=20;u.budgetMode='soft';const r=E.evaluate(p,u);assert(r.hardPass&&r.preferences[0].met===false);});
    test('预算刚好等于合计时满足',()=>{const u=profile();u.budget=30;u.budgetMode='hard';assert(E.evaluate(p,u).hardPass);});
    test('学制上限可作为硬限制',()=>{const u=profile();u.duration='1';u.durationMode='hard';assert(!E.evaluate(C.programs[3],u).hardPass);});
    test('城市可作为硬限制',()=>{const u=profile();u.city='星湾城';u.cityMode='hard';assert(!E.evaluate(p,u).hardPass);});
    test('国家多选匹配任一地区',()=>{const u=profile();u.countries=['hk','au'];const rs=E.recommend(C.programs,u);assert(rs.length===4&&rs.every(r=>['hk','au'].includes(r.program.country)));});
    test('专业支持跨方向多选',()=>{const u=profile();u.directions=['计算机科学','商业分析'];assert(E.recommend(C.programs,u).length===2);});
    test('无国家与专业限制保留全部硕士',()=>{assert(E.recommend(C.programs,profile()).length===8);});
    test('本科与博士返回空结果',()=>{for(const degree of ['bachelor','phd']){const u=profile();u.degree=degree;assert(E.recommend(C.programs,u).length===0);}});
    test('偏好不会把不符合资格项目提到未知资格前',()=>{const u=profile();u.grade=75;u.goal='research';const rs=E.recommend(C.programs,u);const index=rs.findIndex(r=>r.status==='unmet');assert(rs.slice(index).every(r=>r.status==='unmet'));});
    test('推荐不修改输入对象',()=>{const u=profile(),before=JSON.stringify(u);E.recommend(C.programs,u);assert(JSON.stringify(u)===before);});
    test('排序结果可重复',()=>{const u=profile();assert(JSON.stringify(E.recommend(C.programs,u))===JSON.stringify(E.recommend(C.programs,u)));});
    test('无偏好不伪造分数',()=>{const r=E.evaluate(p,profile());assert(r.preferenceScore===0&&r.preferences.length===0);});
    test('演示数据显式标记且不冒充官方核验',()=>{assert(C.programs.every(p=>p.dataType==='fictional-demo'&&p.officialSources.length===0&&p.lastVerifiedAt===null));});
    test('没有不符合或未知条件才能满足',()=>{const q=JSON.parse(JSON.stringify(p));const u=profile();assert(E.evaluate(q,u).status!=='met');});
    return tests;
  }
  root.runRuleTests=runTests;
})(globalThis);
