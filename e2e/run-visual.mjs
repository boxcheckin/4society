import { spawnSync } from 'node:child_process';
import { existsSync,readFileSync,mkdirSync,rmSync,readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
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
  const paths=browsers.flatMap(b=>catalog.map(c=>b+'/'+c.filename)).sort();
  const missing=paths.map(p=>join(root,p)).filter(p=>!existsSync(p));
  if(missing.length){console.error('Referências ausentes:',missing);process.exit(1)}
  const hash=b=>createHash('sha256').update(b).digest('hex');
  const digest=hash(paths.map(p=>hash(readFileSync(join(root,p)))+'  '+p+'\n').join(''));
  if(manifest.imageCount!==paths.length||manifest.manifestSha256!==digest){console.error('Referências não correspondem ao manifesto de aprovação.');process.exit(1)}
}
const cli='node_modules/@playwright/test/cli.js';
const config='playwright.visual.config.ts';
const env={...process.env,VISUAL_CANDIDATES:candidates?'1':'0'};
const run=(args,extraEnv={})=>spawnSync(process.execPath,[cli,...args],{stdio:'inherit',env:{...env,...extraEnv}}).status??1;
if(candidates)process.exit(run(['test','--config='+config,'--update-snapshots=all']));
// Isolar Android CV-GRP-008 e CV-PER-003, sem reduzir cobertura.
// CV-GRP-008: divergência observada de 5px na altura sob concorrência.
// CV-PER-003: em 120 execuções isoladas
// não houve divergências, enquanto a concorrência produziu 13 falhas.
const root='visual-results';
rmSync(root,{recursive:true,force:true});
const blobs=join(root,'blobs');
mkdirSync(blobs,{recursive:true});
const groups=[
  {name:'other-browsers',args:['--project=desktop-chromium','--project=desktop-firefox','--project=iphone-webkit']},
  {name:'android-parallel',args:['--project=android-chromium','--grep-invert=CV-PER-003|CV-GRP-008']},
  {name:'android-isolated',args:['--project=android-chromium','--grep=CV-PER-003|CV-GRP-008','--workers=1']}
];
let failed=false;
for(const group of groups){
  console.log('Visual group:',group.name);
  const status=run(['test','--config='+config,'--update-snapshots=none','--retries=0','--reporter=list,blob','--output='+join(root,group.name),...group.args],{PLAYWRIGHT_BLOB_OUTPUT_FILE:join(blobs,group.name+'.zip')});
  if(status!==0)failed=true;
}
if(readdirSync(blobs).filter(n=>n.endsWith('.zip')).length!==groups.length){
  console.error('Relatórios visuais incompletos');process.exit(1);
}
const merged=run(['merge-reports','--config='+config,blobs]);
if(merged!==0)failed=true;
// Exigir todos os resultados únicos catalogados, sem skips, retries ou falhas.
const verified=spawnSync(process.execPath,['e2e/quality/verify.mjs','visual',join(root,'results.json')],{stdio:'inherit',env}).status??1;
process.exit(failed||verified!==0?1:0);
