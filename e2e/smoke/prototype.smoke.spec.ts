import { test as base, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { LoginPage } from '../pages/login.page';
import { CadastroPage } from '../pages/cadastro.page';
import { HomePage } from '../pages/home.page';
import { jogador,dataReferencia } from '../fixtures/jogadores';

// Somente protótipo estático. Contexto isolado por teste, nenhuma API real,
// nenhuma credencial real e nenhuma requisição mutável ou externa permitida.
const documents=['','index.html','login.html','cadastro.html','home.html'];
const test=base.extend<{networkGuard:void}>({
  networkGuard:[async({page,baseURL},use)=>{
    if(!baseURL)throw Error('baseURL obrigatória');
    const baseUrl=new URL(baseURL);
    const allowed=new Set([...documents,'approved-commit.txt'].map(p=>new URL(p,baseUrl).pathname));
    const issues:string[]=[];
    let documentCount=0;
    page.on('pageerror',e=>issues.push('JavaScript: '+e.message));
    page.on('requestfailed',r=>issues.push('Rede: '+r.method()+' '+r.url()+' '+r.failure()?.errorText));
    page.on('response',r=>{
      if(r.status()>=400)issues.push('HTTP '+r.status()+' '+r.url());
      if(r.request().resourceType()==='document')documentCount++;
    });
    await page.route('**/*',async route=>{
      const r=route.request(),u=new URL(r.url());
      if(u.origin!==baseUrl.origin||!allowed.has(u.pathname)||!['GET','HEAD'].includes(r.method())){
        issues.push('Requisição não autorizada: '+r.method()+' '+u.href);
        await route.abort();return;
      }
      await route.continue();
    });
    await use();
    expect(documentCount,'Ao menos um documento deve ter sido carregado no navegador').toBeGreaterThan(0);
    expect(issues,'Erros de navegação, rede ou JavaScript').toEqual([]);
  },{auto:true}]
});

test('CT-SMK-001 | Integridade do commit e navegação do portal',async({page,baseURL})=>{
  const sha=process.env.SMOKE_EXPECTED_SHA;
  expect(sha).toMatch(/^[a-f0-9]{40}$/);
  const origin=new URL(baseURL!);
  // APIRequestContext: somente GET explícitos, sem redirects. Compara bytes
  // com checkout confiável; não confia somente em marcador público.
  for(const path of ['approved-commit.txt',...documents]){
    const name=path||'index.html';
    const response=await page.request.get(new URL(path,origin).href,{maxRedirects:0,headers:{'cache-control':'no-cache'}});
    expect(response.status(),name).toBe(200);
    const expected=name==='approved-commit.txt'?Buffer.from(sha+'\n'):readFileSync(name);
    expect((await response.body()).equals(expected),name+' deve ser idêntico ao pacote aprovado').toBe(true);
  }
  await page.goto('./');
  for(const [name,selector] of [['Login','#login-form'],['Cadastro do jogador','#registration'],['Home','#content'],['Perfil do jogador','.rating-radar'],['Meus grupos','.group-list-grid'],['Agenda e Check-in','.ag-layout']]){
    const link=page.getByRole('link',{name:new RegExp(name)});
    const href=await link.getAttribute('href');
    expect(href).toBeTruthy();
    const destination=new URL(href!,origin);
    expect(destination.origin).toBe(origin.origin);
    expect(destination.pathname.startsWith(origin.pathname)).toBe(true);
    await link.click();
    await expect(page.locator(selector)).toBeVisible();
    expect(new URL(page.url()).pathname).toBe(destination.pathname);
    expect(new URL(page.url()).hash).toBe(destination.hash);
    await page.goto('./');
  }
});
test('CT-SMK-002 | Login simulado',async({page})=>{
  const l=new LoginPage(page);await l.open();
  await l.login(jogador.email,jogador.senha);
  await expect(page.getByRole('heading',{name:'Entrada simulada'})).toBeVisible();
  await expect(page.getByText('Área do jogador',{exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Voltar ao login'}).click();
  await expect(l.form).toBeVisible();
});
test('CT-SMK-003 | Cadastro simulado completo',async({page})=>{
  const c=new CadastroPage(page);await c.open();await c.privacidade();
  await expect(c.campo('finish')).toBeDisabled();await c.campo('terms').check();
  await c.campo('finish').click();
  await expect(page.getByRole('heading',{name:'Conta criada com sucesso!'})).toBeVisible();
  await expect(c.campo('success-preview')).toContainText('João Teste');
  await c.campo('go-home').click();
  await expect(c.campo('welcome')).toHaveText('Fala, Juninho QA!');
});
test('CT-SMK-004 | Check-in e sincronização com Agenda',async({page})=>{
  const h=new HomePage(page);await h.open();
  await h.confirmed(14);await h.gameAct('checkin');await h.confirmed(15);
  await expect(h.game()).toContainText('Presença confirmada');
  await h.nav('Agenda');await h.confirmed(15);
});
test('CT-SMK-005 | Lista de presença e cancelamento',async({page})=>{
  const h=new HomePage(page);await h.open();await h.gameAct('checkin');await h.roster();
  await expect(h.body.locator('[data-roster-block="confirmed"] .roster-row')).toHaveCount(15);
  await expect(h.body.locator('[data-roster-block="confirmed"] .roster-you')).toHaveText('Você');
  await h.close();await h.cancel();await h.roster();
  await expect(h.body.locator('[data-roster-block="confirmed"] .roster-row')).toHaveCount(14);
  await expect(h.body.locator('[data-roster-block="confirmed"] .roster-you')).toHaveCount(0);
});
test('CT-SMK-006 | Fila de espera sem ocupar vaga',async({page})=>{
  const h=new HomePage(page);await h.open();await h.scenario('full');
  await h.confirmed(18);await h.gameAct('queue');await expect(h.game()).toContainText('Posição 1');
  await h.roster();await expect(h.body.locator('[data-roster-block="confirmed"] .roster-row')).toHaveCount(18);
  await expect(h.body.locator('[data-roster-block="confirmed"] .roster-you')).toHaveCount(0);await h.close();await h.cancel();
  await expect(h.game()).toContainText('Lotada');await h.confirmed(18);
});
test('CT-SMK-007 | Perfil e edição de dados fictícios',async({page})=>{
  await page.clock.setFixedTime(dataReferencia);const h=new HomePage(page);await h.open('#perfil');
  await expect(h.content.locator('.rating-radar')).toBeVisible();await h.profile('personal');
  await h.edit('p-name','João Teste');await h.edit('p-nickname','QA da Bola');await h.save();
  await expect(h.content.locator('.profile-hero h2')).toHaveText('QA da Bola');
  await h.profile('personal');await expect(h.field('p-name')).toHaveValue('João Teste');
});
test('CT-SMK-008 | Meus grupos e cinco abas',async({page})=>{
  const h=new HomePage(page);await h.open('#grupos');await h.group();
  for(const [tab,title] of [['Resumo','Sobre o grupo'],['Jogadores','Jogadores do grupo'],['Agenda','Histórico de peladas'],['Ranking','Ranking esportivo'],['Avisos','Avisos do grupo']]){
    await h.groupTab(tab);await expect(h.content.getByRole('heading',{name:title,exact:true})).toBeVisible();
  }
  await h.act('g-back');await expect(h.content.locator('.group-list-card')).toHaveCount(2);
});
test('CT-SMK-009 | Alternância Jogador e ADM',async({page})=>{
  const h=new HomePage(page);await h.open();await h.mode('Admin');await expect(h.content).toContainText('Painel administrativo');
  await h.field('group').selectOption('1');await expect(h.content.getByRole('heading',{name:'Resenha de Domingo',exact:true})).toBeVisible();
  await h.mode('Jogador');await expect(page.locator('nav:visible [data-tab="Perfil"]')).toBeVisible();
});
test('CT-SMK-010 | Acesso direto, responsividade e modal',async({page})=>{
  const h=new HomePage(page);const l=new LoginPage(page);const c=new CadastroPage(page);
  await l.open();await expect(l.form).toBeVisible();await h.widthOK();
  await c.open();await expect(c.campo('registration')).toBeVisible();await h.widthOK();
  await h.open();await h.widthOK();await h.roster();await h.widthOK();
  await expect(h.body.locator('[data-roster-block="confirmed"] .roster-list').first()).toBeVisible();await expect(h.dialog.locator('.close')).toBeVisible();await h.close();
  await h.nav('Perfil');await h.widthOK();await h.nav('Grupos');await h.widthOK();
});

test('CT-SMK-011 | Agenda, filtros e calendário no site',async({page})=>{
 const h=new HomePage(page);await h.open('#agenda');await expect(h.content.getByRole('heading',{name:'Minha agenda'})).toBeVisible();
 await h.field('ag-group').selectOption('0');await expect(h.content.locator('.ag-card')).toHaveCount(1);
 await h.content.getByRole('button',{name:'Calendário',exact:true}).click();
 await h.content.locator('[data-day="2026-12-03"]').click();await h.confirmed(14);
 await h.game().locator('button[data-action="ag-start"]').click();await h.confirmed(15);
 await h.nav('Início');await h.confirmed(15);await h.widthOK();
});
test('CT-SMK-012 | Transição prioritária para geral no protótipo',async({page})=>{
 const h=new HomePage(page);await h.open('#agenda');
 await h.content.locator('#ag-demo-panel summary').click();await h.field('ag-demo').selectOption('priority-wait');
 await h.game().locator('button[data-action="ag-start"]').click();await expect(h.game()).toContainText('Posição 3');
 await h.content.locator('button[data-action="ag-advance"]').click();
 await h.confirmed(17);await expect(h.game()).toContainText('Presença confirmada');
});
