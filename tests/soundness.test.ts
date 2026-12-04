import { expect, it } from 'vitest';
import { verify } from '../src/proofs/verify.js';

it('inserts the complete ordered forest at the pre-step gap', () => {
  const result = verify({ premises: ['[B]'], conclusion: '[A [] B]',
    steps: [{ rule: 'insert', expression: 'A []', region: [0], index: 0 }] });
  expect(result.trace).toEqual(['[B]', '[A [] B]']);
  expect(result.valid).toBe(true);
});

// Independent ordered syntax, not the kernel's parser, evaluator, or path mutator.
// Cost: each atom or cut costs one; the root costs zero. Bounds apply separately
// to the premise and insert payload, never to the resulting forest.
type Term = 'A' | 'B' | { cut: Forest };
type Forest = Term[];
const sizes: Forest[][] = [[[]]];
for (let n = 1; n <= 3; n++) {
  const forests: Forest[] = [];
  // Unique decomposition: first term and its remaining siblings.
  for (let first = 1; first <= n; first++) {
    const heads: Term[] = sizes[first - 1].map(cut => ({ cut }));
    if (first === 1) heads.push('A', 'B');
    for (const head of heads) for (const tail of sizes[n - first]) forests.push([head, ...tail]);
  }
  sizes.push(forests);
}
const corpus = sizes.flat();
const payloads = corpus.filter(forest => forest.length);
const text = (forest: Forest): string => forest.map(t => typeof t === 'string' ? t : `[${text(t.cut)}]`).join(' ');
// Bits (low to high) are the four rows (A,B) = 00, 01, 10, 11.
const truth = (forest: Forest): number => forest.reduce((rows, t) =>
  rows & (t === 'A' ? 0b1100 : t === 'B' ? 0b1010 : ~truth(t.cut)), 0b1111);

// A location carries its own immutable rebuilding context. Thus expected output
// does not depend on resolving a path a second time (or copying/splicing nodes).
type Site = { region: number[]; items: Forest; rebuild: (items: Forest) => Forest };
function* sites(items: Forest, region: number[] = [], rebuild: Site['rebuild'] = f => f): Generator<Site> {
  yield { items, region, rebuild };
  for (const [i, term] of items.entries()) if (typeof term !== 'string') {
    yield* sites(term.cut, [...region, i], f => rebuild([...items.slice(0, i), { cut: f }, ...items.slice(i + 1)]));
  }
}
const ruleNames = ['erase', 'insert', 'iterate', 'deiterate', 'double-cut', 'double-cut-intro'] as const;
type Rule = typeof ruleNames[number];
type Step = { rule: Rule; region: number[]; index: number; expression?: string; count?: number;
  sourceRegion?: number[]; sourceIndex?: number };

it('enumerates all distinct ordered premises of sizes 0 through 3', () => {
  expect(sizes.map(layer => layer.length)).toEqual([1, 3, 12, 57]);
  expect(new Set(corpus.map(text)).size).toBe(corpus.length);
  expect(truth([])).toBe(15);
  expect(truth([{ cut: [] }])).toBe(0);
  expect(truth(['A', { cut: ['B'] }])).toBe(4);
});

it('checks every bounded legal certificate against its exact target and four truth rows', () => {
  const legal = Object.fromEntries(ruleNames.map(r => [r, 0]));
  const rejected = Object.fromEntries(ruleNames.map(r => [r, 0]));
  for (const premise of corpus) {
    const start = text(premise), pre = truth(premise), locations = [...sites(premise)];
    function check(step: Step, target: Forest, allowed = true) {
      const conclusion = text(target), cert = { premises: [start], steps: [step], conclusion };
      const detail = JSON.stringify(cert);
      if (!allowed) {
        expect(() => verify(cert), detail).toThrow();
        rejected[step.rule]++;
        return;
      }
      const post = truth(target);
      // Implication for strengthening a negative region / weakening a positive one;
      // equivalence is required for the reversible pairs, even on false premises.
      expect(step.rule === 'erase' || step.rule === 'insert' ? pre & ~post : pre ^ post, detail).toBe(0);
      const result = verify(cert);
      expect(result.valid, detail).toBe(true);
      expect(result.semanticCheck.valid, detail).toBe(true);
      expect(result.trace, detail).toEqual([start, conclusion]);
      legal[step.rule]++;
    }
    for (const { items, region, rebuild } of locations) {
      const odd = region.length % 2 === 1;
      for (let index = 0; index <= items.length; index++) {
        const prefix = items.slice(0, index), suffix = items.slice(index);
        const replace = (count: number, middle: Forest) => rebuild([...prefix, ...middle, ...suffix.slice(count)]);
        if (suffix.length) {
          check({ rule: 'erase', region, index }, replace(1, []), !odd);
          const outer = suffix[0], inner = typeof outer !== 'string' && outer.cut.length === 1 && outer.cut[0];
          if (inner && typeof inner !== 'string') check({ rule: 'double-cut', region, index }, replace(1, inner.cut));
          else check({ rule: 'double-cut', region, index }, premise, false);
        }
        for (let count = 0; count <= suffix.length; count++) {
          check({ rule: 'double-cut-intro', region, index, count }, replace(count, [{ cut: [{ cut: suffix.slice(0, count) }] }]));
        }
        check({ rule: 'double-cut-intro', region, index, count: suffix.length + 1 }, premise, false);
        for (const payload of odd ? payloads : [['A'] as Forest]) {
          check({ rule: 'insert', region, index, expression: text(payload) }, replace(0, payload), odd);
        }
        for (const source of locations) for (const [sourceIndex, term] of source.items.entries()) {
          const sourceRegion = source.region;
          const visible = sourceRegion.length <= region.length && sourceRegion.every((v, i) => region[i] === v)
            && region[sourceRegion.length] !== sourceIndex; // do not enter the source term
          const where = { region, index, sourceRegion, sourceIndex };
          check({ rule: 'iterate', ...where }, replace(0, [term]), visible);
          if (suffix.length) {
            const distinct = sourceRegion.length !== region.length || sourceIndex !== index;
            // With a 3-node premise, two equal compound occurrences can only be empty cuts.
            const matches = text([term]) === text([suffix[0]]);
            check({ rule: 'deiterate', ...where }, replace(1, []), visible && distinct && matches);
          }
        }
      }
    }
  }
  expect(legal).toEqual({ erase: 156, insert: 8352, iterate: 744, deiterate: 72, 'double-cut': 11, 'double-cut-intro': 676 });
  expect(rejected).toEqual({ erase: 42, insert: 245, iterate: 276, deiterate: 492, 'double-cut': 187, 'double-cut-intro': 361 });
  const total = (counts: Record<string, number>) => Object.values(counts).reduce((a, b) => a + b, 0);
  console.info(JSON.stringify({ premiseForests: corpus.length, insertionForests: payloads.length, legal, rejected,
    legalCertificates: total(legal), valuationChecks: 4 * total(legal), rejectedCertificates: total(rejected) }));
});
