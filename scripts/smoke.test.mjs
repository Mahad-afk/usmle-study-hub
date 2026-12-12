import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../dist/server/index.js';
import {localDB} from './local-db.mjs';
import {starter,cardsFor} from '../web/notes.js';
import {reply,explainLocally} from '../web/tutor.js';

test('all published card prompts retrieve their own answers and cited sections',()=>{
 const cards=cardsFor(starter);assert.equal(cards.length,183);
 for(const c of cards){const r=reply(c.q,starter);assert.equal(r.paragraphs[0],c.a);assert(r.refs.some(x=>x.lesson===c.lesson&&x.section===c.section))}
 assert.deepEqual(reply('What is malaria?',starter).refs,[]);
 assert.equal(reply('What is the difference between P and T waves?',starter).refs.length,2);
 assert.equal(reply('How long is one small square?',starter).refs[0].lesson,'grid');
 assert.equal(reply('Explain drug treatment for an inverted T wave',starter).refs.length,0);
});
test('tutor finds user-authored notes and gracefully handles local model states',async()=>{
 const lesson={id:'custom',kind:'custom',sections:[{title:'Recall session',body:'The teal review group meets on Fridays.',cards:[]}]};
 const answer=reply('When does the teal review group meet?',[lesson]);assert.equal(answer.refs[0].lesson,'custom');
 assert.equal(await explainLocally('When?',answer,{}),null);
 let destroyed=false;const model={availability:async()=>'available',create:async()=>({prompt:async()=>'The teal group meets on Fridays.',destroy:()=>destroyed=true})};
 assert.equal(await explainLocally('When?',answer,model),'The teal group meets on Fridays.');assert(destroyed);
 assert.equal(await explainLocally('When?',answer,{...model,availability:async()=>'downloadable'}),null);
});
test('published lessons are shared and only their author can revise them',async()=>{
 const DB=localDB();try{
 const id='local-9a566a05-6672-434b-b81f-93fc07bdf09a',url='https://pulse.test/api/lessons';
 const source={...starter[0]}, call=(path,user,method='GET',data,origin='https://pulse.test')=>worker.fetch(new Request(path,{method,headers:{...(user?{'oai-authenticated-user-id':user}:{}),'Content-Type':'application/json',origin},body:data?JSON.stringify(data):undefined}),{DB});
 const save=(user,revision,lesson=source)=>call(url+'/'+id,user,'PUT',{lesson,revision});
 assert.equal((await save('',0)).status,401);
 assert.equal((await call(url+'/'+id,'author','PUT',{lesson:source,revision:0},'https://elsewhere.test')).status,403);
 assert.equal((await save('author',0,{title:'bad'})).status,400);
 assert.equal((await save('author',0)).status,201);
 assert.equal((await save('author',0)).status,200);
 const peer=await (await call(url,'peer')).json();assert.equal(peer.lessons.length,1);assert.equal(peer.lessons[0].editable,false);assert.equal(peer.lessons[0].owner_id,undefined);
 assert.equal((await save('peer',1)).status,403);
 assert.equal((await save('author',1,{...source,title:'Revised'})).status,200);
 assert.equal((await save('author',1,{...source,title:'Stale'})).status,409);
 const owner=await (await call(url,'author')).json();assert.equal(owner.lessons[0].title,'Revised');assert.equal(owner.lessons[0].revision,2);assert.equal(owner.lessons[0].editable,true);
 for(const [path,type] of [['/','text/html'],['/assets/heart.webp','image/webp'],['/app.js','text/javascript']]){const r=await call('https://pulse.test'+path);assert.equal(r.status,200);assert(r.headers.get('content-type').includes(type))}
 }finally{DB.close()}
});
