import { mkdirSync,rmSync,writeFileSync } from 'node:fs';
import { expectedSha,expectedBytes,publicFiles,digest } from './site.mjs';
const sha=expectedSha();
rmSync('public-prototype',{recursive:true,force:true});
mkdirSync('public-prototype');
for(const name of publicFiles){
  const bytes=expectedBytes(name,sha);
  writeFileSync('public-prototype/'+name,bytes);
  console.log('PACKAGE '+name+' '+digest(bytes));
}
writeFileSync('approved-commit.txt',sha+'\n');
console.log('PACKAGE_COMMIT '+sha);
