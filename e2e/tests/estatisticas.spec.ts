import {test,expect} from '@playwright/test';
import {HomePage} from '../pages/home.page';
test('CT-EST-001 | somente partidas finalizadas e filtros combinados',async({page})=>{
 const h=new HomePage(page);await h.open('#estatisticas');await expect(h.field('st-games')).toHaveText('46');await expect(h.field('st-goals')).toHaveText('31');await h.field('st-group').selectOption('0');await h.field('st-period').selectOption('month');await expect(h.field('st-games')).toHaveText('8');await expect(h.field('st-total')).toHaveText('10');await expect(h.field('st-average')).toHaveText('1,25');await h.field('st-cycle').selectOption('1');await expect(h.content).toContainText('Sem partidas neste período');
});
test('CT-EST-002 | estatísticas específicas de goleiro e responsividade',async({page})=>{
 const h=new HomePage(page);await page.setViewportSize({width:320,height:740});await h.open('#estatisticas');await h.field('st-role').selectOption('keeper');await expect(h.field('st-games')).toHaveText('4');await expect(h.field('st-saves')).toHaveText('26');await expect(h.field('st-rate')).toHaveText('75%');await h.widthOK();
});
test('CT-EST-003 | acesso pela Home, histórico e novo jogador sem dados',async({page})=>{
 const h=new HomePage(page);await h.open();const counts:Record<string,string>={};for(const k of ['games','goals','assists','photos'])counts[k]=(await h.field('home-st-'+k).textContent())!;await h.act('stats');for(const k of Object.keys(counts))await expect(h.field('st-'+k)).toHaveText(counts[k]);await expect(h.field('st-games')).toHaveText('46');await h.nav('Início');await h.scenario('player');await h.act('stats');await h.field('st-group').selectOption('0');await expect(h.field('st-games')).toHaveText('30');await h.scenario('new');await page.goto('./home.html?entry=registered#estatisticas');await expect(h.field('st-games')).toHaveText('0');await expect(h.content).toContainText('Sem partidas neste período');
});
