import {reply,closestSection} from './tutor.js';
import {bank} from './task-bank.js';
import {displayedChoices} from './ecg-tasks.js';
import {contextualHelp,chatWording} from './lesson-conversation.js';

export const labs=[
 {id:'gap',name:'Serum anion gap',lesson:'anion-gap',section:0,fields:[['Sodium (mEq/L)',140],['Chloride (mEq/L)',104],['Bicarbonate (mEq/L)',24]],solve:([na,cl,bi])=>['Exclude potassium for this convention. Add chloride and bicarbonate.',cl+' + '+bi+' = '+num(cl+bi)+' mEq/L.',na+' − '+num(cl+bi)+' = '+num(na-cl-bi)+' mEq/L. Compare the gap with the laboratory’s reference interval.']},
 {id:'winter',name:'Winter’s formula',lesson:'acid-base-compensation',section:0,fields:[['Bicarbonate (mEq/L)',12]],solve:([bi])=>{const center=1.5*bi+8;return ['For a primary metabolic acidosis, estimate the expected PaCO₂.', '1.5 × '+bi+' + 8 = '+num(center)+' mmHg.', 'Allow ±2 mmHg. The expected range is '+num(center-2)+'–'+num(center+2)+' mmHg.']}},
 {id:'ventilation',name:'Alveolar ventilation',lesson:'alveolar-ventilation',section:1,fields:[['Tidal volume (mL)',500],['Physiologic dead space per breath (mL)',150],['Respiratory rate (breaths/min)',12]],solve:([vt,vd,rr])=>['Subtract dead space from each breath.',vt+' − '+vd+' = '+num(vt-vd)+' mL per breath.',num(vt-vd)+' × '+rr+' = '+num((vt-vd)*rr)+' mL/min, or '+num((vt-vd)*rr/1000)+' L/min.']},
 {id:'rate',name:'Regular ECG rate',lesson:'rhythm',section:1,fields:[['Large squares between R peaks',4],['Paper speed (mm/s)',25]],solve:([boxes,speed])=>{const rr=boxes*5/speed;return ['For a regular rhythm, each large square spans 5 mm horizontally.',boxes+' × 5 ÷ '+speed+' = '+num(rr)+' seconds per R–R interval.','60 ÷ '+num(rr)+' ≈ '+num(60/rr)+' beats/min.']}},
 {id:'qtc',name:'Bazett QTc',lesson:'intervals',section:2,fields:[['Measured QT (ms)',360],['R–R interval (seconds)',0.81]],solve:([qt,rr])=>['Express QT and RR in seconds before applying Bazett’s formula.',num(qt/1000)+' ÷ √'+rr+' ≈ '+num(qt/1000/Math.sqrt(rr))+' seconds.','QTc ≈ '+Math.round(qt/Math.sqrt(rr))+' ms. Bazett’s correction is rate dependent.']}
];
const num=n=>String(Number(n.toFixed(3)));
export function solveLab(lab,raw){
  const values=raw.map(v=>typeof v==='string'&&v.trim()===''?NaN:Number(v));
  if(values.length!==lab.fields.length||values.some((v,i)=>!Number.isFinite(v)||v<0||(v===0&&!(lab.id==='ventilation'&&i===1))))return {error:'Enter a valid value for each field in the units shown.'};
  if(lab.id==='ventilation'&&values[1]>values[0])return {error:'Dead space per breath must be at most the tidal volume.'};
  return {steps:lab.solve(values)};
}
function mathReply(text,lessons){
  const norm=text.toLowerCase().replace(/₃/g,'3').replace(/₂/g,'2').replace(/⁻/g,'');
  const labsInScope=labs.filter(l=>lessons.some(x=>x.id===l.lesson));
  const val=(label,unit='')=>{
    const re=new RegExp('\\b(?:'+label+')\\s*(?:(?:is|of)\\s*|[=:]\\s*)?(\\d+(?:\\.\\d+)?)'+unit+'(?![\\d.])','i');
    const matches=[...norm.matchAll(new RegExp(re.source,'gi'))];return matches.length===1?Number(matches[0][1]):null;
  };
  let lab,values;
  if(/anion gap/.test(norm)&&!/(albumin|corrected|potassium|delta|urine|urinary|mmol\/dl|mg\/dl)/.test(norm)){
    lab=labsInScope.find(l=>l.id==='gap');
    values=[val('sodium|na'),val('chloride|cl'),val('bicarbonate|hco3')];
  }else if(/bazett/.test(norm)){
    lab=labsInScope.find(l=>l.id==='qtc');
    const ms=val('qt','\\s*(?:ms|milliseconds?)\\b'),s=val('qt','\\s*(?:s|seconds?)\\b'),rs=val('r[–-]?r','\\s*(?:s|seconds?)\\b'),rm=val('r[–-]?r','\\s*(?:ms|milliseconds?)\\b');
    values=[ms??(s===null?null:s*1000),rs??(rm===null?null:rm/1000)];
  }
  if(!lab||!values||values.some(v=>v===null))return null;
  const result=solveLab(lab,values);if(result.error)return null;
  return {paragraphs:result.steps,refs:[{lesson:lab.lesson,section:lab.section,title:lab.name}]};
}
const ref=(l,section)=>({lesson:l.id,section,title:section==='depth'?'Worked example · '+l.title:l.sections[section].title});
export function questionFor(lesson,section,history=[]){
  const tasks=bank.filter(t=>t.lesson===lesson.id&&!t.capstone);
  if(!tasks.length)return null;
  const count=id=>history.filter(m=>m.testId===id||m.discussedId===id).length;
  const ordered=tasks.slice().sort((a,b)=>count(a.id)-count(b.id)||Number(b.section===section)-Number(a.section===section));
  const t=ordered[0];
  return {paragraphs:[t.prompt],refs:[ref(lesson,t.section)],testId:t.id};
}
export function explainTask(t,choice,lesson){
  const answered=t.choices.includes(choice),correct=choice===t.correct;
  const paragraphs=[answered?(correct?'Correct. '+t.correct+'.':'The best answer is '+t.correct+'.'):'The best answer is '+t.correct+'.',t.why];
  const wrong=t.choices.indexOf(choice)-1;
  if(wrong>=0&&t.distractors?.[wrong])paragraphs.push('About your choice · '+t.distractors[wrong]);
  return {paragraphs,refs:[ref(lesson,t.section)],discussedId:t.id};
}
export function openDiscussion(history,t,choice,lesson){
  const key=JSON.stringify([t.id,choice||'']);
  if(history.some(m=>m.discussionKey===key))return false;
  history.push({role:'user',paragraphs:['Help me understand this task. '+t.prompt]},{
    ...explainTask(t,choice,lesson),discussedId:t.id,discussionKey:key
  });
  return true;
}
export function tutorTurn(question,lessons,history=[],recentId=''){
  const text=question.trim().replace(/^(?:can|could|would) you\s+|^please\s+/i,'');
  const last=history.filter(m=>m.role!=='user'&&m.refs?.length).at(-1)?.refs||[];
  const help=contextualHelp(text,lessons,history,recentId);
  if(help)return help;
  // Only solve explicitly labeled classroom figures; free-form clinical cases go through scoped retrieval.
  if(!/\b(my|patient|child|infant|treat\w*|diagnos\w*|dose|dosage)\b/i.test(text)){
    const math=mathReply(text,lessons);if(math)return math;
  }
  const isQuiz=/^(?:quiz me|test me|another question|give me (?:a |another )(?:quiz|practice question))\b/i.test(text);
  const isWorked=/^(?:(?:give|show|walk|take) me (?:through )?(?:an? )?)?(?:a |an )?(?:worked |step.by.step )?example\b/i.test(text)||/^(?:show the reasoning|walk me through it|explain (?:that|it) step by step)$/i.test(text);
  const isPit=/^(?:common (?:pitfall|mistake)|what (?:is|are) (?:a |the )?common (?:mistake|pitfall)s?|where (?:do|might) students go wrong)/i.test(text);
  const isSimpler=/^(?:why|how so|tell me more|simpler|explain (?:it|that|this) simply|teach me(?: this)?(?: lesson)?|break (?:this|it|that) down)[?!. ]*$/i.test(text);
  if(!isQuiz&&!isWorked&&!isPit&&!isSimpler){
    const result=reply(question,lessons,last);
    if(result.refs.length)return result;
    const cleaned=chatWording(text).replace(/^i dont (?:get|know|understand) (?:what )?/,'');
    return cleaned&&cleaned!==text.toLowerCase()?reply(cleaned,lessons,last):result;
  }
  const extract=text.match(/\b(?:about|on|of|for|with)\s+(.+?)[?!.]*$/i);
  const topic=extract?closestSection(extract[1],lessons):null;
  if(extract&&!topic)return {paragraphs:['Which lesson covers that topic? Choose it under Search within, or enter a more specific term.'],refs:[]};
  const lesson=topic?.l||lessons.find(l=>l.id===last[0]?.lesson)||lessons.find(l=>l.id===recentId)||lessons[0];
  if(!lesson)return {paragraphs:['Choose a lesson first.'],refs:[]};
  const section=topic?.i??(Number.isInteger(last[0]?.section)&&last[0].lesson===lesson.id?last[0].section:0);
  if(isQuiz){const q=questionFor(lesson,section,history);if(q)return q}
  if(isSimpler&&/^(why|how so|tell me more)[?!. ]*$/i.test(text)&&last.length&&Number.isInteger(last[0].section)){
    const s=lesson.sections[section];return {paragraphs:[s.body],refs:[ref(lesson,section)]};
  }
  if(lesson.depth&&(isWorked||isPit||isSimpler)){
    const d=lesson.depth;
    if(isWorked)return {paragraphs:[d.question],challenge:d.worked,refs:[ref(lesson,'depth')],challengeLabel:'Show worked solution'};
    return {paragraphs:[isPit?d.pitfall:d.reasoning],refs:[ref(lesson,'depth')]};
  }
  const s=lesson.sections[section];
  return {paragraphs:[isQuiz&&s.cards[0]?s.cards[0][0]:s.body],refs:[ref(lesson,section)],challenge:isQuiz?s.cards[0]?.[1]:undefined};
}
export function typedQuizChoice(text,t){
  if(!t)return null;
  const choices=displayedChoices(t);
  const label=chatWording(text).match(/^(?:i (?:think|choose|pick|guess) |ill (?:pick|go with) )?(?:(?:it|my answer|the answer) is |its )?(?:option |choice )?([abc])[).!]?$/);
  return label?choices[label[1].toUpperCase().charCodeAt(0)-65]:choices.find(c=>c.toLowerCase()===text.trim().toLowerCase())||null;
}
