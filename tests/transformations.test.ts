import {expect,it} from 'vitest';
import {verify} from '../src/proofs/verify.js';
const run=(from:string,to:string,...steps:unknown[])=>verify({premises:[from],conclusion:to,steps});
const insert={rule:'insert',region:[0],index:0,expression:'A [B]'};
const intro={rule:'double-cut-intro',region:[],index:1,count:2};
const iterate={rule:'iterate',region:[],index:0,sourceRegion:[],sourceIndex:0};
it('inserts a parsed forest only in a negative region at a real gap',()=>{
 expect(run('[]','[A [B]]',insert).valid).toBe(true);
 for(const edit of [{region:[]},{index:1},{region:[1]},{expression:'['},{expression:' '}])
  expect(()=>run('[]','[]',{...insert,...edit})).toThrow();
});
it('wraps exactly the selected siblings including the empty selection',()=>{
 expect(run('A B C D','A [[B C]] D',intro).valid).toBe(true);
 expect(run('A','A [[]]',{...intro,count:0}).valid).toBe(true);
 for(const edit of [{count:3},{count:-1},{index:5,count:0},{count:0.5}])
  expect(()=>run('A B C','',{...intro,...edit})).toThrow();
});
it('copies an occurrence, not a shared mutable cut, using pre-step indices',()=>{
 expect(run('[A]','[A B] [A]',iterate,{...insert,expression:'B'}).trace).toEqual(['[A]','[A] [A]','[B A] [A]']);
 expect(run('A [[]]','A [[A]]',{...iterate,region:[1,0]}).valid).toBe(true);
 for(const edit of [{region:[0]},{region:[1],sourceRegion:[0]},{region:[],sourceRegion:[0]},{index:3},{sourceIndex:2}])
  expect(()=>run('[A] []','',{...iterate,...edit})).toThrow();
});
