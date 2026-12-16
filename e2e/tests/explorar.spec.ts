import {test,expect} from '@playwright/test';
import {HomePage} from '../pages/home.page';
test('CT-EXP-001 | QA-AUD-010 | Busca, ordem e privacidade',async({page})=>{
 const h=new HomePage(page);await h.open();await h.nav('Buscar');const cards=page.locator('#ex-results [data-ex-id]');
 await expect(cards).toHaveCount(3);await expect(cards.first()).toContainText('Resenha de sexta');
 await h.field('ex-sort').selectOption('date');await expect(cards.first()).toContainText('Bola de quinta');
 await h.field('ex-full').check();await expect(cards).toHaveCount(5);await expect(h.field('ex-results')).not.toContainText('Grupo privado');
 await h.field('ex-search').fill('Local privado');await expect(cards).toHaveCount(0);await expect(h.field('ex-results')).toContainText('Nenhuma pelada encontrada');
});
test('CT-EXP-002 | QA-AUD-011 | GPS negado, cidade manual e filtros',async({page})=>{
 const h=new HomePage(page);await h.open('#explorar');await h.field('ex-gps').click();await h.body.getByRole('button',{name:'Simular GPS negado'}).click();
 await expect(h.field('ex-geoNote')).toContainText('GPS não autorizado');await h.field('ex-city').selectOption('pet');await expect(h.field('ex-results')).toContainText('Resenha Imperial');
 await h.field('ex-sport').selectOption('Futsal');await expect(h.field('ex-results')).toContainText('Nenhuma pelada encontrada');
 await h.field('ex-clear').click();await expect(h.field('ex-results')).toContainText('Resenha Imperial');
 await h.field('ex-gps').click();await h.body.getByRole('button',{name:'Simular GPS permitido'}).click();await expect(h.field('ex-cityLabel')).toContainText('Teresópolis');
 await h.field('ex-level').selectOption('Competitivo');await expect(h.field('ex-results')).toContainText('Futebol da Serra');await expect(page.locator('#ex-results [data-ex-id]')).toHaveCount(1);
});
test('CT-EXP-003 | QA-AUD-010 | mapa e lista mostram resultados equivalentes',async({page})=>{
 const h=new HomePage(page);await h.open('#explorar');await h.field('ex-mapBtn').click();await expect(h.field('ex-mapSection')).toBeVisible();
 await expect(h.field('ex-map').locator('.ex-pin')).toHaveCount(3);await h.field('ex-map').getByRole('button',{name:/Resenha de sexta/}).click();await expect(h.field('dialog-title')).toHaveText('Resenha de sexta');await h.close();
 await h.field('ex-full').check();await expect(h.field('ex-map').locator('.ex-pin')).toHaveCount(5);await h.field('ex-list').click();await expect(h.field('ex-mapSection')).toBeHidden();
});
test('CT-EXP-004 | QA-AUD-051 | reflow a 320px e preferência opcional',async({page})=>{
 const h=new HomePage(page);await page.setViewportSize({width:320,height:740});await h.open('#explorar');
 await expect(h.field('ex-notify')).not.toBeChecked();await h.field('ex-notify').check();await expect(h.field('ex-notifyNote')).toContainText('Preferência ativada');await h.widthOK();
 await h.field('ex-mapBtn').click();await h.widthOK();await h.nav('Início');await h.nav('Buscar');await expect(h.field('ex-notify')).toBeChecked();await h.field('ex-notify').uncheck();
});

test('CT-EXP-005 | regulamento obrigatório e cancelamento sem ocupar vaga',async({page})=>{
 const h=new HomePage(page);await h.open('#explorar');const card=page.locator('[data-ex-id="1"]');
 await card.getByRole('button',{name:'Ver pelada'}).click();await h.body.getByRole('button',{name:'Solicitar participação'}).click();
 const send=h.field('ex-submitRequest');await expect(send).toBeDisabled();await h.field('ex-acceptRules').check();await send.click();
 await expect(h.body).toContainText('Candidatura em análise');await expect(card).toContainText('15 de 18 vagas ocupadas');
 await h.body.getByRole('button',{name:'Cancelar candidatura'}).click();await h.body.getByRole('button',{name:'Confirmar cancelamento'}).click();
 await expect(h.body.getByRole('button',{name:'Solicitar participação'})).toBeVisible();await expect(card).not.toContainText('Candidatura em análise');
});
test('CT-EXP-006 | fila habilitada e lotada sem espera',async({page})=>{
 const h=new HomePage(page);await h.open('#explorar');await h.field('ex-full').check();
 await page.locator('[data-ex-id="4"]').getByRole('button',{name:'Ver pelada'}).click();await h.body.getByRole('button',{name:'Entrar na fila de espera'}).click();
 await h.field('ex-acceptRules').check();await h.field('ex-submitRequest').click();await expect(h.body).toContainText('Aguardando na fila de espera');await h.close();
 await page.locator('[data-ex-id="7"]').getByRole('button',{name:'Ver pelada'}).click();await expect(h.body).toContainText('Não há fila de espera');await expect(h.body.getByRole('button',{name:'Entrar na fila de espera'})).toHaveCount(0);
});
test('CT-EXP-007 | link de pelada visível e bloqueio de link privado',async({page})=>{
 const h=new HomePage(page);await h.open('#explorar');await page.locator('[data-ex-id="1"]').getByRole('button',{name:'Ver pelada'}).click();await h.body.getByRole('button',{name:'Compartilhar pelada'}).click();
 const url=await h.field('ex-shareLink').inputValue();expect(new URL(url).hash).toBe('#pelada=1');await page.goto(url);await expect(h.field('dialog-title')).toHaveText('Resenha de sexta');
 await h.open('#pelada=5');await expect(h.dialog).toBeHidden();await expect(h.field('ex-results')).not.toContainText('Grupo privado');
});
