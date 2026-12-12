const get=id=>document.getElementById(id);
const answers=[...document.querySelectorAll('.answers button')];
for(const btn of answers)btn.addEventListener('click',()=>{
  for(const other of answers){
    delete other.dataset.grade;
    other.setAttribute('aria-pressed',String(btn===other));
  }
  const correct=btn.dataset.correct==='yes';
  btn.dataset.grade=correct?'right':'wrong';
  const link=document.createElement('a');
  link.href=correct?'/#strip-lab':'/#lesson/rhythm/1';
  link.textContent=correct?'Try another strip':'See the method';
  get('reason').replaceChildren((correct?'Correct. ':'Try again. ')+btn.dataset.why+' ',link);
});
get('share').onclick=async()=>{
  const url=location.origin+'/start?via=classmate';
  try{await navigator.clipboard.writeText(url);get('shared').textContent='Copied!'}
  catch{get('shared').textContent=url}
};
const form=get('inquiry'),receipt=get('receipt'),send=form.querySelector('button'),cancel=get('withdraw');
const storageKey='study-hub-pilot-receipt';
let token;
try{token=localStorage.getItem(storageKey)}catch{}
function showReceipt(saved){
  form.hidden=saved;
  receipt.hidden=!saved;
}
if(token)showReceipt(true);
async function post(path,data){
  const res=await fetch('/api/pilots'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)});
  const body=await res.json();
  if(!res.ok||!body.ok)throw new Error();
}
form.onsubmit=async e=>{
  e.preventDefault();
  if(send.disabled)return;
  send.disabled=true;
  get('result').textContent='Saving your request…';
  try{
    const data=Object.fromEntries(new FormData(form));
    token ||= crypto.randomUUID();
    const via=new URLSearchParams(location.search).get('via');
    await post('',{...data,consent:form.elements.consent.checked,via,token});
    try{localStorage.setItem(storageKey,token)}catch{}
    form.reset();
    get('result').textContent='';
    showReceipt(true);
    receipt.querySelector('p').textContent='Your inquiry is saved for email follow-up. No payment has been made.';
    cancel.focus();
  }catch{get('result').textContent='We couldn’t confirm the request. Check the fields and try again.'}
  finally{send.disabled=false}
};
cancel.onclick=async()=>{
  cancel.disabled=true;
  try{
    await post('/withdraw',{token});
    try{localStorage.removeItem(storageKey)}catch{}
    token=null;
    showReceipt(false);
    get('result').textContent='Your request has been withdrawn and the contact details removed.';
    form.elements.institution.focus();
  }catch{receipt.querySelector('p').textContent='Withdrawal could not be confirmed. Please try again.'}
  finally{cancel.disabled=false}
};
