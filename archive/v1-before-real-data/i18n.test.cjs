const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
function runI18nTests(){
 const results=[],storage={};let ctx;
 const test=(name,fn)=>{try{fn();results.push({name,passed:true});}catch(e){results.push({name,passed:false,error:e.message});}};
 const assert=v=>{if(!v)throw Error('Assertion failed');};
 function boot(){ctx=vm.createContext({Intl,URL,localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v}});for(const file of ['src/locales/en.js','src/i18n.js','src/data.js','src/rules.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),ctx);return ctx.I18n;}
 let I=boot();
 test('Default locale is zh-CN',()=>assert(I.locale==='zh-CN'));
 test('Source-locale messages stay unchanged',()=>assert(I.t('开始择校')==='开始择校'));
 test('English locale uses centralized messages',()=>{I.setLocale('en');assert(I.t('开始择校')==='Find programs');});
 test('Locale persists separately from profile',()=>assert(storage['study-path.locale']==='en'&&!storage['study-path.v1']));
 test('Reload restores selected locale',()=>{I=boot();assert(I.locale==='en');});
 test('Invalid locale is ignored',()=>{I.setLocale('bad');assert(I.locale==='en');});
 test('Unknown English names stay verbatim',()=>assert(I.text('University of Example — MSc X')==='University of Example — MSc X'));
 test('URLs remain unchanged',()=>assert(I.text('https://example.edu/programs?id=one')==='https://example.edu/programs?id=one'));
 test('Dynamic score explanation uses English',()=>assert(I.text('你的成绩 80 / 100；演示最低要求 75 / 100。').startsWith('Your score: 80 / 100')));
 test('Compound recommendation explanations are translated',()=>assert(!/[\u3400-\u9fff]/.test(I.text('纳入原因：在你的学历、国家和专业范围内。已逐条核对已知条件；未知要求仍需确认。'))));
 test('Currency amounts preserve numeric meaning',()=>assert(I.text('演示费用 30 万元，在预算内。').includes('300000')));
 test('Budget overrun explanation is translated',()=>assert(!/[\u3400-\u9fff]/.test(I.text('演示费用 30 万元，超过预算 20 万元。'))));
 test('Parameter interpolation is supported',()=>{ctx.TranslationCatalogs.en.messages['示例 {count}']='Example {count}';assert(I.t('示例 {count}',{count:3})==='Example 3');});
 test('Missing messages fall back visibly and are tracked',()=>{assert(I.t('测试缺失条目')==='测试缺失条目');assert(I.missing.includes('测试缺失条目'));});
 test('Switching locale leaves catalog and recommendations unchanged',()=>{const profile={degree:'master',countries:[],directions:[],courses:{},grade:'',languageType:'unknown',duration:'any'};const before=JSON.stringify(ctx.MatchEngine.recommend(ctx.Catalog.programs,profile)),catalog=JSON.stringify(ctx.Catalog);I.setLocale('zh-CN');I.setLocale('en');assert(before===JSON.stringify(ctx.MatchEngine.recommend(ctx.Catalog.programs,profile))&&catalog===JSON.stringify(ctx.Catalog));});
 test('English and Chinese city names yield identical matching',()=>{const p=ctx.Catalog.programs[0],profile={courses:{},grade:'',duration:'any',cityMode:'hard'};assert(ctx.MatchEngine.evaluate(p,{...profile,city:'Cape City'}).hardPass===ctx.MatchEngine.evaluate(p,{...profile,city:'海岬城'}).hardPass);});
 test('Chinese switch restores source locale',()=>{I.setLocale('zh-CN');assert(I.text('请选择项目')==='请选择项目');});
 return results;
}
module.exports={runI18nTests};
