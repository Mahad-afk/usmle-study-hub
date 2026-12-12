import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
export function localDB(filename=':memory:') {
 const db=new DatabaseSync(filename);
 if(!db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='shared_lessons'").get())db.exec(readFileSync(new URL('../drizzle/0000_shared_lessons.sql',import.meta.url),'utf8'));
 if(!db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='university_pilots'").get())db.exec(readFileSync(new URL('../drizzle/0001_university_pilots.sql',import.meta.url),'utf8'));
 const statement=(sql,args=[])=>({
   bind:(...values)=>statement(sql,values),
   all:async()=>({results:db.prepare(sql).all(...args)}),
   first:async()=>db.prepare(sql).get(...args),
   run:async()=>({meta:db.prepare(sql).run(...args)})
 });
 return {prepare:statement,close:()=>db.close()};
}
