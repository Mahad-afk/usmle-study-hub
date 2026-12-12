import assert from 'node:assert/strict';
import test from 'node:test';
import {starter,ecgCore,cardsFor,subject} from '../web/notes.js';
import {sectionTasks,allCases,bank,byId} from '../web/task-bank.js';
import {displayedChoices} from '../web/ecg-tasks.js';
import {mistakesFor,makeQuiz,finishQuiz,recordAnswer,reopenTask,lastAnswer} from '../web/study-progress.js';
import {tutorTurn,typedQuizChoice,explainTask,openDiscussion,labs,solveLab} from '../web/coaching.js';
import {stripProblem,teachingStrip} from '../web/strip-lab.js';
const state=()=>({tasks:{},attempts:{},quiz:null});
test('each topic has a worked case, resolved references, original prompts and individual explanations for both distractors',()=>{
 assert.equal(starter.length,27);assert.equal(cardsFor(ecgCore).length,123);assert.equal(cardsFor(starter).length,183);
 assert.deepEqual([...new Set(starter.map(subject))],['Cardiovascular','Renal','Respiratory']);
 for(const l of starter){assert(l.depth.reasoning.length>50&&l.depth.worked.length>50&&l.depth.question.length>18&&l.depth.pitfall.length>30,l.id);assert(l.depth.sources.length&&l.depth.sources.every(x=>new URL(x[1]).protocol==='https:'))}
 assert.equal(bank.length,89);assert.equal(byId.size,89);assert.equal(new Set(bank.map(t=>t.prompt)).size,89);
 for(const t of bank){assert(starter.find(l=>l.id===t.lesson)?.sections[t.section]);assert(t.hint.length>15,t.id);assert.equal(t.distractors.length,2);assert(t.distractors.every(x=>x.length>24));assert.notEqual(t.distractors[0],t.distractors[1])}
 assert.equal(sectionTasks.length,82);assert.equal(allCases.length,7);
});
test('student can resume a mixed quiz, change a choice, grade exactly once, and repair a mistake',()=>{
 const s=state();s.quiz=makeQuiz(s,bank,()=>.5);assert.equal(s.quiz.ids.length,5);assert.equal(new Set(s.quiz.ids.map(id=>byId.get(id).lesson)).size,5);
 assert.equal(finishQuiz(s,byId),false);assert.deepEqual(s.tasks,{});
 const items=s.quiz.ids.map(id=>byId.get(id));
 items.forEach(t=>s.quiz.picks[t.id]=t.choices[1]);s.quiz.index=4;
 items.slice(1).forEach(t=>s.quiz.picks[t.id]=t.correct);
 const resume=JSON.parse(JSON.stringify(s));assert.equal(resume.quiz.index,4);assert(finishQuiz(resume,byId));assert.equal(finishQuiz(resume,byId),false);
 const [missed]=items;assert.deepEqual(mistakesFor(resume,bank).map(t=>t.id),[missed.id]);assert(makeQuiz(resume,bank).ids.includes(missed.id));
 assert.equal(resume.attempts[missed.id].count,1);reopenTask(resume,missed);assert.equal(lastAnswer(resume,missed),missed.choices[1]);
 assert(recordAnswer(resume,missed,missed.correct));assert.equal(mistakesFor(resume,bank).length,0);assert.equal(resume.attempts[missed.id].first,missed.choices[1]);
});
test('legacy answers appear in the notebook and current answers win after retry',()=>{
 const s=state(),t=bank[0];s.tasks[t.id]=t.choices[1];assert.equal(mistakesFor(s,bank)[0],t);
 reopenTask(s,t);assert.equal(mistakesFor(s,bank)[0],t);recordAnswer(s,t,t.correct);assert.equal(s.attempts[t.id].count,2);assert.equal(s.attempts[t.id].first,null);assert.equal(mistakesFor(s,bank).length,0);
});
test('lesson tutor walks through a case, offers distinct questions, scores letters or choice text, and links to the exact passage',()=>{
 for(const l of starter){
   const set=[l],worked=tutorTurn('Can you walk me through an example?',set);assert.equal(worked.challenge,l.depth.worked,l.id);assert.equal(worked.refs[0].section,'depth');
   assert.equal(tutorTurn('Common pitfall',set).paragraphs[0],l.depth.pitfall);
   const q=tutorTurn('Quiz me',set),item=byId.get(q.testId);assert.equal(item.lesson,l.id);
   const opts=displayedChoices(item);assert.equal(typedQuizChoice('option B',item),opts[1]);assert.equal(typedQuizChoice(opts[0],item),opts[0]);assert.equal(typedQuizChoice('teach me',item),null);
   const missed=explainTask(item,item.choices[2],l);assert(missed.paragraphs.join(' ').includes(item.distractors[1]));assert.equal(missed.refs[0].section,item.section);
   assert.notEqual(tutorTurn('Another question',set,[q,missed]).testId,q.testId);
 }
});
test('a learner can switch subjects in global chat and the tutor states when a topic is outside its notes',()=>{
 for(const [text,id] of [['What is an anion gap?','anion-gap'],['Give me a worked example on spirometry','spirometry'],['What is the mechanism of ST depression in a posterior infarct?','extended-leads'],['What does a low ratio on spirometry mean?','spirometry']]){
   assert.equal(tutorTurn(text,starter).refs[0]?.lesson,id,text);
 }
 assert.equal(tutorTurn('What does a low ratio on spirometry mean?',starter).refs[0].section,1);
 assert.equal(tutorTurn('What dose do I take for chest pain?',starter).refs.length,0);
 assert.equal(tutorTurn('Quiz me on calculus derivatives',starter).refs.length,0);
});
test('calculation lab uses the student’s inputs, handles missing or inconsistent units and gives reproducible results',()=>{
 const lab=id=>labs.find(l=>l.id===id);
 for(const [id,values,answer] of [['gap',[140,104,24],'12 mEq/L'],['winter',[10],'21–25 mmHg'],['ventilation',[500,150,12],'4.2 L/min'],['rate',[4,50],'150 beats/min'],['qtc',[360,.49],'514 ms']]){
   assert(solveLab(lab(id),values).steps.join(' ').includes(answer),id);
   assert(starter.find(l=>l.id===lab(id).lesson).sections[lab(id).section]);
 }
 assert(solveLab(lab('gap'),['',12,28]).error);assert(solveLab(lab('ventilation'),[100,200,15]).error);
 const varying=tutorTurn('Using Bazett, what is QTc when QT is 360 ms and RR is 490 ms?',starter);
 assert(varying.paragraphs.join(' ').includes('514 ms'));
 assert(tutorTurn('Calculate the anion gap for Na 140, Cl 102 and HCO3 12',starter).paragraphs.join(' ').includes('26 mEq/L'));
 assert(!tutorTurn('QTc with Bazett QT 360 and RR 490',starter).paragraphs.join(' ').includes('514 ms'));
});
test('all strip variants match the paper calibration and use the given answer tolerance',()=>{
 for(const mode of ['rate','pr'])for(let i=0;i<8;i++){const p=stripProblem(mode,i);
   assert.equal(p.value,mode==='rate'?60/(5*p.boxes/p.speed):1000*(p.boxes/p.speed));
   assert(teachingStrip(p).includes(p.speed+' mm/s'));assert(teachingStrip(p).includes(p.boxes+(mode==='rate'?' large squares':' small squares')));
 }
});

test('reloading a task discussion preserves the conversation and the next quiz asks a fresh question',()=>{
 const t=byId.get('anion-gap-0'),l=starter.find(l=>l.id===t.lesson),history=[];
 assert(openDiscussion(history,t,t.choices[1],l));const restored=JSON.parse(JSON.stringify(history));
 assert.equal(openDiscussion(restored,t,t.choices[1],l),false);assert.equal(restored.length,2);
 assert.notEqual(tutorTurn('Quiz me',[l],restored).testId,t.id);
 assert(openDiscussion(restored,t,t.correct,l));
});
