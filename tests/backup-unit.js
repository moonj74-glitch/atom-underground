// Deterministic tests of real game functions; no browser/device is launched.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..');
const files=['sc_shared.js','data.js','elements.js','world.js','maps.js','core.js','play.js','ui.js','engine.js','widgets.js','collect.js','enc.js','act1.js','act2.js','act3.js','finale.js'];
let checks=0,clicked=0,downloaded,filename='',writes=0,previews=0;
const noop=()=>{},storage=new Map(),paste={value:''},preview={innerHTML:''};
const node={addEventListener:noop,getContext:()=>({}),classList:{add:noop,remove:noop,toggle:noop},style:{},dataset:{},getBoundingClientRect:()=>({width:480,height:480}),querySelector:()=>node,querySelectorAll:()=>[]};
const ctx=vm.createContext({console,btoa,atob,escape,unescape,Blob,Date,Math,
 document:{querySelector:()=>node,querySelectorAll:()=>[],addEventListener:noop,body:{appendChild:noop,dataset:{},classList:node.classList},createElement:()=>({click(){clicked++;filename=this.download;},remove:noop})},
 window:{addEventListener:noop},navigator:{},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>{writes++;storage.set(k,v);},removeItem:k=>storage.delete(k)},
 URL:{createObjectURL:b=>{downloaded=b;return 'blob:test';},revokeObjectURL:noop},setTimeout:()=>1,clearTimeout:noop,setInterval:()=>1,clearInterval:noop,requestAnimationFrame:noop,performance:{now:()=>0},matchMedia:()=>({matches:false,addEventListener:noop})});
for(const f of files)vm.runInContext(fs.readFileSync(path.join(root,'src',f),'utf8'),ctx,{filename:f});
vm.runInContext(`globalThis.api={readSaveCode,makeSaveCode,downloadSaveBackup,readBackupFile,stateError,defaultState,MAX_RAW_SAVE_CODE_LENGTH,MAX_SAVE_CODE_LENGTH,get S(){return S},set S(v){S=v}};toast=()=>{};`,ctx);
const a=ctx.api,clone=x=>JSON.parse(JSON.stringify(x));
async function main(){
 const fixtureCode=fs.readFileSync(path.join(__dirname,'fixtures','phase0-fresh.txt'),'utf8').trim();
 vm.runInContext(`globalThis.normalizationCalls=0;globalThis.originalTrim=String.prototype.trim;globalThis.originalReplace=String.prototype.replace;String.prototype.trim=function(){normalizationCalls++;return originalTrim.call(this)};String.prototype.replace=function(...args){normalizationCalls++;return originalReplace.apply(this,args)};`,ctx);
 try {
  for(const fill of [' ','x']){assert.match(a.readSaveCode(fill.repeat(a.MAX_RAW_SAVE_CODE_LENGTH+1)).err,/too long/);assert.equal(ctx.normalizationCalls,0);checks++;}
 } finally {vm.runInContext(`String.prototype.trim=originalTrim;String.prototype.replace=originalReplace;`,ctx);}
 const wrapped=fixtureCode.match(/.{1,76}/g).join('\r\n');assert.equal(a.readSaveCode(wrapped).kind,'au');checks++;
 const atRawLimit=' '.repeat(a.MAX_RAW_SAVE_CODE_LENGTH-fixtureCode.length)+fixtureCode;assert.equal(a.readSaveCode(atRawLimit).kind,'au');checks++;
 assert.match(a.readSaveCode('x'.repeat(a.MAX_SAVE_CODE_LENGTH+1)).err,/too long/);checks++;
 for(const input of [null,undefined,42,{toString(){throw Error('must not coerce')}}]){assert(a.readSaveCode(input).err);checks++;}
 for(const f of fs.readdirSync(path.join(__dirname,'fixtures')).filter(x=>x.endsWith('.txt')&&x!=='README.txt')){
  const code=fs.readFileSync(path.join(__dirname,'fixtures',f),'utf8'),parsed=a.readSaveCode(code);
  assert.equal(parsed.err,undefined,f+': '+parsed.err);assert.equal(parsed.kind,'au');a.S=parsed.data;
  const expected=clone(parsed.data);a.downloadSaveBackup();assert(downloaded,f);assert.match(filename,/^Atom-Underground-save-\d{4}-\d{2}-\d{2}\.txt$/);
  assert.deepEqual(clone(a.readSaveCode(await downloaded.text()).data),expected);checks++;
 }
 a.S=clone(a.defaultState());a.S.name='Zoë 星';a.downloadSaveBackup();assert.equal(a.readSaveCode(await downloaded.text()).data.name,'Zoë 星');checks++;
 const savedClicks=clicked;a.S.set.vol='<img src=x onerror=alert(1)>';a.downloadSaveBackup();assert.equal(clicked,savedClicks);checks++;
 const before=JSON.stringify(a.S);ctx.paste=paste;ctx.preview=preview;
 vm.runInContext(`importFlow=(code,out,fromTitle)=>{globalThis.lastPreview={code,fromTitle};};`,ctx);
 const box={isConnected:true,querySelector:s=>s==='.paste'?paste:preview};
 await a.readBackupFile(downloaded,box,true);assert.equal(ctx.lastPreview.fromTitle,true);assert.equal(a.readSaveCode(paste.value).kind,'au');assert.equal(writes,0);assert.equal(JSON.stringify(a.S),before);checks++;
 let reads=0;await a.readBackupFile({size:400002,text:async()=>{reads++;return'';}},box,true);assert.equal(reads,0);checks++;
 const prev=paste.value;await a.readBackupFile({size:10,text:async()=>'not a save'},box,true);assert.equal(paste.value,prev);checks++;
 await a.readBackupFile({size:1,text:async()=>{throw Error('unreadable');}},box,false);assert.equal(writes,0);checks++;
 const bundle=fs.readFileSync(path.join(root,'atom-underground-site/index.html'),'utf8');for(const m of bundle.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi))new vm.Script(m[1]);checks++;
 const ui=fs.readFileSync(path.join(root,'src/ui.js'),'utf8'),title=fs.readFileSync(path.join(root,'src/main.js'),'utf8');assert(ui.includes('data-k="download"'));assert(ui.includes("readBackupFile(e.target.files[0], tb, false)"));assert(title.includes("readBackupFile(e.target.files[0], box, true)"));assert(ui.includes('if (!confirm(`Replace'));checks++;
 for(const source of [ui,title]){assert(source.includes('class="paste" maxlength="${MAX_RAW_SAVE_CODE_LENGTH}"'));checks++;}
 console.log(JSON.stringify({status:'PASS',checks,fixtures:7,scope:'Real functions and seven retained progress fixtures in Node VM; not a browser/device test'}));
}
main().catch(e=>{console.error(e);process.exitCode=1;});
