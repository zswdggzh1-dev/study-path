/* Locale state is independent of profile, search and catalog facts. */
(function(root){
let locale='zh-CN';try{if(localStorage.getItem('study-path.locale')==='en')locale='en';}catch{}
const missing=new Set();
function t(key,params={}){const value=root.Messages[locale]?.[key]??root.Messages['zh-CN']?.[key];if(value===undefined){missing.add(key);return key;}return value.replace(/\{(\w+)\}/g,(all,name)=>Object.hasOwn(params,name)?String(params[name]):all);}
const content=value=>value==null?t('common.unknown'):typeof value==='string'?value:value[locale]||value.en||value['zh-CN']||t('common.unknown');
function setLocale(next){if(!['zh-CN','en'].includes(next))return;locale=next;try{localStorage.setItem('study-path.locale',next);}catch{}document.documentElement.lang=locale;document.title=t('title');}
function apply(){document.documentElement.lang=locale;document.title=t('title');document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));document.querySelectorAll('[data-locale]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.locale===locale)));document.querySelector('nav')?.setAttribute('aria-label',t('nav.label'));document.querySelector('.language-switch')?.setAttribute('aria-label',t('language'));const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=t('meta');}
root.I18n={t,content,setLocale,apply,get locale(){return locale;},get missing(){return [...missing];},number:n=>new Intl.NumberFormat(locale,{maximumFractionDigits:2}).format(n),date:value=>{if(!value)return t('common.unknown');const d=new Date(value);return Number.isNaN(d.valueOf())?t('common.unknown'):new Intl.DateTimeFormat(locale,{year:'numeric',month:'short',day:'numeric',timeZone:'Asia/Shanghai'}).format(d);}};
})(globalThis);
