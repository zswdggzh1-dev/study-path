/* User-friendly, evidence-scoped institution List UI. Search is browser-local. */
(function(root){
'use strict';
let query={school:'',target:''};try{query={...query,...JSON.parse(sessionStorage.getItem('study-path.list-query')||'{}')};}catch{}
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(mode='mine'){
 const I=root.I18n,t=(k,p)=>escape(I.t(k,p)),L=root.InstitutionLists,policies=L.policies;
 const name=p=>I.locale==='en'?p.nameEn:p.nameZh;
 const link=p=>'<a class="button secondary" target="_blank" rel="noopener noreferrer" href="'+escape(p.url)+'">'+t('list.official')+' ↗</a>';
 const policyCard=p=>'<article class="panel"><h2>'+escape(name(p))+'</h2>'+(p.rows.length?'':'<p class="hint">'+t('list.pending')+'</p>')+'<p>'+escape(I.locale==='en'?p.scopeEn:p.scopeZh)+'</p><p class="hint">'+t('list.checked',{date:p.checkedAt})+'</p><div class="actions">'+link(p)+(p.policyUrl?'<a class="text-link" target="_blank" rel="noopener noreferrer" href="'+escape(p.policyUrl)+'">'+t('list.policy')+' ↗</a>':'')+'</div></article>';
 const tabs='<div class="list-tabs">'+['mine','target','sources'].map(id=>'<a class="button '+(mode===id?'primary':'secondary')+'" href="#/list/'+id+'" '+(mode===id?'aria-current="page"':'')+'>'+t('list.tab.'+id)+'</a>').join('')+'</div>';
 let content='';
 if(mode==='sources')content=policies.map(policyCard).join('');
 else{
 const schools=[...new Set(policies.flatMap(p=>p.rows.map(r=>I.locale==='en'?r.nameEn:r.nameZh)))];
 content='<form id="list-query" class="panel"><div class="fields">'+(mode==='target'?'<label class="field">'+t('list.target')+'<input name="target" list="target-schools" value="'+escape(query.target)+'" maxlength="200" required autocomplete="off"></label>':'')+'<label class="field">'+t('list.school')+'<input name="school" list="undergraduate-schools" value="'+escape(query.school)+'" maxlength="200" required autocomplete="off"></label></div><datalist id="target-schools">'+policies.map(p=>'<option value="'+escape(name(p))+'">'+escape(p.nameEn)+'</option>').join('')+'</datalist><datalist id="undergraduate-schools">'+schools.map(s=>'<option value="'+escape(s)+'"></option>').join('')+'</datalist><div class="actions"><button class="primary" type="submit">'+t('list.search')+'</button></div></form>';
 if(query.school.trim()){
  const target=mode==='mine'?'all':policies.find(p=>[p.nameZh,p.nameEn].some(n=>L.normalize(n)===L.normalize(query.target)))?.id;
  const results=target?L.lookup(policies,query.school,target):[];
  content+='<section aria-live="polite">'+(results.length?results.map(({policy:p,row})=>'<article class="panel"><h2>'+escape(name(p))+'</h2><strong>'+t(row?'list.listed':'list.notJudged')+'</strong>'+(row?'<p>'+escape(row.nameZh)+' / '+escape(row.nameEn)+'</p><p>'+t('list.grades',{a:row.grade21,b:row.grade22})+'</p>':'')+'<p>'+escape(I.locale==='en'?p.scopeEn:p.scopeZh)+'</p><p class="hint">'+t('list.partial')+'</p><p class="hint">'+t('list.checked',{date:p.checkedAt})+'</p>'+link(p)+'</article>').join(''):'<div class="panel"><p>'+t('list.notCovered')+'</p></div>')+'</section>';
 }
 }
 return '<section class="page-head"><div><h1>'+t('list.title')+'</h1><p>'+t('list.intro')+'</p></div></section>'+tabs+'<p class="hint">'+t('list.coverage',{policies:policies.filter(p=>p.rows.length).length,rows:policies.reduce((n,p)=>n+p.rows.length,0)})+(policies.length>policies.filter(p=>p.rows.length).length?' '+t('list.entryOnly',{count:policies.filter(p=>!p.rows.length).length}):'')+'</p>'+content;
}
document.addEventListener('submit',event=>{if(event.target.id!=='list-query')return;event.preventDefault();const data=new FormData(event.target);query={school:String(data.get('school')||'').trim(),target:String(data.get('target')||'').trim()};try{sessionStorage.setItem('study-path.list-query',JSON.stringify(query));}catch{}document.querySelector('#main').innerHTML=render(location.hash.split('/')[2]||'mine');root.I18n.apply();});
root.InstitutionListView={render};
})(globalThis);
