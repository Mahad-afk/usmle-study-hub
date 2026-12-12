// Drawing coordinates are paper millimeters × 4. The bold grid repeats every 5 mm.
const variants={
 rate:[[25,4],[50,6],[25,5],[50,8],[25,3],[50,10],[25,6],[50,5]],
 pr:[[25,4],[50,10],[25,3],[50,8],[25,6],[50,6],[25,5],[50,12]]
};
export function stripProblem(mode,index){
  const [speed,boxes]=variants[mode][index%variants[mode].length];
  const rate=mode==='rate';
  return {mode,speed,boxes,value:rate?60*speed/(5*boxes):1000*boxes/speed,unit:rate?'beats/min':'ms',tolerance:rate?1:2};
}
export function teachingStrip(p){
  const rate=p.mode==='rate',interval=rate?p.boxes*20:280,duration=rate?16:p.boxes*4;
  const margin=rate?37:152;
  const width=rate?Math.max(390,interval*2+margin*2):400,height=100,baseline=63;
  const q=rate?margin:margin+duration;
  const beats=[];
  for(let r=q;r<width-23;r+=interval){
    const start=r-duration;
    beats.push([start,baseline],[start+3,baseline-3],[start+6,baseline],[r,baseline],[r+1,baseline+2],[r+3,baseline-25],[r+5,baseline+7],[r+8,baseline],[r+11,baseline],[r+17,baseline-6],[r+23,baseline]);
    if(!rate)break;
  }
  const trace='M0 '+baseline+' '+beats.map(([x,y])=>'L'+x+' '+y).join(' ')+' L'+width+' '+baseline;
  const a=rate?margin+3:margin,b=rate?a+interval:q;
  const markers='<path d="M'+a+' 32 V24 H'+b+' V32" fill="none" stroke="#814d71"/>';
  const label=(x,txt,anchor)=>'<text x="'+x+'" y="17" text-anchor="'+anchor+'" font-size="11" fill="#54384d">'+txt+'</text>';
  const labels=rate?label((a+b)/2,'R to R','middle'):label(a-4,'P onset','end')+label(b+4,'QRS onset','start');
  const alt=rate?'Regular lead II teaching strip with '+p.boxes+' large squares between successive R peaks.':'Teaching beat with '+p.boxes+' small squares between P onset and QRS onset.';
  return '<figure class="task-strip"><svg viewBox="0 0 '+width+' '+height+'" role="img" aria-label="'+alt+'"><defs><pattern id="lab-small" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0H0V4" fill="none" stroke="#efcbd1" stroke-width=".6"/></pattern><pattern id="lab-bold" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#lab-small)"/><path d="M20 0H0V20" fill="none" stroke="#d391a1" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="#fff8f6"/><rect width="100%" height="100%" fill="url(#lab-bold)"/><path d="'+trace+'" fill="none" stroke="#4e2a40" stroke-width="1.5" stroke-linejoin="round"/>'+markers+labels+'</svg><figcaption>Lead II schematic · '+p.speed+' mm/s · each small square is 1 mm</figcaption></figure>';
}
export function renderStripLab({main,state,save,esc,heading,footer},nav){
 const lab=state.stripLab,mode=lab.mode==='pr'?'pr':'rate',idx=lab.index||0,p=stripProblem(mode,idx),rated=Number.isFinite(lab.answer);
 const rate=mode==='rate',ok=rated&&Math.abs(lab.answer-p.value)<=p.tolerance;
 const explanation=rate?p.boxes+' large squares × 5 mm ÷ '+p.speed+' mm/s = '+Number((5*p.boxes/p.speed).toFixed(3))+' s per beat. Rate = 60 ÷ R–R in seconds.':p.boxes+' small squares × 1 mm ÷ '+p.speed+' mm/s × 1,000 = '+p.value+' ms.';
 main.innerHTML=heading('Rhythm strip lab')+'<div class="practice-wrap">'+nav+'<div class="review-toolbar"><label class="cap" for="strip-mode">Measurement</label><select id="strip-mode"><option value="rate" '+(rate?'selected':'')+'>Ventricular rate</option><option value="pr" '+(!rate?'selected':'')+'>PR interval</option></select></div><article class="practice-case"><h2>'+(rate?'Estimate the rate between the marked R peaks.':'Measure the marked PR interval.')+'</h2>'+teachingStrip(p)+'<details class="study-hint"><summary>Show a hint</summary><p>'+(rate?'Count large squares from one R peak to the next. Convert their width to seconds at the printed speed, then divide 60 by that interval.':'Count small squares between the marked onsets. Divide the distance by the printed speed and convert seconds to milliseconds.')+'</p></details><form class="lab-form" id="strip-answer"><label>Your estimate ('+p.unit+')<input class="input" name="estimate" type="number" min="0.01" step="any" required '+(rated?'value="'+esc(lab.answer)+'"':'')+'></label><button class="btn" type="submit">Check measurement</button></form>'+(rated?'<div class="task-feedback" role="status"><strong>'+(ok?'Correct':'Compare your measurement')+' · '+Math.round(p.value)+' '+p.unit+'</strong><p>'+explanation+'</p><a class="source-link" href="'+(rate?'#lesson/rhythm/1':'#lesson/intervals/0')+'">Read the measurement method</a></div>':'')+'<div class="tools task-controls"><button class="btn light" id="next-strip">Next strip</button></div></article></div>'+footer();
 const update=()=>{save();renderStripLab({main,state,save,esc,heading,footer},nav)};
 main.querySelector('#strip-mode').onchange=e=>{lab.mode=e.target.value;lab.index=0;delete lab.answer;update()};
 main.querySelector('#next-strip').onclick=()=>{lab.index=idx+1;delete lab.answer;update()};
 main.querySelector('#strip-answer').onsubmit=e=>{e.preventDefault();const n=e.target.elements.estimate.valueAsNumber;if(!Number.isFinite(n)||n<=0)return;lab.answer=n;update()};
}
