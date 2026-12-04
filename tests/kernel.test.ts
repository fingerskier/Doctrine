import {describe,it,expect} from 'vitest';
import {validate} from '../src/atoms/index.js';
import {match} from '../src/topology/match.js';
import {parse,entail,evaluate} from '../src/profiles/alpha/index.js';
import {verify} from '../src/proofs/verify.js';
import {readFileSync} from 'node:fs';
import {parse as yaml} from 'yaml';
const read=(f:string)=>yaml(readFileSync(f,'utf8'));
describe('atoms',()=>{
 it('rejects dangling endpoints',()=>expect(()=>validate({points:[],connections:[{id:'e',endpoints:['a','b']}]})).toThrow());
 it('rejects containment cycles',()=>expect(()=>validate({points:[],connections:[],boundaries:[{id:'a',parent:'b'},{id:'b',parent:'a'}]})).toThrow());
});
describe('alpha',()=>{
 it('rejects unbalanced expressions',()=>expect(()=>parse('[A')).toThrow());
 it('evaluates empty regions',()=>{expect(evaluate(parse(''),{})).toBe(true);expect(evaluate(parse('[]'),{})).toBe(false);});
 it('checks a concrete certificate',()=>expect(verify(read('experiments/modus-ponens.yaml').certificate)).toMatchObject({valid:true,semanticCheck:{valid:true}}));
 it('rejects erasure in negative region',()=>expect(()=>verify({premises:['[A]'],conclusion:'[]',steps:[{rule:'erase',region:[0],index:0}]})).toThrow());
 it('finds countermodel',()=>expect(entail(parse('B [A [B]]'),parse('A'))).toEqual({valid:false,countermodel:{A:false,B:true}}));
});
describe('categories',()=>{
 const p=read('fixtures/triangle-category.yaml');
 it('matches six embeddings of one motif',()=>expect(match(validate(read('fixtures/triangle.yaml')),p)).toMatchObject({status:'satisfied',distinctMotifs:1}));
 it('distinguishes unknown from false',()=>expect(match(validate({points:[],connections:[]}),p).status).toBe('unknown'));
 it('rejects exact match with extras',()=>expect(match(validate(read('fixtures/triangle.yaml')),{...p,match:'exact'}).status).toBe('unsatisfied'));
});
