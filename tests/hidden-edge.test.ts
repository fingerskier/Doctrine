import { expect, it } from 'vitest';
import { examine, project, survey } from '../experiments/hidden-edge.js';

// Edge order for abc is ab, ac, bc. '+' is present, '-' absent, '?' unobserved.
it('distinguishes deleting ac from hiding it on a fixed vertex set', () => {
  expect(examine('abc', '+-+').truth).toBe('unsatisfied');
  expect(examine('abc', '+++').truth).toBe('satisfied');
  expect(examine('abc', '+?+')).toMatchObject({ truth: 'unknown', yes: ['ab','ac','bc'], no: ['ab','bc'] });
});

it('retains a pair of indistinguishable matcher inputs with different correct answers', () => {
  expect(project('abc', '-??')).toEqual(project('abc', '???'));
  expect(examine('abc', '-??')).toMatchObject({ truth: 'unsatisfied', matcher: 'unknown' });
  expect(examine('abc', '???')).toMatchObject({ truth: 'unknown', matcher: 'unknown' });
});

it('checks every observation, completion and ambiguity certificate through four vertices', () => {
  const report = survey();
  expect(report.observations).toBe(3**0 + 3**0 + 3**1 + 3**3 + 3**6);
  expect(report.completions).toBe(4**0 + 4**0 + 4**1 + 4**3 + 4**6);
  expect(report.unknowns.length).toBe(report.truth.unknown);
  for (const { vertices, observation, yes, no } of report.unknowns) {
    for (const [edges, expected] of [[yes, 'satisfied'], [no, 'unsatisfied']] as const) {
      const graph = project(vertices, observation);
      expect(edges).toEqual(expect.arrayContaining(graph.connections.map(e => e.id)));
      let i = 0;
      const full = [...vertices].flatMap((a,j) => [...vertices.slice(j+1)].map(b => {
        const value = edges.includes(a+b) ? '+' : '-';
        expect(['?', value]).toContain(observation[i++]);
        return value;
      })).join('');
      expect(examine(vertices, full).matcher).toBe(expected);
    }
  }
  expect(report.conservativeUnknowns).toBe(221); // legacy projection
  expect(report.fixedVertices).toEqual({satisfied:94, unsatisfied:273, unknown:394});
});
