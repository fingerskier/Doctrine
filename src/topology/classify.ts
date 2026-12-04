import { z } from 'zod';
import { validate } from '../atoms/index.js';
import { match, Pattern } from './match.js';

const id = z.string().min(1);
const pairs = z.array(z.tuple([id,id]));
const observation = z.object({kind: z.literal('fixed-vertices'), vertices: z.array(id).max(20), present: pairs, absent: pairs}).strict();
const key = (a: string,b: string) => JSON.stringify([a,b].sort());

export function classify(input: unknown, category: unknown) {
  if (!input || typeof input !== 'object' || !('kind' in input) || input.kind !== 'fixed-vertices') {
    return match(validate(input), category);
  }
  const { vertices, present, absent } = observation.parse(input);
  const domain = new Set(vertices), evidence = new Map<string, boolean>();
  if (domain.size !== vertices.length) throw Error('Duplicate observed vertex');
  function record(edges: string[][], value: boolean) {
    for (const [a,b] of edges) {
      if (!domain.has(a) || !domain.has(b) || a === b) throw Error('Invalid observed edge: '+key(a,b));
      const k = key(a,b);
      if (evidence.has(k)) throw Error((evidence.get(k) === value ? 'Duplicate' : 'Contradictory')+' observed edge: '+k);
      evidence.set(k,value);
    }
  }
  record(present,true); record(absent,false);
  const pattern = Pattern.parse(category);
  if (pattern.match !== 'subgraph') throw Error('Fixed-vertex observations support subgraph matching only');
  // Synthesized edge IDs must not collide with user-supplied point IDs.
  function edgeId(i: number) {
    let id = '#'+i;
    while (domain.has(id)) id += '#';
    return id;
  }
  const points = vertices.map(id => ({id}));
  const solve = (edges: string[][]) => match(validate({complete:true, points,
    connections: edges.map((endpoints,i) => ({id:edgeId(i),endpoints}))}),pattern);
  const lower = solve(present);
  if (lower.status === 'satisfied') return lower;
  const possible = vertices.flatMap((a,i) => vertices.slice(i+1).filter(b => evidence.get(key(a,b)) !== false).map(b => [a,b]));
  // Positive subgraph matches persist when edges are added. A witness in the
  // upper completion alone is hypothetical: never return it as observed.
  if (possible.length === present.length || solve(possible).status === 'unsatisfied') return lower;
  return {...lower,status:'unknown'};
}
