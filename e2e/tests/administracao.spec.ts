import {test,expect} from '@playwright/test';
import {HomePage} from '../pages/home.page';
test('CT-ADM-001 | permissões e hierarquia administrativa',async({page})=>{
 const h=new HomePage(page);await h.open('#administracao');await expect(h.content).toContainText('Administração do grupo');await h.content.locator('[data-ad-perm="4"]').check();await h.button('Salvar permissões').click();await expect(h.content.locator('[data-ad-perm="4"]')).toBeChecked();await h.field('ad-actor').selectOption('2');await expect(h.content.getByRole('button',{name:'Salvar permissões'})).toHaveCount(0);await h.button('Jogadores').click();await h.content.locator('[data-ad-select="1"]').click();await expect(h.content).toContainText('Vínculo protegido');
});
test('CT-ADM-002 | suspensão e retorno auditados',async({page})=>{
 const h=new HomePage(page);await h.open('#administracao');await h.button('Jogadores').click();await h.button('Suspender jogador').click();await h.field('ad-reason').fill('Justificativa QA');await h.body.getByRole('button',{name:'Confirmar alteração'}).click();await expect(h.content.locator('[data-ad-select="4"]')).toContainText('Suspenso');await h.button('Validar retorno').click();await h.field('ad-reason').fill('Retorno aprovado');await h.body.getByRole('button',{name:'Confirmar alteração'}).click();await h.button('Histórico').click();await expect(h.content).toContainText('Justificativa QA');await expect(h.content).toContainText('Retorno aprovado');
});
test('CT-ADM-003 | convite exige aceite e interface mobile',async({page})=>{
 const h=new HomePage(page);await page.setViewportSize({width:320,height:740});await h.open('#administracao');await h.button('Convidar responsável').click();await h.field('ad-inviteName').fill('Novo Colaborador QA');await h.body.getByRole('button',{name:'Enviar convite simulado'}).click();await expect(h.content).toContainText('Aguardando aceite');await h.button('Simular aceite do convidado').click();await expect(h.content.locator('[data-ad-select="6"]')).toContainText('Novo Colaborador QA');await h.widthOK();
});
