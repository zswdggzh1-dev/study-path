const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),catalog=JSON.parse(fs.readFileSync(path.join(root,'data/catalog.json'),'utf8'));
if(catalog.schemaVersion!==2||!Array.isArray(catalog.programs))throw Error('Invalid catalog');
fs.writeFileSync(path.join(root,'src/data.js'),'/* Generated from data/catalog.json. Facts are independent of UI language. */\nglobalThis.CatalogData = '+JSON.stringify(catalog,null,2)+';\n');
console.log('Synced '+catalog.programs.length+' records.');
