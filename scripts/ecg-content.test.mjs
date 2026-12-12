import test from 'node:test';
import assert from 'node:assert/strict';
import {starter,cardsFor} from '../web/notes.js';
import {reply} from '../web/tutor.js';
import {tables} from '../web/ecg-reading.js';

test('the course has unique IDs, section citations from independent publishers, and supported tables',()=>{
  assert.equal(new Set(starter.map(l=>l.module)).size,8);
  assert.equal(new Set(starter.map(l=>l.id)).size,27);
  assert.equal(starter.flatMap(l=>l.sections).length,82);
  const cards=cardsFor(starter);
  assert.equal(new Set(cards.map(c=>c.id)).size,cards.length);
  for(const l of starter){
    for(const s of l.sections){
      assert(s.cards.length>0 && s.body.trim().length>0);
      const domains=new Set(s.sources.map(([label,href])=>{
        assert(label && href.startsWith('https://'));
        return new URL(href).hostname.replace(/^www\./,'');
      }));
      assert(domains.size>=2,l.title+' / '+s.title);
    }
    const t=tables[l.id];if(t)assert(t.rows.every(row=>row.length===t.columns.length));
  }
});

test('worked values agree with independent time, gain, rate and QT calculations',()=>{
  const sections=id=>starter.find(l=>l.id===id).sections;
  function result(section,pattern,value,unit){
    const answer=section.cards.find(([question])=>pattern.test(question))?.[1];
    assert(answer?.includes(String(value)+' '+unit),answer);
  }
  result(sections('grid')[1],/5 mm deflection/,5/10,'mV');
  result(sections('grid')[2],/50 mm\/s/,1000/50,'ms');
  result(sections('grid')[2],/four small boxes/,4*1000/25,'ms');
  result(sections('rhythm')[1],/^Four large/,60/(4*5/25),'beats/min');
  result(sections('rhythm')[1],/^Five large/,60/(5*5/25),'beats/min');
  result(sections('rhythm')[2],/12 QRS/,60*12/10,'beats/min');
  result(sections('intervals')[0],/four small/,4*1000/25,'ms');
  result(sections('intervals')[1],/3.5 small/,3.5*1000/25,'ms');
  result(sections('intervals')[2],/0.81/,Math.round(1000*.36/Math.sqrt(.81)),'ms');
  for(const [ratio,,rate] of tables['atrial-rhythms'].rows)assert.equal(rate,(300/Number(ratio.split(':')[0]))+' beats/min');
});

test('natural phrasing retrieves the intended section, including ambiguity and exclusions',()=>{
  const examples=[
    ['What is a normal PR interval?','intervals',0],
    ['Where is V4 placed?','twelve-leads',2],
    ['Which leads are inferior?','twelve-leads',1],
    ['What is Bazett’s formula?','intervals',2],
    ['What does lead II tell me about left axis deviation?','qrs-axis',2],
    ['Where is the normal QRS axis in adults?','qrs-axis',2],
    ['How does respiration affect sinus rhythm?','sinus-rhythm',2],
    ['What is AFib?','atrial-rhythms',0],
    ['What is atrial flutter?','atrial-rhythms',1],
    ['Is a 2:1 block Mobitz II?','av-block',2],
  ];
  for(const [q,l,i] of examples){
    const answer=reply(q,starter);assert.deepEqual(answer.refs.map(r=>[r.lesson,r.section]),[[l,i]],q);
  }
  assert.deepEqual(reply('How do I tell Mobitz I and Mobitz II apart?',starter).refs.map(x=>x.section),[1,2]);
  assert.deepEqual(reply('What is the first-line treatment for atrial fibrillation?',starter).refs,[]);
  assert.deepEqual(reply('What is the normal PR interval in a newborn?',starter).refs,[]);
  // Fixed 2:1 AV block is indeterminate; do not teach a subtype from that pattern alone.
  assert.match(reply('Is a 2:1 block Mobitz II?',starter).paragraphs.join(' '),/does not show enough/);
  // A different numerical problem must not inherit a prewritten example's result.
  const changedExample=reply('Using Bazett, what is QTc when QT is 0.36 s and RR is 0.49 s?',starter);
  assert.equal(changedExample.paragraphs[0],'Related passage from the lesson:');
});
