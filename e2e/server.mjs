import http from 'node:http';
import { readFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const allowed = new Set(['index.html', 'login.html', 'cadastro.html', 'home.html', 'master.html']);
http.createServer(async (req,res)=>{
  const path = new URL(req.url,'http://127.0.0.1').pathname;
  const name = path === '/' ? 'index.html' : path.slice(1);
  if (!allowed.has(name)) { res.writeHead(404); res.end('Not found'); return; }
  try {
    const data = await readFile(new URL(name,root));
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
    res.end(data);
  } catch { res.writeHead(500); res.end('Unable to read fixture'); }
}).listen(4173,'127.0.0.1',()=>console.log('4Society test server: http://127.0.0.1:4173'));
