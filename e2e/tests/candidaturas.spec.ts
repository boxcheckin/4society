import {test,expect} from '@playwright/test';
import {HomePage} from '../pages/home.page';
test('CT-CAN-001 | linha livre e goleiro separado',async({page})=>{
 const h=new HomePage(page);await h.open('#candidaturas');await expect(h.field('ca-line')).toHaveText('1');await expect(h.field('ca-keeper')).toHaveText('0');
 await page.locator('[data-ca-id="2"]').getByRole('button').click();await expect(h.field('ca-approve')).toBeDisabled();await h.close();
 await page.locator('[data-ca-id="1"]').getByRole('button').click();await h.field('ca-approve').click();await expect(h.field('ca-line')).toHaveText('0');await expect(h.field('ca-reserved')).toHaveText('1');
 await page.locator('[data-ca-id="3"]').getByRole('button').click();await expect(h.field('ca-approve')).toBeDisabled();await h.close();
 await h.button('Aprovadas (1)').click();await expect(h.content).toContainText('Presença não confirmada');await expect(h.content).toContainText('Pedro Almeida');
});
test('CT-CAN-002 | sem avaliação e recusa opcional',async({page})=>{
 const h=new HomePage(page);await h.open('#candidaturas');await h.field('ca-event').selectOption('2');await expect(h.content).toContainText('Sem avaliações');
 await page.locator('[data-ca-id="4"]').getByRole('button').click();await expect(h.field('ca-approve')).toBeEnabled();await h.body.getByRole('button',{name:'Recusar candidatura'}).click();await h.body.getByRole('button',{name:'Confirmar recusa'}).click();
 await expect(h.field('ca-line')).toHaveText('2');await h.button('Recusadas (1)').click();await page.locator('[data-ca-id="4"]').getByRole('button').click();await expect(h.body).toContainText('Sem motivo informado.');
});
test('CT-CAN-003 | outro grupo e navegação responsiva',async({page})=>{
 const h=new HomePage(page);await page.setViewportSize({width:320,height:740});await h.open('#candidaturas');await h.widthOK();await h.nav('Início');await h.field('group').selectOption('1');await h.nav('Gestão');await expect(h.content).toContainText('Lucas Souza');await expect(h.content).not.toContainText('Pedro Almeida');await h.widthOK();await h.mode('Jogador');await expect(h.content).not.toContainText('Candidaturas externas');await h.scenario('player');await page.evaluate(()=>location.hash='#candidaturas');await expect(h.field('tabs')).toBeHidden();await expect(h.content.locator('[data-ca-id]')).toHaveCount(0);
});

test('CT-CAN-004 | reserva, comprovante e confirmação única',async({page})=>{
 const h=new HomePage(page);await h.open('#candidaturas');await page.locator('[data-ca-id="1"]').getByRole('button').click();await h.field('ca-approve').click();await h.mode('Jogador');await h.nav('Buscar');await h.act('ca-mine');await expect(h.content).toContainText('Disponível: 2 · Reservado: 1 · Consumido: 0');await h.field('ca-proof').setInputFiles({name:'teste.pdf',mimeType:'application/pdf',buffer:Buffer.from('simulação')});await h.content.getByRole('button',{name:'Informar pagamento'}).click();await expect(h.content).toContainText('Comprovante em análise');await h.mode('Admin');await h.nav('Gestão');await h.button('Aprovadas (1)').click();await page.locator('[data-ca-id="1"]').getByRole('button').click();await h.body.getByRole('button',{name:'Validar pagamento e confirmar'}).click();await expect(h.body).toContainText('Disponível: 2 · Reservado: 0 · Consumido: 1');await expect(h.body.getByRole('button',{name:'Validar pagamento e confirmar'})).toHaveCount(0);
});
test('CT-CAN-005 | vencimento automático libera vaga e saldo',async({page})=>{
 const h=new HomePage(page);await h.open('#candidaturas');await page.locator('[data-ca-id="1"]').getByRole('button').click();await h.field('ca-approve').click();await h.button('Simular passagem de 24 horas').click();await expect(h.field('ca-line')).toHaveText('1');await h.mode('Jogador');await h.nav('Buscar');await h.act('ca-mine');await expect(h.content).toContainText('Vaga liberada');
});

test('CT-CAN-006 | cancelamento pós-pagamento e restituições independentes',async({page})=>{
 const h=new HomePage(page);await h.open('#candidaturas');await page.locator('[data-ca-id="1"]').getByRole('button').click();await h.field('ca-approve').click();await h.mode('Jogador');await h.nav('Buscar');await h.act('ca-mine');
 await h.field('ca-proof').setInputFiles({name:'teste.pdf',mimeType:'application/pdf',buffer:Buffer.from('simulação')});await h.button('Informar pagamento').click();await h.mode('Admin');await h.nav('Gestão');await h.button('Aprovadas (1)').click();await page.locator('[data-ca-id="1"]').getByRole('button').click();await h.body.getByRole('button',{name:'Validar pagamento e confirmar'}).click();await h.close();
 await h.mode('Jogador');await h.nav('Buscar');await h.act('ca-mine');await h.button('Solicitar cancelamento').click();await expect(h.content).toContainText('A vaga permanece ocupada');await h.mode('Admin');await h.nav('Gestão');await h.button('Aprovadas (1)').click();await page.locator('[data-ca-id="1"]').getByRole('button').click();await h.field('ca-refund').selectOption('1250');await h.field('ca-return').check();await h.field('ca-cancelReason').fill('Acordo com o jogador');await h.body.getByRole('button',{name:'Efetivar cancelamento'}).click();await expect(h.body).toContainText('Saldo disponível: 3 · Reservado: 0 · Consumido: 0');await expect(h.body).toContainText('12,50');await expect(h.body).toContainText('Acordo com o jogador');await h.close();await expect(h.field('ca-line')).toHaveText('1');
});
test('CT-CAN-007 | candidaturas simultâneas e prevenção de duplicidade',async({page})=>{
 const h=new HomePage(page);await h.open('#explorar');await h.act('ca-mine');const other=h.content.locator('[data-event="2"]');await other.click();await expect(h.field('ca-newSubmit')).toBeDisabled();await h.field('ca-newRules').check();await h.field('ca-newSubmit').click();await expect(h.content).toContainText('Candidatura enviada');await h.field('ca-player').selectOption('1');await expect(h.content.locator('[data-event="2"]')).toHaveCount(0);await h.button('Ver candidatura existente').click();await h.button('Cancelar candidatura').click();await expect(h.content).toContainText('Candidatura cancelada');await h.field('ca-player').selectOption('1');await expect(h.content).toContainText('Em análise');
});
