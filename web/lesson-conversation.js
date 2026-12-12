// Conversation state is derived from the visible, saved thread, including older transcripts.
import {byId} from './task-bank.js';
import {displayedChoices} from './ecg-tasks.js';
import {starter} from './notes.js';

const vocabulary=[
 ['ionized calcium','calcium-qt',2,/\b(?:ioni[sz]ed|free|active) calcium\b/i,'Ionized calcium means the free calcium in the blood. It’s the part that can act directly on heart cells.'],
 ['ST segment','calcium-qt',0,/\bst(?: segment)?\b/i,'The ST segment is the gap from the end of the big spike (QRS) to the start of the T wave.'],
 ['QT interval','waveform',3,/\bqt(?: interval)?\b/i,'The QT interval starts at the beginning of the QRS and ends at the end of the T wave. It includes the time the ventricles take to activate and recover.'],
 ['QRS complex','waveform',1,/\bqrs(?: complex)?\b/i,'The QRS is the sharp part of the tracing that shows electrical activation of the ventricles, the two lower chambers of the heart.'],
 ['T wave','waveform',2,/\bt[ -]wave\b/i,'The T wave shows the ventricles recovering electrically after they activate.'],
 ['P wave','waveform',0,/\bp[ -]wave\b/i,'The P wave shows electrical activation of the atria, the two upper chambers of the heart.'],
 ['PR interval','intervals',0,/\bpr interval\b/i,'The PR interval runs from the beginning of the P wave to the beginning of the QRS. Measure between their starts.'],
 ['repolarization','waveform',2,/\brepolari[sz]ation\b/i,'Repolarization means electrical recovery. On an ECG, ventricular recovery gives rise to the T wave.'],
 ['albumin','calcium-qt',2,/\balbumin\b/i,'Albumin is a blood protein. Some calcium travels bound to it. If albumin falls, total calcium can fall even when free calcium stays the same.'],
 ['anion gap','anion-gap',0,/\banion gap\b/i,'The anion gap is a difference you calculate from an electrolyte panel. Using the formula that omits potassium, add chloride and bicarbonate, then subtract their sum from sodium.'],
 ['dead space','alveolar-ventilation',1,/\bdead[ -]space\b/i,'Dead space is the part of each breath that does not take part in gas exchange. Some air stays in the conducting airways, and some reaches alveoli that exchange little or no gas with blood.'],
 ['tidal volume','alveolar-ventilation',0,/\btidal volume\b/i,'Tidal volume is the volume of air moved in one ordinary breath. Multiplying it by breaths per minute gives minute ventilation.'],
 ['FEV1','spirometry',0,/\bfev1\b/i,'FEV₁ is the volume of air someone can blow out in the first second of a forced exhalation.'],
 ['ECG','waveform',0,/\b(?:ecg|ekg|electrocardiogram)\b/i,'An ECG, or electrocardiogram, is a tracing of the heart’s electrical activity. The waves show when different parts of the heart activate and recover.'],
 ['FVC','spirometry',0,/\bfvc\b/i,'FVC is the total volume blown out during a full forced exhalation after a full breath in.']
];
export function chatWording(input){
 return input.normalize('NFKC').toLowerCase().replace(/[’']/g,'')
   .replace(/\b(?:idk|ion know)\b/g,'i dont know')
   .replace(/\b(?:wdym|wym)\b/g,'what do you mean')
   .replace(/\b(?:wt|wat|wut|wht|wtf)\b/g,'what')
   .replace(/\bts\b/g,'this').replace(/\bu\b/g,'you')
   .replace(/\bwhat r\b/g,'what are').replace(/\bwhats\b/g,'what is')
   .replace(/\b(?:pls|plz|gng|gang|bruh|bro|tbh|rn|rly|rlly|exactly)\b/g,' ')
   .replace(/\s+/g,' ').trim();
}
export function conversationTask(history,lessons){
 // Walk past help turns, including older replies with no sources. A different
 // question, worked example or topic ends the previous answer opportunity.
 let focus,linkedId,walked=false;
 for(let i=history.length-1;i>=0;i--){
   const m=history[i];
   if(m.role==='user')continue;
   if(m.testId||m.discussedId){
     const t=byId.get(m.testId||m.discussedId),l=lessons.find(x=>x.id===t?.lesson);
     if(!t||!l||(linkedId&&linkedId!==t.id))return null;
     if(focus&&focus!==t.lesson)return null;
     return {t,l,walked,quiz:m.testId&&!m.chosen?m:null,chosen:m.chosen};
   }
   if(m.aboutTask){
     if(linkedId&&linkedId!==m.aboutTask)return null;
     linkedId=m.aboutTask;
     if(m.helpMode==='walkthrough')walked=true;
   }
   const first=m.refs?.[0];
   if(!first)continue;
   if(first.section==='depth'||(focus&&focus!==first.lesson))return null;
   focus=first.lesson;
 }
 return null;
}
function generalRequest(text){
 // Match requests about “this” without sweeping unrelated subjects into a quiz.
 const q=text.replace(/[^a-z0-9 ]+/g,' ').replace(/\b(?:please|literally|really|just|even|totally|wait|completely|the heck|the hell|tf|man)\b/g,' ').replace(/\s+/g,' ').trim();
 if(/^\?+$/.test(text))return true;
 if(/^(?:why|more|how so|how come|eli5|simpler|huh|what|what about that|tell me more|show the reasoning|start (?:from scratch|over)|how did you get (?:it|that)|what do you mean|what is going on)$/.test(q))return true;
 const words=q.split(' ');
 return words.every(w=>supportWords.has(w))&&/\b(dont|cant|no idea|no clue|confus\w*|stuck|lost|help|mean|means|explain|understand|basics|scratch|simpler|simply|sense|happening|going on|walk|break|eli5|huh|why|again|more|what is (?:this|that|it)|what am i|what does|what are|what the|asking|solve|how do|how to|how can)\b/.test(q);
}
const supportWords=new Set(('i im am me my we you u can cant could would do did does dont no not have get got so talking understand understanding know knowing confused confusing confusion stuck lost still at all anything nothing idea clue help need some with about for on in this that it these those is are was were what why how to the a an and of explain explanation mean means meant says saying question asking asked answer answering options concept basics basic simpler simply simple words terms english again from start beginning scratch slowly take walk talk through break down give more tell makes making make sense here happening going on kind never learned before like five 5 eli5 huh wait supposed figure out step by work solve shit longer shorter').split(' '));
const supportLead=/^(?:(?:please|can you|could you|would you)\s+)*(?:(?:i (?:dont (?:know|understand|get)|am confused (?:by|about))|im confused (?:by|about)|explain|define|what (?:is|are|does)|what do you mean by)\s+)+/;
function glossaryTerm(text){
 const cleaned=text.replace(supportLead,'').replace(/^(?:what (?:an? |the )?|an? |the )/,'').replace(/(?:\s+(?:is|means?|mean here|stands? for|in simple (?:words|terms)|here))*[?.! ]*$/,'').trim();
 return vocabulary.find(([, , ,pattern])=>{const m=cleaned.match(pattern);return m&&m[0]===cleaned});
}
function sectionRef(lesson,section){
 return {lesson:lesson.id,section,title:section==='depth'?'Worked example · '+lesson.title:lesson.sections[section].title};
}
function termRef(term){const l=starter.find(x=>x.id===term[1]);return sectionRef(l,term[2])}
function relatedDefinitions(t){
 const text=(t.prompt+' '+t.choices.join(' ')).normalize('NFKC');
 return vocabulary.filter(x=>x[3].test(text)).slice(0,2);
}
function choiceIndex(text){
 if(/^[abc]\?+$/.test(text))return 'abc'.indexOf(text[0]);
 const m=text.replace(/^(?:tell me |please )/,'').match(/^(?:(?:why|how come)\s+(?:(?:is|isnt|was|wasnt|not|wouldnt|would|it|the answer|we choose|cant it be)\s+)*|(?:explain|what (?:is wrong with|is|about|does)|is it|could it be|is)\s+)(?:(?:option|choice|answer)\s+)?([abc])(?:\s+(?:right|wrong|mean|correct|incorrect|instead|the answer|work|fit))*[?!. ]*$/);
 return m?'abc'.indexOf(m[1]):-1;
}
const clinical=/\b(?:chest pain|dose|dosage|medicat\w*|treat\w*|diagnos\w*|my (?:ecg|ekg|symptoms?|results?|heart)|for my (?:child|baby))\b/i;
export function contextualHelp(question,lessons,history,recentId){
 const text=chatWording(question);
 if(clinical.test(text))return null;
 const context=conversationTask(history,lessons);
 const previous=history.findLast(m=>m.role!=='user'&&m.refs?.length);
 const last=previous?.refs[0];
 const lesson=lessons.find(l=>l.id===last?.lesson)||(lessons.length===1?lessons[0]:lessons.find(l=>l.id===recentId));
 const term=glossaryTerm(text);
 if(term){
   const mentioned=context&&term[3].test([context.t.prompt,...context.t.choices,context.l.sections[context.t.section].body].join(' ').normalize('NFKC'));
   const inLesson=lesson?.sections.some(s=>term[3].test(s.body.normalize('NFKC')));
   const inScope=lessons.some(l=>l.id===term[1])||mentioned||inLesson;
   const related=context&&(mentioned||inLesson);
   if(inScope){
     const refs=[termRef(term)];
     if(related&&(term[1]!==context.l.id||term[2]!==context.t.section))refs.unshift(sectionRef(context.l,context.t.section));
     return {paragraphs:[term[4]],refs,...(related?{aboutTask:context.t.id}:{})};
   }
 }
 const hint=/^(?:(?:please |can you |give me |show me |another |a |small |one )*hint)(?: please)?[?.! ]*$/.test(text);
 const reveal=/^(?:i give up|answer|(?:please |just |can you )*(?:show|tell|give)(?: me)? (?:the |this )?(?:correct )?answer|what is the (?:right |correct )?answer|which (?:one|option|answer) is (?:right|correct))[?.! ]*$/.test(text);
 const choices=/^(?:explain|compare|walk me through) (?:the |these )?(?:choices|options|answers)[?.! ]*$/.test(text);
 const idx=choiceIndex(text),general=generalRequest(text);
 if(context&&(hint||reveal||choices||idx>=0||general)){
   const {t,l,quiz,walked,chosen}=context,refs=[sectionRef(l,t.section)],order=displayedChoices(t);
   const describe=choice=>choice===t.correct?t.why:t.distractors[t.choices.indexOf(choice)-1];
   const best='The best answer is '+String.fromCharCode(65+order.indexOf(t.correct))+' · '+t.correct;
   let paragraphs,helpMode='follow-up';
   if(idx>=0)paragraphs=['Option '+String.fromCharCode(65+idx)+' says “'+order[idx]+'”.',describe(order[idx])];
   else if(choices)paragraphs=order.map((c,i)=>String.fromCharCode(65+i)+'. '+c+' — '+describe(c));
   else if(reveal)paragraphs=[best,t.why];
   else if(hint)paragraphs=[t.hint];
   else if(!quiz||walked){
     paragraphs=[best,t.why];
     if(chosen&&chosen!==t.correct&&t.choices.includes(chosen))paragraphs.push(describe(chosen));
     else if(walked)paragraphs.push(...t.distractors);
   }else{
     helpMode='walkthrough';
     const definitions=relatedDefinitions(t);
     const intro=definitions.map(d=>d[4]);
     if(!intro.length)intro.push(l.sections[t.section].body.split(/(?<=[.!?])\s+/)[0]);
     paragraphs=[...new Set([...intro,t.hint])];
     for(const d of definitions){
       const r=termRef(d);
       if(!refs.some(x=>x.lesson===r.lesson&&x.section===r.section))refs.push(r);
     }
   }
   return {paragraphs,refs,aboutTask:t.id,helpMode};
 }
 if(!general&&!hint&&!reveal&&!choices)return null;
 if(!lesson)return {paragraphs:['What are you looking at? Pick a lesson under “Search within” or type the term you want to unpack.'],refs:[]};
 if(reveal&&previous?.challenge)return {paragraphs:[previous.challenge],refs:[last]};
 if(last?.section==='depth'&&lesson.depth){
   return {paragraphs:[lesson.depth.question,lesson.depth.worked],refs:[sectionRef(lesson,'depth')]};
 }
 const section=Number.isInteger(last?.section)&&lesson.sections[last.section]?last.section:0;
 const s=lesson.sections[section],c=s.cards[0];
 if(previous?.challenge&&c&&previous.challenge===c[1]){
   return {paragraphs:[c[1],s.body],refs:[sectionRef(lesson,section)]};
 }
 return {paragraphs:[s.body,...(c?['Quick check: '+c[0]]:[])],refs:[sectionRef(lesson,section)],...(c?{challenge:c[1]}:{})};
}
