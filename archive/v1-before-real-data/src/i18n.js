/* Small gettext-style i18n runtime. Source messages are stable catalog keys.
 * UI only: never rewrites data records, input values, URLs or user content.
 * Add a locale by supplying the same message keys in locales/<locale>.js.
 */
(function(root){
  const STORAGE_KEY='study-path.locale';
  let locale='zh-CN';
  try{if(localStorage.getItem(STORAGE_KEY)==='en')locale='en';}catch{}
  const catalogs=root.TranslationCatalogs||{};
  const missing=new Set();
  function t(message,params={}){
    const translated=locale==='zh-CN'?message:(catalogs[locale]?.messages[message]??message);
    if(locale!=='zh-CN'&&/[\u3400-\u9fff]/.test(translated)&&translated===message)missing.add(message);
    return translated.replace(/\{(\w+)\}/g,(all,key)=>Object.hasOwn(params,key)?String(params[key]):all);
  }
  function text(source){
    if(locale==='zh-CN'||!/[\u3400-\u9fff]/.test(source))return source;
    const whitespace=source.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const core=whitespace[2],catalog=catalogs[locale];
    if(Object.hasOwn(catalog.messages,core))return whitespace[1]+catalog.messages[core]+whitespace[3];
    for(const [pattern,message] of catalog.patterns){const match=core.match(pattern);if(match)return whitespace[1]+message(...match.slice(1))+whitespace[3];}
    const sentences=core.match(/[^。]*。|[^。]+$/g)||[];
    if(sentences.length>1)return whitespace[1]+sentences.map(text).join(' ')+whitespace[3];
    const symbol=core.match(/^([✓○]\s*)(.+)$/);if(symbol)return whitespace[1]+symbol[1]+text(symbol[2])+whitespace[3];
    // Composed UI fragments (e.g. an institution + program title) use the same catalog.
    let translated=core;
    for(const key of catalog.keys)translated=translated.split(key).join(catalog.messages[key]);
    if(/[\u3400-\u9fff]/.test(translated))missing.add(core);
    return whitespace[1]+translated+whitespace[3];
  }
  function localize(element){
    if(!element||!root.document?.createTreeWalker)return;
    const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);const nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    for(const node of nodes){if(node.parentElement.closest('textarea,script,style,[data-no-i18n]'))continue;
      const source=node.__i18nSource??node.nodeValue;node.__i18nSource=source;node.nodeValue=text(source);
    }
    const elements=[element,...element.querySelectorAll('*')];
    for(const el of elements){if(el.closest('[data-no-i18n]'))continue;for(const attr of ['placeholder','aria-label','title']){
      if(!el.hasAttribute(attr))continue;const key='__i18n_'+attr;el[key]??=el.getAttribute(attr);el.setAttribute(attr,text(el[key]));
    }}
  }
  function setLocale(next){if(!['zh-CN','en'].includes(next))return;locale=next;try{localStorage.setItem(STORAGE_KEY,next);}catch{};applyDocument();}
  function applyDocument(){
    if(!root.document)return;document.documentElement.lang=locale;
    document.title=t('择校指南 · 海外留学定位');
    const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=t('可解释的海外硕士择校定位原型：背景填写、规则匹配、项目比较。所有院校项目均为虚构演示数据。');
    document.querySelectorAll('[data-locale]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.locale===locale)));
    document.querySelectorAll('.header,.demo-banner,.footer,.skip').forEach(localize);
  }
  root.I18n={t,text,localize,setLocale,applyDocument,get locale(){return locale;},get missing(){return [...missing];},formatNumber:value=>new Intl.NumberFormat(locale).format(value),formatDate:value=>value?new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeZone:'UTC'}).format(new Date(value)):t('未核对')};
})(globalThis);
