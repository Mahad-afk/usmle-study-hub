import {starter} from './notes.js';
import {tasks,capstones} from './ecg-tasks.js';
import {legacyFeedback} from './legacy-feedback.js';
import {systemCases} from './system-cases.js';
const expanded=starter.flatMap(l=>l.sections.flatMap((s,section)=>{
  if(!s.task)return [];
  return [{...s.task,id:l.id+'-'+section,lesson:l.id,section,correct:s.task.choices[0]}];
}));
export const sectionTasks=[...tasks.map(t=>({...t,...legacyFeedback[t.id]})),...expanded];
export const allCases=[...capstones.map(t=>({...t,...legacyFeedback[t.id]})),...systemCases];
export const bank=[...sectionTasks,...allCases];
export const byId=new Map(bank.map(t=>[t.id,t]));
