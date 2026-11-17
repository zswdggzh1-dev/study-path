/* Official institution policy lookup. A missing record is never a rejection. */
(function(root){
'use strict';
const normalize=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[\s·.,，。()（）'’\-]/g,'');
function lookup(policies,school,target='all'){
 const key=normalize(school);
 return policies.filter(p=>target==='all'||p.id===target).map(policy=>{
  const row=key?policy.rows.find(r=>[r.nameZh,r.nameEn,...(r.aliases||[])].some(n=>normalize(n)===key)):null;
  return {policy,row,status:row?'listed':policy.kind==='ranking-rule'?'policy':'unknown'};
 });
}
root.InstitutionLists={normalize,lookup,policies:root.InstitutionListData.policies};
})(globalThis);
