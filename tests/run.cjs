const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const storage=new Map();const document={documentElement:{lang:'zh-CN'},title:''};
const context=vm.createContext({URL,Intl,document,localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}});
for(const file of ['src/locales/messages.js','src/i18n.js','src/data.js','src/repository.js','src/rules.js','tests/unit.test.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),context,{filename:file});
const tests=context.runUnitTests();for(const x of tests)console.log((x.passed?'PASS ':'FAIL ')+x.name+(x.error?' — '+x.error:''));
console.log(tests.filter(t=>t.passed).length+'/'+tests.length+' passed');process.exitCode=tests.some(t=>!t.passed)?1:0;
