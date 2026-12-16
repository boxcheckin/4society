import {test,expect} from '@playwright/test';
import {HomePage} from '../pages/home.page';
test('CT-AVA-001 | médias separadas, goleiro e anonimato',async({page})=>{
 const h=new HomePage(page);await h.open('#estatisticas');await h.button('Técnica').click();await expect(h.field('rv-count')).toHaveText('10 avaliadores anônimos');await expect(h.field('rv-average')).toBeVisible();await expect(h.content).toContainText('Finalização');await expect(h.content).not.toContainText('Comentário interno fictício');await h.field('st-role').selectOption('keeper');await expect(h.content).toContainText('Defesas');await h.button('Reputação').click();await expect(h.content).toContainText('Temperamento');await expect(h.content).not.toContainText('Defesas');
});
test('CT-AVA-002 | mínimo de três distintos e filtros',async({page})=>{
 const h=new HomePage(page);await h.open('#estatisticas');await h.button('Técnica').click();await h.field('st-group').selectOption('1');await expect(h.field('rv-count')).toHaveText('2 avaliadores anônimos');await expect(h.field('rv-average')).toHaveCount(0);await expect(h.content).toContainText('Avaliações insuficientes');await h.button('Reputação').click();await expect(h.field('st-group')).toHaveValue('1');await expect(h.field('rv-count')).toHaveText('2 avaliadores anônimos');await expect(h.field('rv-average')).toHaveCount(0);
});
test('CT-AVA-003 | revisão e largura mobile',async({page})=>{
 const h=new HomePage(page);await page.setViewportSize({width:320,height:740});await h.open('#estatisticas');await h.button('Técnica').click();await h.button('Solicitar revisão').click();await h.field('rv-reason').fill('Solicito revisão das notas');await h.body.getByRole('button',{name:'Enviar solicitação'}).click();await expect(h.content).toContainText('Solicitação de análise registrada');await h.widthOK();await h.button('Desempenho').click();await expect(h.field('st-games')).toBeVisible();
});
