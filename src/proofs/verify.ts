import {z} from 'zod';
import {parse,canonical,entail,print,type Region} from '../profiles/alpha/index.js';
const nat=z.number().int().nonnegative(), path=z.array(nat);
const target={region:path,index:nat}, source={sourceRegion:path,sourceIndex:nat};
const Step=z.discriminatedUnion('rule',[
 z.object({rule:z.literal('erase'),...target}).strict(),
 z.object({rule:z.literal('insert'),...target,expression:z.string()}).strict(),
 z.object({rule:z.literal('double-cut'),...target}).strict(),
 z.object({rule:z.literal('double-cut-intro'),...target,count:nat}).strict(),
 z.object({rule:z.literal('iterate'),...target,...source}).strict(),
 z.object({rule:z.literal('deiterate'),...target,...source}).strict()
]);
export const Certificate=z.object({premises:z.array(z.string()),conclusion:z.string(),steps:z.array(Step)}).strict();
function at(root:Region,p:number[]):Region{let r=root;for(const i of p){const x=r[i];if(!Array.isArray(x))throw Error('Invalid region path');r=x;}return r;}
function item(r:Region,i:number){if(i>=r.length)throw Error('Invalid item index');return r[i];}
const caps={stateChars:16_384,traceUnits:262_144,depth:64};
type Splice={region:Region,index:number,remove:number,add:Region};

// Measure print's exact length against both budgets. Preview the splice by
// reference: no rewritten tree, copied subtree or trace string is needed.
function measure(root:Region,limits:typeof caps,remaining:number,edit?:Splice){
 let chars=0;
 function charge(n:number){
  chars+=n;
  if(chars>limits.stateChars)throw Error('Verifier state budget exceeded');
  if(chars+1>remaining)throw Error('Verifier trace budget exceeded');
 }
 function visit(r:Region,depth:number){
  if(depth>limits.depth)throw Error('Verifier depth budget exceeded');
  let first=true;
  function entry(x:Region[number]){
   charge((first?0:1)+(typeof x==='string'?x.length:2));first=false;
   if(Array.isArray(x))visit(x,depth+1);
  }
  if(edit&&r===edit.region){
   for(let i=0;i<edit.index;i++)entry(r[i]);
   for(const x of edit.add)entry(x);
   for(let i=edit.index+edit.remove;i<r.length;i++)entry(r[i]);
  }else for(const x of r)entry(x);
 }
 charge(0);visit(root,0);return chars;
}
export function verify(input:unknown,overrides:Partial<typeof caps>={}){
 const limits={...caps,...overrides};
 for(const k of Object.keys(caps) as (keyof typeof caps)[]){
  if(!Number.isSafeInteger(limits[k])||limits[k]<0||limits[k]>caps[k])throw Error('Invalid verifier budget: '+k);
 }
 const c=Certificate.parse(input),root=c.premises.flatMap(parse);
 let remaining=limits.traceUnits;
 function reserve(edit?:Splice){remaining-=1+measure(root,limits,remaining,edit);}
 reserve();
 const initial=structuredClone(root), trace=[print(root)];
 for(const s of c.steps){
 const r=at(root,s.region);
 if(s.index>r.length)throw Error('Index beyond end of region');
 let remove=0,add:Region=[];
 if(s.rule==='erase'){item(r,s.index);if(s.region.length%2)throw Error('Erasure requires even depth');remove=1;}
 else if(s.rule==='insert'){
  if(!(s.region.length%2))throw Error('Insertion requires odd depth');
  const added=parse(s.expression);if(!added.length)throw Error('Expected a nonempty expression');
  add=added;
 }
 else if(s.rule==='double-cut-intro'){
  if(s.count>r.length-s.index)throw Error('Selection exceeds region');
  remove=s.count;add=[[r.slice(s.index,s.index+s.count)]];
 }
 else if(s.rule==='double-cut'){const x=item(r,s.index);if(!Array.isArray(x)||x.length!==1||!Array.isArray(x[0]))throw Error('Expected isolated double cut');remove=1;add=x[0];}
 else {
 const p=s.sourceRegion;
 if(p.length>s.region.length||!p.every((v,i)=>v===s.region[i]))throw Error('Source must be in same or ancestor region');
 if(p.length<s.region.length&&s.sourceIndex===s.region[p.length])throw Error('Source overlaps target');
 const y=item(at(root,p),s.sourceIndex);
 if(s.rule==='iterate')add=[y];
 else {
  if(p.length===s.region.length&&s.sourceIndex===s.index)throw Error('Source overlaps target');
  if(canonical([item(r,s.index)])!==canonical([y]))throw Error('Deiteration mismatch');
  remove=1;
 }
 }
 reserve({region:r,index:s.index,remove,add});
 if(s.rule==='iterate')add[0]=structuredClone(add[0]);
 r.splice(s.index,remove,...add);
 trace.push(print(root));
 }
 const conclusion=parse(c.conclusion);
 measure(conclusion,limits,Infinity); // not retained in the trace
 const valid=canonical(root)===canonical(conclusion);
 return {valid,trace,semanticCheck:entail(initial,conclusion)};
}
