/* Chrome real-time browser regression runner. Node 18+ and Chrome required. */
const fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process');
(async()=>{
 const chrome=process.env.CHROME_PATH||(process.platform==='darwin'?'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome':'google-chrome');
 const temp=await fs.mkdtemp(path.join(os.tmpdir(),'study-path-browser-'));
 const browser=cp.spawn(chrome,['--headless=new','--disable-gpu','--no-first-run','--remote-debugging-pipe','--user-data-dir='+temp],{stdio:['ignore','ignore','ignore','pipe','pipe']});
 let serial=0,buffer='';const pending=new Map();
 browser.stdio[4].on('data',chunk=>{buffer+=chunk.toString();let cut;while((cut=buffer.indexOf('\0'))>=0){const packet=buffer.slice(0,cut);buffer=buffer.slice(cut+1);if(!packet)continue;const msg=JSON.parse(packet);if(msg.id&&pending.has(msg.id)){pending.get(msg.id)(msg);pending.delete(msg.id);}}});
 const send=(method,params={},sessionId)=>new Promise((resolve,reject)=>{const id=++serial,timer=setTimeout(()=>reject(Error('CDP timeout: '+method)),15000);pending.set(id,msg=>{clearTimeout(timer);msg.error?reject(Error(msg.error.message)):resolve(msg.result);});browser.stdio[3].write(JSON.stringify({id,method,params,...(sessionId?{sessionId}:{})})+'\0');});
 try{
  const target=await send('Target.createTarget',{url:'about:blank'}),attached=await send('Target.attachToTarget',{targetId:target.targetId,flatten:true}),session=attached.sessionId,reports={};
  await send('Page.enable',{},session);
  for(const [device,width]of [['desktop',1440],['mobile',390]]){
   await send('Page.navigate',{url:'http://127.0.0.1:5173/tests/browser.html?width='+width},session);
   let report;
   for(let attempt=0;attempt<2400;attempt++){const value=await send('Runtime.evaluate',{expression:'document.body?.dataset.done === "true" ? document.querySelector("#report").textContent : null',returnByValue:true},session);if(value.result?.value){report=JSON.parse(value.result.value);break;}await new Promise(resolve=>setTimeout(resolve,100));}
   if(!report)throw Error('Browser test did not finish');reports[device]=report;console.log(device+': '+report.tests.filter(x=>x.passed).length+'/'+report.tests.length);
   if(report.error||report.tests.some(x=>!x.passed))process.exitCode=1;
  }
  reports.execution='Chrome CDP pipe; real-time polling, no virtual-time acceleration';
  await fs.writeFile(path.join(__dirname,'../docs/browser-test-results.json'),JSON.stringify(reports,null,2));
 }finally{browser.kill();}
})().catch(error=>{console.error(error);process.exitCode=1;});
