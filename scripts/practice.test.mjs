import test from 'node:test';
import assert from 'node:assert/strict';
import {starter,cardsFor} from '../web/notes.js';
import {books} from '../web/books.js';
import {displayedChoices,stripFigure} from '../web/ecg-tasks.js';
import {sectionTasks as tasks,allCases as capstones} from '../web/task-bank.js';
import {generateSet,readyForSet,currentGenerated,nextRating} from '../web/adaptive-cards.js';
const grades=lessons=>Object.fromEntries(cardsFor(lessons).map(c=>[c.id,nextRating(null,'good',10)]));
const rate=(batch,reviews)=>batch.forEach(c=>reviews[c.id]=nextRating(null,'good',10));
const sourced=starter.flatMap(l=>l.sections.flatMap(s=>s.sources.map(([,url])=>url)));

test('six distinct books are actually cited, each section has an exercise, and each case resolves',()=>{
 assert.equal(books.length,6);assert.equal(new Set(books.map(b=>b.title)).size,6);
 assert(books.every(b=>sourced.includes(b.url)));
 assert.equal(tasks.length,82);assert.equal(capstones.length,7);
 const all=[...tasks,...capstones];assert.equal(new Set(all.map(t=>t.id)).size,all.length);
 for(const l of starter)for(let i=0;i<l.sections.length;i++)assert.equal(tasks.filter(t=>t.lesson===l.id&&t.section===i).length,1);
 for(const t of all){
   assert(starter.find(l=>l.id===t.lesson)?.sections[t.section]?.sources.length);
   const options=displayedChoices(t);assert.equal(options.length,3);assert.equal(new Set(options).size,3);assert(options.includes(t.correct));assert(t.why.length>20);
 }
 assert.equal(new Set(all.map(t=>displayedChoices(t).indexOf(t.correct))).size,3);
 assert.equal(new Set(all.filter(t=>t.strip).map(t=>stripFigure(t.strip))).size,3);
});
test('no early unlock, all supplied course cards trigger generation, repeat sets remain unique and cited',async()=>{
 const reviews={},seeds=cardsFor(starter);
 for(const c of seeds){assert.equal(readyForSet(starter,[],reviews),false);reviews[c.id]=nextRating(null,'good',100)}
 assert(readyForSet(starter,[],reviews));
 let history=[];
 for(let round=0;round<2;round++){
  const batch=await generateSet(starter,history,reviews,{model:null});assert.equal(batch.length,5);
  for(const c of batch){
   assert.equal(c.q.replace('[…]',c.a),c.sentence);
   assert(!history.some(old=>old.q===c.q||old.id===c.id));
   assert(starter.find(l=>l.id===c.lesson).sections[c.section].body.includes(c.sentence));
  }
  history=[...history,...batch];assert.equal(readyForSet(starter,history,reviews),false);
  assert.deepEqual(await generateSet(starter,history,reviews,{model:null}),[]);rate(batch,reviews);
 }
 assert.equal(new Set(history.map(c=>c.id)).size,10);
 assert.equal(currentGenerated(starter,JSON.parse(JSON.stringify(history))).length,10);
});
test('every lesson yields its own set, retries are deterministic, edits invalidate obsolete cards and finite notes exhaust cleanly',async()=>{
 for(const l of starter){
   const r=grades([l]),batch=await generateSet([l],[],r,{model:null});assert(batch.length>0,l.id);
   assert(batch.every(c=>c.lesson===l.id));assert.deepEqual(await generateSet([l],[],r,{model:null}),batch);
 }
 const l=starter.find(l=>l.id==='voltage'),r=grades([l]);let h=[];
 for(let i=0;i<12;i++){const b=await generateSet([l],h,r,{model:null});if(!b.length)break;rate(b,r);h.push(...b)}
 assert(h.length>=5);assert.deepEqual(await generateSet([l],h,r,{model:null}),[]);
 assert.deepEqual(currentGenerated([{...l,sections:l.sections.map(s=>({...s,body:'Updated.'}))}],h),[]);
});
test('local language-model output must reconstruct the original passage exactly and support graceful fallback',async()=>{
 const l=[starter[0]],r=grades(l);let destroyed=0;
 const model=fn=>({availability:async()=>'available',create:async()=>({prompt:async message=>fn(JSON.parse(message.split('\n').at(-1))),destroy:()=>destroyed++})});
 const b=await generateSet(l,[],r,{model:model(rows=>JSON.stringify(rows.map(x=>({row:x.row,answer:x.choices[0],question:x.sentence.replace(x.choices[0],'[…]')}))))});
 assert(b.length&&b.every(c=>c.mode==='On-device language model'));
 const fail=await generateSet(l,[],r,{model:model(()=>JSON.stringify([{row:0,answer:'wrong',question:'invented'}]))});
 assert(fail.length&&fail.every(c=>c.mode==='Source-based generator'));assert.equal(destroyed,2);
 const missing=await generateSet(l,[],r,{model:{availability:async()=>'downloadable'}});
 assert.deepEqual(fail,missing);
});
test('again, hard, repeated good, and easy schedule at their displayed times',()=>{
 const now=1e7,day=864e5;
 for(const [g,t] of [['again',6e5],['hard',day],['good',3*day],['easy',14*day]])assert.equal(nextRating(null,g,now).due,now+t);
 assert.equal(nextRating({grade:'good'},'good',now).due,now+7*day);
});
