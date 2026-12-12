import {renderStripLab} from './strip-lab.js';
import {books} from './books.js';
import {displayedChoices,stripFigure} from './ecg-tasks.js';
import {bank,sectionTasks,allCases,byId} from './task-bank.js';
import {recordAnswer,reopenTask,lastAnswer,mistakesFor,makeQuiz,finishQuiz} from './study-progress.js';

export function shelf(esc){
  return '<details class="book-shelf"><summary>ECG bookshelf · '+books.length+' books</summary><div class="book-list">'+books.map(b=>'<div><a target="_blank" rel="noopener noreferrer" href="'+esc(b.url)+'">'+esc(b.title)+'</a><small>'+esc(b.chapter)+'</small><p>'+esc(b.usage)+'</p></div>').join('')+'</div></details>';
}
function practiceNav(active,state){
  const labels=[['tasks','Practice by topic'],['quiz','Mixed quiz'],['strip-lab','Strip lab'],['mistakes','Mistake notebook · '+mistakesFor(state,bank).length]];
  return '<nav class="study-tabs" aria-label="Practice modes">'+labels.map(([p,n])=>'<a href="#'+p+'" '+(p===active?'aria-current="page"':'')+'>'+n+'</a>').join('')+'</nav>';
}
function choiceButtons(t,pick,marked,esc){
  return '<div class="task-choices">'+displayedChoices(t).map((v,i)=>{
    const style=marked?(v===t.correct?' correct':v===pick?' missed':''):(v===pick?' selected':'');
    return '<button type="button" class="task-choice'+style+'" data-choice="'+i+'" '+(marked?'disabled':'aria-pressed="'+(v===pick)+'"')+'><b>'+String.fromCharCode(65+i)+'</b><span>'+esc(v)+'</span></button>';
  }).join('')+'</div>';
}
export function errorReason(t,choice){
  const i=t.choices.indexOf(choice)-1;
  return i>=0?t.distractors?.[i]||'':'';
}
function feedback(t,pick,esc,href){
  const right=pick===t.correct,reason=errorReason(t,pick);
  return '<div class="task-feedback" role="status"><strong>'+(right?'Correct':'Correct answer · '+esc(t.correct))+'</strong><p>'+esc(t.why)+'</p>'+(reason?'<p><b>Your choice · '+esc(pick)+'</b><br>'+esc(reason)+'</p>':'')+'<div class="source-actions"><a class="source-link" href="'+href('lesson',t.lesson,t.section)+'">Read the source note</a><a class="source-link" href="'+href('tutor',t.lesson,'task',t.id)+'">Discuss with tutor</a></div></div>';
}
function strip(t){return t.strip?stripFigure(t.strip):''}
export function renderTasks(ctx){
  const {main,lessons,scope,requested,state,save,esc,href,option,heading,footer}=ctx;
  const ordered=lessons.flatMap(l=>sectionTasks.filter(t=>t.lesson===l.id));
  const items=scope==='cases'?allCases:scope?ordered.filter(t=>t.lesson===scope):[...ordered,...allCases];
  if(!items.length){location.hash='#tasks';return}
  const first=items.findIndex(t=>lastAnswer(state,t)!==t.correct);
  const explicit=items.findIndex(t=>t.id===requested),idx=explicit>=0?explicit:Math.max(0,first),t=items[idx],l=lessons.find(l=>l.id===t.lesson);
  const pick=state.tasks[t.id],answered=t.choices.includes(pick);
  const correct=items.filter(t=>lastAnswer(state,t)===t.correct).length;
  const dest=id=>href('tasks',scope||'all',id);
  main.innerHTML=heading('Practice tasks')+'<div class="practice-wrap">'+practiceNav('tasks',state)+'<div class="review-toolbar"><label class="cap" for="task-scope">Task set</label><select id="task-scope">'+option('','All topics',scope)+option('cases','Integrated cases',scope)+lessons.filter(l=>sectionTasks.some(t=>t.lesson===l.id)).map(l=>option(l.id,l.title,scope)).join('')+'</select></div><div class="task-progress"><span>'+correct+' of '+items.length+' correct</span><span>Task '+(idx+1)+' / '+items.length+'</span></div><div class="progress-track"><b style="width:'+100*correct/items.length+'%"></b></div><article class="practice-case"><div class="cap">'+esc(t.capstone?'Integrated case':l.title)+'</div><h2>'+esc(t.prompt)+'</h2>'+strip(t)+(t.hint&&!answered?'<details class="study-hint"><summary>Show a hint</summary><p>'+esc(t.hint)+'</p></details>':'')+choiceButtons(t,pick,answered,esc)+(answered?feedback(t,pick,esc,href):'')+'</article><div class="tools task-controls">'+(idx?'<a class="btn light" href="'+dest(items[idx-1].id)+'">Previous</a>':'')+(answered?'<button class="btn light" id="task-retry">Try again</button>':'')+(idx+1<items.length?'<a class="btn" href="'+dest(items[idx+1].id)+'">Next task</a>':first>=0?'<a class="btn" href="'+dest(items[first].id)+'">Return to unfinished</a>':'<a class="btn" href="#quiz">Take a mixed quiz</a>')+'</div>'+(correct===items.length?'<p class="task-feedback">Set complete. You answered every task correctly.</p>':'')+'</div>'+footer();
  main.querySelector('#task-scope').onchange=e=>location.hash=href('tasks',...(e.target.value?[e.target.value]:[]));
  const redraw=()=>renderTasks({...ctx,requested:t.id});
  main.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{if(answered)return;recordAnswer(state,t,displayedChoices(t)[Number(b.dataset.choice)]);save();redraw()});
  main.querySelector('#task-retry')?.addEventListener('click',()=>{reopenTask(state,t);save();redraw()});
}
export function renderMistakes(ctx){
  const {main,state,lessons,esc,href,heading,footer,save}=ctx;
  const missed=mistakesFor(state,bank);
  const rows=missed.map(t=>'<article class="study-row"><div class="cap">'+esc(lessons.find(l=>l.id===t.lesson).title)+'</div><h3>'+esc(t.prompt)+'</h3><p>Your last choice · '+esc(lastAnswer(state,t))+'</p><div class="source-actions"><button class="btn soft" data-retry="'+esc(t.id)+'">Retry question</button><a class="text-btn" href="'+href('tutor',t.lesson,'task',t.id)+'">Discuss with tutor</a></div></article>').join('');
  main.innerHTML=heading('Mistake notebook')+'<div class="practice-wrap">'+practiceNav('mistakes',state)+(rows||'<div class="practice-case"><h2>No questions to retry</h2><p>Missed questions from tasks and mixed quizzes appear here until you answer them correctly.</p><a class="btn" href="#tasks">Open practice tasks</a></div>')+'</div>'+footer();
  main.querySelectorAll('[data-retry]').forEach(b=>b.onclick=()=>{const t=byId.get(b.dataset.retry);reopenTask(state,t);save();location.hash=href('tasks',t.capstone?'cases':t.lesson,t.id)});
}
export function renderQuiz(ctx){
  const {main,state,esc,href,heading,footer,save}=ctx;
  let q=state.quiz;
  if(q&&(!Array.isArray(q.ids)||!q.ids.length||q.ids.some(id=>!byId.has(id))||!q.picks)){state.quiz=q=null}
  const frame=body=>{main.innerHTML=heading('Mixed quiz')+'<div class="practice-wrap">'+practiceNav('quiz',state)+body+'</div>'+footer()};
  function start(){state.quiz=makeQuiz(state,bank);save();renderQuiz(ctx)}
  if(!q){
    frame('<article class="practice-case"><h2>Five questions across topics</h2><p>Choose an answer for each question. You can go back and change it before you see your score. Missed concepts get priority in future sets.</p><button class="btn" id="start-quiz">Start five-question quiz</button></article>');
    main.querySelector('#start-quiz').onclick=start;return;
  }
  if(q.finished){
    const score=q.ids.filter(id=>q.picks[id]===byId.get(id).correct).length;
    frame('<article class="practice-case"><div class="cap">Quiz results</div><h2>'+score+' of '+q.ids.length+' correct</h2><div class="source-actions"><a class="btn" href="#mistakes">Review mistakes</a><button class="btn light" id="new-quiz">Start a new quiz</button></div></article>'+q.ids.map((id,i)=>{const t=byId.get(id);return '<details class="study-row"><summary>Question '+(i+1)+' · '+(q.picks[id]===t.correct?'Correct':'Missed')+'</summary><h3>'+esc(t.prompt)+'</h3>'+feedback(t,q.picks[id],esc,href)+'</details>'}).join(''));
    main.querySelector('#new-quiz').onclick=start;return;
  }
  const idx=Math.max(0,Math.min(q.ids.length-1,q.index||0)),t=byId.get(q.ids[idx]),pick=q.picks[t.id],last=idx===q.ids.length-1;
  const answered=q.ids.filter(id=>byId.get(id).choices.includes(q.picks[id])).length;
  frame('<div class="task-progress"><span>Question '+(idx+1)+' of '+q.ids.length+'</span><span>'+answered+' answered</span></div><article class="practice-case"><h2>'+esc(t.prompt)+'</h2>'+strip(t)+choiceButtons(t,pick,false,esc)+'</article><div class="tools task-controls"><button class="btn light" id="quiz-prev" '+(idx===0?'disabled':'')+'>Previous</button><button class="btn" id="quiz-next" '+(!pick?'disabled':'')+'>'+(last?'Finish and see score':'Next question')+'</button></div><p class="review-context">This quiz resumes on this device.</p>');
  const update=()=>{save();renderQuiz(ctx)};
  main.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{q.picks[t.id]=displayedChoices(t)[Number(b.dataset.choice)];update()});
  main.querySelector('#quiz-prev').onclick=()=>{if(idx>0){q.index=idx-1;update()}};
  main.querySelector('#quiz-next').onclick=()=>{if(!pick)return;if(last){if(!finishQuiz(state,byId))q.index=q.ids.findIndex(id=>!q.picks[id])}else q.index=idx+1;update()};
}

export function renderStrip(ctx){renderStripLab(ctx,practiceNav('strip-lab',ctx.state))}
