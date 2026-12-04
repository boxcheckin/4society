import { setTimeout as delay } from 'node:timers/promises';
import { publishedBase,htmlFiles,expectedSha,expectedBytes,digest } from './site.mjs';
const sha=expectedSha();
const names=['approved-commit.txt','',...htmlFiles];
async function verify(){
  for(const path of names){
    const name=path||'index.html';
    const url=new URL(path,publishedBase);
    url.searchParams.set('qa',sha+'-'+Date.now());
    const response=await fetch(url,{redirect:'error',cache:'no-store',headers:{'cache-control':'no-cache'},signal:AbortSignal.timeout(15000)});
    if(response.status!==200)throw Error(name+': HTTP '+response.status);
    if(name.endsWith('.html')&&!response.headers.get('content-type')?.includes('text/html'))throw Error(name+': Content-Type inválido');
    const got=Buffer.from(await response.arrayBuffer()),expected=expectedBytes(name,sha);
    if(!got.equals(expected))throw Error(name+': SHA-256 recebido '+digest(got)+' != esperado '+digest(expected));
  }
}
const attempts=process.argv.includes('--once')?1:12;
for(let i=1;i<=attempts;i++){
  try{await verify();console.log('PUBLIC_CONTENT_VERIFIED '+sha+' '+publishedBase);process.exit(0);}
  catch(e){
    console.error('Verificação de propagação '+i+'/'+attempts+': '+e.message);
    if(i===attempts)process.exit(1);
    await delay(10000);
  }
}
