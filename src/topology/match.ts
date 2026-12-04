import {z} from 'zod';
import type {Graph} from '../atoms/index.js';
export const Pattern=z.object({points:z.array(z.string()).min(1).max(8),connections:z.array(z.tuple([z.string(),z.string()])),match:z.enum(['subgraph','exact']).default('subgraph')}).strict().superRefine((p,c)=>{
 if(new Set(p.points).size!==p.points.length) c.addIssue({code:'custom',message:'Duplicate pattern points'});
 for(const [a,b] of p.connections) if(a===b||!p.points.includes(a)||!p.points.includes(b)) c.addIssue({code:'custom',message:'Invalid pattern edge'});
});
export function match(g:Graph,input:unknown){
 const p=Pattern.parse(input);
 if(g.boundaries.length||g.connections.some(e=>e.directed||e.role!==undefined||e.endpoints.length!==2||e.endpoints[0]===e.endpoints[1])) throw Error('Matcher supports flat simple undirected graphs only');
 const key=(a:string,b:string)=>JSON.stringify([a,b].sort());
 const edges=new Set(g.connections.map(e=>key(e.endpoints[0],e.endpoints[1])));
 if(edges.size!==g.connections.length) throw Error('Parallel edges unsupported');
 const pe=new Set(p.connections.map(([a,b])=>key(a,b)));
 if(pe.size!==p.connections.length) throw Error('Parallel pattern edges unsupported');
 const witnesses:Record<string,string>[]=[];
 const candidates=g.points.map(x=>x.id);
 if(candidates.length>20) throw Error('Experimental matcher limit: 20 points');
 let visits=0;
 function walk(m:Map<string,string>,used:Set<string>){
  if(++visits>1000000) throw Error('Match search budget exceeded');
  if(m.size===p.points.length){
   if(p.connections.every(([a,b])=>edges.has(key(m.get(a)!,m.get(b)!)))) witnesses.push(Object.fromEntries(m));
   return;
  }
  const a=p.points[m.size];
  for(const b of candidates) if(!used.has(b)){m.set(a,b);used.add(b);walk(m,used);used.delete(b);m.delete(a);}
 }
 if(p.match!=='exact'||(p.points.length===candidates.length&&pe.size===edges.size)) walk(new Map(),new Set());
 const status=p.match==='exact'&&!g.complete?'unknown':witnesses.length?'satisfied':g.complete?'unsatisfied':'unknown';
 return {status,witnesses,distinctMotifs:new Set(witnesses.map(w=>JSON.stringify(Object.values(w).sort()))).size};
}
