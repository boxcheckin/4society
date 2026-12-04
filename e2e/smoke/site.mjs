import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
export const publishedBase='https://boxcheckin.github.io/4society/';
export const previewBase='http://127.0.0.1:4174/4society/';
export const htmlFiles=['index.html','login.html','cadastro.html','home.html'];
export const publicFiles=[...htmlFiles,'.nojekyll','approved-commit.txt'];
export function expectedSha(){
  const sha=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
  if(!/^[a-f0-9]{40}$/.test(sha)|| (process.env.GITHUB_SHA && process.env.GITHUB_SHA!==sha))throw Error('Checkout não corresponde ao SHA esperado');
  return sha;
}
export function expectedBytes(name,sha=expectedSha()){
  if(!publicFiles.includes(name))throw Error('Arquivo fora da lista pública: '+name);
  return name==='approved-commit.txt'?Buffer.from(sha+'\n'):readFileSync(name);
}
export function digest(bytes){return createHash('sha256').update(bytes).digest('hex')}
