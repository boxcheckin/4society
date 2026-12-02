import { spawnSync } from 'node:child_process';
import { existsSync,readFileSync } from 'node:fs';
import { join } from 'node:path';
const mode=process.argv[2];
if(!['candidates','compare'].includes(mode)){console.error('Use candidates ou compare');process.exit(1)}
const candidates=mode==='candidates';
if(!candidates){
  const root='e2e/visual-baselines';
  const approved=join(root,'APPROVED.json');
  if(!existsSync(approved)){console.error('Baselines ainda não aprovadas. Compare não pode criar ou atualizar referências.');process.exit(1)}
  const manifest=JSON.parse(readFileSync(approved,'utf8'));
  if(typeof manifest.reviewedBy!=='string'||!manifest.reviewedBy.trim()||typeof manifest.sourceCommit!=='string'||!/^[a-f0-9]{40}$/.test(manifest.sourceCommit)){console.error('Manifesto de aprovação inválido');process.exit(1)}
  const catalog=JSON.parse(readFileSync('e2e/visual/catalog.json','utf8'));
  const browsers=['desktop-chromium','desktop-firefox','iphone-webkit','android-chromium'];
  const missing=browsers.flatMap(b=>catalog.map(c=>join(root,b,c.filename))).filter(p=>!existsSync(p));
  if(missing.length){console.error('Referências ausentes:',missing);process.exit(1)}
}
const result=spawnSync(process.execPath,['node_modules/@playwright/test/cli.js','test','--config=playwright.visual.config.ts',candidates?'--update-snapshots=all':'--update-snapshots=none',...process.argv.slice(3)],{stdio:'inherit',env:{...process.env,VISUAL_CANDIDATES:candidates?'1':'0'}});
process.exit(result.status??1);
