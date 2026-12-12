const json = (body, status = 200) => Response.json(body, {
  status, headers: {'cache-control':'private, no-store', 'x-content-type-options':'nosniff'}
});
function checkText(value, limit) {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= limit;
}
function validateLesson(raw) {
  if (!raw || !checkText(raw.module,90) || !checkText(raw.title,100) ||
      !Array.isArray(raw.sections) || raw.sections.length < 1 || raw.sections.length > 100) return null;
  const sections = [];
  for (const s of raw.sections) {
    if (!s || !checkText(s.title,200) || !checkText(s.body,100000) || !Array.isArray(s.cards) || s.cards.length>300) return null;
    if (!s.cards.every(c=>Array.isArray(c) && c.length===2 && checkText(c[0],12000) && checkText(c[1],100000))) return null;
    sections.push({title:s.title.trim(),body:s.body.trim(),cards:s.cards.map(c=>c.map(x=>x.trim()))});
  }
  return {module:raw.module.trim(),title:raw.title.trim(),kind:'custom',caption:'Shared lesson',sections};
}
async function shared(request,env,path) {
  const visitor = request.headers.get('oai-authenticated-user-id');
  if (request.method === 'GET' && path === '/api/lessons') {
    const data = await env.DB.prepare('SELECT id, owner_id, payload, revision FROM shared_lessons ORDER BY updated_at DESC').all();
    return json({canPublish:!!visitor,lessons:data.results.map(r=>({...JSON.parse(r.payload),id:r.id,revision:r.revision,editable:!!visitor&&visitor===r.owner_id}))});
  }
  if (request.method !== 'PUT') return json({error:'Route unavailable.'},404);
  if (!visitor) return json({error:'Sign in to publish a lesson.'},401);
  const match=/^\/api\/lessons\/(local-[a-f0-9-]{36})$/.exec(path);
  if (!match) return json({error:'Invalid lesson ID.'},400);
  // Publication is an explicit, same-origin action protected by the Site's identity boundary.
  if(request.headers.get('origin')!==new URL(request.url).origin || !request.headers.get('content-type')?.startsWith('application/json')) return json({error:'Invalid publishing request.'},403);
  if(Number(request.headers.get('content-length')||0)>250000)return json({error:'Split this lesson into smaller parts.'},413);
  const text=await request.text();if(text.length>250000)return json({error:'Split this lesson into smaller parts.'},413);
  let input;try{input=JSON.parse(text)}catch{return json({error:'Invalid lesson document.'},400)}
  const lesson=validateLesson(input?.lesson),rev=input?.revision,id=match[1];
  if(!lesson || !Number.isSafeInteger(rev) || rev<0)return json({error:'Check lesson size, section names, and cards.'},400);
  const payload=JSON.stringify(lesson),now=Date.now();
  const result=rev===0
    ? await env.DB.prepare('INSERT INTO shared_lessons(id,owner_id,payload,updated_at) VALUES(?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(id,visitor,payload,now).run()
    : await env.DB.prepare('UPDATE shared_lessons SET payload=?, updated_at=?, revision=revision+1 WHERE id=? AND owner_id=? AND revision=?').bind(payload,now,id,visitor,rev).run();
  if(result.meta.changes===1)return json({id,revision:rev+1,editable:true,...lesson},rev===0?201:200);
  const prior=await env.DB.prepare('SELECT owner_id,payload,revision FROM shared_lessons WHERE id=?').bind(id).first();
  if(prior && prior.owner_id!==visitor)return json({error:'Only the author can update this lesson.'},403);
  if(prior && prior.payload===payload)return json({id,revision:prior.revision,editable:true,...lesson});
  return json({error:'The shared version changed. Your local draft is safe. Reopen the latest shared version before updating it.'},409);
}
export default {
  async fetch(request,env) {
    const path=new URL(request.url).pathname;
    if(path.startsWith('/api/')) {
      try{return await shared(request,env,path)}catch{return json({error:'The shared library is temporarily unavailable.'},503)}
    }
    if(request.method!=='GET' && request.method!=='HEAD')return new Response('Method unavailable',{status:405});
    const item=assets[path==='/'?'/index.html':path];
    if(!item)return new Response('Page unavailable',{status:404});
    const [type,data]=item;
    const bytes=request.method==='HEAD'?null:Uint8Array.from(atob(data),c=>c.charCodeAt(0));
    return new Response(bytes,{headers:{'content-type':type,'cache-control':'no-cache','x-content-type-options':'nosniff','referrer-policy':'same-origin'}});
  }
};
