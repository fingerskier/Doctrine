import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';
import { validate } from '../src/atoms/index.js';
import { match } from '../src/topology/match.js';
import { classify } from '../src/topology/classify.js';

const triangle = parse(readFileSync(new URL('../fixtures/triangle-category.yaml', import.meta.url), 'utf8'));
// Experiment labels are single characters, in fixed order; no completion adds vertices.
const pairs = (v: string) => [...v].flatMap((a,i) => [...v.slice(i+1)].map(b => a+b));
export function project(vertices: string, observation: string) {
  const edges = pairs(vertices);
  if (edges.length !== observation.length || /[^+?-]/.test(observation)) throw Error('Invalid observation');
  return validate({ complete: !observation.includes('?'), points: [...vertices].map(id => ({id})),
    connections: edges.filter((_,i) => observation[i] === '+').map(id => ({id, endpoints: [...id]})) });
}

// Independent oracle: enumerate binary worlds, discard inconsistent ones and
// look for three pairwise adjacent vertices without invoking the graph matcher.
export function examine(vertices: string, observation: string) {
  const matcher = match(project(vertices, observation), triangle).status;
  const edges = pairs(vertices);
  let yes: string[] | undefined, no: string[] | undefined, completions = 0;
  for (let mask = 0; mask < 2**edges.length; mask++) {
    const present = (i: number) => Boolean(mask & (1 << i));
    if ([...observation].some((s,i) => s !== '?' && (s === '+') !== present(i))) continue;
    const world = edges.filter((_,i) => present(i));
    const hasTriangle = [...vertices].some((a,i) => [...vertices.slice(i+1)].some((b,j) =>
      world.includes(a+b) && [...vertices.slice(i+j+2)].some(c => world.includes(a+c) && world.includes(b+c))));
    if (hasTriangle) yes ??= world; else no ??= world;
    completions++;
  }
  const truth = !yes ? 'unsatisfied' : !no ? 'satisfied' : 'unknown';
  return { matcher, truth, completions, yes, no } as const;
}

export function survey() {
  const report = { observations: 0, completions: 0, truth: { satisfied: 0, unsatisfied: 0, unknown: 0 },
    fixedVertices: { satisfied: 0, unsatisfied: 0, unknown: 0 },
    conservativeUnknowns: 0, unknowns: [] as {vertices: string; observation: string; yes: string[]; no: string[]}[] };
  for (let n = 0; n <= 4; n++) {
    const vertices = 'abcd'.slice(0,n), edges = pairs(vertices), count = edges.length;
    for (let code = 0; code < 3**count; code++) {
      const observation = Array.from({length: count}, (_,i) => '-+?'[Math.floor(code / 3**i) % 3]).join('');
      const r = examine(vertices, observation);
      const observedPairs = (state: string) => edges.filter((_,i) => observation[i] === state).map(edge => [...edge]);
      const fixed = classify({kind:'fixed-vertices', vertices:[...vertices], present:observedPairs('+'), absent:observedPairs('-')}, triangle).status;
      if (fixed !== r.truth) throw Error(JSON.stringify({vertices, observation, fixed, ...r}));
      report.fixedVertices[fixed]++;
      report.observations++; report.completions += r.completions; report.truth[r.truth]++;
      if (r.yes && r.no) report.unknowns.push({vertices, observation, yes:r.yes, no:r.no});
      if (r.matcher === 'unknown' && r.truth === 'unsatisfied') report.conservativeUnknowns++;
      else if (r.matcher !== r.truth) throw Error(JSON.stringify({vertices, observation, ...r}));
    }
  }
  return report;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { unknowns, ...summary } = survey();
  console.log(JSON.stringify(process.argv.includes('--certificates') ? {...summary, unknowns} : summary));
}
