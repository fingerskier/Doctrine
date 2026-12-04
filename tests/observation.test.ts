import { expect, it } from 'vitest';
import { classify } from '../src/topology/classify.js';
import { examine, project } from '../experiments/hidden-edge.js';

const triangle = { points: ['x','y','z'], connections: [['x','y'],['y','z'],['z','x']], match: 'subgraph' };
const base = { kind: 'fixed-vertices', vertices: ['a','b','c'], present: [], absent: [] };

it('rejects contradictory, repeated or out-of-domain evidence rather than deciding from it', () => {
  for (const edit of [{ present: [['a','b']], absent: [['b','a']] }, { absent: [['a','b'],['b','a']] },
    { present: [['a','a']] }, { present: [['a','d']] }, { vertices: ['a','a'] }, { complete: true }]) {
    expect(() => classify({...base,...edit}, triangle)).toThrow();
  }
  expect(() => classify(base, {...triangle,match:'exact'})).toThrow(/subgraph/);
});

it('matches the independent completion oracle while keeping the legacy projection unchanged', () => {
  let checked = 0, recovered = 0, unknown = 0;
  for (let n = 0; n <= 4; n++) {
    const vertices = 'abcd'.slice(0,n), pairs = [...vertices].flatMap((a,i) => [...vertices.slice(i+1)].map(b => [a,b]));
    for (let code = 0; code < 3**pairs.length; code++) {
      const states = pairs.map((_,i) => '+-?'[Math.floor(code / 3**i) % 3]);
      const evidence = {kind: 'fixed-vertices', vertices: [...vertices], present: pairs.filter((_,i) => states[i] === '+'), absent: pairs.filter((_,i) => states[i] === '-')};
      const result = classify(evidence, triangle), oracle = examine(vertices,states.join(''));
      expect(result.status, JSON.stringify(evidence)).toBe(oracle.truth);
      expect(result.witnesses.length > 0).toBe(result.status === 'satisfied');
      const legacy = classify(project(vertices,states.join('')), triangle);
      expect(legacy.status).toBe(oracle.matcher);
      if (result.status === 'unsatisfied' && legacy.status === 'unknown') recovered++;
      if (result.status === 'unknown') unknown++;
      checked++;
    }
  }
  expect({checked,recovered,unknown}).toEqual({checked:761,recovered:221,unknown:394});
});
