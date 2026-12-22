import { test, expect } from '@playwright/test';

test.describe('Tela 16.1 | Master demonstrativo', () => {
  test('CT-MAS-001 | entrada separada a partir do login', async ({page}) => {
    await page.goto('./login.html#master');
    await page.getByRole('button', {name:'Simular acesso Master'}).click();
    await expect(page.locator('#continue-player')).toBeHidden();
    await expect(page.locator('#continue-register')).toBeHidden();
    await page.locator('#continue-master').click();
    await expect(page).toHaveURL(/master\.html$/);
    await expect(page.getByRole('heading',{name:'Visão geral'})).toBeVisible();
    await expect(page.getByText(/Ambiente demonstrativo/)).toBeVisible();
    await page.getByRole('link',{name:'Sair da demonstração'}).click();
    await expect(page).toHaveURL(/login\.html#master$/);
  });
  test('CT-MAS-002 | indicadores fictícios filtrados por período e região', async ({page}) => {
    await page.goto('./master.html');
    await expect(page.locator('#players')).toHaveText('500');
    await page.getByLabel('Período').selectOption('7');
    await expect(page.locator('#players')).toHaveText('127');
    await page.getByLabel('Região').selectOption('rj');
    await expect(page.locator('#players')).toHaveText('82');
    await expect(page.locator('#groups')).toHaveText('4');
    await expect(page.locator('#matches')).toHaveText('12');
    await expect(page.locator('#tickets')).toHaveText('2');
  });
  test('CT-MAS-003 | navegação e escopo dos módulos', async ({page}) => {
    await page.goto('./master.html');
    const nav=page.getByRole('navigation',{name:'Módulos Master'});
    await expect(nav.getByRole('button')).toHaveCount(9);
    await nav.getByRole('button',{name:'Operações e QA'}).click();
    await expect(page.getByRole('heading',{name:'Operações e QA'})).toBeVisible();
    await expect(page.getByText('Pipelines e resultados de testes')).toBeVisible();
    await expect(page.locator('#dashboard')).toBeHidden();
    await nav.getByRole('button',{name:'Visão geral'}).click();
    await expect(page.locator('#dashboard')).toBeVisible();
  });
  test('CT-MAS-004 | seleção de perfil limita navegação demonstrativa', async ({page}) => {
    await page.goto('./master.html');
    const nav=page.getByRole('navigation',{name:'Módulos Master'});
    await nav.getByRole('button',{name:'Auditoria'}).click();
    await page.getByLabel('Perfil de demonstração').selectOption('Financeiro');
    await expect(page.getByRole('heading',{name:'Visão geral'})).toBeVisible();
    await expect(nav.getByRole('button')).toHaveCount(2);
    await expect(nav.getByRole('button',{name:'Auditoria'})).toHaveCount(0);
    await nav.getByRole('button',{name:'Financeiro'}).click();
    await expect(page.getByText('Fechamento de período')).toBeVisible();
  });
  test('CT-MAS-005 | exportação restrita no cenário demonstrativo', async ({page}) => {
    await page.goto('./master.html');
    const button=page.getByRole('button',{name:'Exportar indicadores fictícios'});
    await page.getByLabel('Perfil de demonstração').selectOption('Suporte');
    await expect(button).toBeDisabled();
    await page.getByLabel('Perfil de demonstração').selectOption('Super Master');
    await expect(button).toBeEnabled();
    const download=page.waitForEvent('download');
    await button.click();
    expect((await download).suggestedFilename()).toBe('indicadores-demonstrativos.csv');
    await expect(page.getByRole('status')).toHaveText('Exportação fictícia solicitada.');
  });
  test('CT-MAS-006 | layout sem overflow horizontal', async ({page}) => {
    await page.goto('./master.html');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await expect(page.getByRole('button',{name:'Visão geral'})).toBeVisible();
  });
});
