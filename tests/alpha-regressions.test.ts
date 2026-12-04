import {expect,it} from 'vitest';
import {canonical,evaluate,parse} from '../src/profiles/alpha/index.js';

it('requires a total Boolean valuation even after a false conjunct',()=>{
 expect(()=>evaluate(parse('A [B]'),{A:false})).toThrow('Missing Boolean valuation: B');
});
it('keeps nested fingerprints proportional to the expression, without losing multiplicity',()=>{
 const text='['.repeat(14)+'A B'+']'.repeat(14);
 expect(canonical(parse(text)).length).toBeLessThan(text.length*4);
 expect(canonical(parse('[A B] A'))).toBe(canonical(parse('A [B A]')));
 expect(canonical(parse('A A'))).not.toBe(canonical(parse('A')));
});
