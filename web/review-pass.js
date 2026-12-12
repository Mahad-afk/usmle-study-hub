import {nextRating} from './adaptive-cards.js';

export function createPass(scope,items,practice=false){
  return {scope,items,practice,index:0,flipped:false,touched:false,ratings:new Map(),status:'idle',next:[]};
}
export function moveCard(pass,step){
  const target=pass.index+step;
  if(target<0||target>pass.items.length)return false;
  pass.index=target;
  pass.flipped=false;
  pass.touched=true;
  return true;
}
export function remainingCards(pass){
  return pass.items.filter(card=>!pass.ratings.has(card.id));
}
export function rateCurrent(pass,grade,reviews,now=Date.now()){
  const card=pass.items[pass.index];
  if(!card||pass.practice||!pass.flipped)return false;
  // Changing a rating after going back is a correction to the same review.
  const first=pass.ratings.get(card.id);
  const previous=first?first.previous:reviews[card.id];
  const at=first?first.at:now;
  reviews[card.id]=nextRating(previous,grade,at);
  pass.ratings.set(card.id,{previous,at,grade});
  return moveCard(pass,1);
}
