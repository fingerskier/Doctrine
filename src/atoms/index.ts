import { z } from 'zod';
const id = z.string().min(1);
export const Point = z.object({id, label:z.string().optional(), boundary:id.optional()}).strict();
export const Connection = z.object({id, endpoints:z.array(id).min(2), directed:z.boolean().default(false), role:z.string().optional()}).strict();
export const Boundary = z.object({id,parent:id.optional(),label:z.string().optional()}).strict();
export const Graph = z.object({points:z.array(Point),connections:z.array(Connection),boundaries:z.array(Boundary).default([]),complete:z.boolean().default(false)}).strict();
export type Graph = z.infer<typeof Graph>;
export function validate(input:unknown):Graph {
 const g=Graph.parse(input);
 const ids=new Set<string>();
 for(const a of [...g.points,...g.connections,...g.boundaries]){
  if(ids.has(a.id)) throw Error('Duplicate atom: '+a.id); ids.add(a.id);
 }
 const p=new Set(g.points.map(x=>x.id)), b=new Map(g.boundaries.map(x=>[x.id,x]));
 for(const e of g.connections) for(const x of e.endpoints) if(!p.has(x)) throw Error('Unknown endpoint: '+x);
 for(const x of g.points) if(x.boundary!==undefined&&!b.has(x.boundary)) throw Error('Unknown boundary: '+x.boundary);
 for(const x of g.boundaries){
  const seen=new Set([x.id]); let parent=x.parent;
  while(parent!==undefined){ if(!b.has(parent)) throw Error('Unknown parent: '+parent); if(seen.has(parent)) throw Error('Boundary cycle'); seen.add(parent); parent=b.get(parent)!.parent; }
 }
 return g;
}
