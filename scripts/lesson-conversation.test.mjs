import test from 'node:test';
import assert from 'node:assert/strict';
import {starter} from '../web/notes.js';
import {bank,byId} from '../web/task-bank.js';
import {displayedChoices} from '../web/ecg-tasks.js';
import {conversationTask} from '../web/lesson-conversation.js';
import {tutorTurn,explainTask,typedQuizChoice,questionFor} from '../web/coaching.js';
import {reply} from '../web/tutor.js';

const calcium=starter.filter(l=>l.id==='calcium-qt');
function ask(history,text,lessons=calcium){
  const result=tutorTurn(text,lessons,history);
  history.push({role:'user',paragraphs:[text]},result);
  return result;
}
test('informal confusion in a saved calcium quiz gives a walkthrough, then accepts a typed choice',()=>{
  const history=[],q=ask(history,'Quiz me');
  assert.equal(q.testId,'calcium-qt-0');
  // Older versions left a dead end in the transcript when a learner asked for help.
  history.push({role:'user',paragraphs:['idk wt ts is gng']},{paragraphs:['No match'],refs:[]});
  const help=ask(history,'idk wt ts is gng');
  assert.equal(help.helpMode,'walkthrough');
  assert.match(help.paragraphs.join(' '),/ST segment/);
  assert.match(help.paragraphs.join(' '),/free calcium/);
  assert.doesNotMatch(help.paragraphs.join(' '),/best answer|couldn’t find/);
  assert.match(ask(history,'what does ionized calcium mean?').paragraphs[0],/free calcium/);
  assert.match(ask(history,'why not B?').paragraphs.join(' '),/shorten ST/);
  const restored=JSON.parse(JSON.stringify(history));
  const {quiz,t}=conversationTask(restored,calcium);
  assert.equal(quiz.testId,q.testId);
  assert.equal(quiz.chosen,undefined);
  quiz.chosen=typedQuizChoice('I think it’s A',t);
  assert.equal(quiz.chosen,t.correct);
  restored.push(explainTask(t,quiz.chosen,calcium[0]));
  assert.equal(conversationTask(restored,calcium).quiz,null);
  assert.match(ask(restored,'why?').paragraphs.join(' '),/Low ionized calcium/);
});
test('questions, requests for a clue, and reveals never count as submissions',()=>{
  const h=[],q=ask(h,'Quiz me'),t=byId.get(q.testId);
  for(const term of ['idk','wym','what is this asking?', 'I don’t get it','im lost','im confused','what does this mean','explain like I’m 5','explain this in simple terms','help','???','break it down','Explain simply','walk me through it','what is ST?','what is QT','explain option C','why isn’t it A?','why not B','Hint','show answer','explain choices']){
    assert.equal(typedQuizChoice(term,t),null,term);
    const result=tutorTurn(term,calcium,[q]);
    assert.equal(result.aboutTask,q.testId,term);
    assert.equal(result.refs[0].section,0,term);
    assert.equal(conversationTask([q,result],calcium).quiz,q);
  }
  for(const term of ['A or B','B?','should I pick B','can it be A','it might be C'])assert.equal(typedQuizChoice(term,t),null,term);
  assert.equal(ask(h,'Hint').paragraphs[0],t.hint);
  ask(h,'explain simply');
  assert.match(ask(h,'still confused').paragraphs.join(' '),/best answer is A/);
  assert.equal(q.chosen,undefined);
  const fresh=questionFor(calcium[0],0);
  assert.equal(tutorTurn('idk',calcium,[...h,fresh]).helpMode,'walkthrough');
});
test('related questions and tentative guesses keep the same quiz open',()=>{
  const h=[],q=ask(h,'Quiz me'),t=byId.get(q.testId);
  for(const prompt of ['what does high calcium do?', 'what exactly do u mean by ST', 'what is an ECG?', 'how do I solve this?', 'wait what', 'is it A?', 'what is wrong with B?', 'C?']){
    assert.equal(typedQuizChoice(prompt,t),null);
    assert(ask(h,prompt).refs.length,prompt);
    assert.equal(conversationTask(h,calcium).quiz,q,prompt);
  }
  assert.equal(q.chosen,undefined);
  assert.equal(ask(h,'Show answer').paragraphs[1],t.why);
});
test('asking for the solution to a lesson recall check returns that check’s answer',()=>{
  const h=[],check=ask(h,'I’m lost');
  assert(check.challenge);
  assert.equal(ask(h,'show answer').paragraphs[0],check.challenge);
});
test('every question keeps its own lesson source and explains the actual option order',()=>{
  for(const t of bank){
    const l=starter.find(x=>x.id===t.lesson);
    const q={testId:t.id,paragraphs:[t.prompt],refs:[{lesson:l.id,section:t.section}]};
    const help=tutorTurn('I don’t understand this question',[l],[q]);
    assert.equal(help.aboutTask,t.id);
    assert(help.paragraphs.includes(t.hint));
    assert(help.refs.every(r=>starter.find(x=>x.id===r.lesson)?.sections[r.section]?.title===r.title));
    const order=displayedChoices(t);
    for(const [i,c] of order.entries()){
      const letter='ABC'[i];
      const why=tutorTurn('Why not '+letter+'?',starter,[q,help]);
      assert.equal(why.paragraphs[1],c===t.correct?t.why:t.distractors[t.choices.indexOf(c)-1],t.id);
      assert.equal(typedQuizChoice('I choose '+letter,t),c);
      assert.equal(conversationTask([q,help,why],starter).quiz,q);
    }
    const revealed=tutorTurn('Show answer',[l],[q,help]);
    assert(revealed.paragraphs[0].includes('ABC'[order.indexOf(t.correct)]+' · '+t.correct));
    assert.equal(q.chosen,undefined);
  }
});
test('another lesson or worked example moves the conversation on',()=>{
  const h=[],q=ask(h,'Quiz me');
  assert.equal(conversationTask(h,starter.filter(l=>l.id==='grid')),null);
  const worked=ask(h,'Give me a worked example');
  assert.equal(conversationTask(h,calcium),null);
  assert(ask(h,'more').paragraphs.includes(calcium[0].depth.worked));
  assert(reply('more',calcium,worked.refs).paragraphs.includes(calcium[0].depth.worked));
  assert.equal(ask(h,'what is an anion gap?',starter).refs[0].lesson,'anion-gap');
  assert.equal(conversationTask(h,starter),null);
  assert.equal(ask(h,'I’m lost',starter).refs[0].lesson,'anion-gap');
  for(const text of ['what dose do I take for chest pain?','treat my ECG','What is malaria?','how to diagnose a newborn?']){
    assert.deepEqual(tutorTurn(text,calcium,[q]).refs,[],text);
  }
});
