/* Local-only document generation. DOCX is real OOXML; PDF uses browser print. */
(function(root){
'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const enc=s=>new TextEncoder().encode(s);
function crc32(bytes){let crc=-1;for(const b of bytes){crc^=b;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return (crc^-1)>>>0;}
function zip(files){
 const chunks=[],central=[];let offset=0;
 for(const [name,content]of Object.entries(files)){
  const n=enc(name),b=enc(content),crc=crc32(b),h=new Uint8Array(30),v=new DataView(h.buffer);
  v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint16(12,0x21,true);v.setUint32(14,crc,true);v.setUint32(18,b.length,true);v.setUint32(22,b.length,true);v.setUint16(26,n.length,true);
  chunks.push(h,n,b);
  const c=new Uint8Array(46),d=new DataView(c.buffer);
  d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);d.setUint16(14,0x21,true);d.setUint32(16,crc,true);d.setUint32(20,b.length,true);d.setUint32(24,b.length,true);d.setUint16(28,n.length,true);d.setUint32(42,offset,true);
  central.push(c,n);offset+=h.length+n.length+b.length;
 }
 const size=central.reduce((n,b)=>n+b.length,0),end=new Uint8Array(22),e=new DataView(end.buffer),count=Object.keys(files).length;
 e.setUint32(0,0x06054b50,true);e.setUint16(8,count,true);e.setUint16(10,count,true);e.setUint32(12,size,true);e.setUint32(16,offset,true);
 return new Blob([...chunks,...central,end],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}
function save(blob,name){const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}
function paragraph(text,bold=false){return '<w:p><w:r>'+(bold?'<w:rPr><w:b/></w:rPr>':'')+'<w:t xml:space="preserve">'+esc(text)+'</w:t></w:r></w:p>';}
function docx(report){
 const relationships=[];let body=paragraph(report.title,true)+paragraph(report.meta)+report.summary.map(x=>paragraph(x)).join('');
 body+='<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders>'+['top','left','bottom','right','insideH','insideV'].map(x=>'<w:'+x+' w:val="single" w:sz="4" w:color="CCCCCC"/>').join('')+'</w:tblBorders></w:tblPr>';
 for(const row of [report.headers,...report.rows])body+='<w:tr>'+row.map(cell=>'<w:tc><w:tcPr><w:tcW w:w="1800" w:type="dxa"/></w:tcPr>'+paragraph(cell)+'</w:tc>').join('')+'</w:tr>';
 body+='</w:tbl>';
 report.programs.forEach((p,index)=>{
  body+=paragraph((index+1)+'. '+p.title,true)+p.lines.map(x=>paragraph(x)).join('');
  p.sources.forEach((url,j)=>{const id='link'+index+'_'+j;relationships.push('<Relationship Id="'+id+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="'+esc(url)+'" TargetMode="External"/>');body+='<w:p><w:hyperlink r:id="'+id+'"><w:r><w:rPr><w:u w:val="single"/></w:rPr><w:t>'+esc(url)+'</w:t></w:r></w:hyperlink></w:p>';});
 });
 const documentXml='<?xml version="1.0" encoding="UTF-8"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="850" w:right="850" w:bottom="850" w:left="850"/></w:sectPr></w:body></w:document>';
 return zip({'[Content_Types].xml':'<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>', '_rels/.rels':'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="doc" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>','word/document.xml':documentXml,'word/_rels/document.xml.rels':'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+relationships.join('')+'</Relationships>'});
}
function html(report){return '<!doctype html><html lang="'+esc(report.locale)+'"><meta charset="utf-8"><title>'+esc(report.title)+'</title><style>body{font:12px/1.6 system-ui,sans-serif;color:#222;max-width:1050px;margin:32px auto;padding:0 20px}h1{font-size:26px}h2{font-size:17px;margin-top:28px}table{border-collapse:collapse;width:100%;table-layout:fixed}td,th{border:1px solid #ccc;padding:8px;text-align:left;overflow-wrap:anywhere}a{color:#333;overflow-wrap:anywhere}button{padding:10px 18px;margin-bottom:20px}section{break-inside:auto}h2{break-after:avoid}tr{break-inside:avoid}@page{size:A4;margin:16mm}@media print{button{display:none}body{margin:0;padding:0}}</style><button id="print">'+esc(report.printLabel)+'</button><h1>'+esc(report.title)+'</h1><p>'+esc(report.meta)+'</p>'+report.summary.map(x=>'<p>'+esc(x)+'</p>').join('')+'<table><thead><tr>'+report.headers.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+report.rows.map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'+report.programs.map(p=>'<section><h2>'+esc(p.title)+'</h2>'+p.lines.map(x=>'<p>'+esc(x)+'</p>').join('')+p.sources.map(url=>'<p><a href="'+esc(url)+'">'+esc(url)+'</a></p>').join('')+'</section>').join('')+'</html>';}
root.DocumentExport={docx,html,save,crc32};
})(globalThis);
