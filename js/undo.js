export class Timeline {
  constructor(limit=50){this.limit=limit;this.past=[];this.future=[];}
  record(tasks){this.past.push(structuredClone(tasks));if(this.past.length>this.limit)this.past.shift();this.future=[];}
  clear(){this.past=[];this.future=[];}
  step(direction,current,apply){const from=direction==='undo'?this.past:this.future,to=direction==='undo'?this.future:this.past;if(!from.length)return false;const snapshot=structuredClone(current);if(!apply(structuredClone(from.at(-1))))return false;from.pop();to.push(snapshot);return true;}
}
