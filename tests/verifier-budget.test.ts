import {expect,it,vi} from 'vitest';
import * as alpha from '../src/profiles/alpha/index.js';
import {verify} from '../src/proofs/verify.js';

const copy={rule:'iterate',region:[],index:1,sourceRegion:[],sourceIndex:0};
const proof={premises:['[A]'],steps:[copy],conclusion:'[A] [A]'};

it('rejects an oversized next state or trace before cloning the copied item',()=>{
 for(const limits of [{stateChars:6},{traceUnits:11}]){
  const clone=vi.spyOn(globalThis,'structuredClone');
  const print=vi.spyOn(alpha,'print');
  try{
   expect(()=>verify(proof,limits)).toThrow(/budget/);
   expect(clone).toHaveBeenCalledTimes(1); // initial premises only
   expect(print).toHaveBeenCalledTimes(1);
  }finally{clone.mockRestore();print.mockRestore();}
 }
 expect(verify(proof,{stateChars:7,traceUnits:12}).trace).toEqual(['[A]','[A] [A]']);
});

it('reserves the initial snapshot before cloning, including an empty sheet',()=>{
 const clone=vi.spyOn(globalThis,'structuredClone');
 try{
  expect(()=>verify({...proof,steps:[]},{stateChars:2})).toThrow(/state budget/);
  expect(()=>verify({premises:[],steps:[],conclusion:''},{traceUnits:0})).toThrow(/trace budget/);
  expect(clone).not.toHaveBeenCalled();
 }finally{clone.mockRestore();}
});

it('accounts for shrinking states and depth changes at the target',()=>{
 const wrap={rule:'double-cut-intro',region:[],index:0,count:1};
 const unwrap={rule:'double-cut',region:[],index:0};
 const roundTrip={premises:['A'],steps:[wrap,unwrap],conclusion:'A'};
 expect(verify(roundTrip,{stateChars:5,depth:2,traceUnits:10}).trace).toEqual(['A','[[A]]','A']);
 expect(()=>verify(roundTrip,{traceUnits:9})).toThrow(/trace budget/);
 expect(()=>verify(roundTrip,{depth:1})).toThrow(/depth budget/);
 const insert={rule:'insert',region:[0],index:0,expression:'AB CD'};
 expect(()=>verify({premises:['[]'],steps:[insert],conclusion:''},{stateChars:6})).toThrow(/state budget/);
 expect(()=>verify({premises:[],steps:[],conclusion:'[[A]]'},{depth:1})).toThrow(/depth budget/);
});
