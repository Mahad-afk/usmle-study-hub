import {readFile,writeFile,cp,mkdir,readdir,rm} from 'node:fs/promises';
import {join,extname} from 'node:path';
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.svg':'image/svg+xml'};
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
await rm('dist',{recursive:true,force:true});
await mkdir('dist/server',{recursive:true});
await cp('.openai','dist/.openai',{recursive:true});
await cp('drizzle','dist/drizzle',{recursive:true});
const src=await readFile('worker/index.js','utf8');
await writeFile('dist/server/index.js','const assets='+JSON.stringify(assets)+';\n'+src);
console.log('Built '+Object.keys(assets).length+' assets, shared lesson API, and schema.');
