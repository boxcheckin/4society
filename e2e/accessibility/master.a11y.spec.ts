import { test, expect } from '@playwright/test';
import { auditAccessibility } from './audit';

test('CA-MAS-001 | Visão geral Master demonstrativa',async({page},info)=>{
  await page.goto('./master.html');
  await expect(page.getByRole('heading',{name:'Visão geral'})).toBeVisible();
  await auditAccessibility(page,'CA-MAS-001-master');
  await info.attach('master-visao-geral.png',{body:await page.screenshot({fullPage:true,animations:'disabled'}),contentType:'image/png'});
});
test('CA-MAS-002 | Perfil restrito e navegação de módulo',async({page},info)=>{
  await page.goto('./master.html');
  await page.getByLabel('Perfil de demonstração').selectOption('Suporte');
  await page.getByRole('button',{name:'Suporte e moderação'}).click();
  await expect(page.getByRole('heading',{name:'Suporte e moderação'})).toBeVisible();
  await auditAccessibility(page,'CA-MAS-002-master-suporte');
  await info.attach('master-suporte.png',{body:await page.screenshot({fullPage:true,animations:'disabled'}),contentType:'image/png'});
});

test('CA-MAS-003 | Gestão de usuários e convites',async({page},info)=>{await page.goto('./master.html');await page.getByRole('button',{name:'Usuários e grupos'}).click();await auditAccessibility(page,'CA-MAS-003-usuarios');await info.attach('master-usuarios.png',{body:await page.screenshot({fullPage:true,animations:'disabled'}),contentType:'image/png'});await page.getByRole('button',{name:'Acessos e permissões'}).click();await auditAccessibility(page,'CA-MAS-003-acessos');await info.attach('master-acessos.png',{body:await page.screenshot({fullPage:true,animations:'disabled'}),contentType:'image/png'});});

test('CA-MAS-004 | Comercial e financeiro demonstrativos',async({page},info)=>{await page.goto('./master.html');for(const [name,key] of [['Financeiro','financeiro'],['Planos e benefícios','comercial']]){await page.getByRole('button',{name,exact:true}).click();await auditAccessibility(page,'CA-MAS-004-'+key);await info.attach('master-'+key+'.png',{body:await page.screenshot({fullPage:true,animations:'disabled'}),contentType:'image/png'})}});

test('CA-MAS-005 | Comunicação suporte e auditoria demonstrativos',async({page},info)=>{await page.goto('./master.html');for(const [name,key] of [['Comunicação','comunicacao'],['Suporte e moderação','suporte-164'],['Auditoria','auditoria']]){await page.getByRole('button',{name,exact:true}).click();await auditAccessibility(page,'CA-MAS-005-'+key);await info.attach('master-'+key+'.png',{body:await page.screenshot({fullPage:true,animations:'disabled'}),contentType:'image/png'})}await page.getByRole('button',{name:'Suporte e moderação',exact:true}).click();await page.locator('#ms-view').selectOption('Denúncias');await auditAccessibility(page,'CA-MAS-005-denuncias');await info.attach('master-denuncias.png',{body:await page.screenshot({fullPage:true,animations:'disabled'}),contentType:'image/png'});});

test('CA-MAS-006 | Operações e QA demonstrativos',async({page},info)=>{await page.goto('./master.html');await page.getByRole('button',{name:'Operações e QA',exact:true}).click();for(const view of ['GitHub e qualidade','Flags e configurações','Backups e recuperação','Logs e auditoria']){await page.locator('#mo-view').selectOption(view);await auditAccessibility(page,'CA-MAS-006-'+view);await info.attach('master-165-'+view+'.png',{body:await page.screenshot({fullPage:true,animations:'disabled'}),contentType:'image/png'});}});


test('CA-MAS-007 | Layout desktop-first e responsividade Master',async({page},info)=>{await page.goto('./master.html');for(const name of ['Visão geral','Usuários e grupos','Acessos e permissões','Financeiro','Planos e benefícios','Comunicação','Suporte e moderação','Auditoria','Operações e QA']){await page.getByRole('button',{name,exact:true}).click();await auditAccessibility(page,'CA-MAS-007-'+name);await info.attach('master-layout-'+name+'.png',{body:await page.screenshot({fullPage:true,animations:'disabled'}),contentType:'image/png'});}});
