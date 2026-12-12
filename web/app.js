import {bank,byId} from './task-bank.js';
import {conversationTask} from './lesson-conversation.js';
import {mistakesFor,recordAnswer,lastAnswer} from './study-progress.js';
import {displayedChoices} from './ecg-tasks.js';
import {tutorTurn,explainTask,openDiscussion,typedQuizChoice,labs,solveLab} from './coaching.js';
import {createPass,moveCard,remainingCards,rateCurrent} from './review-pass.js';
import {renderTasks,renderQuiz,renderMistakes,renderStrip,shelf} from './practice.js';
import {currentGenerated,readyForSet,generateSet} from './adaptive-cards.js';
import {tables,topicCover} from './ecg-reading.js';
import {checkedOn} from './ecg-sources.js';
import {starter,ecgCore,subject,cardsFor} from './notes.js';
import {art,icon,stackArt} from './visuals.js';
import {explainLocally} from './tutor.js';
const $=s=>document.querySelector(s),main=$('#main'),modal=$('#modal');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const navs=[['desk','desk','Study desk'],['notes','book','Notes'],['cards','cards','Flashcards'],['tasks','list','Tasks'],['tutor','tutor','Tutor']];
const key='pulse-atlas-v1';let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
const state={custom:Array.isArray(saved.custom)?saved.custom:[],done:saved.done||{},reviews:saved.reviews||{},tasks:saved.tasks||{},attempts:saved.attempts||{},quiz:saved.quiz||null,stripLab:saved.stripLab||{},savedLessons:saved.savedLessons||{},reading:saved.reading||null};
let deck=null,chat=[],chatScope='',chatDraft='',libraryQuery='',libraryModule='',noticeTimer,activeRoute='';
let chatLoaded=false,librarySaved=false,lastLibraryRoute=null,tutorEntry='',labId='gap';
let sharedLessons=[],canPublish=false,syncStatus='loading';
const all=()=>[...starter,...state.custom,...sharedLessons.filter(l=>!state.custom.some(d=>d.id===l.id))], find=id=>all().find(l=>l.id===id),due=c=>!state.reviews[c.id]||state.reviews[c.id].due<=Date.now();
const units=(n,word)=>n+' '+word+(n===1?'':'s');
const countCards=l=>l.sections.reduce((n,s)=>n+s.cards.length,0);
function persist(){try{localStorage.setItem(key,JSON.stringify(state));return true}catch{toast('Device storage is full or unavailable. These changes will last for this session.');return false}}
function toast(msg){$('#notice').textContent=msg;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#notice').textContent='',4500)}
const href=(dest,...parts)=>'#'+[dest,...parts.map(encodeURIComponent)].join('/');
const btn=(dest,label,ic,cls='')=>'<a class="btn '+cls+'" href="'+esc(dest)+'">'+(ic?icon(ic):'')+esc(label)+'</a>';
const action=(id,label,ic,cls='btn')=>'<button type="button" class="'+cls+'" data-action="'+id+'">'+(ic?icon(ic):'')+esc(label)+'</button>';
const footer=()=>'<footer class="footer"><a href="/start?via=desk">USMLE Study Hub · Free ECG challenge ↗</a><span>Study notes · Educational use</span></footer>';
function lessonCard(l){let num=countCards(l);return '<a class="lesson-card" href="'+href('lesson',l.id)+'">'+(topicCover(l.kind)||art(l.kind))+'<div class="lesson-card-body"><div class="card-category">'+esc(subject(l))+'</div><h3>'+esc(l.title)+'</h3><div class="meta">'+icon('file')+'<span>'+units(l.sections.length,'section')+'</span><span class="sep">·</span>'+icon('cards')+'<span>'+units(num,'card')+'</span>'+(state.done[l.id]?icon('check'):'')+'</div></div></a>'}
const heading=(title,right='')=>'<div class="page-head"><h1>'+esc(title)+'</h1>'+right+'</div>';
function dashboard(){
 const cards=reviewCards(all()),dueNow=cards.filter(due).length,studied=cards.filter(c=>state.reviews[c.id]).length;
 const featured=find(state.reading?.lesson)||starter.find(l=>!state.done[l.id])||starter[0];
 const resume=state.reading?.lesson===featured.id&&state.reading.section!==undefined?href('lesson',featured.id,state.reading.section):href('lesson',featured.id);
 const missed=mistakesFor(state,bank).length,savedCount=all().filter(l=>state.savedLessons[l.id]).length;
 const activeQuiz=state.quiz&&!state.quiz.finished;
 const attempted=bank.filter(t=>t.choices.includes(state.attempts[t.id]?.first));
 const firstCorrect=attempted.filter(t=>state.attempts[t.id]?.first===t.correct).length;
 const subjects=[...new Set(starter.map(subject))];
 const paths=subjects.map(name=>{
   const ls=starter.filter(l=>subject(l)===name),completed=ls.filter(l=>state.done[l.id]).length;
   return '<a class="path-card" href="'+href('notes','subject',name)+'"><h3>'+esc(name)+'</h3><p>'+units(ls.length,'lesson')+' · '+completed+' completed</p><progress aria-label="'+esc(name)+' lessons completed" max="'+ls.length+'" value="'+completed+'"></progress></a>';
 }).join('');
 main.innerHTML=heading('Study desk','<a class="text-btn" href="/start?via=desk#universities">For universities ↗</a>')+'<div class="dashboard-top"><section class="hero"><img class="hero-art" src="/assets/heart.webp" alt=""><div class="hero-copy"><div class="cap">'+(state.reading?'Continue reading':'Start studying')+'</div><h2>'+esc(featured.title)+'</h2><div class="hero-meta">'+esc(featured.module)+'</div>'+btn(resume,state.reading?'Resume lesson':'Open first lesson','book','blush')+'</div></section><section class="review-side"><div><div class="cap">'+icon('cards')+'Flashcards</div><h2>Review queue</h2>'+stackArt()+'<div class="review-line"><span class="due-count">'+dueNow+'</span><span>cards due</span></div></div><div><div class="queue-progress">'+studied+' of '+cards.length+' cards studied</div><div class="progress-track"><b style="width:'+100*studied/Math.max(1,cards.length)+'%"></b></div>'+btn('#cards','Review flashcards','cards','full')+'</div></section></div>'+
 '<section class="desk-section"><div class="section-head"><h2>Your study tools</h2>'+(attempted.length?'<span class="small">First answers · '+firstCorrect+' of '+attempted.length+' correct</span>':'')+'</div><div class="study-tools">'+
 '<a href="#quiz"><b>'+(activeQuiz?'Resume mixed quiz':'Mixed quiz')+'</b><span>Five questions across topics</span></a><a href="#mistakes"><b>Mistake notebook</b><span>'+units(missed,'question')+' to revisit</span></a><a href="#notes/saved"><b>Saved lessons</b><span>'+units(savedCount,'lesson')+' bookmarked</span></a><a href="#tutor"><b>Study tutor</b><span>Examples, quizzes and calculations</span></a></div></section>'+
 '<section class="desk-section"><div class="section-head"><h2>Browse subjects</h2><a class="text-btn" href="#notes">All notes</a></div><div class="study-paths">'+paths+'</div></section>'+footer();
}
function option(value,label,chosen){return '<option value="'+esc(value)+'"'+(value===chosen?' selected':'')+'>'+esc(label)+'</option>'}
function searchable(l,q){let s=q.toLowerCase().trim();return !s||[l.title,l.module,l.caption,...l.sections.flatMap(s=>[s.title,s.body,s.tags||'']),...Object.values(l.depth||{}).filter(v=>typeof v==='string')].join(' ').toLowerCase().includes(s)}
function libraryResults(){
 const ls=all().filter(l=>(!librarySaved||state.savedLessons[l.id])&&(!libraryModule||l.module===libraryModule||'subject:'+subject(l)===libraryModule)&&searchable(l,libraryQuery));
 const modules=[...new Set(ls.map(l=>l.module))];
 $('#library-results').innerHTML=modules.length?modules.map(m=>'<section><div class="module-title"><h2>'+esc(m)+'</h2><span class="count">'+units(ls.filter(l=>l.module===m).length,'lesson')+'</span></div><div class="lesson-grid">'+ls.filter(l=>l.module===m).map(lessonCard).join('')+'</div></section>').join(''):'<div class="empty">'+(librarySaved?'No saved lessons match. Open a lesson and select Save lesson to bookmark it.':'No lessons match this search.')+'</div>';
}
function library(){
 const scope=[...new Set(starter.map(subject))].map(n=>option('subject:'+n,n,libraryModule)).join('');
 main.innerHTML=heading(librarySaved?'Saved lessons':'Notes library',btn('#write','Add lesson','plus'))+'<div class="filters"><input class="input" id="library-q" type="search" aria-label="Search lesson text" placeholder="Search topics or keywords" value="'+esc(libraryQuery)+'"><select id="library-module" aria-label="Filter by subject or module">'+option('','All subjects and modules',libraryModule)+'<optgroup label="Subjects">'+scope+'</optgroup><optgroup label="Modules">'+[...new Set(all().map(l=>l.module))].map(m=>option(m,m,libraryModule)).join('')+'</optgroup></select><a class="btn light" href="'+(librarySaved?'#notes':'#notes/saved')+'">'+(librarySaved?'All lessons':'Saved lessons')+'</a></div><div id="library-results"></div>'+shelf(esc)+footer();
 libraryResults();$('#library-q').oninput=e=>{libraryQuery=e.target.value;libraryResults()};$('#library-module').onchange=e=>{libraryModule=e.target.value;libraryResults()};
}
function deepReading(l){
 if(!l.depth)return '';
 const d=l.depth;
 return '<section class="note-section worked-reading" id="section-depth"><div class="cap">Apply the lesson</div><h2>Worked example</h2><p>'+esc(d.reasoning)+'</p><h3>Try it first</h3><p>'+esc(d.question)+'</p><details class="study-hint"><summary>Show worked solution</summary><p>'+esc(d.worked)+'</p></details><h3>Common pitfall</h3><p>'+esc(d.pitfall)+'</p>'+referenceLinks(d)+'</section>';
}
function referenceLinks(s) {
 const links=s.sources || (s.source?[s.source]:[]);
 if(!links.length)return '';
 return '<div class="section-sources">'+links.map(([title,url])=>'<a class="source-link" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(title)+'</a>').join('')+'</div>';
}
function readingTable(table) {
 if(!table)return '';
 return '<div class="reading-table"><table><caption>'+esc(table.label)+'</caption><thead><tr>'+
   table.columns.map(v=>'<th scope="col">'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+
   table.rows.map(row=>'<tr>'+row.map((v,i)=>i?'<td>'+esc(v)+'</td>':'<th scope="row">'+esc(v)+'</th>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function lesson(l,sectionId){
 if(state.reading?.lesson!==l.id||state.reading?.section!==sectionId){state.reading={lesson:l.id,section:sectionId};persist()}
 const sourced=l.kind!=='custom',draft=state.custom.some(d=>d.id===l.id),editable=draft||l.editable;
 const published=sharedLessons.find(x=>x.id===l.id);
 const editTools=editable?btn(href('write',l.id),'Edit lesson','file','light'):'';
 const publishTools=draft&&canPublish?action('publish',published?'Publish update':'Publish lesson','layers','btn soft')+'<p>Your draft stays on this device until you publish it to everyone with site access.</p>':'';
 const sharedTools=published&&draft?action('shared','View published version','book','text-btn'):'';
 const syncNote=draft&&!canPublish?'<p>'+ (syncStatus==='loading'?'Checking shared library…':syncStatus==='offline'?'Shared library is unavailable. Your draft is saved on this device.':'Sign in to publish this draft.')+'</p>':'';const figdesc={waves:'Schematic beat with P, QRS and T labeled in sequence.',grid:'Schematic grid with a calibration step. Measurements use the printed speed and gain.',rhythm:'Schematic rhythm strip with recurring R peaks. Compare the intervals across beats.'};
 main.innerHTML='<a class="crumb" href="#notes">'+icon('back')+'Notes library</a><div class="reading-head"><div class="cap">'+esc(l.module)+'</div><h1>'+esc(l.title)+'</h1><p>'+esc(l.caption)+'</p></div><div class="reading-layout"><article class="lesson-body">'+(figdesc[l.kind]?'<figure class="reading-figure">'+art(l.kind,true)+'<figcaption>'+figdesc[l.kind]+' Illustrative, not to scale.</figcaption></figure>':readingTable(tables[l.id]))+l.sections.map((s,i)=>'<section class="note-section" id="section-'+i+'"><h2>'+esc(s.title)+'</h2><p>'+esc(s.body)+'</p>'+referenceLinks(s)+'</section>').join('')+deepReading(l)+'</article><aside class="side-panel"><div class="cap">In this lesson</div><div class="toc">'+l.sections.map((s,i)=>'<a href="'+href('lesson',l.id,i)+'">'+esc(s.title)+'</a>').join('')+(l.depth?'<a href="'+href('lesson',l.id,'depth')+'">Worked example</a>':'')+'</div>'+action('save-lesson',state.savedLessons[l.id]?'Remove bookmark':'Save lesson','bookmark','btn light')+btn(href('cards',l.id),'Review '+units(countCards(l),'card'),'cards','soft')+(sourced?btn(href('tasks',l.id),'Practice lesson tasks','list','light'):'')+btn(href('tutor',l.id),'Ask about this lesson','tutor','light')+action('complete',state.done[l.id]?'Mark incomplete':'Mark complete','check')+(sourced?'<div class="review-status"><p>Sources checked <time datetime="'+checkedOn+'">10 Dec 2026</time>.</p><p>No physician review recorded.</p></div>':editTools+publishTools+sharedTools+syncNote)+'</aside></div>'+footer();
 main.querySelector('[data-action=publish]')?.addEventListener('click',async e=>{
   const b=e.currentTarget;b.disabled=true;b.textContent='Publishing…';
   try{
    const r=await fetch('/api/lessons/'+encodeURIComponent(l.id),{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({lesson:l,revision:l.baseRevision||0})});
    const result=await r.json();if(!r.ok)throw Error(result.error||'Could not publish this lesson.');
    sharedLessons=[result,...sharedLessons.filter(x=>x.id!==l.id)];state.custom=state.custom.filter(x=>x.id!==l.id);persist();
    if(activeRoute==='lesson'&&location.hash.split('/')[1]===l.id)lesson(result);
    toast('Lesson published to the shared library.');
   }catch(error){b.disabled=false;b.textContent='Publish lesson';toast(error.message||'Publishing failed. Your draft is safe.')}
 });
 main.querySelector('[data-action=shared]')?.addEventListener('click',()=>showPublished(published));
 main.querySelector('[data-action=save-lesson]').onclick=()=>{if(state.savedLessons[l.id])delete state.savedLessons[l.id];else state.savedLessons[l.id]=true;persist();lesson(l,sectionId);toast(state.savedLessons[l.id]?'Lesson saved.':'Bookmark removed.')};
 main.querySelector('[data-action=complete]').onclick=()=>{state.done[l.id]=!state.done[l.id];persist();lesson(l,sectionId);toast(state.done[l.id]?'Lesson marked complete.':'Lesson marked incomplete.')};
 if(sectionId!==undefined&&(sectionId==='depth'||/^\d+$/.test(sectionId)))requestAnimationFrame(()=>{const el=$('#section-'+sectionId);if(el){el.classList.add('section-focus');el.scrollIntoView({block:'center'})}})
}
function showPublished(l){
 modal.innerHTML='<div class="dialog-head"><h2>Published version</h2><button class="icon-btn" aria-label="Close published version">'+icon('close')+'</button></div><p class="small">Revision '+l.revision+'</p>'+l.sections.map(s=>'<h3>'+esc(s.title)+'</h3><p>'+esc(s.body)+'</p>').join('')+action('use-shared','Start a new draft from this version','file','btn soft');
 modal.querySelector('.icon-btn').onclick=()=>modal.close();
 modal.querySelector('[data-action=use-shared]').onclick=()=>{modal.close();location.hash=href('write',l.id);requestAnimationFrame(()=>write(l))};
 modal.showModal();
}
function scopeOptions(id,label='All lessons'){return option('',label,id)+all().map(l=>option(l.id,l.title,id)).join('')}
function lessonsFor(scope){return scope==='course'?ecgCore:scope?all().filter(l=>l.id===scope):all()}
const generatedKey='pulse-atlas-generated-v1';
let generated=[],parkedReview=null;
function mergeGenerated(incoming){
  const rows=new Map(generated.map(c=>[c.id,c]));
  for(const c of incoming)if(c&&typeof c.id==='string'&&c.id.startsWith('generated:'))rows.set(c.id,c);
  generated=[...rows.values()];
}
function readGenerated(){try{const stored=JSON.parse(localStorage.getItem(generatedKey)||'[]');if(Array.isArray(stored))mergeGenerated(stored)}catch{}}
readGenerated();
function reviewCards(lessons){return [...cardsFor(lessons),...currentGenerated(lessons,generated)]}
function refreshRatings(){try{const latest=JSON.parse(localStorage.getItem(key)||'{}');Object.assign(state.reviews,latest.reviews||{})}catch{}}
const pendingCards=lessons=>currentGenerated(lessons,generated).filter(c=>!state.reviews[c.id]);
async function prepareSet(d,lessons){
  d.status='working';
  const prepare=async()=>{
    refreshRatings();readGenerated();
    let fresh=pendingCards(lessons);if(fresh.length)return fresh;
    if(!readyForSet(lessons,generated,state.reviews))return [];
    const batch=await generateSet(lessons,generated,state.reviews);
    refreshRatings();readGenerated();fresh=pendingCards(lessons);if(fresh.length)return fresh;
    mergeGenerated(batch);
    try{localStorage.setItem(generatedKey,JSON.stringify(generated))}catch{toast('New cards are available for this session. Device storage is unavailable.')}
    return batch;
  };
  try{
    d.next=globalThis.navigator?.locks?await navigator.locks.request('pulse-atlas-generate',prepare):await prepare();
    d.status=d.next.length?'ready':'exhausted';
  }catch{d.status='failed'}
  if(activeRoute==='cards'&&deck===d&&d.index===d.items.length)reviews(d.scope);
}
function newDeck(scope,practice=false){
  readGenerated();refreshRatings();
  const cards=reviewCards(lessonsFor(scope));
  deck=createPass(scope,practice?cards:cards.filter(due),practice);
}
function finishCard(d){
  const left=remainingCards(d).length;
  let title=d.items.length?'Review complete':'You’re caught up';
  let message=d.items.length?'You rated all '+units(d.items.length,'card')+' in this pass.':'Your scheduled cards are up to date.';
  let controls='';
  if(d.practice){
    title='Practice complete';message='You reached the end of this practice deck.';
  }else if(left){
    title='End of this pass';
    message='You rated '+d.ratings.size+' of '+d.items.length+' cards. '+(left===1?'One card is':'The other '+left+' cards are')+' still due.';
    controls=action('resume','Review '+units(left,'unrated card'),null);
  }else if(d.status==='working')message='Writing your next set from the lesson notes…';
  else if(d.status==='ready'){
    title='Your next set is ready';
    message=units(d.next.length,'new flashcard')+' ready. Each one links to the passage behind its answer.';
    controls=action('next-set','Start next set','cards');
  }else if(d.status==='exhausted')message='You’ve worked through the available source passages in this deck. Your scheduled reviews will continue.';
  else if(d.status==='failed'){message='The next set could not be prepared.';controls=action('retry-set','Try generating again','refresh')}
  if(d.items.length)controls+=action('previous','Back to last card',null,'btn light');
  if(d.status!=='working'&&(d.practice||!left))controls+=action('practice',d.practice?'Practice again':'Practice all cards','cards','btn light');
  return '<article class="study-card set-finish"><div class="tile-icon">'+icon(left&&!d.practice?'cards':'check')+'</div><h2 id="flash-question" tabindex="-1">'+esc(title)+'</h2><p aria-live="polite">'+esc(message)+'</p><div class="finish-actions">'+controls+'</div></article>';
}
function face(d,c){
  const l=find(c.lesson),s=l?.sections[c.section],record=d.ratings.get(c.id);
  const answer=d.flipped?'<div id="card-answer" class="flash-answer"><span class="flash-kicker">Answer</span><div>'+esc(c.a)+'</div>'+(c.sentence?'<p class="card-source-detail">'+esc(c.sentence)+'</p>':'')+'<a class="source-link" href="'+href('lesson',c.lesson,c.section)+'">Read source note</a></div>':'';
  const previous='<button type="button" class="btn light" data-action="previous"'+(d.index===0?' disabled':'')+'>Previous</button>';
  const flip='<button type="button" class="btn soft" data-action="flip" aria-expanded="'+d.flipped+'">'+(d.flipped?'Hide answer':'Show answer')+'</button>';
  const lastLabel=d.practice?'Finish practice':'Finish pass';
  const next=action('next',d.index+1===d.items.length?lastLabel:'Next card',null);
  const counter='Card '+(d.index+1)+' of '+d.items.length;
  const count=d.practice?'Practice':d.ratings.size+' rated';
  const meta='<div class="flash-meta"><span>'+icon('cards')+counter+'</span><span>'+esc(count)+'</span></div>';
  const progress='<progress class="flash-progress" value="'+(d.index+1)+'" max="'+d.items.length+'" aria-label="Deck position">'+counter+'</progress>';
  const category=esc(l?.title||'Flashcard')+(c.sentence?' · Generated recall':'');
  let ratings='';
  if(d.flipped&&!d.practice){
    const last=record?record.previous:state.reviews[c.id];
    const grades=[['again','Again','10 min'],['hard','Hard','1 day'],['good','Good',last?.grade==='good'?'7 days':'3 days'],['easy','Easy','14 days']];
    ratings='<div class="flash-grading"><div class="flash-kicker">'+(record?'Change rating and continue':'Rate your recall to save and continue')+'</div><div class="flash-grades">'+grades.map(([g,t,time])=>'<button type="button" class="btn light" data-grade="'+g+'" aria-pressed="'+(record?.grade===g)+'"><span>'+t+'<small>'+time+'</small></span></button>').join('')+'</div></div>';
  }
  const note=record?'Saved rating · '+record.grade[0].toUpperCase()+record.grade.slice(1):d.practice?'Practice at your own pace.':'You can move past a card and rate it later.';
  return '<article class="flash-panel">'+meta+progress+'<div class="flash-face"><span class="flash-kicker">'+category+'</span><h2 id="flash-question" tabindex="-1">'+esc(c.q)+'</h2>'+answer+'</div><div class="flash-controls" role="group" aria-label="Card navigation">'+previous+flip+next+'</div><p class="flash-note">'+esc(note)+'</p>'+ratings+'</article>';
}
function reviews(scope='',focus=''){
  if(!deck||deck.scope!==scope){parkedReview=null;newDeck(scope)}
  const d=deck,c=d.items[d.index],lessons=lessonsFor(scope);
  if(!c&&!d.practice&&d.status==='idle'&&!remainingCards(d).length&&readyForSet(lessons,generated,state.reviews))void prepareSet(d,lessons);
  const toolbar='<div class="review-toolbar"><select id="card-scope" aria-label="Flashcard deck">'+option('','All lessons',scope)+option('course','ECG Essentials course',scope)+all().map(l=>option(l.id,l.title,scope)).join('')+'</select><div class="flash-mode" role="group" aria-label="Study mode"><button type="button" data-action="scheduled" aria-pressed="'+!d.practice+'">Scheduled review</button><button type="button" data-action="free" aria-pressed="'+d.practice+'">Free practice</button></div></div>';
  const shortcuts=c?'<p class="flash-shortcuts"><kbd>←</kbd> Previous <kbd>Space</kbd> Show or hide answer <kbd>→</kbd> Next</p>':'';
  main.innerHTML=heading('Flashcards')+'<div class="review-wrap">'+toolbar+(c?face(d,c):finishCard(d))+shortcuts+'</div>'+footer();
  $('#card-scope').onchange=e=>location.hash=href('cards',...(e.target.value?[e.target.value]:[]));
  const on=(name,fn)=>main.querySelector('[data-action="'+name+'"]')?.addEventListener('click',fn);
  const step=n=>{if(moveCard(d,n))reviews(scope,'question')};
  on('previous',()=>step(-1));
  on('next',()=>step(1));
  on('flip',()=>{d.flipped=!d.flipped;d.touched=true;reviews(scope,'flip')});
  function practice(){
    if(!d.practice)parkedReview=d;
    newDeck(scope,true);reviews(scope,'question');
  }
  on('free',()=>{if(!d.practice)practice()});
  on('scheduled',()=>{
    if(!d.practice)return;
    if(parkedReview?.scope===scope)deck=parkedReview;else newDeck(scope);
    parkedReview=null;reviews(scope,'question');
  });
  on('practice',practice);
  on('resume',()=>{deck=createPass(scope,remainingCards(d));reviews(scope,'question')});
  on('retry-set',()=>{d.status='idle';reviews(scope,'question')});
  on('next-set',()=>{deck=createPass(scope,d.next);reviews(scope,'question')});
  main.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{
    if(deck!==d||d.items[d.index]!==c)return;
    refreshRatings();
    if(rateCurrent(d,b.dataset.grade,state.reviews)){persist();reviews(scope,'question')}
  });
  if(focus==='flip')main.querySelector('[data-action="flip"]')?.focus({preventScroll:true});
  if(focus==='question')main.querySelector('#flash-question')?.focus({preventScroll:false});
}
function flashcardKeys(event){
  if(activeRoute!=='cards'||modal.open||event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.isComposing||event.repeat)return;
  if(event.target.closest('input,textarea,select,[contenteditable="true"],[role="textbox"]'))return;
  let name;
  if(event.key==='ArrowLeft')name='previous';
  else if(event.key==='ArrowRight')name='next';
  else if(event.key===' '&&!event.target.closest('a,button,summary'))name='flip';
  if(!name)return;
  const button=main.querySelector('[data-action="'+name+'"]');
  if(button&&!button.disabled){event.preventDefault();button.click()}
}
document.addEventListener('keydown',flashcardKeys);
function chatKey(scope){return 'pulse-atlas-tutor-v2:'+scope}
function saveChat(){
 const recent=chat.slice(-32);
 // Keep the original choices usable when a long thread is restored.
 if(chat.length>recent.length){
   const pending=conversationTask(chat,all())?.quiz;
   if(pending&&!recent.includes(pending))recent[0]=pending;
 }
 try{sessionStorage.setItem(chatKey(chatScope),JSON.stringify(recent))}catch{}
}
function restoreChat(scope){try{const a=JSON.parse(sessionStorage.getItem(chatKey(scope))||'[]');return Array.isArray(a)?a.filter(x=>Array.isArray(x?.paragraphs)).slice(-32):[]}catch{return []}}
function msgHTML(m,i){
 const links=(m.refs||[]).map(r=>'<a class="source-link" href="'+href('lesson',r.lesson,r.section)+'">'+icon('book')+' '+esc(r.title)+'</a>').join('');
 const t=m.testId?byId.get(m.testId):null;
 const challenge=t?'<div class="tutor-check">'+displayedChoices(t).map((c,n)=>'<button type="button" class="task-choice'+(m.chosen===c?' selected':'')+'" data-chat-item="'+i+'" data-pick="'+n+'" '+(m.chosen?'disabled':'')+'><b>'+String.fromCharCode(65+n)+'</b><span>'+esc(c)+'</span></button>').join('')+'</div>':'';
 return '<div class="bubble '+(m.role==='user'?'user':'')+'">'+(m.explanation?'<p>'+esc(m.explanation)+'</p><details><summary class="text-btn">Source wording</summary>':'')+m.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+(m.explanation?'</details>':'')+challenge+(m.challenge?'<details class="study-hint"><summary>'+esc(m.challengeLabel||'Check your answer')+'</summary><p>'+esc(m.challenge)+'</p></details>':'')+links+'</div>';
}
function tutor(scope='',taskId){
 if(chatScope!==scope||!chatLoaded){chat=restoreChat(scope);chatScope=scope;chatDraft='';chatLoaded=true}
 const lessonScope=find(scope),available=lessonScope?[lessonScope]:all(),t=byId.get(taskId);
 if(t&&t.lesson===scope&&tutorEntry!==t.id){
   tutorEntry=t.id;const choice=lastAnswer(state,t);
   if(openDiscussion(chat,t,choice,lessonScope))saveChat();
 }else if(taskId==='')tutorEntry='';
 const fallback=lessonScope||find(chat.filter(m=>m.refs?.length).at(-1)?.refs[0].lesson)||find(state.reading?.lesson)||starter[0];
 const prompts=['Teach me this lesson','Give me a worked example','Common pitfall','Quiz me'];
 const active=conversationTask(chat,available),pending=active?.quiz;
 const helpActions=pending?[
   ...(pending!==chat.at(-1)?['Back to question']:[]),
   active.walked?'Explain choices':'Explain simply','Hint','Show answer'
 ]:[];
 const helpRow=pending?'<div class="quiz-help" role="group" aria-label="Question help">'+helpActions.map(label=>'<button type="button" class="prompt" data-help="'+label+'">'+label+'</button>').join('')+'</div>':'';
 const labChoices=labs.map(l=>option(l.id,l.name,labId)).join('');
 main.innerHTML=heading('Study tutor',chat.length?action('clear','New chat','plus','btn light'):'')+'<div class="chat-layout"><section class="chat-panel"><div class="cap">'+icon('tutor')+'Lesson conversation</div><div class="chat-log" aria-live="polite">'+(chat.length?chat.map(msgHTML).join(''):'<div class="bubble"><p>Pick a lesson, ask a question, or try a worked example. Each explanation links back to its notes.</p></div>')+'</div>'+helpRow+'<form class="chat-form"><input class="input" id="question" aria-label="Your question" placeholder="'+(pending?'Ask for help or answer A, B or C…':'Ask about a concept or calculation…')+'" maxlength="700" autocomplete="off" required value="'+esc(chatDraft)+'"><button class="btn" type="submit" aria-label="Send question">'+icon('send')+'</button></form></section><aside class="side-panel"><label for="tutor-scope" class="cap">Search within</label><select id="tutor-scope">'+scopeOptions(scope)+'</select>'+(tutorEntry&&byId.has(tutorEntry)?btn(href('tasks',byId.get(tutorEntry).capstone?'cases':byId.get(tutorEntry).lesson,tutorEntry),'Return to task','list','light'):'')+'<div class="cap">Study with the tutor</div><p>'+esc(fallback.title)+'</p><div class="prompts">'+prompts.map((p,i)=>'<button class="prompt" data-prompt="'+i+'">'+esc(p)+'</button>').join('')+'</div></aside></div><details class="calculation-lab" id="lab"><summary>Calculation lab</summary><div><label for="lab-type">Choose a calculation</label><select id="lab-type">'+labChoices+'</select><div id="lab-fields"></div></div></details>'+footer();
 const log=$('.chat-log');
 function showMessage(message){
   const target=log.children[chat.indexOf(message)];
   if(!target)return;
   log.scrollTop+=target.getBoundingClientRect().top-log.getBoundingClientRect().top-4;
 }
 function finishTurn(){saveChat();chatDraft='';tutor(scope)}
 function submitQuiz(m,choice){
   const item=byId.get(m?.testId);if(!item||m.chosen||!item.choices.includes(choice))return;
   m.chosen=choice;recordAnswer(state,item,choice);persist();
   chat.push({role:'user',paragraphs:[choice]},explainTask(item,choice,find(item.lesson)));finishTurn();
 }
 function ask(q){
   q=q.trim();if(!q)return;
   if(pending){
     const answer=typedQuizChoice(q,active.t);if(answer){submitQuiz(pending,answer);return}
   }
   const result=tutorTurn(q,available,chat,fallback.id);
   chat.push({role:'user',paragraphs:[q]},result);
   const thread=chat;
   if(result.refs?.length&&!result.testId&&result.refs.every(ref=>find(ref.lesson)?.kind==='custom'))explainLocally(q,result).then(explanation=>{if(explanation&&thread===chat&&chat.includes(result)){result.explanation=explanation;saveChat();if(activeRoute==='tutor'&&chatScope===scope)tutor(scope)}});
   finishTurn();$('#question').focus({preventScroll:true});
 }
 $('#question').oninput=e=>chatDraft=e.target.value;$('.chat-form').onsubmit=e=>{e.preventDefault();ask($('#question').value)};
 main.querySelectorAll('[data-prompt]').forEach(b=>b.onclick=()=>ask(prompts[Number(b.dataset.prompt)]));
 main.querySelectorAll('[data-help]').forEach(b=>b.onclick=()=>{
   if(b.dataset.help==='Back to question'){
     showMessage(pending);
     log.children[chat.indexOf(pending)]?.querySelector('.task-choice')?.focus({preventScroll:true});
   }else ask(b.dataset.help);
 });
 main.querySelectorAll('[data-chat-item]').forEach(b=>b.onclick=()=>{const m=chat[Number(b.dataset.chatItem)],item=byId.get(m.testId);submitQuiz(m,displayedChoices(item)[Number(b.dataset.pick)])});
 $('#tutor-scope').onchange=e=>location.hash=href('tutor',...(e.target.value?[e.target.value]:[]));
 main.querySelector('[data-action=clear]')?.addEventListener('click',()=>{chat=[];chatDraft='';saveChat();tutor(scope)});
 if(chat.length)showMessage(chat.at(-1));
 function fields(){
   const lab=labs.find(l=>l.id===labId)||labs[0];
   $('#lab-fields').innerHTML='<form class="lab-form">'+lab.fields.map(([label,example],i)=>'<label>'+esc(label)+'<input class="input" name="v'+i+'" type="number" step="any" required placeholder="'+example+'"></label>').join('')+'<div class="source-actions"><button class="btn" type="submit">Show calculation</button><button class="btn light" type="button" id="lab-example">Use example values</button></div></form><div id="lab-result" aria-live="polite"></div>';
   const form=$('.lab-form');$('#lab-example').onclick=()=>{lab.fields.forEach((f,i)=>form.elements['v'+i].value=f[1]);$('#lab-result').textContent=''};
   form.oninput=()=>$('#lab-result').textContent='';
   form.onsubmit=e=>{e.preventDefault();const result=solveLab(lab,lab.fields.map((_,i)=>form.elements['v'+i].value));
     $('#lab-result').innerHTML=result.error?esc(result.error):'<ol>'+result.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><a class="source-link" href="'+href('lesson',lab.lesson,lab.section)+'">Read calculation source</a>'};
 }
 $('#lab-type').onchange=e=>{labId=e.target.value;fields()};fields();
}
function buildSections(markdown){
 const parts=[];let title='Overview',body=[];
 function flush(){const value=body.join('\n').trim();if(value)parts.push({title,body:value,cards:[]});body=[]}
 for(const line of markdown.split(/\r?\n/)){const h=line.match(/^#{1,4}\s+(.+)$/);if(h){flush();title=h[1].trim()}else body.push(line)}
 flush();return parts;
}
function write(l){
 const value=l?.sections.map(s=>'## '+s.title+'\n'+s.body).join('\n\n')||'',cardValue=l?.sections.flatMap(s=>s.cards.map(c=>s.title+' | '+c[0]+' | '+c[1])).join('\n')||'';
 main.innerHTML=heading(l?'Edit lesson':'Add a lesson')+'<form class="form-panel"><p>Save a personal draft, then publish it when it is ready for the shared library.</p><label>Module<input class="input" name="module" list="modules" required maxlength="90" placeholder="e.g. Cardiovascular" value="'+esc(l?.module)+'"></label><datalist id="modules">'+[...new Set(all().map(l=>l.module))].map(m=>option(m,m,'')).join('')+'</datalist><label>Lesson title<input class="input" name="title" required maxlength="100" placeholder="e.g. Reading a rhythm strip" value="'+esc(l?.title)+'"></label><label>Notes<small>Start a section with ## followed by its heading.</small><textarea name="content" required maxlength="100000" placeholder="## Section title&#10;Paste your notes here.">'+esc(value)+'</textarea></label><label>Flashcards <small>Optional. Use one line per card: Section heading | Question | Answer. Leave this blank to generate recall cards from your notes.</small><textarea name="cards" maxlength="60000" placeholder="Section title | What do you recall? | Answer">'+esc(cardValue)+'</textarea></label><p role="alert" class="form-err"></p><div class="tools"><button class="btn" type="submit">'+icon('check')+'Save lesson</button>'+btn('#notes','Cancel',null,'light')+'</div></form>';
 const form=$('.form-panel');form.onsubmit=e=>{e.preventDefault();const vals=new FormData(form),sections=buildSections(vals.get('content')),title=vals.get('title').trim(),module=vals.get('module').trim(),err=$('.form-err');if(!sections.length||!title||!module){err.textContent='Add a module, a title, and at least one paragraph of notes.';return}
 const byTitle=new Map(sections.map(s=>[s.title.toLowerCase(),s]));if(byTitle.size!==sections.length){err.textContent='Give each section a distinct heading so cards can link to it.';return}
 const lines=vals.get('cards').split(/\r?\n/).filter(s=>s.trim());for(const [i,line] of lines.entries()){const parts=line.split('|').map(x=>x.trim());let s=byTitle.get(parts[0]?.toLowerCase());if(parts.length!==3||parts.some(x=>!x)||!s){err.textContent='Check flashcard line '+(i+1)+'. Use an existing section heading, question, and answer separated by |.';return}s.cards.push(parts.slice(1))}
 if(!lines.length)sections.forEach(s=>{
   const sentences=s.body.split(/(?<=[.!?])\s+(?=[A-Z])/).slice(0,8);
   for(const sentence of sentences){const def=sentence.match(/^(.{2,70}?)\s+(is|are|means|refers to|represents|records|measures|describes)\s+(.{4,})$/i);
    if(def)s.cards.push(['Complete the statement: '+def[1]+' '+def[2]+' …',def[3]])}
   if(!s.cards.length)s.cards.push(['What do your notes say about '+s.title+'?',s.body]);
 });
 const id=l?.id||'local-'+crypto.randomUUID(),next={id,module,title,caption:'Personal draft',kind:'custom',baseRevision:l?.baseRevision??l?.revision??0,sections};
 if(l){const prev=cardsFor([l]);const current=cardsFor([next]);for(const c of prev){let updated=current.find(n=>n.id===c.id);if(!updated||updated.q!==c.q||updated.a!==c.a)delete state.reviews[c.id]}delete state.done[id];state.custom=[...state.custom.filter(old=>old.id!==id),next]}else state.custom.push(next);
 deck=null;chat=[];const ok=persist();location.hash=href('lesson',id);if(ok)toast('Draft saved on this device.');};
}
function searchDialog(){modal.innerHTML='<div class="dialog-head"><h2>Search notes</h2><button class="icon-btn" aria-label="Close search">'+icon('close')+'</button></div><input class="input" type="search" placeholder="Search by topic or keyword" aria-label="Search by topic or keyword"><div class="dialog-list"></div>';const input=modal.querySelector('input'),list=modal.querySelector('.dialog-list');function update(){const ls=all().filter(l=>searchable(l,input.value));list.innerHTML=ls.length?ls.map(l=>'<a href="'+href('lesson',l.id)+'">'+icon('book')+esc(l.title)+'</a>').join(''):'<p class="small">No matching lessons.</p>'}update();input.oninput=update;modal.querySelector('button').onclick=()=>modal.close();list.onclick=e=>{if(e.target.closest('a'))modal.close()};modal.showModal();input.focus()}
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
$('#search-open').innerHTML=icon('search');$('#search-open').onclick=searchDialog;
function render(){let parts;try{parts=location.hash.substring(1).split('/').map(decodeURIComponent)}catch{parts=[]}let [page='desk',id,sec]=parts;if(!page)page='desk';if(!['desk','notes','lesson','cards','tasks','quiz','mistakes','strip-lab','tutor','write'].includes(page))page='desk';if((page==='lesson'&&!find(id))||(page==='write'&&id&&(find(id)?.kind!=='custom'||(!state.custom.some(d=>d.id===id)&&!find(id)?.editable))))page='notes';
 if(activeRoute==='cards'&&page!=='cards')deck=null;activeRoute=page;const nav=page==='lesson'||page==='write'?'notes':['quiz','mistakes','strip-lab'].includes(page)?'tasks':page;
 $('#nav').innerHTML=navs.map(([p,ic,label])=>'<a class="nav-item '+(p===nav?'active':'')+'" '+(p===nav?'aria-current="page"':'')+' href="#'+p+'">'+icon(ic)+label+'</a>').join('');
 if(page==='desk')dashboard();if(page==='notes'){
   const route=(id||'')+'/'+(sec||'');
   if(lastLibraryRoute!==route){librarySaved=id==='saved';libraryModule=id==='subject'&&starter.some(l=>subject(l)===sec)?'subject:'+sec:'';libraryQuery='';lastLibraryRoute=route}
   library();
 }if(page==='lesson')lesson(find(id),sec);if(page==='cards')reviews(id==='course'?'course':find(id)?.id||'');if(['tasks','quiz','mistakes','strip-lab'].includes(page)){
   const ctx={main,lessons:starter,scope:id==='cases'||starter.some(l=>l.id===id)?id:'',requested:sec,state,save:persist,esc,href,option,heading,footer};
   ({tasks:renderTasks,quiz:renderQuiz,mistakes:renderMistakes,'strip-lab':renderStrip})[page](ctx);
 }
 if(page==='tutor')tutor(find(id)?.id||'',sec==='task'?parts[3]:'');else tutorEntry='';if(page==='write')write(find(id));
 document.title=(main.querySelector('h1')?.textContent||'Study desk')+' · USMLE Study Hub';if(sec===undefined)window.scrollTo(0,0);
}
async function loadLibrary(){
 try{const r=await fetch('/api/lessons');if(!r.ok)throw Error();const data=await r.json();if(!Array.isArray(data.lessons))throw Error();sharedLessons=data.lessons;canPublish=data.canPublish;syncStatus='ready'}
 catch{syncStatus='offline'}
 if(activeRoute==='cards'&&deck?.index===0&&!deck.touched&&deck.status==='idle'&&!deck.practice&&!deck.items[0]?.sentence){deck=null;render()}
 else if(activeRoute!=='write'&&activeRoute!=='cards'&&(activeRoute!=='tutor'||!chat.length&&!chatDraft))render();
}
window.addEventListener('hashchange',render);document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();if(!modal.open)searchDialog()}});render();loadLibrary();
