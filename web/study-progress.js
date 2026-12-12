export function recordAnswer(state,task,choice){
  if(!task.choices.includes(choice))return false;
  const old=state.attempts[task.id],previous=state.tasks[task.id];
  const first=old?old.first:(task.choices.includes(previous)?null:choice);
  state.attempts[task.id]={first,last:choice,count:(old?.count??(task.choices.includes(previous)?1:0))+1};
  state.tasks[task.id]=choice;
  return true;
}
export function reopenTask(state,t){
 const old=state.tasks[t.id];
 if(!state.attempts[t.id]&&t.choices.includes(old))state.attempts[t.id]={first:null,last:old,count:1};
 delete state.tasks[t.id];
}
export function lastAnswer(state,t){return state.tasks[t.id]??state.attempts[t.id]?.last}
export function mistakesFor(state,tasks){
  return tasks.filter(t=>t.choices.includes(lastAnswer(state,t))&&lastAnswer(state,t)!==t.correct);
}
export function makeQuiz(state,tasks,random=Math.random){
  const prior=new Set(state.quiz?.ids||[]);
  const rows=tasks.map(t=>{
    const last=lastAnswer(state,t);
    return {t,priority:last&&last!==t.correct?0:last?2:1,prior:prior.has(t.id)?1:0,random:random()};
  }).sort((a,b)=>a.priority-b.priority||a.prior-b.prior||a.random-b.random);
  const ids=[],lessons=new Set();
  for(const priority of [0,1,2]){
    const group=rows.filter(r=>r.priority===priority);
    for(const row of group){
      if(ids.length===5)break;
      if(!lessons.has(row.t.lesson)){ids.push(row.t.id);lessons.add(row.t.lesson)}
    }
    for(const row of group){if(ids.length===5)break;if(!ids.includes(row.t.id))ids.push(row.t.id)}
  }
  return {ids,picks:{},index:0,finished:false};
}
export function finishQuiz(state,byId){
  const q=state.quiz;
  if(!q||q.finished||!q.ids.length||!q.ids.every(id=>byId.get(id)?.choices.includes(q.picks[id])))return false;
  for(const id of q.ids)recordAnswer(state,byId.get(id),q.picks[id]);
  q.finished=true;return true;
}
