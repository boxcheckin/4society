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
