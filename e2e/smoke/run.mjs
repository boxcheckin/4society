import { spawnSync } from 'node:child_process';
import { expectedSha } from './site.mjs';
const target=process.argv[2];
if(!['preview','published'].includes(target)){console.error('Use preview ou published');process.exit(1);}
const sha=expectedSha();
const env={...process.env,SMOKE_TARGET:target,SMOKE_EXPECTED_SHA:sha};
function run(args){const result=spawnSync(process.execPath,args,{stdio:'inherit',env});if(result.error)throw result.error;if(result.status!==0)process.exit(result.status??1);}
if(target==='preview')run(['e2e/smoke/prepare.mjs']);
else run(['e2e/smoke/verify-live.mjs']);
run(['node_modules/@playwright/test/cli.js','test','--config=playwright.smoke.config.ts']);
run(['e2e/quality/verify.mjs','smoke','smoke-results/results.json']);
if(target==='published')run(['e2e/smoke/verify-live.mjs','--once']);
