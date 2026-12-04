import {z} from 'zod';
import {parse,canonical,entail,print,type Region} from '../profiles/alpha/index.js';
const path=z.array(z.number().int().nonnegative());
const Step=z.discriminatedUnion('rule',[
 z.object({rule:z.literal('erase'),region:path,index:z.number().int().nonnegative()}).strict(),
 z.object({rule:z.literal('double-cut'),region:path,index:z.number().int().nonnegative()}).strict(),
 z.object({rule:z.literal('deiterate'),region:path,index:z.number().int().nonnegative(),sourceRegion:path,sourceIndex:z.number().int().nonnegative()}).strict()
]);
export const Certificate=z.object({premises:z.array(z.string()),conclusion:z.string(),steps:z.array(Step)}).strict();
function at(root:Region,p:number[]):Region{let r=root;for(const i of p){const x=r[i];if(!Array.isArray(x))throw Error('Invalid region path');r=x;}return r;}
function item(r:Region,i:number){if(i>=r.length)throw Error('Invalid item index');return r[i];}
export function verify(input:unknown){
 const c=Certificate.parse(input), root=c.premises.flatMap(parse), initial=structuredClone(root), trace=[print(root)];
 for(const s of c.steps){
 const r=at(root,s.region),x=item(r,s.index);
 if(s.rule==='erase'){if(s.region.length%2)throw Error('Erasure requires even depth');r.splice(s.index,1);}
 else if(s.rule==='double-cut'){if(!Array.isArray(x)||x.length!==1||!Array.isArray(x[0]))throw Error('Expected isolated double cut');r.splice(s.index,1,...x[0]);}
 else {
 const p=s.sourceRegion;
 if(p.length>s.region.length||!p.every((v,i)=>v===s.region[i]))throw Error('Source must be in same or ancestor region');
 if(p.length===s.region.length?s.sourceIndex===s.index:s.sourceIndex===s.region[p.length])throw Error('Source overlaps target');
 const y=item(at(root,p),s.sourceIndex);
 if(canonical([x])!==canonical([y]))throw Error('Deiteration mismatch');
 r.splice(s.index,1);
 }
 trace.push(print(root));
 }
 const valid=canonical(root)===canonical(parse(c.conclusion));
 return {valid,trace,semanticCheck:entail(initial,parse(c.conclusion))};
}
