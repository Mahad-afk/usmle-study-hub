import {readFile,writeFile,cp,mkdir,readdir,rm} from 'node:fs/promises';
import {join,extname} from 'node:path';
import {starter,cardsFor} from '../web/notes.js';
import {byId,bank} from '../web/task-bank.js';
import {teachingStrip,stripProblem} from '../web/strip-lab.js';
const types={'.pdf':'application/pdf','.png':'image/png','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.svg':'image/svg+xml'};
const assets={};
async function walk(dir=''){
  for(const entry of await readdir(join('web',dir),{withFileTypes:true})){
    const name=join(dir,entry.name);
    if(entry.isDirectory()){await walk(name);continue}
    const type=types[extname(name)];if(!type)throw Error('Unserved file type '+name);
    assets['/'+name]=[type,(await readFile(join('web',name))).toString('base64')];
  }
}
await walk();
// Render the first challenge into the HTML so the tracing appears before JS loads.
const challenge=byId.get('rhythm-1'),sample=stripProblem('rate',0);
if(challenge.correct!==sample.value+' beats/min')throw Error('Rate challenge and strip disagree');
const escapeAttr=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const options=challenge.choices.map((choice,i)=>({choice,why:i?challenge.distractors[i-1]:challenge.why}))
 .sort((a,b)=>parseInt(a.choice)-parseInt(b.choice))
 .map(({choice,why})=>'<button type="button" aria-pressed="false" data-correct="'+(choice===challenge.correct?'yes':'no')+'" data-why="'+escapeAttr(why)+'">'+escapeAttr(choice)+'</button>').join('');
const page=Buffer.from(assets['/start.html'][1],'base64').toString('utf8')
 .replace('<!--STRIP-->',teachingStrip(sample)).replace('<!--OPTIONS-->',options)
 .replace('__LESSONS__',starter.length).replace('__CARDS__',cardsFor(starter).length).replace('__QUESTIONS__',bank.length);
assets['/start.html'][1]=Buffer.from(page).toString('base64');
await rm('dist',{recursive:true,force:true});
await mkdir('dist/server',{recursive:true});
await cp('.openai','dist/.openai',{recursive:true});
await cp('drizzle','dist/drizzle',{recursive:true});
const src=await readFile('worker/index.js','utf8');
await writeFile('dist/server/index.js','const assets='+JSON.stringify(assets)+';\n'+src);
console.log('Built '+Object.keys(assets).length+' assets, shared lesson API, and schema.');
