/* Integration tests for application state/routes using a minimal DOM adapter.
   This is not a replacement for browser layout or accessibility testing. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
function runAppTests(){
  const tests=[];
  const test=(name,fn)=>{try{fn();tests.push({name,passed:true});}catch(e){tests.push({name,passed:false,error:e.message});}};
  const assert=(value,msg)=>{if(!value)throw Error(msg||'Assertion failed');};
  function boot(initial=null,brokenStorage=false){
    const events={},nodes={};let stored=initial;const timers=[];
    function node(){return {innerHTML:'',textContent:'',classList:{add(){},remove(){}},focus(){},insertAdjacentHTML(_,html){this.innerHTML=html+this.innerHTML;}};}
    for(const key of ['#main','#saved-count','#compare-count','#toast','#save-status','#form-error'])nodes[key]=node();
    const context=vm.createContext({console,Blob,URL,setTimeout:fn=>{timers.push(fn);return timers.length;},clearTimeout(){},confirm:()=>true,
      localStorage:{getItem(){if(brokenStorage)throw Error('blocked');return stored;},setItem(_,value){if(brokenStorage)throw Error('blocked');stored=value;}},
      document:{querySelector:s=>nodes[s]||null,querySelectorAll:()=>[],addEventListener:(name,fn)=>events[name]=fn,createElement:()=>({click(){}})},
      location:{hash:'#/'},window:{addEventListener:(name,fn)=>events[name]=fn,scrollTo(){}}});
    for(const file of ['src/data.js','src/rules.js','src/app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),context,{filename:file});
    const route=hash=>{context.location.hash=hash;events.hashchange();};
    const click=(action,id,step)=>events.click({target:{closest:()=>({dataset:{action,id,step}})}});
    const input=(name,value)=>events.input({target:{name,value,dataset:{},closest:()=>true}});
    return {context,events,nodes,route,click,input,stored:()=>JSON.parse(stored),html:()=>nodes['#main'].innerHTML};
  }
  test('首页呈现择校入口与演示声明',()=>{const a=boot();assert(a.html().includes('开始择校')&&a.html().includes('虚构'));});
  test('全部主要路由渲染且无脚本异常',()=>{const a=boot();for(const route of ['/wizard','/results','/project/demo-01','/saved','/compare','/explore','/country/uk','/rules']){a.route('#'+route);assert(a.html().length>100);}});
  test('无效项目与页面显示友好提示',()=>{const a=boot();for(const route of ['/project/bad','/country/bad','/missing']){a.route('#'+route);assert(a.html().includes('没有找到'));}});
  test('向导前进与返回保留背景',()=>{const a=boot();a.route('#/wizard');a.input('school','测试大学');a.click('step',null,'1');a.click('previous');assert(a.stored().profile.school==='测试大学'&&a.stored().step===0);});
  test('有效表单生成结果路由',()=>{const a=boot();a.route('#/wizard');a.click('step',null,'3');a.events.submit({target:{id:'profile-form'},preventDefault(){}});assert(a.context.location.hash==='/results'&&a.stored().completed);});
  test('非法成绩阻止向导继续',()=>{const a=boot();a.route('#/wizard');a.click('step',null,'1');a.input('gradeScale','4');a.input('grade','5');a.events.submit({target:{id:'profile-form'},preventDefault(){}});assert(a.stored().step===1&&a.nodes['#form-error'].textContent.includes('成绩'));});
  test('非法雅思步进被拒绝',()=>{const a=boot();a.route('#/wizard');a.input('languageType','ielts');a.input('languageScore','6.2');a.events.submit({target:{id:'profile-form'},preventDefault(){}});assert(a.nodes['#form-error'].textContent.includes('语言成绩'));});
  test('负预算被拒绝',()=>{const a=boot();a.route('#/wizard');a.input('budget','-1');a.events.submit({target:{id:'profile-form'},preventDefault(){}});assert(a.nodes['#form-error'].textContent.includes('预算'));});
  test('收藏切换会持久保存',()=>{const a=boot();a.click('save','demo-01');assert(a.stored().saved[0]==='demo-01');a.click('save','demo-01');assert(a.stored().saved.length===0);});
  test('比较最多三个且可以移除',()=>{const a=boot();for(const id of ['demo-01','demo-02','demo-03','demo-04'])a.click('compare',id);assert(a.stored().compare.length===3);a.click('compare','demo-02');assert(a.stored().compare.length===2);});
  test('备注中的 HTML 会转义',()=>{const a=boot();a.events.input({target:{dataset:{note:'demo-01'},value:'<script>alert(1)</script>',closest:()=>false}});a.route('#/project/demo-01');assert(a.html().includes('&lt;script&gt;')&&!a.html().includes('<script>alert(1)'));});
  test('已有背景与收藏在重新打开时恢复',()=>{const a=boot();a.input('school','恢复测试');a.click('save','demo-01');const b=boot(JSON.stringify(a.stored()));b.route('#/saved');assert(b.html().includes('北岸虚构大学'));b.route('#/wizard');b.click('step',null,'1');assert(b.html().includes('恢复测试'));});
  test('存储不可用时仍可使用并显示提示',()=>{const a=boot(null,true);a.route('#/wizard');a.click('save','demo-01');assert(a.html().includes('存储不可用'));});
  test('损坏的存储不会导致白屏',()=>{const a=boot('{broken');assert(a.html().includes('开始择校'));});
  test('国家探索快捷入口会更新方向',()=>{const a=boot();a.click('choose-country','hk');assert(a.stored().profile.countries[0]==='hk'&&a.context.location.hash==='/wizard');});
  test('清除数据同时移除收藏与背景',()=>{const a=boot();a.input('school','测试');a.click('save','demo-01');a.click('clear');assert(a.stored().saved.length===0&&a.stored().profile.school==='');});
  return tests;
}
module.exports={runAppTests};
