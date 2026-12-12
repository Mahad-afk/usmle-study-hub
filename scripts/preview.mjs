import {createServer} from 'node:http';
import {mkdirSync} from 'node:fs';
import {localDB} from './local-db.mjs';
import './build.mjs';
const {default:worker}=await import('../dist/server/index.js');
mkdirSync('.pulse-preview',{recursive:true});
const DB=localDB('.pulse-preview/data.sqlite');
const portArg=process.argv.indexOf('--port');
const port=Number(process.env.PORT || (portArg>=0?process.argv[portArg+1]:4173));
createServer(async(req,res)=>{
 try {
  const origin='http://'+req.headers.host;
  const headers=new Headers();
  for(const [k,v] of Object.entries(req.headers))if(typeof v==='string')headers.set(k,v);
  headers.set('oai-authenticated-user-id','local-preview-author');
  const chunks=[];for await(const b of req)chunks.push(b);
  const body=chunks.length?Buffer.concat(chunks):undefined;
  const rr=await worker.fetch(new Request(new URL(req.url,origin),{method:req.method,headers,body}),{DB});
  res.writeHead(rr.status,Object.fromEntries(rr.headers));res.end(Buffer.from(await rr.arrayBuffer()));
 }catch{res.writeHead(500);res.end('Preview error')}
}).listen(port,'0.0.0.0',()=>console.log('USMLE Study Hub preview ready on '+port));
