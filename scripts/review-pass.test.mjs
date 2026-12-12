import test from 'node:test';
import assert from 'node:assert/strict';
import {createPass,moveCard,rateCurrent,remainingCards} from '../web/review-pass.js';
const cards=['a','b','c'].map(id=>({id}));

test('navigation works before reveal, keeps skipped cards due, and stops at either boundary',()=>{
  const pass=createPass('scope',cards),reviews={};
  assert.equal(moveCard(pass,-1),false);
  assert.equal(rateCurrent(pass,'good',reviews),false);
  moveCard(pass,1);pass.flipped=true;assert(rateCurrent(pass,'easy',reviews,10));
  assert.equal(pass.index,2);assert.equal(pass.flipped,false);
  moveCard(pass,1);assert.equal(moveCard(pass,1),false);
  assert.deepEqual(remainingCards(pass).map(c=>c.id),['a','c']);
  assert(moveCard(pass,-1));assert.equal(pass.items[pass.index].id,'c');
  assert.deepEqual(Object.keys(reviews),['b']);
});
test('returning to a rated card corrects the rating without applying a second scheduling interval',()=>{
  const p=createPass('',cards),r={};p.flipped=true;rateCurrent(p,'good',r,100);
  const due=r.a.due;moveCard(p,-1);p.flipped=true;rateCurrent(p,'good',r,300);
  assert.equal(r.a.due,due);assert.equal(p.ratings.size,1);
  moveCard(p,-1);p.flipped=true;rateCurrent(p,'hard',r,700);
  assert.equal(r.a.due,100+86400000);assert.equal(p.ratings.get('a').grade,'hard');
});
test('finishing an unrated pass can start a pass of just the remaining cards, while free practice leaves scheduling alone',()=>{
  const r={},p=createPass('',cards);p.flipped=true;rateCurrent(p,'again',r,10);
  moveCard(p,1);moveCard(p,1);
  const remainder=createPass('',remainingCards(p));
  for(const c of remainder.items){assert.equal(c.id,remainder.items[remainder.index].id);remainder.flipped=true;rateCurrent(remainder,'good',r,100)}
  assert.equal(remainingCards(remainder).length,0);assert.equal(Object.keys(r).length,3);
  const free=createPass('',cards,true);const snapshot=structuredClone(r);
  for(const c of cards){free.flipped=true;assert.equal(rateCurrent(free,'good',r),false);assert(moveCard(free,1))}
  assert.deepEqual(r,snapshot);assert.equal(free.ratings.size,0);assert.equal(free.index,3);
});
