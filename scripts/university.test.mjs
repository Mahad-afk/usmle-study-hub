import test from 'node:test';
import assert from 'node:assert/strict';
import {localDB} from './local-db.mjs';
import worker from '../dist/server/index.js';
const origin='https://university.example';
const get=(path,DB)=>worker.fetch(new Request(origin+path),{DB});
const send=(DB,body,path='',from=origin)=>worker.fetch(new Request(origin+'/api/pilots'+path,{
 method:'POST',headers:{Origin:from,'Content-Type':'application/json'},body:JSON.stringify(body)
}),{DB});
const details=()=>({institution:'Test faculty',email:'Teaching@university.example',cohort:'31-100',via:'linkedin',consent:true,token:crypto.randomUUID()});
test('the public challenge links to the real lesson, study tools, brief and sharing image',async()=>{
 const page=await (await get('/start?via=linkedin')).text();
 assert.match(page,/75 beats\/min/);
 assert.match(page,/data-correct="yes"[^>]*>75 beats\/min/);
 assert.equal(page.split('data-correct=').length,4);
 for(const part of ['27 lessons','183 flashcards','89 questions','id="universities"','Pricing by agreement',origin+'/assets/ecg-challenge.png','/#lesson/rhythm/1'])assert(page.includes(part),part);
 assert(!page.includes('__BASE__'));
 for(const [path,mime] of [['/start/','text/html'],['/start.js','text/javascript'],['/start.css','text/css'],['/assets/ecg-challenge.png','image/png'],['/university-pilot.pdf','application/pdf']]){
   const result=await get(path);
   assert.equal(result.status,200);
   assert(result.headers.get('content-type').startsWith(mime));
 }
});
test('inquiry requires consent and a same-origin submission, ignores arbitrary source data and keeps contacts private',async()=>{
 const DB=localDB();
 try{
   const info=details();
   for(const invalid of [{institution:''},{email:'not an email'},{cohort:'unknown'},{consent:false},{consent:'yes'},{website:'spam'},{token:null}]){
     assert.equal((await send(DB,{...info,...invalid})).status,400);
   }
   assert.equal((await send(DB,info,'','https://elsewhere.test')).status,403);
   assert.equal((await send(DB,{...info,notes:'A'.repeat(5000)})).status,413);
   assert.equal((await get('/api/pilots',DB)).status,405);
   assert.equal((await DB.prepare('SELECT COUNT(*) n FROM university_pilots').first()).n,0);
   for(let n=0;n<2;n++)assert.deepEqual(await (await send(DB,info)).json(),{ok:true});
   const {results}=await DB.prepare('SELECT * FROM university_pilots').all();
   assert.equal(results.length,1);
   assert.equal(results[0].email,info.email.toLowerCase());
   assert.equal(results[0].source,'linkedin');
   assert(!JSON.stringify(results).includes(info.token));
   assert.deepEqual((await (await get('/api/lessons',DB)).json()).lessons,[]);
   assert.equal((await send(DB,{token:crypto.randomUUID()},'/withdraw')).status,200);
   assert.equal((await DB.prepare('SELECT COUNT(*) n FROM university_pilots').first()).n,1);
   assert.equal((await send(DB,{token:info.token},'/withdraw')).status,200);
   assert.equal((await DB.prepare('SELECT COUNT(*) n FROM university_pilots').first()).n,0);
   await send(DB,{...details(),via:'random-user-input'});
   assert.equal((await DB.prepare('SELECT source FROM university_pilots').first()).source,'direct');
 }finally{DB.close()}
});
test('email submission caps allow retries of the same receipt',async()=>{
 const DB=localDB();
 try{
   const req=details();
   for(const item of [req,details(),details()])assert.equal((await send(DB,item)).status,200);
   assert.equal((await send(DB,details())).status,429);
   assert.equal((await send(DB,req)).status,200);
 }finally{DB.close()}
});
