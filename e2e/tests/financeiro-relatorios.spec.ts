import {test,expect} from '@playwright/test';
import {HomePage} from '../pages/home.page';
async function setup(h:HomePage){await h.open('#financeiro');await h.button('Cobranças').click();await h.settled();await h.field('fn-person').selectOption('self');await h.settled();await h.field('fn-desc').fill('Relatório QA');await h.field('fn-manual-value').fill('100');await h.button('Criar cobrança manual').click();await h.settled();await h.button('Confirmar integral').click();await h.settled();await h.button('Movimentações').click();await h.settled();await h.field('fnm-desc').fill('Quadra QA');await h.field('fnm-expense').fill('30');await h.button('Registrar despesa').click();await h.settled();await h.button('Resumo').click();await h.settled()}
test('CT-FIN-018 | relatório de caixa e período',async({page})=>{const h=new HomePage(page);await setup(h);expect(await page.evaluate('(()=>{const r=fnReport(fnData(0));return [r.revenue,r.expenses,r.balance]})()')).toEqual([10000,3000,7000]);await h.field('fnr-start').fill('2020-01-01');await h.field('fnr-end').fill('2020-01-31');await h.button('Aplicar filtros financeiros').click();await h.settled();expect(await page.evaluate('fnReport(fnData(0),fnReportFilter).balance')).toBe(0);await h.button('Limpar filtros financeiros').click();await h.settled();await h.widthOK()});
test('CT-FIN-019 | filtro individual e situação',async({page})=>{const h=new HomePage(page);await setup(h);await h.field('fnr-player').selectOption('self');await h.settled();await h.field('fnr-status').selectOption('paid');await h.settled();await h.button('Aplicar filtros financeiros').click();await h.settled();expect(await page.evaluate('fnReport(fnData(0),fnReportFilter).balance')).toBe(10000);await h.field('fnr-status').selectOption('pending');await h.settled();await h.button('Aplicar filtros financeiros').click();await h.settled();expect(await page.evaluate('fnReport(fnData(0),fnReportFilter).rows.length')).toBe(0)});
test('CT-FIN-020 | auditoria persistente e grupo isolado',async({page})=>{const h=new HomePage(page);await setup(h);expect(await page.evaluate('fnData(0).audit.map(x=>x.kind)')).toEqual(['charge','payment','expense']);await page.reload();expect(await page.evaluate('fnData(0).audit.length')).toBe(3);expect(await page.evaluate('(fnData(1).audit||[]).length')).toBe(0);await h.field('fn-group').selectOption('1');await h.settled();await expect(h.content).toContainText('Acesso restrito');await expect(h.button('Exportar auditoria CSV')).toHaveCount(0)});
test('CT-FIN-021 | exportação e proteção contra fórmulas CSV',async({page})=>{const h=new HomePage(page);await setup(h);expect(await page.evaluate("fnReportExport(fnData(0),fnReportDefault())")).toContain('Relatório QA');expect(await page.evaluate("fnCsvCell('=1+1')")).toContain("'=1+1");const download=page.waitForEvent('download');await h.button('Exportar relatório CSV').click();await h.settled();expect((await download).suggestedFilename()).toBe('financeiro-grupo-0.csv')});

test('CT-FIN-022 | ciclo integrado de cobrança, crédito, reembolso e caixa',async({page})=>{
 const h=new HomePage(page);await h.open('#financeiro');await h.button('Cobranças').click();await h.settled();
 await h.field('fn-person').selectOption('self');await h.settled();await h.field('fn-desc').fill('Ciclo integrado QA');await h.field('fn-manual-value').fill('100');await h.button('Criar cobrança manual').click();await h.settled();
 await h.field('fn-partial').fill('40');await h.button('Confirmar parcial').click();await h.settled();
 await h.button('Movimentações').click();await h.settled();await h.field('fnm-player').selectOption('self');await h.settled();await h.field('fnm-deposit').fill('60');await h.button('Registrar crédito recebido').click();await h.settled();
 await h.field('fnm-adjust').fill('60');await h.field('fnm-reason').fill('Quitação com crédito');await h.button('Usar crédito').click();await h.settled();
 await h.field('fnm-adjust').fill('10');await h.field('fnm-reason').fill('Reembolso parcial QA');await h.button('Registrar reembolso').click();await h.settled();
 await h.field('fnm-desc').fill('Despesa integrada QA');await h.field('fnm-expense').fill('20');await h.button('Registrar despesa').click();await h.settled();
 await h.button('Resumo').click();await h.settled();
 const state=()=>page.evaluate('(()=>{const d=fnData(0),r=fnReport(d);return [fnDue(d.charges[0]),fnCredit(d,"self"),r.balance,fnBalance(d),fnData(1).charges.length]})()');
 expect(await state()).toEqual([0,0,7000,7000,0]);await page.reload();expect(await state()).toEqual([0,0,7000,7000,0]);
});
test('CT-FIN-023 | navegação e responsividade das quatro subabas',async({page})=>{
 const h=new HomePage(page);await h.open('#financeiro');
 for(const tab of ['Resumo','Cobranças','Movimentações','Configurações']){
  await h.button(tab).click();await h.settled();await expect(page.locator('[data-fn-tab][aria-pressed="true"]')).toHaveText(tab);await h.widthOK();
 }
});
