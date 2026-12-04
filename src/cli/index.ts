#!/usr/bin/env node
import {Command} from 'commander';
import {readFileSync} from 'node:fs';
import {parse as yaml} from 'yaml';
import {validate} from '../atoms/index.js';
import {classify} from '../topology/classify.js';
import {parse,evaluate,entail} from '../profiles/alpha/index.js';
import {verify} from '../proofs/verify.js';
const read=(f:string):unknown=>yaml(readFileSync(f,'utf8'));
const out=(x:unknown)=>console.log(JSON.stringify(x,null,2));
const cli=new Command().name('doctrine').description('Experimental semantic graph laboratory').version('0.1.0');
cli.command('validate').argument('<graph>').action(f=>out({valid:true,graph:validate(read(f))}));
cli.command('inspect').argument('<graph>').action(f=>{const g=validate(read(f));out({points:g.points.length,connections:g.connections.length,boundaries:g.boundaries.length,complete:g.complete});});
cli.command('classify').argument('<graph-or-observation>').requiredOption('--category <file>').action((f,o)=>out(classify(read(f),read(o.category))));
cli.command('evaluate').argument('<expression>').requiredOption('--valuation <json>').action((s,o)=>out({value:evaluate(parse(s),JSON.parse(o.valuation))}));
cli.command('countermodel').argument('<premises>').argument('<conclusion>').action((p,q)=>out(entail(parse(p),parse(q))));
cli.command('verify').argument('<certificate>').action(f=>{const r=verify(read(f));out(r);if(!r.valid||!r.semanticCheck.valid)process.exitCode=1;});
cli.command('experiment').argument('<file>').action(f=>{
 const e=read(f) as {name:string;kind:string;expect:unknown;certificate?:unknown;premises?:string;conclusion?:string;graph?:unknown;pattern?:unknown};
 let observed:unknown,detail:unknown;
 if(e.kind==='proof'){const r=verify(e.certificate);observed=r.valid&&r.semanticCheck.valid;detail=r;}
 else if(e.kind==='entailment'){const r=entail(parse(e.premises!),parse(e.conclusion!));observed=r.valid;detail=r;}
 else if(e.kind==='category'){const r=classify(e.graph,e.pattern);observed=r.status;detail=r;}
 else throw Error('Unsupported experiment kind');
 const passed=observed===e.expect;out({name:e.name,expected:e.expect,observed,passed,detail});if(!passed)process.exitCode=1;
});
try{cli.parse();}catch(e){console.error(JSON.stringify({error:e instanceof Error?e.message:String(e)}));process.exitCode=2;}
