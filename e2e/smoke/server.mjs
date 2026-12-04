import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { publicFiles } from './site.mjs';
const prefix='/4society/';
http.createServer(async(req,res)=>{
  const path=new URL(req.url,'http://127.0.0.1:4174').pathname;
  const name=path===prefix?'index.html':path.startsWith(prefix)?path.slice(prefix.length):'';
  if(!['GET','HEAD'].includes(req.method??'')||!publicFiles.includes(name)){res.writeHead(404);res.end();return;}
  try{
    const data=await readFile('public-prototype/'+name);
    res.writeHead(200,{'Content-Type':name.endsWith('.html')?'text/html; charset=utf-8':'text/plain; charset=utf-8','Cache-Control':'no-store'});
    res.end(req.method==='HEAD'?undefined:data);
  }catch{res.writeHead(500);res.end();}
}).listen(4174,'127.0.0.1',()=>console.log('Preview estático em /4society/'));
