// Alpha-0: region = conjunction, child region = negation.
export type Region=(string|Region)[];
export function parse(s:string):Region{
 const root:Region=[],stack=[root]; let i=0;
 while(i<s.length){
  if(/\s/.test(s[i])){i++;continue;}
  if(s[i]==='['){const a:Region=[];stack.at(-1)!.push(a);stack.push(a);i++;continue;}
  if(s[i]===']'){if(stack.length===1) throw Error('Unexpected ]');stack.pop();i++;continue;}
  const m=/^[A-Za-z_][A-Za-z_0-9]*/.exec(s.slice(i));if(!m) throw Error('Invalid token at '+i);stack.at(-1)!.push(m[0]);i+=m[0].length;
 }
 if(stack.length!==1) throw Error('Unclosed boundary');return root;
}
export function evaluate(r:Region,v:Record<string,boolean>):boolean{
 let value=true;
 for(const x of r){
  if(typeof x==='string'&&(!Object.hasOwn(v,x)||typeof v[x]!=='boolean'))throw Error('Missing Boolean valuation: '+x);
  const conjunct=typeof x==='string'?v[x]:!evaluate(x,v);
  value=value&&conjunct;
 }
 return value;
}
export function symbols(r:Region):string[]{return [...new Set(r.flatMap(x=>typeof x==='string'?[x]:symbols(x)))].sort();}
export function entail(p:Region,q:Region){
 const names=symbols([...p,...q]);if(names.length>16)throw Error('Truth table limited to 16 symbols');
 for(let n=0;n<2**names.length;n++){
 const v=Object.fromEntries(names.map((s,i)=>[s,Boolean(n&(1<<i))]));
 if(evaluate(p,v)&&!evaluate(q,v))return {valid:false,countermodel:v};
 }return {valid:true,countermodel:null};
}
export function canonical(r:Region):string{return '['+r.map(x=>typeof x==='string'?JSON.stringify(x):canonical(x)).sort().join(',')+']';}
export function print(r:Region):string{return r.map(x=>typeof x==='string'?x:'['+print(x)+']').join(' ');}
