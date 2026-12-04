import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { expect, it } from 'vitest';
import { validate, type Graph } from '../src/atoms/index.js';
import { match } from '../src/topology/match.js';

const fixture = (name: string) => parse(readFileSync(new URL(`../fixtures/${name}.yaml`, import.meta.url), 'utf8'));
const category = fixture('triangle-category');
const pendant = validate(fixture('triangle'));
const remove = (g: Graph, edge: string): Graph => ({ ...g, connections: g.connections.filter(e => e.id !== edge) });
const motif = (ids: string[]) => JSON.stringify([...ids].sort());

// The oracle enumerates vertex sets, not pattern assignments. Any ordering of
// the same three vertices is one motif, not an independent surviving triangle.
function check(g: Graph) {
  const expected = new Set<string>();
  const linked = (a: string, b: string) => g.connections.some(e => e.endpoints.includes(a) && e.endpoints.includes(b));
  const ids = g.points.map(p => p.id);
  for (const [i, a] of ids.entries()) for (const [j, b] of ids.entries()) {
    if (i >= j || !linked(a, b)) continue;
    for (const c of ids.slice(j + 1)) if (linked(a, c) && linked(b, c)) expected.add(motif([a,b,c]));
  }
  const result = match(g, category), detail = JSON.stringify(g);
  const actual = new Set(result.witnesses.map(w => {
    expect(Object.keys(w).sort(), detail).toEqual(['x','y','z']);
    return motif([w.x,w.y,w.z]);
  }));
  expect(result.status, detail).toBe(expected.size ? 'satisfied' : 'unsatisfied');
  expect(actual, detail).toEqual(expected);
  expect(result.distinctMotifs, detail).toBe(expected.size);
  return { ...result, motifs: actual };
}

it('distinguishes deleting a triangle edge from deleting the pendant edge', () => {
  const original = check(pendant).motifs;
  expect(original).toEqual(new Set([motif(['a','b','c'])]));
  expect(check(remove(pendant, 'ab')).status).toBe('unsatisfied');
  expect(check(remove(pendant, 'ad')).motifs).toEqual(original);
});

function* graphs(n: number) {
  const points = Array.from({ length: n }, (_, i) => ({ id: String.fromCharCode(97+i) }));
  const pairs = points.flatMap(({ id: a }, i) => points.slice(i+1).map(({ id: b }) => ({ id: a+b, endpoints: [a,b] })));
  for (let mask = 0; mask < 2 ** pairs.length; mask++) {
    yield validate({ complete: true, points, connections: pairs.filter((_, i) => mask & (1 << i)) });
  }
}

it('exhibits a different triangle after destroying a reported K4 witness', () => {
  const k4 = [...graphs(4)].find(g => g.connections.length === 6)!;
  const before = check(k4), { x,y,z } = before.witnesses[0];
  const edge = k4.connections.find(e => e.endpoints.includes(x) && e.endpoints.includes(y))!;
  const after = check(remove(k4, edge.id));
  expect(before.distinctMotifs).toBe(4);
  expect(after.motifs.has(motif([x,y,z]))).toBe(false);
  expect(after.distinctMotifs).toBe(2);
  expect(after.status).toBe('satisfied');
});

it('checks all 76 labelled graphs on 0–4 vertices and all 205 single-edge deletions', () => {
  let originals = 0, deletions = 0;
  for (let n = 0; n <= 4; n++) for (const g of graphs(n)) {
    check(g); originals++;
    for (const edge of g.connections) { check(remove(g, edge.id)); deletions++; }
  }
  expect([originals, deletions]).toEqual([76, 205]);
});
