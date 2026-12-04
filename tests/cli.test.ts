import {spawnSync} from 'node:child_process';
import {expect,it} from 'vitest';

it('reports malformed Alpha input as a machine-readable diagnostic',()=>{
 const result=spawnSync(process.execPath,['--import','tsx','src/cli/index.ts','evaluate','[','--valuation','{}'],{encoding:'utf8'});
 expect(result.status).toBe(2);
 expect(JSON.parse(result.stderr)).toEqual({error:'Unclosed boundary'});
});
